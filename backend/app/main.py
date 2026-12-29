import os, io, base64, time, collections
from pathlib import Path
from urllib.parse import urlsplit
from typing import Literal
from fastapi import (
    FastAPI,
    Depends,
    HTTPException,
    Request,
    Response,
    Query,
    UploadFile,
    File,
    Form,
)
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, model_validator, ConfigDict
from sqlalchemy import delete, select, text
from sqlalchemy.exc import IntegrityError
from PIL import Image, ImageOps
from .db import (
    Base,
    engine,
    DB,
    Login,
    User,
    Entry,
    current,
    required,
    admin,
    hasher,
    login,
    digest,
    entries,
    record,
    item,
)
from argon2.exceptions import VerificationError
from .engine import CITIES, SCENARIOS, FIELDS, scene, route
from .agents import execute, registry
from .knowledge import MODEL

if os.getenv("AUTO_CREATE", "1") == "1":
    Base.metadata.create_all(engine)
app = FastAPI(title="WEW Kendra · Educational demo", version="2.0")
origin = os.getenv("FRONTEND_ORIGIN")
if origin:
    app.add_middleware(
        CORSMiddleware,
        allow_origins=[origin],
        allow_credentials=True,
        allow_methods=["GET", "POST", "PATCH", "DELETE"],
        allow_headers=["Content-Type"],
    )
AUTH = Depends(required)
OPTIONAL = Depends(current)
ADMIN = Depends(admin)
rates = collections.defaultdict(list)


@app.middleware("http")
async def protect(req: Request, call):
    if req.method not in ("GET", "OPTIONS", "HEAD"):
        o = req.headers.get("origin")
        if o and o != origin and urlsplit(o).netloc != req.headers.get("host"):
            return JSONResponse({"detail": "Origin denied"}, 403)
        if (
            not req.headers.get("content-length", "0").isdigit()
            or int(req.headers.get("content-length", "0")) > 5500000
        ):
            return JSONResponse({"detail": "Max 5 MB"}, 413)
        key = (
            req.client.host if req.client else "",
            req.url.path.startswith("/api/auth"),
        )
        t = time.time()
        rates[key] = [v for v in rates[key] if v > t - 60]
        if len(rates[key]) >= (20 if key[1] else 90):
            return JSONResponse({"detail": "Try again in one minute"}, 429)
        rates[key].append(t)
    res = await call(req)
    res.headers["X-Content-Type-Options"] = "nosniff"
    res.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
    if req.url.path.startswith("/api"):
        res.headers["Cache-Control"] = "no-store"
    return res


@app.get("/health")
@app.get("/api/health")
@app.get("/api/system/status")
@app.get("/api/database/health")
def health(db=DB):
    return dict(
        ok=db.scalar(text("SELECT 1")) == 1,
        model=MODEL,
        configured=bool(os.getenv("OPENAI_API_KEY")),
        demo=True,
        cities=len(CITIES),
    )


class Credentials(BaseModel):
    email: str = Field(pattern=r"^[^@\s]+@[^@\s]+\.[^@\s]+$", max_length=255)
    password: str = Field(min_length=8, max_length=128)


@app.post("/api/auth/register")
def register(c: Credentials, res: Response, db=DB):
    u = User(email=c.email.lower(), password=hasher.hash(c.password))
    db.add(u)
    try:
        db.flush()
    except IntegrityError:
        raise HTTPException(409, "Email unavailable")
    return login(u, db, res)


@app.post("/api/auth/login")
def signin(c: Credentials, res: Response, db=DB):
    u = db.scalar(select(User).where(User.email == c.email.lower()))
    try:
        if u and hasher.verify(u.password, c.password):
            return login(u, db, res)
    except VerificationError:
        pass
    raise HTTPException(401, "Invalid credentials")


@app.get("/api/auth/me")
@app.get("/api/profile")
def me(u=AUTH):
    return u.public()


@app.post("/api/auth/logout")
def logout(req: Request, res: Response, db=DB):
    db.execute(delete(Login).where(Login.digest == digest(req.cookies.get("wew", ""))))
    db.commit()
    res.delete_cookie("wew")
    return {"ok": True}


