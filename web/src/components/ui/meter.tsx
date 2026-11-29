export interface MeterProps {
  value: number;
  max?: number;
  label?: string;
  unit?: string;
  tone?: "accent" | "ink" | "ok" | "warn" | "bad";
  className?: string;
}

const TONE_BG: Record<NonNullable<MeterProps["tone"]>, string> = {
  accent: "bg-accent",
  ink: "bg-ink",
  ok: "bg-ok",
  warn: "bg-warn",
  bad: "bg-bad",
};

export function Meter({
  value,
  max = 100,
  label,
  unit = "",
  tone = "accent",
  className = "",
}: MeterProps) {
  const safeMax = max > 0 ? max : 100;
  const clamped = Math.max(0, Math.min(safeMax, Math.round(value)));
  const filledCount = Math.round((clamped / safeMax) * 10);

  return (
    <div className={["flex flex-col gap-2", className].join(" ")}>
      {label ? (
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-muted">
          {label}
        </span>
      ) : null}
      <div className="flex items-baseline gap-2 font-mono">
        <span className="text-[40px] font-bold leading-none tracking-tight text-ink">
          {clamped}
        </span>
        <span className="text-lg font-medium text-muted">
          / {safeMax}
          {unit ? ` ${unit}` : ""}
        </span>
      </div>
      <div
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={safeMax}
        aria-label={label || "Score meter"}
        className="grid grid-cols-10 gap-1"
      >
        {Array.from({ length: 10 }, (_, idx) => {
          const active = idx < filledCount;
          return (
            <div
              key={idx}
              className={[
                "h-3.5 border-2",
                active ? `${TONE_BG[tone]} border-ink` : "bg-paper border-ink",
              ].join(" ")}
            />
          );
        })}
      </div>
    </div>
  );
}
