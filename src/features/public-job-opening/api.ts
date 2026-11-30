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

export async function applyToPublicJobOpening(code: string, file: File, accessCode?: string): Promise<void> {
  const formData = new FormData();
  formData.append('file', file);

  await httpClient.post(`/public/job-openings/${code}/apply`, formData, {
    headers: { 'Content-Type': 'multipart/form-data', ...accessCodeHeaders(accessCode) },
  });
}