class Password(BaseModel):
    old: str = Field(max_length=128)
    new: str = Field(min_length=8, max_length=128)


@app.post("/api/auth/change-password")
def change(p: Password, u=AUTH, db=DB):
    try:
        hasher.verify(u.password, p.old)
    except VerificationError:
        raise HTTPException(400, "Incorrect password")
    u.password = hasher.hash(p.new)
    db.execute(delete(Login).where(Login.owner == u.id))
    db.commit()
    return {"ok": True}


class Confirmation(BaseModel):
    password: str = Field(min_length=8, max_length=128)


@app.delete("/api/profile")
def erase(p: Confirmation, res: Response, u=AUTH, db=DB):
    if u.role == "admin":
        raise HTTPException(403, "Transfer administrator role first")
    try:
        hasher.verify(u.password, p.password)
    except VerificationError:
        raise HTTPException(400, "Incorrect password")
    db.execute(delete(Login).where(Login.owner == u.id))
    db.execute(delete(Entry).where(Entry.owner == u.id))
    db.delete(u)
    db.commit()
    res.delete_cookie("wew")
    return {"ok": True}


class Profile(BaseModel):
    model_config = ConfigDict(extra="forbid", str_max_length=120)
    name: str = ""
    household: int = Field(1, ge=1, le=100)
    floor: str = ""
    needs: str = ""
    language: str = "en"
    threshold: int = Field(50, ge=0, le=100)
    city: int = Field(1, ge=0, lt=len(CITIES))


@app.patch("/api/profile")
def edit(p: Profile, u=AUTH, db=DB):
    u.profile = {**u.profile, **p.model_dump(exclude_unset=True)}
    db.commit()
    return u.public()


class Choice(BaseModel):
    city: int = Field(1, ge=0, lt=len(CITIES))
    scenario: int = Field(3, ge=0, lt=len(SCENARIOS))
    hour: int = Field(0, ge=0, le=72)

    def scene(self):
        return scene(self.city, self.scenario, getattr(self, "params", None), self.hour)


class Simulation(Choice):
    params: dict[str, float] = Field(default_factory=dict)
    save: bool = False

    @model_validator(mode="after")
    def valid(self):
        if any(
            k not in FIELDS or not (1 if k == "duration" else 0) <= v <= FIELDS[k]
            for k, v in self.params.items()
        ):
            raise ValueError("Parameter outside range")
        return self


@app.get("/api/profile/locations")
def saved(u=AUTH):
    return [CITIES[i] for i in u.profile.get("saved", [])]


@app.post("/api/profile/locations")
def addcity(p: Choice, u=AUTH, db=DB):
    u.profile = {
        **u.profile,
        "saved": list(dict.fromkeys([p.city] + u.profile.get("saved", [])))[:50],
    }
    db.commit()
    return saved(u)


@app.delete("/api/profile/locations/{id}")
def delcity(id: int, u=AUTH, db=DB):
    u.profile = {
        **u.profile,
        "saved": [i for i in u.profile.get("saved", []) if i != id],
    }
    db.commit()
    return saved(u)


@app.get("/api/locations/states")
def states():
    return sorted(set(i["state"] for i in CITIES))


@app.get("/api/locations/districts")
def districts(state: str = ""):
    return sorted(
        set(i["district"] for i in CITIES if not state or state == i["state"])
    )


@app.get("/api/locations/search")
@app.get("/api/locations/cities")
def cities(
    q: str = "", state: str = "", district: str = "", offset: int = Query(0, ge=0)
):
    return [
        i
        for i in CITIES
        if q.lower() in i["name"].lower()
        and (not state or state == i["state"])
        and (not district or district == i["district"])
    ][offset : offset + 100]


@app.get("/api/locations/{id}")
def location(id: int):
    if not 0 <= id < len(CITIES):
        raise HTTPException(404)
    return CITIES[id]


@app.get("/api/scenarios")
def scenarios():
    return dict(names=SCENARIOS, fields=FIELDS)


@app.get("/api/scenarios/{id}")
def scenario(id: int):
    if not 0 <= id < len(SCENARIOS):
        raise HTTPException(404)
    return scene(1, id)


