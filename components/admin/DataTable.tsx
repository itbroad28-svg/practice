import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface Column<T> {
  key: string;
  header: string;
  render: (row: T) => ReactNode;
  className?: string;
  headerClassName?: string;
}

export function DataTable<T>({
  columns,
  rows,
  keyExtractor,
  emptyMessage = "No records found.",
  onRowClick,
}: {
  columns: Column<T>[];
  rows: T[];
  keyExtractor: (row: T) => string;
  emptyMessage?: string;
  onRowClick?: (row: T) => void;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] border-collapse text-sm">
        <thead>
          <tr className="border-b border-[var(--border-subtle)] text-left">
            {columns.map((col) => (
              <th
                key={col.key}
                className={cn("whitespace-nowrap px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--text-tertiary)]", col.headerClassName)}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 && (
            <tr>
              <td colSpan={columns.length} className="px-4 py-10 text-center text-sm text-[var(--text-tertiary)]">
                {emptyMessage}
              </td>
            </tr>
          )}
          {rows.map((row) => (
            <tr
              key={keyExtractor(row)}
              onClick={() => onRowClick?.(row)}
              className={cn(
                "border-b border-[var(--border-subtle)] last:border-0",
                onRowClick && "cursor-pointer hover:bg-[var(--bg-muted)]"
              )}
            >
              {columns.map((col) => (
                <td key={col.key} className={cn("whitespace-nowrap px-4 py-3.5 text-[var(--text-primary)]", col.className)}>
                  {col.render(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
