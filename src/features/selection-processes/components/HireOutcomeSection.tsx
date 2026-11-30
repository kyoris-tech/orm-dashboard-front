'use client';

import { useState } from 'react';
import dayjs from 'dayjs';
import { Toast } from '@/components/ui/Toast';
import { extractErrorMessage } from '@/lib/utils/error';
import { useUpdateHireOutcomeMutation } from '../hooks/use-update-hire-outcome-mutation';
import type { SelectionProcessSummary, UpdateHireOutcomeInput } from '@/types/selection-process';

const MILESTONES = [
  { days: 30, field: 'stayed30Days' },
  { days: 60, field: 'stayed60Days' },
  { days: 90, field: 'stayed90Days' },
] as const;

function toValue(value: boolean | null): string {
  return value === null ? '' : value ? 'yes' : 'no';
}

function fromValue(value: string): boolean | null {
  return value === '' ? null : value === 'yes';
}

export function HireOutcomeSection({ process }: { process: SelectionProcessSummary }) {
  const updateMutation = useUpdateHireOutcomeMutation(process.id);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const concludedAt = process.concludedAt ? dayjs(process.concludedAt) : null;

  function handleChange(field: keyof UpdateHireOutcomeInput, value: string) {
    updateMutation.mutate(
      { [field]: fromValue(value) },
      { onError: (error) => setErrorMessage(extractErrorMessage(error)) },
    );
  }

  return (
    <div className="border border-border rounded-2xl p-4 flex flex-col gap-3">
      <div>
        <p className="text-sm font-medium text-foreground">Acompanhamento pós-contratação</p>
        <p className="text-xs text-muted">O contratado continuou na empresa? Preencha quando cada prazo chegar.</p>
      </div>

      {MILESTONES.map(({ days, field }) => {
        const dueAt = concludedAt?.add(days, 'day');
        const isDue = dueAt ? !dueAt.isAfter(dayjs()) : false;

        return (
          <label key={field} className="flex items-center justify-between gap-3 text-sm">
            <span className="flex flex-col">
              <span className="text-foreground">{days} dias</span>
              {dueAt && <span className="text-xs text-muted">{isDue ? `Prazo em ${dueAt.format('DD/MM/YYYY')}` : `Chega em ${dueAt.format('DD/MM/YYYY')}`}</span>}
            </span>

            <select
              value={toValue(process[field])}
              onChange={(event) => handleChange(field, event.target.value)}
              disabled={updateMutation.isPending}
              className="rounded-full border border-border bg-surface px-3 py-1.5 text-sm text-foreground"
            >
              <option value="">Não informado</option>
              <option value="yes">Ficou</option>
              <option value="no">Saiu</option>
            </select>
          </label>
        );
      })}

      {errorMessage && <Toast message={errorMessage} onDismiss={() => setErrorMessage(null)} />}
    </div>
  );
}