@app.post("/api/scenarios/select")
def choose(p: Choice, u=OPTIONAL, db=DB):
    s = p.scene()
    if u and s["risk"]["score"] >= u.profile.get("threshold", 50):
        msg = (
            "DEMO ALERT · "
            + s["city"]["name"]
            + " · "
            + s["scenario"]
            + " · "
            + s["risk"]["category"]
        )
        if not any(
            e.data.get("message") == msg for e in entries(db, u, "notifications")
        ):
            record(db, u, "notifications", dict(message=msg, read=False))
            db.commit()
    return s


@app.get("/api/weather")
@app.get("/api/weather/history")
@app.get("/api/weather/forecast")
@app.get("/api/risk/assessment")
@app.get("/api/warnings/assessment")
@app.get("/api/warnings/active")
@app.get("/api/map/layers")
@app.get("/api/map/risk-zones")
@app.get("/api/map/resources")
@app.get("/api/resources")
@app.get("/api/resources/nearby")
@app.get("/api/analytics/overview")
@app.get("/api/analytics/risk-trends")
@app.get("/api/analytics/recovery")
def overview(p: Choice = Depends(), db=DB):
    s = p.scene()
    for e in reversed(entries(db, None, "resource")):
        if e.data["city"] == p.city and e.data["scenario"] == p.scenario:
            for r in s["resources"]:
                if r["id"] == e.data["resource"]:
                    r.update(
                        open=e.data["open"],
                        capacity=e.data["capacity"] if e.data["open"] else 0,
                    )
    return s


@app.get("/api/analytics/export")
def export(p: Choice = Depends()):
    s = p.scene()
    return Response(
        "Training zone,Score,Depth cm\n"
        + "\n".join(f"{z['name']},{z['score']},{z['depth']}" for z in s["zones"]),
        media_type="text/csv",
        headers={"Content-Disposition": "attachment; filename=zones.csv"},
    )


@app.post("/api/simulation/run")
def sim(p: Simulation, u=OPTIONAL, db=DB):
    s = p.scene()
    if p.save:
        if not u:
            raise HTTPException(401, "Please sign in")
        record(db, u, "simulation", s)
        notify(
            db,
            u,
            "Simulation saved · " + s["city"]["name"] + " · " + s["risk"]["category"],
        )
        db.commit()
    return s


@app.post("/api/simulation/compare")
def compare(a: Simulation, b: Simulation):
    return [a.scene(), b.scene()]


class Route(Simulation):
    start: int = Field(0, ge=0, le=8)
    end: int = Field(8, ge=0, le=8)


@app.post("/api/routes/plan")
def plan(p: Route):
    return route(p.scene(), p.start, p.end)


class Task(Route):
    message: str = Field("", max_length=1600)
    flow: Literal[
        "Auto", "Forecast", "Incident", "Recovery", "Preparedness", "Emergency", "Chat"
    ] = "Auto"
    lang: str = Field("en", max_length=10)
    consent: bool = False


def run(p, u, db, agent=0, kind="workflows", photo=None):
    s = overview(p, db)
    out = execute(
        s,
        p.message,
        p.flow,
        agent,
        u.profile if u else {},
        p.lang,
        p.start,
        p.end,
        photo,
        p.consent,
    )
    out.update(city=p.city, scenario=p.scenario, question=p.message)
    if u:
        e = record(db, u, kind, out)
        db.commit()
        out["id"] = e.id
    return out


@app.get("/api/agents")
def agents():
    return registry


@app.get("/api/agents/{agent_id}")
@app.get("/api/agents/{agent_id}/status")
def agent_info(agent_id: int):
    if not 1 <= agent_id <= 15:
        raise HTTPException(404)
    return registry[agent_id - 1]


@app.post("/api/agents/{agent_id}/run")
def individual(agent_id: int, p: Task, u=OPTIONAL, db=DB):
    agent_info(agent_id)
    return run(p, u, db, agent_id)


@app.get("/api/agents/{agent_id}/history")
def history(agent_id: int, u=AUTH, db=DB):
    return [
        e.public()
        for e in entries(db, u, "workflows")
        if any(t["id"] == agent_id for t in e.data["logs"])
    ]


@app.post("/api/workflows/run")
@app.post("/api/risk/personal")
def workflow(p: Task, u=OPTIONAL, db=DB):
    return run(p, u, db)


