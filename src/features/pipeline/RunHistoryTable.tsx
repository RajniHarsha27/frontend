"use client";

import { useRouter } from "next/navigation";
import { usePipelineHistory } from "@/hooks/usePipeline";
import { DataTable, type DataTableColumn } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { formatDateTime, formatDuration } from "@/lib/utils";
import type { PipelineRun } from "@/types/pipeline";

const columns: DataTableColumn<PipelineRun>[] = [
  {
    key: "runId",
    header: "Run ID",
    render: (run) => (
      <span className="font-mono text-xs text-slate-700 dark:text-slate-300">
        {run.runId}
      </span>
    ),
  },
  {
    key: "status",
    header: "Status",
    render: (run) => <StatusBadge status={run.status} />,
  },
  {
    key: "startedAt",
    header: "Started Time",
    render: (run) => formatDateTime(run.startedAt),
  },
  {
    key: "completedAt",
    header: "Completed Time",
    render: (run) => formatDateTime(run.completedAt),
  },
  {
    key: "duration",
    header: "Duration",
    render: (run) =>
      formatDuration(run.durationMs, run.startedAt, run.completedAt),
  },
];

export function RunHistoryTable() {
  const router = useRouter();
  const { data, isLoading, isError, error, refetch } = usePipelineHistory();

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <LoadingSpinner size="lg" label="Loading run history…" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center dark:border-red-900 dark:bg-red-950/40">
        <p className="text-sm text-red-700 dark:text-red-300">
          {error?.message ?? "Failed to load run history."}
        </p>
        <button
          type="button"
          onClick={() => refetch()}
          className="mt-3 text-sm font-medium text-red-700 underline dark:text-red-300"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <DataTable
      columns={columns}
      data={data?.runs ?? []}
      getRowKey={(run) => run.runId}
      onRowClick={(run) => router.push(`/history/${run.runId}`)}
      emptyMessage="No pipeline runs found."
    />
  );
}
