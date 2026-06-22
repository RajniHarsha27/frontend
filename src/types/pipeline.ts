export type PipelineRunStatus =
  | "PENDING"
  | "RUNNING"
  | "SUCCESS"
  | "FAILED"
  | "CANCELLED"
  | "TIMED_OUT";

export interface PipelineRun {
  runId: number;
  jobName: string | null;
  status: PipelineRunStatus;
  startedAt: string;
  completedAt: string | null;
  durationMs: number | null;
  triggeredBy: string;
}

export interface PipelineRunDetails extends PipelineRun {
  jobId: string | null;
  clusterId?: string | null;
  parameters?: Record<string, string> | null;
  errorMessage?: string | null;
  logs: PipelineLogEntry[];
}

export interface PipelineLogEntry {
  timestamp: string;
  level: "INFO" | "WARN" | "ERROR" | "DEBUG";
  message: string;
}

export interface PipelineLogsResponse {
  logs: PipelineLogEntry[];
}

export interface TriggerRunResponse {
  runId: number;
  status: PipelineRunStatus;
  startedAt: string;
}

export interface PipelineHistoryResponse {
  runs: PipelineRun[];
  total: number;
}

export interface ApiErrorResponse {
  message: string;
  code?: string;
  statusCode?: number;
}
