import { httpClient } from '@/lib/http/client';
import type { RecruitmentReport } from '@/types/report';

export async function getRecruitmentReport(): Promise<RecruitmentReport> {
  const { data } = await httpClient.get<RecruitmentReport>('/reports/recruitment');
  return data;
}

/** Baixa o PDF da vaga e dispara o download no navegador. */
export async function downloadJobOpeningReport(jobOpeningId: string): Promise<void> {
  const response = await httpClient.get<Blob>(`/reports/job-openings/${jobOpeningId}/pdf`, { responseType: 'blob' });
  const disposition = String(response.headers['content-disposition'] ?? '');
  const filename = /filename="?([^"]+)"?/.exec(disposition)?.[1] ?? 'relatorio-vaga.pdf';

  const url = URL.createObjectURL(response.data);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
