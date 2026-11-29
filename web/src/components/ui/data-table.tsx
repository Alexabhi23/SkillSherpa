import type { ReactNode } from "react";

export interface DataColumn<T> {
  key: string;
  header: string;
  align?: "left" | "right";
  render: (row: T) => ReactNode;
}

export interface DataTableProps<T> {
  columns: DataColumn<T>[];
  rows: T[];
  rowKey: (row: T, index: number) => string;
  emptyText?: string;
  className?: string;
}

export function DataTable<T>({
  columns,
  rows,
  rowKey,
  emptyText = "No records found.",
  className = "",
}: DataTableProps<T>) {
  return (
    <div
      className={["w-full overflow-x-auto border-2 border-ink bg-paper", className].join(
        " "
      )}
    >
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="bg-ink text-paper">
            {columns.map((col) => (
              <th
                key={col.key}
                className={[
                  "px-3 py-2.5 font-mono text-xs font-bold uppercase tracking-wider whitespace-nowrap",
                  col.align === "right" ? "text-right" : "text-left",
                ].join(" ")}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="px-3 py-6 text-center font-mono text-xs uppercase text-muted"
              >
                {emptyText}
              </td>
            </tr>
          ) : (
            rows.map((row, idx) => (
              <tr
                key={rowKey(row, idx)}
                className="border-b border-line last:border-b-0 odd:bg-paper even:bg-surface"
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={[
                      "px-3 py-2.5 align-top text-ink",
                      col.align === "right" ? "text-right" : "text-left",
                    ].join(" ")}
                  >
                    {col.render(row)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
