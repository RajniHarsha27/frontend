"use client";

import Link from "next/link";
import { usePipelineHistory } from "@/hooks/usePipeline";
import { StatusBadge } from "@/components/StatusBadge";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { formatDateTime, formatDuration } from "@/lib/utils";

const RECENT_RUNS_LIMIT = 5;

export function RecentRunsList() {
  const { data, isLoading, isError } = usePipelineHistory();

  const recentRuns = [...(data?.runs ?? [])]
    .sort(
      (a, b) =>
        new Date(b.startedAt).getTime() - new Date(a.startedAt).getTime(),
    )
    .slice(0, RECENT_RUNS_LIMIT);

  if (isLoading) {
    return <LoadingSpinner size="md" label="Loading recent runs…" />;
  }

  if (isError) {
    return (
      <p className="text-sm text-red-600 dark:text-red-400">
        Failed to load recent runs.
      </p>
    );
  }

  if (recentRuns.length === 0) {
    return (
      <p className="text-sm text-slate-500 dark:text-slate-400">
        No pipeline runs yet.
      </p>
    );
  }

  return (
    <ul className="divide-y divide-slate-200 dark:divide-slate-800">
      {recentRuns.map((run) => (
        <li key={run.runId}>
          <Link
            href={`/history/${run.runId}`}
            className="flex items-center justify-between gap-4 py-3 transition hover:bg-slate-50 dark:hover:bg-slate-900/50"
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-slate-900 dark:text-white">
                {run.jobName}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {formatDateTime(run.startedAt)} ·{" "}
                {formatDuration(
                  run.durationMs,
                  run.startedAt,
                  run.completedAt,
                )}
              </p>
            </div>
            <StatusBadge status={run.status} />
          </Link>
        </li>
      ))}
    </ul>
  );
}
