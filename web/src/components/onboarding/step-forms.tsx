"use client";

import { Button, Checkbox, Input, Panel, Select, Tag } from "@/components/ui";
import {
  EDUCATION_OPTIONS,
  GOAL_ROLE_OPTIONS,
  INTEREST_OPTIONS,
  LEVEL_LABELS,
  SKILL_CATALOG,
} from "@/lib/catalog";

export function StepProfile({
  education,
  branch,
  year,
  busy,
  onEducationChange,
  onBranchChange,
  onYearChange,
  onNext,
}: {
  education: string;
  branch: string;
  year: string;
  busy: boolean;
  onEducationChange: (v: string) => void;
  onBranchChange: (v: string) => void;
  onYearChange: (v: string) => void;
  onNext: () => void;
}) {
  return (
    <Panel title="1 PROFILE">
      <div className="space-y-4 max-w-lg">
        <Select
          label="EDUCATION"
          value={education}
          onChange={(e) => onEducationChange(e.target.value)}
          options={EDUCATION_OPTIONS.map((o) => ({ value: o, label: o }))}
        />
        <Input
          label="BRANCH OR MAJOR"
          value={branch}
          onChange={(e) => onBranchChange(e.target.value)}
          placeholder="Computer Science"
        />
        <Input
          label="YEAR OF STUDY (1-6)"
          type="number"
          min={1}
          max={6}
          value={year}
          onChange={(e) => onYearChange(e.target.value)}
        />
        <div className="flex justify-end">
          <Button onClick={onNext} disabled={busy}>
            Save and continue
          </Button>
        </div>
      </div>
    </Panel>
  );
}

export function StepSkills({
  skillLevels,
  busy,
  onSetLevel,
  onBack,
  onNext,
}: {
  skillLevels: Record<string, number>;
  busy: boolean;
  onSetLevel: (skillId: string, level: number) => void;
  onBack: () => void;
  onNext: () => void;
}) {
  return (
    <Panel title="2 SKILLS" rightSlot={<Tag variant="claimed" />}>
      <p className="text-sm text-muted mb-4">
        Rate your current level from 0 (none) to 3 (strong). Claimed skills can
        be verified later in the quiz.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {SKILL_CATALOG.map((sk) => {
          const lvl = skillLevels[sk.skill_id] ?? 0;
          return (
            <div
              key={sk.skill_id}
              className="border-2 border-ink bg-paper p-3 flex items-center justify-between gap-3"
            >
              <div>
                <p className="text-sm font-semibold text-ink">{sk.name}</p>
                <p className="font-mono text-[11px] uppercase text-muted">
                  {sk.category}
                </p>
              </div>
              <div className="flex items-center gap-1">
                {[0, 1, 2, 3].map((v) => (
                  <button
                    key={v}
                    type="button"
                    title={LEVEL_LABELS[v]}
                    onClick={() => onSetLevel(sk.skill_id, v)}
                    className={[
                      "w-8 h-8 border-2 border-ink font-mono text-xs font-bold cursor-pointer",
                      lvl === v
                        ? "bg-ink text-paper"
                        : "bg-paper text-ink hover:bg-surface",
                    ].join(" ")}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-4 flex justify-between">
        <Button variant="secondary" onClick={onBack}>
          Back
        </Button>
        <Button onClick={onNext} disabled={busy}>
          Save skills
        </Button>
      </div>
    </Panel>
  );
}

export function StepInterests({
  interests,
  busy,
  onToggle,
  onBack,
  onNext,
}: {
  interests: string[];
  busy: boolean;
  onToggle: (item: string, checked: boolean) => void;
  onBack: () => void;
  onNext: () => void;
}) {
  return (
    <Panel title="3 INTERESTS">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {INTEREST_OPTIONS.map((item) => (
          <div key={item} className="border-2 border-ink bg-paper p-3">
            <Checkbox
              id={`interest-${item}`}
              checked={interests.includes(item)}
              onChange={(next) => onToggle(item, next)}
              label={item}
            />
          </div>
        ))}
      </div>
      <div className="mt-4 flex justify-between">
        <Button variant="secondary" onClick={onBack}>
          Back
        </Button>
        <Button onClick={onNext} disabled={busy}>
          Save interests
        </Button>
      </div>
    </Panel>
  );
}

export function StepGoal({
  goalRole,
  hoursPerWeek,
  targetWeeks,
  busy,
  onGoalRoleChange,
  onHoursChange,
  onWeeksChange,
  onBack,
  onFinish,
}: {
  goalRole: string;
  hoursPerWeek: string;
  targetWeeks: string;
  busy: boolean;
  onGoalRoleChange: (v: string) => void;
  onHoursChange: (v: string) => void;
  onWeeksChange: (v: string) => void;
  onBack: () => void;
  onFinish: () => void;
}) {
  return (
    <Panel title="4 GOAL">
      <div className="space-y-4 max-w-lg">
        <Select
          label="TARGET ROLE"
          value={goalRole}
          onChange={(e) => onGoalRoleChange(e.target.value)}
          options={GOAL_ROLE_OPTIONS.map((r) => ({
            value: r.id,
            label: r.label,
          }))}
        />
        <Input
          label="HOURS PER WEEK"
          type="number"
          min={1}
          max={60}
          value={hoursPerWeek}
          onChange={(e) => onHoursChange(e.target.value)}
          hint="Realistic weekly study budget (1-60)"
        />
        <Input
          label="TARGET WEEKS"
          type="number"
          min={4}
          max={24}
          value={targetWeeks}
          onChange={(e) => onWeeksChange(e.target.value)}
          hint="Timeline length in weeks (4-24)"
        />
        <div className="flex justify-between">
          <Button variant="secondary" onClick={onBack}>
            Back
          </Button>
          <Button onClick={onFinish} disabled={busy}>
            Save and view careers
          </Button>
        </div>
      </div>
    </Panel>
  );
}
