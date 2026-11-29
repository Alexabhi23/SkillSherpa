"use client";

export interface StepItem {
  number: number;
  label: string;
}

export interface StepperProps {
  steps?: StepItem[];
  currentStep: number;
  onStepClick?: (stepNumber: number) => void;
  className?: string;
}

const DEFAULT_STEPS: StepItem[] = [
  { number: 1, label: "PROFILE" },
  { number: 2, label: "SKILLS" },
  { number: 3, label: "INTERESTS" },
  { number: 4, label: "GOAL" },
];

export function Stepper({
  steps = DEFAULT_STEPS,
  currentStep,
  onStepClick,
  className = "",
}: StepperProps) {
  return (
    <nav
      aria-label="Progress steps"
      className={[
        "border-2 border-ink bg-paper flex flex-wrap items-center divide-y-2 sm:divide-y-0 sm:divide-x-2 divide-ink",
        className,
      ].join(" ")}
    >
      {steps.map((step) => {
        const isCurrent = step.number === currentStep;
        const isDone = step.number < currentStep;
        return (
          <button
            key={step.number}
            type="button"
            disabled={!onStepClick}
            onClick={() => onStepClick?.(step.number)}
            aria-current={isCurrent ? "step" : undefined}
            className={[
              "flex-1 min-w-[140px] px-3 py-2.5 text-left font-mono text-xs font-bold uppercase tracking-wider",
              onStepClick ? "cursor-pointer" : "cursor-default",
              isCurrent
                ? "bg-accent text-paper"
                : isDone
                  ? "bg-ink text-paper"
                  : "bg-paper text-ink",
            ].join(" ")}
          >
            {step.number} {step.label}
          </button>
        );
      })}
    </nav>
  );
}
