import type { ReactNode } from "react";

export interface PanelProps {
  title?: string;
  rightSlot?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}

export function Panel({
  title,
  rightSlot,
  children,
  className = "",
  bodyClassName = "p-4",
}: PanelProps) {
  return (
    <section className={["border-2 border-ink bg-paper", className].join(" ")}>
      {title ? (
        <header className="flex items-center justify-between gap-3 border-b-2 border-ink bg-surface px-4 py-2.5">
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
            {title}
          </h2>
          {rightSlot ? <div className="shrink-0">{rightSlot}</div> : null}
        </header>
      ) : null}
      <div className={bodyClassName}>{children}</div>
    </section>
  );
}
