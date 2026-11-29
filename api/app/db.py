"""Database engine, session factory, and table initialisation."""

from __future__ import annotations

from sqlmodel import Session, SQLModel, create_engine

from app.config import get_settings

_settings = get_settings()

connect_args: dict = {}
engine_kwargs: dict = {"echo": False}
if _settings.DATABASE_URL.startswith("sqlite"):
    connect_args = {"check_same_thread": False}
else:
    engine_kwargs["pool_pre_ping"] = True

engine = create_engine(
    _settings.DATABASE_URL,
    connect_args=connect_args,
    **engine_kwargs,
)


def init_db() -> None:
    """Create all tables that do not yet exist."""
    import app.models  # noqa: F401 – ensure models are registered

    SQLModel.metadata.create_all(engine)


def get_session():
    """Yield a database session for FastAPI Depends."""
    with Session(engine) as session:
        yield session