@app.post("/api/chat")
def chat(p: Task, u=OPTIONAL, db=DB):
    return run(p, u, db, kind="chat")


def photo_data(image):
    if not image or not image.filename:
        return None
    if image.size and image.size > 5000000:
        raise HTTPException(413, "Max 5 MB")
    try:
        img = Image.open(image.file, formats=["PNG", "JPEG", "WEBP"])
        if img.width * img.height > 12000000:
            raise ValueError()
        img.thumbnail((1280, 1280))
        buf = io.BytesIO()
        ImageOps.exif_transpose(img).convert("RGB").save(buf, "JPEG", quality=82)
        return base64.b64encode(buf.getvalue()).decode()
    except Exception:
        raise HTTPException(422, "Use a JPEG, PNG or WebP up to 12 megapixels")


@app.post("/api/vision/analyze")
def vision(image: UploadFile, consent: bool = Form(False), u=OPTIONAL, db=DB):
    return run(Task(consent=consent), u, db, 13, photo=photo_data(image))


class Report(Choice):
    title: str = Field(min_length=3, max_length=120)
    description: str = Field(min_length=5, max_length=1800)
    category: str = Field(max_length=60)
    severity: Literal["Low", "Moderate", "High", "Critical"]
    zone: int = Field(4, ge=0, le=8)
    contact: str = Field("", max_length=80)
    consent: bool = False


@app.post("/api/reports")
def submit(
    title: str = Form(..., min_length=3, max_length=120),
    description: str = Form(..., min_length=5, max_length=1800),
    category: str = Form(..., max_length=60),
    severity: Literal["Low", "Moderate", "High", "Critical"] = Form("Moderate"),
    city: int = Form(1, ge=0, lt=len(CITIES)),
    scenario: int = Form(3, ge=0, lt=12),
    zone: int = Form(4, ge=0, le=8),
    contact: str = Form("", max_length=80),
    image: UploadFile | None = File(None),
    consent: bool = Form(False),
    u=AUTH,
    db=DB,
):
    p = Report(**locals())
    pic = photo_data(image)
    s = p.scene()
    duplicates = sum(
        all(e.data[k] == getattr(p, k) for k in ["category", "city", "zone"])
        for e in entries(db, None, "reports")
    )
    result = execute(
        s, description, "Incident", photo=pic, consent=consent, duplicates=duplicates
    )
    e = record(
        db,
        u,
        "reports",
        dict(
            **p.model_dump(),
            status="Pending human verification",
            point=s["zones"][zone]["point"],
            review=result,
        ),
        pic,
    )
    record(db, u, "workflows", result)
    notify(db, u, "Report #" + str(e.id) + " submitted for review")
    db.commit()
    return e.public()


def notify(db, u, msg):
    record(db, u, "notifications", dict(message=msg, read=False))


@app.get("/api/reports/public/nearby")
@app.get("/api/map/incidents")
@app.get("/api/analytics/reports")
def incidents(city: int = 1, db=DB):
    counts = collections.Counter(
        e.data["zone"]
        for e in entries(db, None, "reports")
        if e.data["city"] == city
        and e.data["status"] in ["Verified", "Assigned", "In progress"]
    )
    return [dict(zone=z, count=n) for z, n in counts.items()]


@app.get("/api/reports/{id}/image")
def image(id: int, u=AUTH, db=DB):
    e = item(db, None if u.role in ("admin", "reviewer") else u, "reports", id)
    if not e.image:
        raise HTTPException(404)
    return Response(base64.b64decode(e.image), media_type="image/jpeg")


class Edit(BaseModel):
    title: str = Field(min_length=3, max_length=120)
    description: str = Field(min_length=5, max_length=1800)
    withdraw: bool = False


@app.patch("/api/reports/{id}")
def edit_report(id: int, p: Edit, u=AUTH, db=DB):
    e = item(db, u, "reports", id)
    if e.data["status"] != "Pending human verification":
        raise HTTPException(409, "Review already finished")
    e.data = {
        **e.data,
        "title": p.title,
        "description": p.description,
        "status": "Withdrawn" if p.withdraw else e.data["status"],
        "review": execute(
            scene(e.data["city"], e.data["scenario"]),
            p.description,
            "Incident",
            photo=e.image,
        ),
    }
    db.commit()
    return e.public()


