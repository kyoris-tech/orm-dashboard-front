'use client';

import { useEffect, useMemo, useState } from 'react';
import dayjs from 'dayjs';
import { AnimatePresence, motion } from 'framer-motion';
import { Bell, CalendarClock, Clock, MapPin, Settings2, X } from 'lucide-react';
import { formatCurrency } from '@/lib/utils/currency';
import { ModalPortal } from '@/components/ui/ModalPortal';
import { Badge } from '@/components/ui/Badge';
import { Toast } from '@/components/ui/Toast';
import { useEscapeToClose } from '@/lib/hooks/use-escape-to-close';
import { extractErrorMessage } from '@/lib/utils/error';
import { scoreTone } from '@/lib/utils/score';
import { cn } from '@/lib/utils/cn';
import { useSelectionProcessQuery } from '../hooks/use-selection-process-query';
import { useUpdateCandidateMutation } from '../hooks/use-update-candidate-mutation';
import { useUpdateStagesMutation } from '../hooks/use-update-stages-mutation';
import { CANDIDATE_STAGE_LABELS, CANDIDATE_STAGE_ORDER, CANDIDATE_STAGE_TONES, REQUIRED_CANDIDATE_STAGES } from '../labels';
import { CandidateDetailDialog } from './CandidateDetailDialog';
import type { CandidateStage, SelectionProcessCandidateEntry } from '@/types/selection-process';

const REMINDER_REFRESH_MS = 60_000;
const DRAG_DATA_TYPE = 'application/x-orm-candidate';

function isReminderDue(entry: SelectionProcessCandidateEntry, now: number): boolean {
  if (!entry.interviewAt || entry.interviewReminderMinutes === null) {
    return false;
  }

  const interviewAt = dayjs(entry.interviewAt).valueOf();
  const remindAt = interviewAt - entry.interviewReminderMinutes * 60_000;

  return now >= remindAt && now <= interviewAt;
}

export interface SelectionProcessBoardProps {
  processId: string | null;
  onClose: () => void;
}

export function SelectionProcessBoard({ processId, onClose }: SelectionProcessBoardProps) {
  useEscapeToClose(Boolean(processId), onClose);

  return (
    <ModalPortal>
      <AnimatePresence>
        {processId && (
          <motion.div
            className="fixed inset-0 z-[60] bg-surface flex flex-col"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18 }}
          >
            <BoardContent processId={processId} onClose={onClose} />
          </motion.div>
        )}
      </AnimatePresence>
    </ModalPortal>
  );
}

