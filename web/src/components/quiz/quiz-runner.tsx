"use client";

import { useEffect } from "react";
import { Button, Panel } from "@/components/ui";
import type { QuizQuestion } from "@/lib/api-types";

const LETTERS = ["A", "B", "C", "D"] as const;

export function QuizRunner({
  skillId,
  question,
  questionIndex,
  totalQuestions,
  pickedOption,
  isLastStep,
  submitting,
  onSelect,
  onNext,
}: {
  skillId: string;
  question: QuizQuestion;
  questionIndex: number;
  totalQuestions: number;
  pickedOption: number | null;
  isLastStep: boolean;
  submitting: boolean;
  onSelect: (optIndex: number) => void;
  onNext: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const idx = LETTERS.indexOf(
        e.key.toUpperCase() as (typeof LETTERS)[number]
      );
      if (idx >= 0 && idx < question.options.length && pickedOption === null) {
        onSelect(idx);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [question.options.length, pickedOption, onSelect]);

  return (
    <Panel
      title={`SKILL: ${skillId.toUpperCase()}`}
      rightSlot={
        <span className="font-mono text-xs font-bold text-ink">
          Q {questionIndex + 1} / {totalQuestions}
        </span>
      }
    >
      <div className="space-y-4">
        <p className="text-base font-semibold text-ink">{question.question}</p>

        <div className="space-y-2">
          {question.options.map((opt, idx) => {
            const isPicked = pickedOption === idx;
            const isCorrect = question.correct === idx;
            let stateClass = "bg-paper text-ink border-ink hover:bg-surface";
            if (pickedOption !== null) {
              if (isCorrect) {
                stateClass = "bg-ok text-paper border-ok";
              } else if (isPicked) {
                stateClass = "bg-bad text-paper border-bad";
              } else {
                stateClass = "bg-surface text-muted border-line";
              }
            }
            return (
              <button
                key={idx}
                type="button"
                disabled={pickedOption !== null}
                onClick={() => onSelect(idx)}
                className={[
                  "w-full border-2 px-4 py-3 text-left flex items-start gap-3 cursor-pointer disabled:cursor-default",
                  stateClass,
                ].join(" ")}
              >
                <span className="font-mono text-xs font-bold border border-current px-1.5 py-0.5 shrink-0">
                  {LETTERS[idx] || idx + 1}
                </span>
                <span className="text-sm">{opt}</span>
              </button>
            );
          })}
        </div>

        {pickedOption !== null ? (
          <div className="border-2 border-ink bg-surface p-4 space-y-3">
            <p className="font-mono text-xs font-bold uppercase text-ink">
              {pickedOption === question.correct
                ? "CORRECT"
                : `INCORRECT — ANSWER IS ${LETTERS[question.correct]}`}
            </p>
            {question.explanation ? (
              <p className="text-sm text-ink">{question.explanation}</p>
            ) : null}
            <Button
              variant="primary"
              onClick={onNext}
              disabled={submitting}
            >
              {questionIndex + 1 < totalQuestions
                ? "Next question"
                : isLastStep
                  ? "Finish quiz"
                  : "Next skill"}
            </Button>
          </div>
        ) : null}
      </div>
    </Panel>
  );
}
