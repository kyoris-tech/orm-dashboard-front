import { httpClient } from '@/lib/http/client';
import type { Paginated, PaginationParams } from '@/types/pagination';
import type {
  CandidateEvent,
  CandidateHistoryItem,
  UpdateHireOutcomeInput,
  CandidateStage,
  CreateSelectionProcessInput,
  SelectionProcessDetail,
  SelectionProcessSummary,
  UpdateCandidateInput,
} from '@/types/selection-process';

export async function getSelectionProcesses(params: PaginationParams = {}): Promise<Paginated<SelectionProcessSummary>> {
  const { data } = await httpClient.get<Paginated<SelectionProcessSummary>>('/selection-processes', { params });
  return data;
}

export async function getSelectionProcess(id: string): Promise<SelectionProcessDetail> {
  const { data } = await httpClient.get<SelectionProcessDetail>(`/selection-processes/${id}`);
  return data;
}

export async function createSelectionProcess(input: CreateSelectionProcessInput): Promise<SelectionProcessSummary> {
  const { data } = await httpClient.post<SelectionProcessSummary>('/selection-processes', input);
  return data;
}

export async function cancelSelectionProcess(id: string): Promise<SelectionProcessSummary> {
  const { data } = await httpClient.patch<SelectionProcessSummary>(`/selection-processes/${id}/cancel`);
  return data;
}

export async function closeSelectionProcess(id: string): Promise<SelectionProcessSummary> {
  const { data } = await httpClient.patch<SelectionProcessSummary>(`/selection-processes/${id}/close`);
  return data;
}

export async function concludeSelectionProcess(id: string, resumeId: string): Promise<SelectionProcessSummary> {
  const { data } = await httpClient.patch<SelectionProcessSummary>(`/selection-processes/${id}/conclude`, { resumeId });
  return data;
}

export async function linkJobOpeningToSelectionProcess(id: string, jobOpeningId: string): Promise<SelectionProcessSummary> {
  const { data } = await httpClient.patch<SelectionProcessSummary>(`/selection-processes/${id}/job-opening`, { jobOpeningId });
  return data;
}

export async function addCandidatesToSelectionProcess(id: string, resumeIds: string[]): Promise<SelectionProcessDetail> {
  const { data } = await httpClient.post<SelectionProcessDetail>(`/selection-processes/${id}/candidates`, { resumeIds });
  return data;
}

export async function linkCandidateToJobOpening(resumeId: string, jobOpeningId: string): Promise<SelectionProcessDetail> {
  const { data } = await httpClient.post<SelectionProcessDetail>('/selection-processes/link-candidate', { resumeId, jobOpeningId });
  return data;
}

export async function updateSelectionProcessCandidate(
  processId: string,
  candidateId: string,
  input: UpdateCandidateInput,
): Promise<SelectionProcessDetail> {
  const { data } = await httpClient.patch<SelectionProcessDetail>(`/selection-processes/${processId}/candidates/${candidateId}`, input);
  return data;
}

export async function updateSelectionProcessStages(processId: string, stages: CandidateStage[]): Promise<SelectionProcessDetail> {
  const { data } = await httpClient.patch<SelectionProcessDetail>(`/selection-processes/${processId}/stages`, { stages });
  return data;
}

export async function getCandidateHistory(resumeId: string): Promise<CandidateHistoryItem[]> {
  const { data } = await httpClient.get<CandidateHistoryItem[]>(`/selection-processes/candidate-history/${resumeId}`);
  return data;
}

export async function getCandidateEvents(processId: string, candidateId: string): Promise<CandidateEvent[]> {
  const { data } = await httpClient.get<CandidateEvent[]>(`/selection-processes/${processId}/candidates/${candidateId}/events`);
  return data;
}

export async function updateHireOutcome(processId: string, input: UpdateHireOutcomeInput): Promise<SelectionProcessSummary> {
  const { data } = await httpClient.patch<SelectionProcessSummary>(`/selection-processes/${processId}/hire-outcome`, input);
  return data;
}
