"use client";

import { X } from "lucide-react";
import { useToastStore, type ToastKind } from "@/lib/stores/toast-store";

const KIND_STYLES: Record<ToastKind, string> = {
  SAVED: "bg-ok text-paper border-ok",
  ERROR: "bg-bad text-paper border-bad",
  INFO: "bg-ink text-paper border-ink",
};

export function ToastViewport() {
  const items = useToastStore((s) => s.items);
  const dismiss = useToastStore((s) => s.dismiss);

  if (items.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed top-4 right-4 z-50 flex flex-col gap-2 w-full max-w-sm pointer-events-none"
    >
      {items.map((item) => (
        <div
          key={item.id}
          role="status"
          className="pointer-events-auto flex items-start justify-between gap-3 border-2 border-ink bg-paper p-3"
        >
          <div className="flex items-start gap-2.5 min-w-0">
            <span
              className={[
                "shrink-0 border-2 px-1.5 py-0.5 font-mono text-[11px] font-bold uppercase",
                KIND_STYLES[item.kind],
              ].join(" ")}
            >
              {item.kind}
            </span>
            <p className="text-sm text-ink break-words">{item.message}</p>
          </div>
          <button
            type="button"
            onClick={() => dismiss(item.id)}
            aria-label="Dismiss notification"
            className="shrink-0 border border-ink p-0.5 text-ink hover:bg-ink hover:text-paper cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}
