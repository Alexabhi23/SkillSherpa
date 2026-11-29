"""SHA256-keyed AI response cache backed by the ai_cache SQLModel table."""

from __future__ import annotations

import hashlib
import logging

from sqlalchemy.exc import SQLAlchemyError
from sqlmodel import Session, select

from app.db import engine
from app.models import AICache

logger = logging.getLogger(__name__)


def make_cache_key(*parts: str) -> str:
    """Build a deterministic SHA256 hex digest from prompt/schema parts."""
    digest = hashlib.sha256()
    for part in parts:
        digest.update(part.encode("utf-8"))
        digest.update(b"\x1f")
    return digest.hexdigest()


def get_cached(key: str) -> str | None:
    """Fetch cached JSON payload for key, or None on miss/DB unavailability."""
    try:
        with Session(engine) as session:
            row = session.exec(select(AICache).where(AICache.key == key)).first()
            return row.payload if row else None
    except SQLAlchemyError as exc:
        logger.debug("AI cache read skipped: %s", exc)
        return None


def set_cached(key: str, payload: str) -> None:
    """Persist JSON payload under key in ai_cache, ignoring transient DB errors."""
    try:
        with Session(engine) as session:
            existing = session.exec(select(AICache).where(AICache.key == key)).first()
            if existing:
                existing.payload = payload
                session.add(existing)
            else:
                session.add(AICache(key=key, payload=payload))
            session.commit()
    except SQLAlchemyError as exc:
        logger.debug("AI cache write skipped: %s", exc)
