import { apiClient } from "./apiClient";
import type {
  PipelineHistoryResponse,
  PipelineLogsResponse,
  PipelineRunDetails,
  TriggerRunResponse,
} from "@/types/pipeline";

export async function runPipeline(
  parameters?: Record<string, string>,
): Promise<TriggerRunResponse> {
  const { data } = await apiClient.post<TriggerRunResponse>(
    "/api/pipeline/run",
    { parameters },
  );
  return data;
}

export async function getPipelineHistory(): Promise<PipelineHistoryResponse> {
  const { data } = await apiClient.get<PipelineHistoryResponse>(
    "/api/pipeline/history",
  );
  return data;
}

export async function getPipelineRun(
  runId: string,
): Promise<PipelineRunDetails> {
  const { data } = await apiClient.get<PipelineRunDetails>(
    `/api/pipeline/${runId}`,
  );
  return data;
}

export async function getPipelineLogs(
  runId: string,
): Promise<PipelineLogsResponse> {
  const { data } = await apiClient.get<PipelineLogsResponse>(
    `/api/pipeline/${runId}/logs`,
  );
  return data;
}
