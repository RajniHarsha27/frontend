"use client";

import { usePipelineLogs } from "@/hooks/usePipeline";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { PipelineCard } from "@/components/PipelineCard";
import { cn, formatDateTime } from "@/lib/utils";

interface RunLogsProps {
  runId: string;
}

const LEVEL_STYLES: Record<string, string> = {
  INFO: "text-slate-300",
  DEBUG: "text-slate-500",
  WARN: "text-amber-400",
  ERROR: "text-red-400",
};

export function RunLogs({ runId }: RunLogsProps) {
  const { data, isLoading, isError, error } = usePipelineLogs(runId);

  return (
    <PipelineCard title="Logs">
      {isLoading && <LoadingSpinner size="md" label="Loading logs…" />}

      {isError && (
        <p className="text-sm text-red-600 dark:text-red-400">
          {error?.message ?? "Failed to load logs."}
        </p>
      )}

      {data && data.logs.length === 0 && (
        <p className="text-sm text-slate-500 dark:text-slate-400">
          No logs available for this run.
        </p>
      )}

      {data && data.logs.length > 0 && (
        <div className="max-h-96 overflow-y-auto rounded-lg bg-slate-950 p-4 font-mono text-xs">
          {data.logs.map((entry, index) => (
            <div key={index} className="flex gap-3 py-0.5">
              <span className="shrink-0 text-slate-500">
                {formatDateTime(entry.timestamp)}
              </span>
              <span
                className={cn(
                  "shrink-0 font-semibold",
                  LEVEL_STYLES[entry.level] ?? "text-slate-300",
                )}
              >
                {entry.level}
              </span>
              <span className="break-all text-slate-200">
                {entry.message}
              </span>
            </div>
          ))}
        </div>
      )}
    </PipelineCard>
  );
}
