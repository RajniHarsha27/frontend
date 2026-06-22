import { cn } from "@/lib/utils";
import type { PipelineRunStatus } from "@/types/pipeline";

interface StatusBadgeProps {
  status: PipelineRunStatus;
  className?: string;
}

const STATUS_STYLES: Record<PipelineRunStatus, string> = {
  PENDING:
    "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
  RUNNING:
    "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300",
  SUCCESS:
    "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
  FAILED: "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300",
  CANCELLED:
    "bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
  TIMED_OUT:
    "bg-orange-100 text-orange-800 dark:bg-orange-900/40 dark:text-orange-300",
};

const STATUS_DOT: Record<PipelineRunStatus, string> = {
  PENDING: "bg-amber-500",
  RUNNING: "bg-blue-500 animate-pulse",
  SUCCESS: "bg-emerald-500",
  FAILED: "bg-red-500",
  CANCELLED: "bg-slate-500",
  TIMED_OUT: "bg-orange-500",
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
        STATUS_STYLES[status],
        className,
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", STATUS_DOT[status])} />
      {status.replace("_", " ")}
    </span>
  );
}
