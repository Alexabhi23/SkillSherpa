"""Zero-guilt roadmap replanning service."""

from __future__ import annotations

from typing import Any

from app.models import Profile, Roadmap, Task, UserSkill, WeekPlan
from app.services.matching import compute_gaps
from app.services.scheduler import _trim_to_budget, schedule


def replan(
    roadmap: Roadmap,
    user_skills: list[UserSkill],
    completed_tasks: list[Task],
    profile: Profile,
    role: dict[str, Any],
    unfinished_tasks: list[Task] | None = None,
    week_plans: list[WeekPlan] | None = None,
) -> dict[str, Any]:
    """Carry over unfinished tasks, recompute remaining budget, and re-schedule."""
    hpw = max(1, int(profile.hours_per_week or 10))
    target_weeks = max(1, int(profile.target_weeks or 12))

    # Determine how many weeks are already fully completed or elapsed.
    completed_ids = {t.id for t in completed_tasks}
    unfinished = list(unfinished_tasks or [])
    completed_week_count = 0
    if week_plans:
        unfinished_wp_ids = {t.week_plan_id for t in unfinished}
        for wp in week_plans:
            if wp.id not in unfinished_wp_ids:
                completed_week_count += 1

    remaining_weeks = max(1, target_weeks - completed_week_count)
    gaps = compute_gaps(role, user_skills)

    # Credit completed task hours against earliest matching gaps so remaining budget is accurate.
    completed_hours = round(sum(t.minutes for t in completed_tasks) / 60.0, 1)
    credit_left = completed_hours
    adjusted_gaps = []
    for g in gaps:
        if credit_left <= 0:
            adjusted_gaps.append(g)
            continue
        deduct = min(g.est_hours, credit_left)
        credit_left = round(credit_left - deduct, 1)
        leftover = round(g.est_hours - deduct, 1)
        if leftover > 0.5:
            adjusted_gaps.append(g.model_copy(update={"est_hours": leftover}))

    total_budget = float(hpw * remaining_weeks)
    _, dropped_skills = _trim_to_budget(adjusted_gaps, total_budget)
    new_weeks = schedule(adjusted_gaps, hpw, remaining_weeks, role.get("skills", []))

    # Pack unfinished tasks into the front of the replanned schedule within weekly minute budgets.
    carried_bins: dict[int, list[dict[str, Any]]] = {w["week_no"]: [] for w in new_weeks}
    if unfinished:
        if not new_weeks:
            new_weeks = [
                {"week_no": 1, "skills": [], "hours_budget": float(hpw), "hours_allocated": 0.0}
            ]
            carried_bins[1] = []
        max_mins = hpw * 60
        w_idx = 0
        used_mins = 0
        for task in unfinished:
            while w_idx < len(new_weeks) and used_mins + task.minutes > max_mins:
                w_idx += 1
                used_mins = 0
            if w_idx >= len(new_weeks):
                if len(new_weeks) < remaining_weeks:
                    next_no = new_weeks[-1]["week_no"] + 1
                    new_weeks.append(
                        {
                            "week_no": next_no,
                            "skills": [],
                            "hours_budget": float(hpw),
                            "hours_allocated": 0.0,
                        }
                    )
                    carried_bins[next_no] = []
                    used_mins = 0
                else:
                    w_idx = len(new_weeks) - 1
            w_no = new_weeks[w_idx]["week_no"]
            carried_bins[w_no].append(
                {
                    "id": task.id,
                    "title": task.title,
                    "minutes": task.minutes,
                    "acceptance": task.acceptance,
                    "resource_id": task.resource_id,
                }
            )
            used_mins += task.minutes

    for w in new_weeks:
        w["carried_tasks"] = carried_bins.get(w["week_no"], [])

    before = {
        "roadmap_id": roadmap.id,
        "version": roadmap.version,
        "completed_tasks": len(completed_ids),
        "unfinished_tasks": len(unfinished),
        "hours_per_week": hpw,
    }
    after = {
        "remaining_weeks": remaining_weeks,
        "planned_weeks": len(new_weeks),
        "hours_per_week": hpw,
        "weeks": [
            {
                "week_no": w["week_no"],
                "skills": [s.skill_id for s in w["skills"]],
                "carried_tasks": [t["title"] for t in w["carried_tasks"]],
                "hours_budget": w["hours_budget"],
            }
            for w in new_weeks
        ],
    }

    return {
        "before": before,
        "after": after,
        "weeks": new_weeks,
        "carried_over_count": len(unfinished),
        "dropped_skills": dropped_skills,
        "remaining_weeks": remaining_weeks,
    }
