"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Button,
  Checkbox,
  DataTable,
  EmptyState,
  Input,
  LoadingBlock,
  Meter,
  Modal,
  Panel,
  Select,
  Stepper,
  Tag,
  TaskItem,
  Textarea,
  WeekTimeline,
  type DataColumn,
  type WeekCellItem,
} from "@/components/ui";
import { useToastStore } from "@/lib/stores/toast-store";

interface SampleRow {
  skill: string;
  required: string;
  current: string;
  status: "claimed" | "quizzed" | "proven";
}

const ROWS: SampleRow[] = [
  { skill: "Python", required: "3", current: "3", status: "proven" },
  { skill: "SQL", required: "2", current: "2", status: "quizzed" },
  { skill: "Docker", required: "2", current: "1", status: "claimed" },
];

const COLUMNS: DataColumn<SampleRow>[] = [
  { key: "skill", header: "SKILL", render: (r) => r.skill },
  { key: "req", header: "REQUIRED", render: (r) => r.required },
  { key: "cur", header: "CURRENT", render: (r) => r.current },
  {
    key: "status",
    header: "EVIDENCE",
    render: (r) => <Tag variant={r.status} />,
  },
];

const WEEKS: WeekCellItem[] = [
  { weekNo: 1, status: "done" },
  { weekNo: 2, status: "done" },
  { weekNo: 3, status: "missed" },
  { weekNo: 4, status: "current" },
  { weekNo: 5, status: "upcoming" },
  { weekNo: 6, status: "upcoming" },
];

export default function StyleguidePage() {
  const [checkedA, setCheckedA] = useState(true);
  const [checkedB, setCheckedB] = useState(false);
  const [taskDone, setTaskDone] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [step, setStep] = useState(2);
  const pushToast = useToastStore((s) => s.push);

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="border-b-2 border-ink bg-surface px-4 sm:px-6 py-4 flex items-center justify-between">
        <span className="font-mono text-sm font-bold uppercase tracking-wider">
          SKILLSHERPA STYLEGUIDE
        </span>
        <Link
          href="/"
          className="border-2 border-ink bg-paper px-3 py-1 font-mono text-xs font-bold uppercase hover:bg-ink hover:text-paper"
        >
          Back home
        </Link>
      </header>

      <main className="mx-auto max-w-5xl p-4 sm:p-6 space-y-6">
        <Panel title="BUTTONS">
          <div className="flex flex-wrap gap-3">
            <Button variant="primary">Primary action</Button>
            <Button variant="secondary">Secondary action</Button>
            <Button variant="danger">Delete item</Button>
            <Button variant="primary" disabled>
              Disabled primary
            </Button>
            <Button variant="secondary" disabled>
              Disabled secondary
            </Button>
          </div>
        </Panel>

        <Panel title="INPUTS, SELECT, AND TEXTAREA">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="TARGET EMAIL"
              placeholder="aarav@demo.com"
              hint="Use your university or work email"
            />
            <Input
              label="INVALID FIELD"
              defaultValue="bad-input"
              error="Value does not match format"
            />
            <Select
              label="EDUCATION LEVEL"
              options={[
                { value: "btech", label: "B.Tech / B.E." },
                { value: "msc", label: "M.Sc" },
              ]}
            />
            <Textarea
              label="INTERVIEW RESPONSE"
              placeholder="Write your technical answer"
              error="Minimum 20 characters required"
            />
          </div>
        </Panel>

        <Panel title="CHECKBOXES AND TAGS">
          <div className="flex flex-wrap items-center gap-6">
            <Checkbox
              checked={checkedA}
              onChange={setCheckedA}
              label="Checked option"
            />
            <Checkbox
              checked={checkedB}
              onChange={setCheckedB}
              label="Unchecked option"
            />
            <Checkbox
              checked={false}
              onChange={() => {}}
              disabled
              label="Disabled option"
            />
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Tag variant="claimed" />
            <Tag variant="quizzed" />
            <Tag variant="proven" />
            <Tag variant="ok" />
            <Tag variant="warn" />
            <Tag variant="bad" />
          </div>
        </Panel>

        <Panel title="METERS">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Meter label="BASELINE" value={0} tone="ink" />
            <Meter label="READINESS" value={62} tone="accent" />
            <Meter label="COMPLETE" value={100} tone="ok" />
          </div>
        </Panel>

        <Panel title="STEPPER AND WEEK TIMELINE">
          <div className="space-y-4">
            <Stepper currentStep={step} onStepClick={setStep} />
            <WeekTimeline weeks={WEEKS} selectedWeek={4} />
          </div>
        </Panel>

        <Panel title="TASK ITEM">
          <div className="space-y-3">
            <TaskItem
              id="sg-1"
              title="Implement parameterized SQL repository methods"
              minutes={35}
              done={taskDone}
              onToggle={setTaskDone}
              acceptance={[
                "All queries use bound parameters",
                "Unit test passes on empty table",
              ]}
            />
            <TaskItem
              id="sg-2"
              title="Write pytest fixture for FastAPI test client"
              minutes={25}
              done
              onToggle={() => {}}
            />
          </div>
        </Panel>

        <Panel title="DATA TABLE">
          <DataTable
            columns={COLUMNS}
            rows={ROWS}
            rowKey={(r) => r.skill}
          />
        </Panel>

        <Panel title="MODAL, TOASTS, LOADING, AND EMPTY STATE">
          <div className="flex flex-wrap gap-3 mb-4">
            <Button variant="primary" onClick={() => setModalOpen(true)}>
              Open modal
            </Button>
            <Button
              variant="secondary"
              onClick={() => pushToast("SAVED", "Changes written to database")}
            >
              Trigger SAVED toast
            </Button>
            <Button
              variant="secondary"
              onClick={() => pushToast("ERROR", "Request failed validation")}
            >
              Trigger ERROR toast
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <LoadingBlock label="GENERATING ROADMAP WEEKS..." />
            <EmptyState
              title="NO PROJECTS"
              message="Select a career path first to load portfolio deliverables."
              actionLabel="Choose path"
              actionHref="/careers"
            />
          </div>
        </Panel>
      </main>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="BEFORE / AFTER PLAN DIFF"
        footer={
          <Button variant="primary" size="sm" onClick={() => setModalOpen(false)}>
            Close diff
          </Button>
        }
      >
        <p className="text-sm text-ink">
          Flat modal surface with 2px solid border and solid tint overlay.
        </p>
      </Modal>
    </div>
  );
}
