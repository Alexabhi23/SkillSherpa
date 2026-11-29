"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

export interface LoadingBlockProps {
  label?: string;
  className?: string;
}

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === "undefined" || !window.matchMedia) {
    return () => {};
  }
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia(QUERY).matches;
}

export function LoadingBlock({
  label = "LOADING DATA...",
  className = "",
}: LoadingBlockProps) {
  const [step, setStep] = useState(0);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );

  useEffect(() => {
    if (reducedMotion) return;
    const timer = setInterval(() => {
      setStep((s) => (s + 1) % 10);
    }, 200);
    return () => clearInterval(timer);
  }, [reducedMotion]);

  return (
    <div
      role="status"
      aria-live="polite"
      className={[
        "border-2 border-ink bg-surface p-4 flex flex-col gap-3",
        className,
      ].join(" ")}
    >
      <p className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
        {label}
      </p>
      <div className="grid grid-cols-10 gap-1 max-w-xs" aria-hidden="true">
        {Array.from({ length: 10 }, (_, idx) => {
          const active = reducedMotion ? idx < 5 : idx === step;
          return (
            <div
              key={idx}
              className={[
                "h-3 border-2 border-ink",
                active ? "bg-accent" : "bg-paper",
              ].join(" ")}
            />
          );
        })}
      </div>
    </div>
  );
}
