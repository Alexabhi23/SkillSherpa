"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { Checkbox } from "./checkbox";

export interface TaskItemProps {
  id: string;
  title: string;
  minutes: number;
  done: boolean;
  acceptance?: string[];
  resourceTitle?: string | null;
  resourceUrl?: string | null;
  onToggle: (checked: boolean) => void;
  disabled?: boolean;
}

export function TaskItem({
  id,
  title,
  minutes,
  done,
  acceptance = [],
  resourceTitle,
  resourceUrl,
  onToggle,
  disabled = false,
}: TaskItemProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className={[
        "border-2 border-ink p-3",
        done ? "bg-surface" : "bg-paper",
      ].join(" ")}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <Checkbox
            id={`task-${id}`}
            checked={done}
            disabled={disabled}
            onChange={onToggle}
            label={title}
          />
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="border-2 border-ink bg-paper px-2 py-0.5 font-mono text-xs font-bold uppercase text-ink">
            {minutes} MIN
          </span>
          {acceptance.length > 0 ? (
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              className="inline-flex items-center gap-1 border-2 border-ink bg-paper px-2 py-0.5 font-mono text-xs font-semibold uppercase text-ink hover:bg-ink hover:text-paper cursor-pointer"
            >
              {expanded ? (
                <ChevronDown className="h-3.5 w-3.5" />
              ) : (
                <ChevronRight className="h-3.5 w-3.5" />
              )}
              <span>CRITERIA ({acceptance.length})</span>
            </button>
          ) : null}
        </div>
      </div>

      {expanded ? (
        <div className="mt-3 border-t border-line pt-2.5 pl-7 space-y-2">
          <div>
            <p className="font-mono text-xs font-bold uppercase text-muted mb-1">
              RESOURCE
            </p>
            {resourceUrl ? (
              <a
                href={resourceUrl}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-xs text-accent underline"
              >
                {resourceTitle || resourceUrl}
              </a>
            ) : (
              <p className="font-mono text-xs text-ink">Search: {title}</p>
            )}
          </div>
          {acceptance.length > 0 ? (
            <div>
              <p className="font-mono text-xs font-bold uppercase text-muted mb-1.5">
                ACCEPTANCE CRITERIA
              </p>
              <ul className="list-disc pl-4 space-y-1 text-sm text-ink">
                {acceptance.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
