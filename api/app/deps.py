"""FastAPI dependencies: auth, DB session, rate limiting."""

from __future__ import annotations

from typing import Annotated

import jwt
from fastapi import Cookie, Depends, HTTPException, status
from sqlmodel import Session, select

from app.config import get_settings
from app.db import get_session
from app.models import User

_settings = get_settings()


def get_current_user(
    session: Annotated[Session, Depends(get_session)],
    session_token: Annotated[str | None, Cookie()] = None,
) -> User:
    """Decode JWT from httpOnly cookie and return the User row."""
    if not session_token:
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Not authenticated")
    try:
        payload = jwt.decode(
            session_token,
            _settings.SECRET_KEY,
            algorithms=[_settings.JWT_ALGORITHM],
        )
        user_id: str = payload["sub"]
    except (jwt.ExpiredSignatureError, jwt.InvalidTokenError, KeyError) as exc:
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Invalid token") from exc

    user = session.exec(select(User).where(User.id == user_id)).first()
    if user is None:
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "User not found")
    return user


# Convenience type aliases
CurrentUser = Annotated[User, Depends(get_current_user)]
DbSession = Annotated[Session, Depends(get_session)]
