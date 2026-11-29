"use client";

import { forwardRef, type TextareaHTMLAttributes } from "react";

export interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
  hint?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea({ label, error, hint, id, className = "", ...props }, ref) {
    const textareaId = id || label.toLowerCase().replace(/[^a-z0-9]+/g, "-");

    return (
      <div className="flex flex-col gap-1.5 w-full">
        <label
          htmlFor={textareaId}
          className="font-mono text-xs font-semibold uppercase tracking-wider text-ink"
        >
          {label}
        </label>
        <textarea
          ref={ref}
          id={textareaId}
          aria-invalid={Boolean(error)}
          className={[
            "w-full border-2 bg-paper px-3 py-2.5 text-sm text-ink placeholder:text-muted min-h-[110px]",
            error ? "border-bad" : "border-ink",
            "disabled:bg-surface disabled:text-muted disabled:border-line",
            className,
          ]
            .filter(Boolean)
            .join(" ")}
          {...props}
        />
        {hint && !error ? (
          <p className="font-mono text-xs text-muted">{hint}</p>
        ) : null}
        {error ? (
          <p role="alert" className="font-mono text-xs font-semibold text-bad">
            ERROR: {error}
          </p>
        ) : null}
      </div>
    );
  }
);
