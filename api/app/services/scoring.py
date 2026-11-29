"""Readiness scoring, study streak calculation, and week completion."""

from __future__ import annotations

from datetime import UTC, date, datetime, timedelta
from typing import Any

from app.models import Event, Task, UserSkill

CONF: dict[str, float] = {
    "claimed": 0.4,
    "quizzed": 0.8,
    "proven": 1.0,
}


def readiness_score(user_skills: list[UserSkill], role: dict[str, Any]) -> float:
    """Compute weighted role readiness (0-100) accounting for skill confidence."""
    role_skills = role.get("skills", [])
    total_weight = sum(int(sk.get("weight", 1)) for sk in role_skills)
    if total_weight <= 0:
        return 0.0

    skill_map = {us.skill_id: us for us in user_skills}
    weighted_sum = 0.0
    for sk in role_skills:
        w = int(sk.get("weight", 1))
        us = skill_map.get(sk["skill_id"])
        if us is None:
            continue
        lvl = max(0, min(int(us.level), 3))
        conf_mult = CONF.get(us.confidence, 0.4)
        weighted_sum += w * (lvl / 3.0) * conf_mult

    return round(100.0 * weighted_sum / total_weight, 1)


def compute_streak(events: list[Event], today: date | None = None) -> int:
    """Count consecutive UTC days of activity ending today or yesterday."""
    if not events:
        return 0
    active_days: set[date] = set()
    for ev in events:
        ts = ev.ts
        if ts.tzinfo is not None:
            ts = ts.astimezone(UTC)
        active_days.add(ts.date())

    ref = today or datetime.now(UTC).date()
    if ref not in active_days:
        ref = ref - timedelta(days=1)
        if ref not in active_days:
            return 0

    streak = 0
    cursor = ref
    while cursor in active_days:
        streak += 1
        cursor -= timedelta(days=1)
    return streak


def week_completion(tasks: list[Task]) -> float:
    """Return percentage (0-100) of tasks marked done in a week."""
    if not tasks:
        return 0.0
    done = sum(1 for t in tasks if t.status == "done")
    return round((done / len(tasks)) * 100.0, 1)
