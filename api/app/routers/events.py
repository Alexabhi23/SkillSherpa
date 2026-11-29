"""Events router – record product analytics events."""

from __future__ import annotations

import json

from fastapi import APIRouter

from app.deps import CurrentUser, DbSession
from app.models import Event
from app.schemas import EventCreate

router = APIRouter()


@router.post("", status_code=201)
@router.post("/", status_code=201, include_in_schema=False)
def record_event(
    body: EventCreate,
    user: CurrentUser,
    session: DbSession,
) -> dict[str, str]:
    ev = Event(
        user_id=user.id,
        name=body.name.strip()[:80],
        props=json.dumps(body.props or {}),
    )
    session.add(ev)
    session.commit()
    session.refresh(ev)
    return {"status": "ok", "id": ev.id}
