"use client";

import { useEffect, type ReactNode } from "react";
import { X } from "lucide-react";

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
  maxWidthClass?: string;
}

export function Modal({
  open,
  onClose,
  title,
  children,
  footer,
  maxWidthClass = "max-w-2xl",
}: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(17, 17, 17, 0.6)" }}
      onClick={onClose}
    >
      <div
        className={[
          "w-full border-2 border-ink bg-paper text-ink max-h-[90vh] flex flex-col",
          maxWidthClass,
        ].join(" ")}
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between border-b-2 border-ink bg-surface px-4 py-3">
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="border-2 border-ink bg-paper p-1 text-ink hover:bg-ink hover:text-paper cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </header>
        <div className="overflow-y-auto p-4">{children}</div>
        {footer ? (
          <footer className="border-t-2 border-ink bg-surface px-4 py-3 flex justify-end gap-2">
            {footer}
          </footer>
        ) : null}
      </div>
    </div>
  );
}
