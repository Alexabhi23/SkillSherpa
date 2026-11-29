"""Application configuration from environment variables."""

from __future__ import annotations

import os
from functools import lru_cache
from typing import ClassVar


def _normalize_db_url(raw: str) -> str:
    if raw.startswith("postgres://"):
        return raw.replace("postgres://", "postgresql+psycopg://", 1)
    if raw.startswith("postgresql://"):
        return raw.replace("postgresql://", "postgresql+psycopg://", 1)
    return raw


class Settings:
    """Central configuration loaded once from env vars."""

    DATABASE_URL: str = _normalize_db_url(os.getenv("DATABASE_URL", "sqlite:///./skillsherpa.db"))
    SECRET_KEY: str = os.getenv("SECRET_KEY", "change-me-in-production-32-bytes!")
    JWT_ALGORITHM: str = os.getenv("JWT_ALGORITHM", "HS256")
    JWT_EXPIRE_MINUTES: int = int(os.getenv("JWT_EXPIRE_MINUTES", "1440"))
    COOKIE_SECURE: bool = os.getenv("COOKIE_SECURE", "false").lower() == "true"
    COOKIE_SAMESITE: str = os.getenv("COOKIE_SAMESITE", "lax")
    AUTO_SEED_DEMO: bool = os.getenv("AUTO_SEED_DEMO", "true").lower() == "true"
    LLM_PROVIDER: str = os.getenv("LLM_PROVIDER", "mock")
    GEMINI_API_KEY: str = os.getenv("GEMINI_API_KEY", "")
    ANTHROPIC_API_KEY: str = os.getenv("ANTHROPIC_API_KEY", "")
    GROQ_API_KEY: str = os.getenv("GROQ_API_KEY", "")
    CORS_ORIGINS: ClassVar[list[str]] = [
        o.strip()
        for o in os.getenv("CORS_ORIGINS", "http://localhost:3000,http://localhost:5173").split(",")
    ]
    RATE_LIMIT_AI: str = os.getenv("RATE_LIMIT_AI", "20/minute")


@lru_cache(maxsize=1)
def get_settings() -> Settings:
    """Return cached settings singleton."""
    return Settings()
