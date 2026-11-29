"""Role matching, skill gap computation, and time-budget feasibility checks."""

from __future__ import annotations

import json
from typing import Any

from app.models import Profile, UserSkill
from app.schemas import GapItem


def _parse_interests(raw: str | list[str] | None) -> set[str]:
    if not raw:
        return set()
    if isinstance(raw, list):
        return {str(x).strip().lower() for x in raw if str(x).strip()}
    try:
        parsed = json.loads(raw)
        if isinstance(parsed, list):
            return {str(x).strip().lower() for x in parsed if str(x).strip()}
    except json.JSONDecodeError:
        pass
    return {x.strip().lower() for x in raw.split(",") if x.strip()}


def compute_match(
    profile: Profile,
    role: dict[str, Any],
    user_skills: list[UserSkill],
) -> float:
    """Compute 0-100 match percentage: 0.5*interest + 0.35*skill + 0.15*goal."""
    user_interests = _parse_interests(profile.interests)
    role_interests = {str(i).strip().lower() for i in role.get("interests", [])}
    if user_interests and role_interests:
        overlap_count = len(user_interests & role_interests)
        interest_overlap = min(1.0, overlap_count / len(role_interests)) * 100.0
    else:
        interest_overlap = 0.0

    skill_map = {us.skill_id: us.level for us in user_skills}
    role_skills = role.get("skills", [])
    total_weight = sum(sk.get("weight", 1) for sk in role_skills)
    if total_weight > 0:
        weighted_sum = 0.0
        for sk in role_skills:
            w = sk.get("weight", 1)
            req = max(sk.get("level_required", 1), 1)
            u_lvl = max(0, skill_map.get(sk["skill_id"], 0))
            weighted_sum += w * min(u_lvl / req, 1.0)
        skill_overlap_weighted = (weighted_sum / total_weight) * 100.0
    else:
        skill_overlap_weighted = 0.0

    goal = (profile.goal_role or "").strip().lower()
    role_id = str(role.get("id", "")).strip().lower()
    role_name = str(role.get("name", "")).strip().lower()
    goal_bonus = 100.0 if goal and (goal == role_id or goal == role_name) else 0.0

    score = 0.5 * interest_overlap + 0.35 * skill_overlap_weighted + 0.15 * goal_bonus
    return round(min(100.0, max(0.0, score)), 1)


def compute_gaps(
    role: dict[str, Any],
    user_skills: list[UserSkill],
) -> list[GapItem]:
    """Compute ordered list of skill gaps for a target role."""
    skill_map = {us.skill_id: us.level for us in user_skills}
    gaps: list[GapItem] = []
    for sk in role.get("skills", []):
        sid = sk["skill_id"]
        req = int(sk.get("level_required", 1))
        u_lvl = int(skill_map.get(sid, 0))
        gap_val = max(0, req - u_lvl)
        if gap_val > 0:
            base_hours = float(sk.get("est_hours", 10))
            est_hours = round(base_hours * (gap_val / max(req, 1)), 1)
            gaps.append(
                GapItem(
                    skill_id=sid,
                    name=sk.get("name", sid),
                    weight=int(sk.get("weight", 1)),
                    level_required=req,
                    user_level=u_lvl,
                    gap=gap_val,
                    est_hours=est_hours,
                )
            )
    gaps.sort(key=lambda g: (-g.weight, -g.gap, g.skill_id))
    return gaps


def check_feasibility(
    gaps: list[GapItem],
    hours_per_week: int,
    weeks: int,
) -> tuple[bool, float, float]:
    """Check whether total gap hours fit within hours_per_week * weeks."""
    budget = float(max(0, hours_per_week) * max(0, weeks))
    total_gap = round(sum(g.est_hours for g in gaps), 1)
    return (total_gap <= budget, budget, total_gap)
