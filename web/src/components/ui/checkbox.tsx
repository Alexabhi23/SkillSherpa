"use client";

import { Check } from "lucide-react";

export interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
  id?: string;
}

export function Checkbox({
  checked,
  onChange,
  label,
  disabled = false,
  id,
}: CheckboxProps) {
  return (
    <label
      htmlFor={id}
      className={[
        "inline-flex items-start gap-2.5 select-none",
        disabled ? "cursor-not-allowed text-muted" : "cursor-pointer text-ink",
      ].join(" ")}
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
        className="sr-only"
      />
      <span
        aria-hidden="true"
        className={[
          "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border-2",
          checked
            ? "border-ink bg-ink text-paper"
            : "border-ink bg-paper text-transparent",
          disabled ? "border-line bg-surface" : "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {checked ? <Check className="h-3.5 w-3.5 stroke-[3]" /> : null}
      </span>
      {label ? <span className="text-sm leading-snug">{label}</span> : null}
    </label>
  );
}
