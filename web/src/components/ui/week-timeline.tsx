"use client";

export type WeekCellStatus = "done" | "current" | "upcoming" | "missed";

export interface WeekCellItem {
  weekNo: number;
  status: WeekCellStatus;
}

export interface WeekTimelineProps {
  weeks: WeekCellItem[];
  selectedWeek?: number;
  onSelectWeek?: (weekNo: number) => void;
  className?: string;
}

const CELL_STYLES: Record<WeekCellStatus, string> = {
  done: "border-2 border-ink bg-ink text-paper",
  current: "border-2 border-accent bg-accent text-paper",
  upcoming: "border-2 border-ink bg-paper text-ink",
  missed: "border-2 border-bad bg-paper text-bad",
};

export function WeekTimeline({
  weeks,
  selectedWeek,
  onSelectWeek,
  className = "",
}: WeekTimelineProps) {
  return (
    <div
      className={[
        "grid grid-cols-4 sm:grid-cols-6 md:grid-cols-12 gap-2",
        className,
      ].join(" ")}
    >
      {weeks.map((w) => {
        const isSelected = selectedWeek === w.weekNo;
        return (
          <button
            key={w.weekNo}
            type="button"
            onClick={() => onSelectWeek?.(w.weekNo)}
            aria-current={w.status === "current" ? "step" : undefined}
            className={[
              "flex flex-col items-center justify-center min-h-[56px] p-1.5 font-mono text-xs font-bold uppercase",
              onSelectWeek ? "cursor-pointer" : "cursor-default",
              CELL_STYLES[w.status],
              isSelected ? "outline-2 outline-ink outline-offset-2" : "",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            <span>W{w.weekNo}</span>
            {w.status === "missed" ? (
              <span className="mt-0.5 text-[10px] font-bold text-bad">
                MISSED
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