class Note(BaseModel):
    message: str = Field(min_length=2, max_length=400)
    due: float = 0


@app.post("/api/notifications")
def reminder(p: Note, u=AUTH, db=DB):
    e = record(db, u, "notifications", dict(**p.model_dump(), read=False))
    db.commit()
    return e.public()


def inbox(db, u):
    return sorted(
        [
            e
            for e in entries(db, u, "notifications")
            if e.data.get("due", 0) <= time.time()
        ],
        key=lambda e: e.created,
        reverse=True,
    )


@app.get("/api/notifications/unread-count")
def count(u=AUTH, db=DB):
    return sum(not e.data["read"] for e in inbox(db, u))


@app.post("/api/notifications/read-all")
def readall(u=AUTH, db=DB):
    for e in inbox(db, u):
        e.data = {**e.data, "read": True}
    db.commit()
    return {"ok": True}


@app.patch("/api/notifications/{id}/read")
def read(id: int, u=AUTH, db=DB):
    e = item(db, u, "notifications", id)
    e.data = {**e.data, "read": True}
    db.commit()
    return e.public()


@app.delete("/api/notifications/{id}")
def remove(id: int, u=AUTH, db=DB):
    db.delete(item(db, u, "notifications", id))
    db.commit()
    return {"ok": True}


@app.delete("/api/chat/conversations/{id}")
def forget(id: int, u=AUTH, db=DB):
    db.delete(item(db, u, "chat", id))
    db.commit()
    return {"ok": True}


class Emergency(Choice):
    message: str = Field(min_length=3, max_length=500)
    confirm: Literal[True]


@app.post("/api/emergency/request")
def emergency(p: Emergency, u=AUTH, db=DB):
    e = record(
        db,
        u,
        "emergency",
        dict(
            city=p.city,
            message=p.message,
            status="Training request only",
            dispatch=False,
        ),
    )
    db.commit()
    return e.public()


def lists(kind):
    def many(u=AUTH, db=DB):
        return [
            e.public()
            for e in (inbox(db, u) if kind == "notifications" else entries(db, u, kind))
        ]

    def one(id: int, u=AUTH, db=DB):
        return item(db, u, kind, id).public()

    return many, one


for path, kind in [
    ("simulation/history", "simulation"),
    ("chat/conversations", "chat"),
    ("workflows", "workflows"),
    ("reports", "reports"),
    ("notifications", "notifications"),
    ("warnings/history", "notifications"),
    ("emergency/requests", "emergency"),
]:
    many, one = lists(kind)
    app.get("/api/" + path)(many)
    app.get("/api/" + ("simulation" if kind == "simulation" else path) + "/{id}")(one)


def audit(db, u, action, target):
    record(db, u, "audit", dict(action=action, target=target))


@app.get("/api/admin/dashboard")
def dashboard(u=ADMIN, db=DB):
    return dict(
        users=[v.public() for v in db.scalars(select(User))],
        **{
            k: [e.public() for e in entries(db, None, k)]
            for k in ["reports", "workflows", "audit", "emergency"]
        },
    )


@app.get("/api/admin/users")
def users(u=ADMIN, db=DB):
    return dashboard(u, db)["users"]


@app.get("/api/admin/reports")
def review_list(u=AUTH, db=DB):
    if u.role not in ("admin", "reviewer"):
        raise HTTPException(403)
    return [e.public() for e in entries(db, None, "reports")]


@app.get("/api/admin/audit-logs")
def audits(u=ADMIN, db=DB):
    return dashboard(u, db)["audit"]


@app.get("/api/admin/agent-logs")
def logs(u=ADMIN, db=DB):
    return dashboard(u, db)["workflows"]


@app.get("/api/admin/approvals")
def approvals(u=ADMIN, db=DB):
    return [e for e in logs(u, db) if e["data"]["status"] == "Pending review"]


class Role(BaseModel):
    role: Literal["admin", "operator", "reviewer", "citizen"]


