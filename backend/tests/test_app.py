import os, tempfile

os.environ["DATABASE_URL"] = "sqlite:///" + tempfile.mktemp(suffix=".db")
os.environ.pop("OPENAI_API_KEY", None)
os.environ["SECURE_COOKIE"] = "0"
from app.main import app
from app.db import Session,User,select
from app.engine import *
from app.agents import execute, flows
from fastapi.testclient import TestClient
from PIL import Image
from io import BytesIO
import pytest


@pytest.mark.parametrize("i", range(1, 16))
def test_agent(i):
    result = execute(scene(), agent=i, message="flood health")
    assert not result["errors"] and result["logs"][0]["id"] == i


@pytest.mark.parametrize("flow", flows)
def test_multi(flow):
    assert [v["id"] for v in execute(scene(), flow=flow)["logs"]] == flows[flow]


def test_risk():
    assert len({c["state"] for c in CITIES}) == 36
    assert scene(1, 4)["risk"]["score"] > scene(1, 0)["risk"]["score"]
    assert 4 not in route(scene(1, 10))["path"]
    assert not route(scene(1, 10), 4, 0)["path"]


def test_services():
    c = TestClient(app)
    anon = TestClient(app)
    assert c.get("/api/health").json()["ok"]
    assert c.get("/api/weather?city=2").json()["city"]["name"] == "Bengaluru"
    assert (
        c.post("/api/simulation/run", json={"params": {"rain": -1}}).status_code == 422
    )
    creds = {"email": "dev@example.org", "password": "Testing1234"}
    assert c.post("/api/auth/register", json=creds).status_code == 200
    assert c.get("/api/admin/dashboard").status_code == 403
    assert (
        c.patch("/api/profile", json={"household": 4}).json()["profile"]["household"]
        == 4
    )
    assert c.post("/api/profile/locations", json={"city": 3}).json()[0]["id"] == 3
    assert c.post("/api/simulation/run", json={"save": True}).status_code == 200
    assert c.get("/api/simulation/history").json()
    assert c.post("/api/workflows/run", json={"flow": "Forecast"}).json()["logs"]
    assert c.post("/api/chat", json={"message": "medical help"}).status_code == 200
    pic = BytesIO()
    Image.new("RGB", (30, 30)).save(pic, "PNG")
    r = c.post(
        "/api/reports",
        data=dict(title="Street", description="Flooded road", category="Road"),
        files={"image": ("photo.png", pic.getvalue())},
    )
    assert r.status_code == 200, r.text
    id = r.json()["id"]
    assert not r.json()["data"]["review"]["errors"]
    assert anon.get(f"/api/reports/{id}/image").status_code == 401
    assert c.get("/api/notifications/unread-count").json() > 0
    assert (
        c.post(
            "/api/emergency/request", json={"message": "Training", "confirm": True}
        ).status_code
        == 200
    )
    with Session() as db:
        db.scalar(select(User)).role = "admin"
        db.commit()
    assert c.get("/api/admin/dashboard").status_code == 200
    assert (
        c.patch(f"/api/reports/{id}/status", json={"status": "Verified"}).status_code
        == 200
    )
    assert c.get("/api/map/incidents").json()
    assert c.post("/api/auth/logout").status_code == 200
    assert c.get("/api/profile").status_code == 401
    assert (
        c.post("/api/auth/login", json={**creds, "password": "Incorrect!"}).status_code
        == 401
    )
    assert c.post("/api/auth/login", json=creds).status_code == 200


def test_provider_failure(monkeypatch):
    import httpx
    from app.knowledge import astra

    monkeypatch.setenv("OPENAI_API_KEY", "test-only")

    def unavailable(*args, **kwargs):
        raise httpx.ConnectError("offline")

    monkeypatch.setattr(httpx, "post", unavailable)
    r = execute(scene(), message="heavy rainfall", consent=True)
    assert r["mode"].startswith("Local") and r["logs"][1]["name"] == "Weather"


def test_model_tool_contract(monkeypatch):
    import httpx

    monkeypatch.setenv("OPENAI_API_KEY", "test-only")

    def respond(*args, **kwargs):
        payload = kwargs["json"]
        assert payload["model"] == "gpt-6.3-astra" and not payload["store"]
        output = (
            [
                {
                    "type": "function_call",
                    "name": "select_demo_workflow",
                    "arguments": '{"workflow":"Recovery"}',
                }
            ]
            if "tools" in payload
            else [{"content": [{"type": "output_text", "text": "mock response"}]}]
        )
        return httpx.Response(
            200, json={"output": output}, request=httpx.Request("POST", args[0])
        )

    monkeypatch.setattr(httpx, "post", respond)
    r = execute(scene(), message="inspect", consent=True)
    assert r["answer"] == "mock response" and r["logs"][0]["id"] == 6


def test_account_isolation():
    a, b = TestClient(app), TestClient(app)
    for c, n in [(a, "a"), (b, "b")]:
        assert (
            c.post(
                "/api/auth/register",
                json=dict(email=n + "@example.org", password="exampleonly"),
            ).status_code
            == 200
        )
        assert c.patch("/api/profile", json={"role": "admin"}).status_code == 422
    e = a.post("/api/chat", json={"message": "kit"}).json()["id"]
    assert b.get(f"/api/chat/conversations/{e}").status_code == 404
    assert (
        a.post(
            "/api/chat", headers={"Origin": "https://wrong.example"}, json={}
        ).status_code
        == 403
    )
    assert (
        a.request(
            "DELETE", "/api/profile", json={"password": "exampleonly"}
        ).status_code
        == 200
    )
    assert a.get("/api/profile").status_code == 401


def test_spa():
    c = TestClient(app)
    assert c.get("/api/no-such-route").status_code == 404
    assert c.get("/openapi.json").status_code == 200
    if Path("../frontend/dist").is_dir():
        assert c.get("/agents").headers["content-type"].startswith("text/html")
