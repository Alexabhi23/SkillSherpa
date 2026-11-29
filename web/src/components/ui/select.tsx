"use client";

import { forwardRef, type SelectHTMLAttributes } from "react";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: SelectOption[];
  error?: string;
  placeholder?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  function Select(
    { label, options, error, placeholder, id, className = "", ...props },
    ref
  ) {
    const selectId = id || label.toLowerCase().replace(/[^a-z0-9]+/g, "-");

    return (
      <div className="flex flex-col gap-1.5 w-full">
        <label
          htmlFor={selectId}
          className="font-mono text-xs font-semibold uppercase tracking-wider text-ink"
        >
          {label}
        </label>
        <select
          ref={ref}
          id={selectId}
          aria-invalid={Boolean(error)}
          className={[
            "w-full border-2 bg-paper px-3 py-2.5 text-sm text-ink",
            error ? "border-bad" : "border-ink",
            "disabled:bg-surface disabled:text-muted disabled:border-line",
            className,
          ]
            .filter(Boolean)
            .join(" ")}
          {...props}
        >
          {placeholder ? <option value="">{placeholder}</option> : null}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {error ? (
          <p role="alert" className="font-mono text-xs font-semibold text-bad">
            ERROR: {error}
          </p>
        ) : null}
      </div>
    );
  }
);
