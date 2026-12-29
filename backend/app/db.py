import os, secrets, time, hashlib
from sqlalchemy import (
    create_engine,
    Column,
    Integer,
    String,
    Text,
    JSON,
    ForeignKey,
    Float,
    select,
)
from sqlalchemy.orm import DeclarativeBase, sessionmaker
from fastapi import Depends, HTTPException, Request
from argon2 import PasswordHasher

url = (
    os.getenv("DATABASE_URL", "sqlite:///wew.db")
    .replace("postgres://", "postgresql://")
    .replace("postgresql://", "postgresql+psycopg://")
)
engine = create_engine(url, pool_pre_ping=True)
Session = sessionmaker(engine, expire_on_commit=False)
hasher = PasswordHasher()


class Base(DeclarativeBase):
    pass


class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True)
    email = Column(String(255), unique=True, nullable=False)
    password = Column(Text, nullable=False)
    role = Column(String(24), default="citizen")
    profile = Column(JSON, default=dict)

    def public(self):
        return dict(id=self.id, email=self.email, role=self.role, profile=self.profile)


class Login(Base):
    __tablename__ = "sessions"
    digest = Column(String(64), primary_key=True)
    owner = Column(Integer, ForeignKey("users.id"))
    expiry = Column(Float)


class Entry(Base):
    __tablename__ = "entries"
    id = Column(Integer, primary_key=True)
    kind = Column(String(32), index=True)
    owner = Column(Integer, ForeignKey("users.id"), index=True)
    created = Column(Float, default=time.time)
    data = Column(JSON)
    image = Column(Text)

    def public(self):
        return dict(
            id=self.id, created=self.created, data=self.data, has_image=bool(self.image)
        )


def database():
    with Session() as db:
        yield db


DB = Depends(database)


def digest(value):
    return hashlib.sha256(value.encode()).hexdigest()


def login(user, db, res):
    token = secrets.token_urlsafe(40)
    db.add(Login(owner=user.id, digest=digest(token), expiry=time.time() + 86400 * 7))
    db.commit()
    res.set_cookie(
        "wew",
        token,
        max_age=604800,
        httponly=True,
        samesite="lax",
        secure=os.getenv("SECURE_COOKIE") == "1",
    )
    return user.public()


def current(req: Request, db=DB):
    row = db.get(Login, digest(req.cookies.get("wew", "")))
    if row and row.expiry > time.time():
        return db.get(User, row.owner)


def required(user=Depends(current)):
    if not user:
        raise HTTPException(401, "Please sign in")
    return user


def admin(user=Depends(required)):
    if user.role != "admin":
        raise HTTPException(403, "Administrator required")
    return user


def record(db, user, kind, data, image=None):
    e = Entry(owner=user.id, kind=kind, data=data, image=image)
    db.add(e)
    db.flush()
    return e


def entries(db, user, kind):
    q = select(Entry).where(Entry.kind == kind).order_by(Entry.id.desc())
    if user:
        q = q.where(Entry.owner == user.id)
    return db.scalars(q.limit(200)).all()


def item(db, user, kind, id):
    e = db.get(Entry, id)
    if not e or e.kind != kind or (user and user.id != e.owner):
        raise HTTPException(404, "Record unavailable")
    return e


if __name__ == "__main__":
    from getpass import getpass

    Base.metadata.create_all(engine)
    email = input("Admin email: ").strip().lower()
    pw = getpass("New password (12+ chars): ")
    if len(pw) < 12 or "@" not in email:
        raise SystemExit("Invalid account")
    with Session() as db:
        db.add(User(email=email, password=hasher.hash(pw), role="admin"))
        db.commit()
