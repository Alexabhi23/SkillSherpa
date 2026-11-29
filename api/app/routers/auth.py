"""Auth router – signup, login, logout, me, demo."""

from __future__ import annotations

import json
from datetime import UTC, datetime, timedelta

import jwt
from argon2 import PasswordHasher
from argon2.exceptions import VerifyMismatchError
from fastapi import APIRouter, HTTPException, Response, status
from sqlmodel import select

from app.config import get_settings
from app.deps import CurrentUser, DbSession
from app.models import Event, Profile, User
from app.schemas import AuthResponse, LoginRequest, SignupRequest, UserResponse

router = APIRouter()
_ph = PasswordHasher()
_settings = get_settings()


def _make_token(user_id: str) -> str:
    exp = datetime.now(UTC) + timedelta(minutes=_settings.JWT_EXPIRE_MINUTES)
    return jwt.encode(
        {"sub": user_id, "exp": exp},
        _settings.SECRET_KEY,
        algorithm=_settings.JWT_ALGORITHM,
    )


def _set_cookie(response: Response, token: str) -> None:
    response.set_cookie(
        key="session_token",
        value=token,
        httponly=True,
        secure=_settings.COOKIE_SECURE,
        samesite=_settings.COOKIE_SAMESITE,  # type: ignore[arg-type]
        max_age=_settings.JWT_EXPIRE_MINUTES * 60,
    )


@router.post("/signup", response_model=AuthResponse, status_code=201)
def signup(body: SignupRequest, response: Response, session: DbSession) -> AuthResponse:
    existing = session.exec(select(User).where(User.email == body.email)).first()
    if existing:
        raise HTTPException(status.HTTP_409_CONFLICT, "Email already registered")
    hashed = _ph.hash(body.password)
    user = User(email=body.email, password_hash=hashed)
    session.add(user)
    session.flush()
    session.add(Profile(user_id=user.id))
    session.add(Event(user_id=user.id, name="signup", props=json.dumps({})))
    session.commit()
    session.refresh(user)
    _set_cookie(response, _make_token(user.id))
    return AuthResponse(user=UserResponse(id=user.id, email=user.email, created_at=user.created_at))


@router.post("/login", response_model=AuthResponse)
def login(body: LoginRequest, response: Response, session: DbSession) -> AuthResponse:
    user = session.exec(select(User).where(User.email == body.email)).first()
    if not user:
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Invalid credentials")
    try:
        _ph.verify(user.password_hash, body.password)
    except VerifyMismatchError as exc:
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Invalid credentials") from exc
    session.add(Event(user_id=user.id, name="login", props=json.dumps({})))
    session.commit()
    _set_cookie(response, _make_token(user.id))
    return AuthResponse(user=UserResponse(id=user.id, email=user.email, created_at=user.created_at))


@router.post("/logout")
def logout(response: Response) -> dict[str, str]:
    response.delete_cookie(
        "session_token",
        httponly=True,
        secure=_settings.COOKIE_SECURE,
        samesite=_settings.COOKIE_SAMESITE,  # type: ignore[arg-type]
    )
    return {"message": "logged out"}


@router.get("/me", response_model=UserResponse)
def me(user: CurrentUser) -> UserResponse:
    return UserResponse(id=user.id, email=user.email, created_at=user.created_at)
