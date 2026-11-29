"""Unit tests for readiness scoring, study streaks, and week completion."""

from __future__ import annotations

from datetime import UTC, date, datetime, timedelta

from app.models import Event, Task, UserSkill
from app.services.scoring import compute_streak, readiness_score, week_completion


def test_readiness_score_confidence_weights() -> None:
    role = {
        "skills": [
            {"skill_id": "python", "weight": 4},
            {"skill_id": "sql", "weight": 2},
        ]
    }
    skills = [
        UserSkill(user_id="u1", skill_id="python", level=3, confidence="proven"),
        UserSkill(user_id="u1", skill_id="sql", level=3, confidence="claimed"),
    ]
    # (4 * 1.0 * 1.0 + 2 * 1.0 * 0.4) / 6 = 4.8 / 6 = 80.0
    assert readiness_score(skills, role) == 80.0

    quizzed = [
        UserSkill(user_id="u1", skill_id="python", level=3, confidence="quizzed"),
        UserSkill(user_id="u1", skill_id="sql", level=0, confidence="claimed"),
    ]
    # (4 * 1.0 * 0.8 + 0) / 6 = 3.2 / 6 = 53.3
    assert readiness_score(quizzed, role) == 53.3
    assert readiness_score([], {"skills": []}) == 0.0


def test_compute_streak_consecutive_days() -> None:
    today = date(2026, 5, 10)
    base = datetime(2026, 5, 10, 12, 0, tzinfo=UTC)
    events = [
        Event(user_id="u1", name="task_done", ts=base),
        Event(user_id="u1", name="task_done", ts=base - timedelta(days=1)),
        Event(user_id="u1", name="task_done", ts=base - timedelta(days=2)),
        Event(user_id="u1", name="task_done", ts=base - timedelta(days=4)),
    ]
    assert compute_streak(events, today=today) == 3
    assert compute_streak([], today=today) == 0


def test_week_completion() -> None:
    tasks = [
        Task(week_plan_id="w1", title="T1", status="done"),
        Task(week_plan_id="w1", title="T2", status="done"),
        Task(week_plan_id="w1", title="T3", status="todo"),
    ]
    assert week_completion(tasks) == 66.7
    assert week_completion([]) == 0.0
