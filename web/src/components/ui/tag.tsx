import type { ReactNode } from "react";

export type TagVariant =
  | "claimed"
  | "quizzed"
  | "proven"
  | "ok"
  | "warn"
  | "bad"
  | "neutral";

export interface TagProps {
  variant?: TagVariant;
  children?: ReactNode;
  className?: string;
}

const DEFAULT_LABELS: Record<TagVariant, string> = {
  claimed: "CLAIMED",
  quizzed: "QUIZZED",
  proven: "PROVEN",
  ok: "OK",
  warn: "WARN",
  bad: "BAD",
  neutral: "INFO",
};

const VARIANT_CLASSES: Record<TagVariant, string> = {
  claimed: "border-2 border-ink bg-paper text-ink",
  quizzed: "border-2 border-ink bg-ink text-paper",
  proven: "border-2 border-accent bg-accent text-paper",
  ok: "border-2 border-ok bg-ok text-paper",
  warn: "border-2 border-warn bg-paper text-warn",
  bad: "border-2 border-bad bg-paper text-bad",
  neutral: "border-2 border-line bg-surface text-ink",
};

export function Tag({
  variant = "claimed",
  children,
  className = "",
}: TagProps) {
  const label = children ?? DEFAULT_LABELS[variant];

  return (
    <span
      className={[
        "inline-flex items-center px-2 py-0.5 font-mono text-xs font-bold uppercase tracking-wider leading-tight",
        VARIANT_CLASSES[variant],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {label}
    </span>
  );
}

export function confidenceToTagVariant(confidence: string): TagVariant {
  const norm = confidence.toLowerCase();
  if (norm === "proven") return "proven";
  if (norm === "quizzed") return "quizzed";
  return "claimed";
}