function BoardContent({ processId, onClose }: { processId: string; onClose: () => void }) {
  const processQuery = useSelectionProcessQuery(processId);
  const updateCandidateMutation = useUpdateCandidateMutation(processId);
  const updateStagesMutation = useUpdateStagesMutation(processId);

  const [openEntryId, setOpenEntryId] = useState<string | null>(null);
  const [promptRejectionReason, setPromptRejectionReason] = useState(false);
  const [dragOverStage, setDragOverStage] = useState<CandidateStage | null>(null);
  const [isStageConfigOpen, setIsStageConfigOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const interval = window.setInterval(() => setNow(Date.now()), REMINDER_REFRESH_MS);
    return () => window.clearInterval(interval);
  }, []);

  const process = processQuery.data;
  const isReadOnly = process?.status !== 'OPEN';
  const stages = process?.stages ?? CANDIDATE_STAGE_ORDER;

  const columns = useMemo(
    () => stages.map((stage) => ({ stage, entries: (process?.candidates ?? []).filter((entry) => entry.stage === stage) })),
    [stages, process?.candidates],
  );

  const reminders = useMemo(
    () => (process?.candidates ?? []).filter((entry) => isReminderDue(entry, now)),
    [process?.candidates, now],
  );

  const openEntry = process?.candidates.find((entry) => entry.id === openEntryId) ?? null;

  function moveCandidate(entry: SelectionProcessCandidateEntry, stage: CandidateStage) {
    if (isReadOnly || entry.stage === stage) {
      return;
    }

    updateCandidateMutation.mutate(
      { candidateId: entry.id, input: { stage } },
      {
        onSuccess: () => {
          if (stage === 'REJECTED') {
            setPromptRejectionReason(true);
            setOpenEntryId(entry.id);
          }
        },
        onError: (error) => setErrorMessage(extractErrorMessage(error)),
      },
    );
  }

  function handleDrop(event: React.DragEvent, stage: CandidateStage) {
    event.preventDefault();
    setDragOverStage(null);

    const candidateId = event.dataTransfer.getData(DRAG_DATA_TYPE);
    const entry = process?.candidates.find((candidate) => candidate.id === candidateId);

    if (entry) {
      moveCandidate(entry, stage);
    }
  }

  function toggleStage(stage: CandidateStage) {
    const enabled = stages.includes(stage) ? stages.filter((item) => item !== stage) : [...stages, stage];

    updateStagesMutation.mutate(enabled, {
      onError: (error) => setErrorMessage(extractErrorMessage(error)),
    });
  }

  function closeDetail() {
    setOpenEntryId(null);
    setPromptRejectionReason(false);
  }

  return (
    <>
      <header className="flex items-center justify-between gap-4 border-b border-border px-6 py-4">
        <div className="flex flex-col min-w-0">
          <h2 className="text-xl font-semibold text-foreground truncate">{process?.name ?? 'Quadro do processo'}</h2>
          <span className="text-xs text-muted truncate">
            {process?.jobOpening?.title ?? 'Sem vaga vinculada'}
            {isReadOnly && process ? ' · Processo encerrado, somente leitura' : ' · Arraste os candidatos entre as etapas'}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {!isReadOnly && (
            <button
              type="button"
              onClick={() => setIsStageConfigOpen((current) => !current)}
              aria-expanded={isStageConfigOpen}
              className="inline-flex items-center gap-2 text-sm text-accent border border-accent/30 rounded-full px-4 py-2 hover:bg-accent/5 transition"
            >
              <Settings2 size={16} />
              Etapas
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar quadro"
            title="Fechar quadro"
            className="rounded-full p-2 text-muted hover:text-accent hover:bg-surface-soft transition"
          >
            <X size={20} />
          </button>
        </div>
      </header>

      {isStageConfigOpen && !isReadOnly && (
        <div className="border-b border-border bg-surface-soft px-6 py-3 flex flex-wrap items-center gap-x-5 gap-y-2">
          <span className="text-xs text-muted">Etapas ativas neste processo:</span>

          {CANDIDATE_STAGE_ORDER.map((stage) => {
            const isRequired = REQUIRED_CANDIDATE_STAGES.includes(stage);

            return (
              <label key={stage} className={cn('flex items-center gap-2 text-sm', isRequired ? 'text-muted' : 'text-foreground cursor-pointer')}>
                <input
                  type="checkbox"
                  checked={stages.includes(stage)}
                  disabled={isRequired || updateStagesMutation.isPending}
                  onChange={() => toggleStage(stage)}
                />
                {CANDIDATE_STAGE_LABELS[stage]}
              </label>
            );
          })}

          <span className="text-xs text-muted">Triagem, Contratado e Reprovado são fixas.</span>
        </div>
      )}

      {reminders.length > 0 && (
        <div className="border-b border-border bg-accent/10 px-6 py-3 flex flex-col gap-1" role="status">
          {reminders.map((entry) => (
            <button key={entry.id} type="button" onClick={() => setOpenEntryId(entry.id)} className="flex items-center gap-2 text-sm text-foreground text-left">
              <Bell size={16} className="text-accent shrink-0" />
              <span>
                Entrevista com <strong>{entry.resume.dataJson?.fullName ?? entry.resume.fullName}</strong> às {dayjs(entry.interviewAt).format('HH:mm')}
                {entry.interviewLocation ? ` · ${entry.interviewLocation}` : ''}
              </span>
            </button>
          ))}
        </div>
      )}

      <div className="flex-1 min-h-0 overflow-x-auto overflow-y-hidden px-6 py-5">
        {processQuery.isLoading ? (
          <p className="text-sm text-muted">Carregando quadro...</p>
        ) : processQuery.isError || !process ? (
          <p className="text-sm text-muted">Não foi possível carregar o quadro.</p>
        ) : (
          <div className="flex gap-4 h-full min-w-max">
            {columns.map(({ stage, entries }) => (
              <section
                key={stage}
                aria-label={CANDIDATE_STAGE_LABELS[stage]}
                onDragOver={(event) => {
                  if (!isReadOnly) {
                    event.preventDefault();
                    setDragOverStage(stage);
                  }
                }}
                onDragLeave={() => setDragOverStage((current) => (current === stage ? null : current))}
                onDrop={(event) => handleDrop(event, stage)}
                className={cn(
                  'w-72 shrink-0 flex flex-col rounded-2xl border bg-surface-soft/60 transition',
                  dragOverStage === stage ? 'border-accent bg-accent/5' : 'border-border',
                )}
              >
                <div className="flex items-center justify-between gap-2 px-4 py-3">
                  <Badge tone={CANDIDATE_STAGE_TONES[stage]}>{CANDIDATE_STAGE_LABELS[stage]}</Badge>
                  <span className="text-xs text-muted">{entries.length}</span>
                </div>

                <div className="flex-1 min-h-0 overflow-y-auto px-3 pb-3 flex flex-col gap-3">
                  {entries.length === 0 && <p className="text-xs text-muted text-center py-6">Nenhum candidato</p>}

                  {entries.map((entry) => (
                    <CandidateCard
                      key={entry.id}
                      entry={entry}
                      stages={stages}
                      isReadOnly={isReadOnly}
                      onOpen={() => setOpenEntryId(entry.id)}
                      onMove={(target) => moveCandidate(entry, target)}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>

      <CandidateDetailDialog
        processId={processId}
        entry={openEntry}
        stages={stages}
        jobTitle={process?.jobOpening?.title ?? null}
        isReadOnly={isReadOnly}
        promptRejectionReason={promptRejectionReason}
        onClose={closeDetail}
      />

      {errorMessage && <Toast message={errorMessage} onDismiss={() => setErrorMessage(null)} />}
    </>
  );
}

interface CandidateCardProps {
  entry: SelectionProcessCandidateEntry;
  stages: CandidateStage[];
  isReadOnly: boolean;
  onOpen: () => void;
  onMove: (stage: CandidateStage) => void;
}

function CandidateCard({ entry, stages, isReadOnly, onOpen, onMove }: CandidateCardProps) {
  const data = entry.resume.dataJson;
  const name = data?.fullName ?? entry.resume.fullName;
  const location = [data?.location?.neighborhood, data?.location?.city, data?.location?.state].filter(Boolean).join(', ');
  const daysInStage = dayjs().diff(dayjs(entry.stageChangedAt), 'day');
  const facts = [
    data?.salaryExpectation ? `Pretensão ${formatCurrency(data.salaryExpectation)}` : null,
    data?.driverLicense?.length ? `CNH ${data.driverLicense.join('/')}` : null,
    data?.availability || null,
  ].filter((fact): fact is string => Boolean(fact));

  return (
    <div
      draggable={!isReadOnly}
      onDragStart={(event) => {
        event.dataTransfer.setData(DRAG_DATA_TYPE, entry.id);
        event.dataTransfer.effectAllowed = 'move';
      }}
      className={cn('bg-surface border border-border rounded-xl p-3 flex flex-col gap-2 shadow-sm', !isReadOnly && 'cursor-grab active:cursor-grabbing')}
    >
      <button type="button" onClick={onOpen} className="flex items-start justify-between gap-2 text-left">
        <span className="text-sm font-medium text-foreground">{name}</span>

        {entry.matchScore !== null && (
          <span title="Percentual de adesão à vaga" className={cn('px-2 py-0.5 rounded-full text-white text-[11px] font-semibold shrink-0', scoreTone(entry.matchScore))}>
            {entry.matchScore}%
          </span>
        )}
      </button>

      {data?.role && <p className="text-xs text-foreground/80 truncate">{data.role}</p>}

      {location && (
        <span className="inline-flex items-center gap-1.5 text-xs text-muted">
          <MapPin size={14} className="shrink-0" />
          <span className="truncate">{location}</span>
        </span>
      )}

      {facts.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {facts.map((fact) => (
            <span key={fact} className="px-2 py-0.5 rounded-full border border-border text-muted text-[11px]">
              {fact}
            </span>
          ))}
        </div>
      )}

      {entry.tags.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {entry.tags.map((tag) => (
            <span key={tag} className="px-2 py-0.5 rounded-full bg-surface-soft text-accent text-[11px]">
              {tag}
            </span>
          ))}
        </div>
      )}

      {entry.interviewAt && (
        <span className="inline-flex items-center gap-1.5 text-xs text-muted">
          <CalendarClock size={14} />
          {dayjs(entry.interviewAt).format('DD/MM [às] HH:mm')}
        </span>
      )}

      <span className="inline-flex items-center gap-1.5 text-[11px] text-muted">
        <Clock size={12} />
        {daysInStage === 0 ? 'Na etapa desde hoje' : `Na etapa há ${daysInStage} dia${daysInStage === 1 ? '' : 's'}`}
      </span>

      {entry.stage === 'REJECTED' && entry.rejectionReason && <p className="text-xs text-muted line-clamp-2">{entry.rejectionReason}</p>}

      {!isReadOnly && (
        <select
          aria-label={`Mover ${name} para outra etapa`}
          value={entry.stage}
          onChange={(event) => onMove(event.target.value as CandidateStage)}
          className="text-xs rounded-full border border-border bg-surface text-muted px-2 py-1"
        >
          {stages.map((stage) => (
            <option key={stage} value={stage}>
              {stage === entry.stage ? `Etapa: ${CANDIDATE_STAGE_LABELS[stage]}` : `Mover para ${CANDIDATE_STAGE_LABELS[stage]}`}
            </option>
          ))}
        </select>
      )}
    </div>
  );
}
