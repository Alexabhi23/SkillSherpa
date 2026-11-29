"use client";

import Link from "next/link";
import { Button } from "./button";

export interface EmptyStateProps {
  title?: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  actionHref?: string;
  className?: string;
}

export function EmptyState({
  title = "NO DATA",
  message,
  actionLabel,
  onAction,
  actionHref,
  className = "",
}: EmptyStateProps) {
  return (
    <div
      className={[
        "border-2 border-ink bg-surface p-6 flex flex-col items-start gap-4",
        className,
      ].join(" ")}
    >
      <div className="space-y-1">
        <p className="font-mono text-xs font-bold uppercase tracking-wider text-muted">
          {title}
        </p>
        <p className="text-sm text-ink">{message}</p>
      </div>
      {actionLabel && actionHref ? (
        <Link href={actionHref}>
          <Button variant="primary" size="sm">
            {actionLabel}
          </Button>
        </Link>
      ) : actionLabel && onAction ? (
        <Button variant="primary" size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      ) : null}
    </div>
  );
}
