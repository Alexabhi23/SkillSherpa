import Link from "next/link";
import { LandingActions } from "@/components/landing-actions";
import { DataTable, type DataColumn } from "@/components/ui/data-table";
import { Tag } from "@/components/ui/tag";

interface LoopStep {
  step: number;
  stage: string;
  action: string;
  output: string;
}

interface SampleTask {
  week: string;
  task: string;
  minutes: string;
  evidence: string;
}

const LOOP_STEPS: LoopStep[] = [
  {
    step: 1,
    stage: "PROFILE",
    action: "Enter degree, weekly hours, and target weeks.",
    output: "Weekly hour budget",
  },
  {
    step: 2,
    stage: "CLAIMS",
    action: "Rate current skills from 0 to 3.",
    output: "CLAIMED baseline",
  },
  {
    step: 3,
    stage: "CAREERS",
    action: "Compare matched roles side by side.",
    output: "Active target role",
  },
  {
    step: 4,
    stage: "QUIZ",
    action: "Complete 5-question checks per skill.",
    output: "QUIZZED skill levels",
  },
  {
    step: 5,
    stage: "GAP",
    action: "Inspect missing hours against your budget.",
    output: "Feasible scope",
  },
  {
    step: 6,
    stage: "ROADMAP",
    action: "Execute 20 to 45 minute study tasks.",
    output: "Weekly milestones",
  },
  {
    step: 7,
    stage: "PROOF",
    action: "Ship portfolio projects and answer mock prompts.",
    output: "PROVEN readiness",
  },
];

const SAMPLE_ROADMAP: SampleTask[] = [
  {
    week: "W1",
    task: "Write parameterized SQL joins and window functions",
    minutes: "35 MIN",
    evidence: "3 queries pass test cases",
  },
  {
    week: "W1",
    task: "Build FastAPI CRUD endpoint with Pydantic validation",
    minutes: "40 MIN",
    evidence: "OpenAPI schema returns 201 and 422",
  },
  {
    week: "W2",
    task: "Add pytest integration tests with SQLite fixture",
    minutes: "30 MIN",
    evidence: "All 6 endpoint assertions pass",
  },
  {
    week: "W3",
    task: "Containerize API service and verify health check",
    minutes: "45 MIN",
    evidence: "Docker image builds and serves /api/health",
  },
];

const LOOP_COLUMNS: DataColumn<LoopStep>[] = [
  {
    key: "step",
    header: "#",
    render: (r) => <span className="font-mono font-bold">{r.step}</span>,
  },
  {
    key: "stage",
    header: "STAGE",
    render: (r) => <span className="font-mono font-bold">{r.stage}</span>,
  },
  {
    key: "action",
    header: "WHAT YOU DO",
    render: (r) => r.action,
  },
  {
    key: "output",
    header: "OUTPUT",
    render: (r) => <span className="font-mono text-xs">{r.output}</span>,
  },
];

const SAMPLE_COLUMNS: DataColumn<SampleTask>[] = [
  {
    key: "week",
    header: "WEEK",
    render: (r) => <span className="font-mono font-bold">{r.week}</span>,
  },
  {
    key: "task",
    header: "TASK",
    render: (r) => r.task,
  },
  {
    key: "minutes",
    header: "TIME",
    render: (r) => <span className="font-mono text-xs">{r.minutes}</span>,
  },
  {
    key: "evidence",
    header: "ACCEPTANCE",
    render: (r) => r.evidence,
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="border-b-2 border-ink bg-paper">
        <div className="mx-auto max-w-5xl flex items-center justify-between px-4 sm:px-6 py-4">
          <Link
            href="/"
            className="font-mono text-sm font-bold uppercase tracking-wider"
          >
            SKILLSHERPA
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/styleguide"
              className="font-mono text-xs font-bold uppercase text-muted hover:text-ink"
            >
              STYLEGUIDE
            </Link>
            <Link
              href="/login"
              className="border-2 border-ink bg-paper px-3 py-1.5 font-mono text-xs font-bold uppercase hover:bg-ink hover:text-paper"
            >
              Sign in
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 sm:px-6 py-10 space-y-12">
        <section className="space-y-5 border-b-2 border-ink pb-10">
          <div className="flex flex-wrap items-center gap-2">
            <Tag variant="claimed" />
            <Tag variant="quizzed" />
            <Tag variant="proven" />
          </div>
          <h1 className="text-[40px] font-bold leading-[1.1] tracking-tight text-ink max-w-3xl">
            Measure your skill gaps and follow a feasible weekly career plan.
          </h1>
          <p className="text-base text-muted max-w-2xl">
            Verify what you know with short quizzes, check your hour budget
            before committing, and track concrete tasks through shipped
            projects.
          </p>
          <LandingActions />
        </section>

        <section className="space-y-3">
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
            7-STEP EXECUTION LOOP
          </h2>
          <DataTable
            columns={LOOP_COLUMNS}
            rows={LOOP_STEPS}
            rowKey={(r) => String(r.step)}
          />
        </section>

        <section className="space-y-3">
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
            SAMPLE BACKEND ENGINEER ROADMAP
          </h2>
          <DataTable
            columns={SAMPLE_COLUMNS}
            rows={SAMPLE_ROADMAP}
            rowKey={(r, i) => `${r.week}-${i}`}
          />
        </section>
      </main>
    </div>
  );
}
