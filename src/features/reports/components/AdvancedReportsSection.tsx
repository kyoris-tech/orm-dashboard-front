'use client';

import { useState } from 'react';
import { FileDown, Timer, Trophy, UserCheck } from 'lucide-react';
import { StatCard } from '@/components/ui/StatCard';
import { RankedBarChart } from '@/components/ui/charts/RankedBarChart';
import { Text } from '@/components/ui/Text';
import { Toast } from '@/components/ui/Toast';
import { PlanUsageCard } from '@/features/plan/components/PlanUsageCard';
import { CANDIDATE_STAGE_LABELS, CANDIDATE_STAGE_ORDER } from '@/features/selection-processes/labels';
import { extractErrorMessage } from '@/lib/utils/error';
import { downloadJobOpeningReport } from '../api';
import { useRecruitmentReportQuery } from '../hooks/use-recruitment-report-query';
import type { ResumeSource } from '@/types/report';

const SOURCE_LABELS: Record<ResumeSource, string> = {
  IMPORT: 'Importação pela equipe',
  PUBLIC_LINK: 'Link público da vaga',
  WHATSAPP: 'WhatsApp',
};

function formatRetention(row: { answered: number; stayed: number } | undefined): string {
  if (!row || row.answered === 0) {
    return '—';
  }

  return `${Math.round((row.stayed / row.answered) * 100)}% (${row.stayed} de ${row.answered})`;
}

function formatDays(days: number | null): string {
  if (days === null) {
    return '—';
  }

  return `${days.toLocaleString('pt-BR', { maximumFractionDigits: 1 })} ${days === 1 ? 'dia' : 'dias'}`;
}

const TH = 'text-left text-xs font-medium text-muted px-3 py-2 whitespace-nowrap';
const TD = 'px-3 py-3 text-sm text-foreground border-t border-border whitespace-nowrap';

export function AdvancedReportsSection() {
  const reportQuery = useRecruitmentReportQuery();
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleDownload(jobOpeningId: string) {
    setDownloadingId(jobOpeningId);

    try {
      await downloadJobOpeningReport(jobOpeningId);
    } catch (error) {
      setErrorMessage(extractErrorMessage(error, 'Não foi possível gerar o PDF desta vaga.'));
    } finally {
      setDownloadingId(null);
    }
  }

  if (reportQuery.isLoading) {
    return (
      <Text variant="body" muted>
        Carregando relatórios avançados...
      </Text>
    );
  }

  if (reportQuery.isError || !reportQuery.data) {
    return (
      <Text variant="body" muted>
        Não foi possível carregar os relatórios avançados.
      </Text>
    );
  }

  const { funnel, byRecruiter, sources, totals } = reportQuery.data;

  return (
    <div className="w-full flex flex-col gap-8">
      <Text as="h2" variant="subtitle">
        Resultado das contratações
      </Text>

      <PlanUsageCard />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Contratações" value={String(totals.hires)} icon={Trophy} />
        <StatCard label="Tempo médio até contratar" value={formatDays(totals.avgTimeToHireDays)} icon={Timer} />
        <StatCard label="Contratados que ficaram 90 dias" value={formatRetention(totals.retention.find((row) => row.days === 90))} icon={UserCheck} />
      </div>

      <div className="bg-surface border border-border rounded-2xl p-6">
        <Text variant="subtitle" className="mb-4">
          Funil por vaga
        </Text>

        {funnel.length === 0 ? (
          <p className="text-sm text-muted">Nenhum processo seletivo ainda.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <th className={TH}>Vaga</th>
                  {CANDIDATE_STAGE_ORDER.map((stage) => (
                    <th key={stage} className={TH}>
                      {CANDIDATE_STAGE_LABELS[stage]}
                    </th>
                  ))}
                  <th className={TH}>Tempo até contratar</th>
                  <th className={TH}>Relatório</th>
                </tr>
              </thead>

              <tbody>
                {funnel.map((row) => (
                  <tr key={row.jobOpeningId ?? 'sem-vaga'}>
                    <td className={`${TD} font-medium max-w-[260px] truncate`} title={row.title}>
                      {row.title}
                    </td>
                    {CANDIDATE_STAGE_ORDER.map((stage) => (
                      <td key={stage} className={TD}>
                        {row.stages[stage]}
                      </td>
                    ))}
                    <td className={TD}>{formatDays(row.avgTimeToHireDays)}</td>
                    <td className={TD}>
                      {row.jobOpeningId ? (
                        <button
                          type="button"
                          onClick={() => handleDownload(row.jobOpeningId as string)}
                          disabled={downloadingId === row.jobOpeningId}
                          className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-accent-dark disabled:opacity-60 cursor-pointer"
                        >
                          <FileDown size={14} />
                          {downloadingId === row.jobOpeningId ? 'Gerando...' : 'PDF'}
                        </button>
                      ) : (
                        <span className="text-muted">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="bg-surface border border-border rounded-2xl p-6 lg:col-span-3">
          <Text variant="subtitle" className="mb-4">
            Tempo até contratar por recrutador
          </Text>

          {byRecruiter.length === 0 ? (
            <p className="text-sm text-muted">Nenhum processo seletivo ainda.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr>
                    <th className={TH}>Recrutador</th>
                    <th className={TH}>Processos</th>
                    <th className={TH}>Contratações</th>
                    <th className={TH}>Tempo médio</th>
                  </tr>
                </thead>
                <tbody>
                  {byRecruiter.map((row) => (
                    <tr key={row.userId ?? 'publico'}>
                      <td className={TD}>{row.name}</td>
                      <td className={TD}>{row.processes}</td>
                      <td className={TD}>{row.hires}</td>
                      <td className={TD}>{formatDays(row.avgTimeToHireDays)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="bg-surface border border-border rounded-2xl p-6 lg:col-span-2">
          <Text variant="subtitle" className="mb-4">
            Origem dos candidatos
          </Text>

          <RankedBarChart
            items={sources.map((row) => ({ label: SOURCE_LABELS[row.source], count: row.count }))}
            emptyMessage="Nenhum currículo na base ainda."
          />

          <p className="text-xs text-muted mt-3">
            A origem é registrada a partir desta versão. Currículos anteriores contam como importação. Ainda não há captação automática por WhatsApp.
          </p>
        </div>
      </div>

      {errorMessage && <Toast message={errorMessage} onDismiss={() => setErrorMessage(null)} />}
    </div>
  );
}
