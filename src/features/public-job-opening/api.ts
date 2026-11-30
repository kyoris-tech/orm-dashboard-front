import { httpClient } from '@/lib/http/client';
import { accessCodeHeaders } from './access-code';
import type { PublicJobOpening, PublicJobOpeningSummary } from '@/types/public-job-opening';

export async function getPublicJobOpenings(): Promise<PublicJobOpeningSummary[]> {
  const { data } = await httpClient.get<PublicJobOpeningSummary[]>('/public/job-openings');
  return data;
}

export async function getPublicJobOpening(code: string, accessCode?: string): Promise<PublicJobOpening> {
  const { data } = await httpClient.get<PublicJobOpening>(`/public/job-openings/${code}`, { headers: accessCodeHeaders(accessCode) });
  return data;
}

export interface ApplyResult {
  /** Token para o candidato apagar os próprios dados. Só vem na resposta da candidatura. */
  deletionToken: string | null;
}

export async function applyToPublicJobOpening(code: string, file: File, accessCode?: string): Promise<ApplyResult> {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('consent', 'true');

  const { data } = await httpClient.post<ApplyResult>(`/public/job-openings/${code}/apply`, formData, {
    headers: { 'Content-Type': 'multipart/form-data', ...accessCodeHeaders(accessCode) },
  });

  return data;
}

export async function eraseCandidateData(token: string): Promise<void> {
  await httpClient.post('/public/candidates/erase', { token });
}
