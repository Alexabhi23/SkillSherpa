"""Load and cache static JSON catalogs (roles, resources, projects)."""

from __future__ import annotations

import json
from functools import lru_cache
from pathlib import Path
from typing import Any

DATA_DIR = Path(__file__).resolve().parents[2] / "data"


@lru_cache(maxsize=1)
def load_roles() -> list[dict[str, Any]]:
    """Load all career role definitions from roles.json."""
    path = DATA_DIR / "roles.json"
    return json.loads(path.read_text(encoding="utf-8"))


@lru_cache(maxsize=1)
def load_resources() -> list[dict[str, Any]]:
    """Load curated free learning resources from resources.json."""
    path = DATA_DIR / "resources.json"
    return json.loads(path.read_text(encoding="utf-8"))


@lru_cache(maxsize=1)
def load_projects() -> list[dict[str, Any]]:
    """Load portfolio project definitions from projects.json."""
    path = DATA_DIR / "projects.json"
    return json.loads(path.read_text(encoding="utf-8"))


@lru_cache(maxsize=1)
def skill_lookup() -> dict[str, dict[str, Any]]:
    """Map every known skill_id to its metadata from roles.json."""
    lookup: dict[str, dict[str, Any]] = {}
    for role in load_roles():
        for skill in role.get("skills", []):
            sid = skill["skill_id"]
            if sid not in lookup:
                lookup[sid] = dict(skill)
    return lookup


def all_skill_ids() -> set[str]:
    """Return the set of all valid skill IDs across all roles."""
    return set(skill_lookup().keys())


def resources_for_skill(skill_id: str) -> list[dict[str, Any]]:
    """Return all curated resources matching a skill_id."""
    return [r for r in load_resources() if r.get("skill_id") == skill_id]