@app.patch("/api/admin/users/{id}/role")
def authorize(id: int, p: Role, u=ADMIN, db=DB):
    v = db.get(User, id)
    if not v or v == u:
        raise HTTPException(400, "Cannot modify this user")
    v.role = p.role
    audit(db, u, p.role, id)
    db.commit()
    return v.public()


class Status(BaseModel):
    status: Literal[
        "Verified", "Rejected", "Assigned", "In progress", "Resolved", "Closed"
    ]


def status_update(kind, id, p, u, db):
    e = item(db, None, kind, id)
    if e.data["status"] == "Withdrawn":
        raise HTTPException(409)
    e.data = {**e.data, "status": p.status}
    audit(db, u, p.status, id)
    notify(db, db.get(User, e.owner), f"DEMO {kind} #{id} · {p.status}")
    db.commit()
    return e.public()


@app.patch("/api/reports/{id}/status")
@app.post("/api/reports/{id}/verify")
def verify(id: int, p: Status, u=AUTH, db=DB):
    if u.role not in ("admin", "reviewer"):
        raise HTTPException(403)
    return status_update("reports", id, p, u, db)


@app.patch("/api/admin/emergency/{id}")
def operator(id: int, p: Status, u=AUTH, db=DB):
    if u.role not in ("admin", "operator"):
        raise HTTPException(403)
    return status_update("emergency", id, p, u, db)


@app.get("/api/operator/requests")
def requests(u=AUTH, db=DB):
    if u.role not in ("admin", "operator"):
        raise HTTPException(403)
    return [e.public() for e in entries(db, None, "emergency")]


@app.post("/api/workflows/{id}/cancel")
@app.post("/api/workflows/{id}/approve")
@app.post("/api/workflows/{id}/reject")
def decide(id: int, req: Request, u=AUTH, db=DB):
    decision = req.url.path.split("/")[-1]
    if decision != "cancel" and u.role != "admin":
        raise HTTPException(403)
    e = item(db, None if u.role == "admin" else u, "workflows", id)
    if e.data["status"] != "Pending review":
        raise HTTPException(409, "Only pending reviews can change")
    e.data = {
        **e.data,
        "status": {"cancel": "Cancelled", "approve": "Approved", "reject": "Rejected"}[
            decision
        ],
    }
    audit(db, u, decision, id)
    db.commit()
    return e.public()


@app.post("/api/admin/alerts")
def alert(p: Note, u=ADMIN, db=DB):
    for person in db.scalars(select(User)):
        notify(db, person, "DEMO ALERT · " + p.message)
    audit(db, u, "Publish demo alert", 0)
    db.commit()
    return {"ok": True}


class Resource(Choice):
    capacity: int = Field(ge=0, le=5000)
    open: bool


@app.patch("/api/admin/resources/{id}")
def resource(id: int, p: Resource, u=ADMIN, db=DB):
    if id not in [0, 2, 4, 6, 8]:
        raise HTTPException(404)
    record(db, u, "resource", dict(**p.model_dump(), resource=id))
    audit(db, u, "Resource edited", id)
    db.commit()
    return {"ok": True}


@app.post("/api/simulation/experimental")
def ml(p: Simulation):
    from .train import predict, path

    if not path.exists():
        raise HTTPException(503, "Train optional model with python -m app.train")
    return {"synthetic_only": True, "estimate": predict(p.scene())}


class Geo(BaseModel):
    lat: float = Field(ge=-90, le=90)
    lon: float = Field(ge=-180, le=180)


@app.post("/api/nearest")
def nearest(p: Geo):
    import math

    def distance(c):
        return (p.lat - c["lat"]) ** 2 + (
            (p.lon - c["lon"]) * math.cos(math.radians(p.lat))
        ) ** 2

    c = min(CITIES, key=distance)
    if distance(c) > 2:
        raise HTTPException(422, "No Indian town nearby")
    return c


dist = Path(__file__).parents[2] / "frontend/dist"
if dist.exists():
    app.mount("/assets", StaticFiles(directory=dist / "assets"), name="assets")

    @app.get("/{path:path}", include_in_schema=False)
    def spa(path: str):
        if path == "api" or path.startswith("api/"):
            raise HTTPException(404)
        return FileResponse(dist / "index.html")
