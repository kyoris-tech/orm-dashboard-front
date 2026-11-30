'use client';

import { useId, useState } from 'react';
import dayjs from 'dayjs';
import { Copy, Mail, MessageCircle } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { Badge } from '@/components/ui/Badge';
import { Select } from '@/components/ui/Select';
import { Input } from '@/components/ui/Input';
import { TagListInput } from '@/components/ui/TagListInput';
import { ModalActions } from '@/components/ui/ModalActions';
import { Toast } from '@/components/ui/Toast';
import { extractErrorMessage } from '@/lib/utils/error';
import { useSessionUser } from '@/context/SessionProvider';
import { useUpdateCandidateMutation } from '../hooks/use-update-candidate-mutation';
import { useCandidateHistoryQuery } from '../hooks/use-candidate-history-query';
import { useCandidateEventsQuery } from '../hooks/use-candidate-events-query';
import {
  CANDIDATE_OUTCOME_LABELS,
  CANDIDATE_OUTCOME_TONES,
  CANDIDATE_STAGE_LABELS,
  CANDIDATE_STAGE_TONES,
} from '../labels';
import {
  MESSAGE_TEMPLATE_LABELS,
  buildMailtoUrl,
  buildMessage,
  buildWhatsappUrl,
  toWhatsappNumber,
  type MessageTemplateKind,
} from '../messages';
import type { CandidateStage, SelectionProcessCandidateEntry } from '@/types/selection-process';

const DATETIME_INPUT_FORMAT = 'YYYY-MM-DDTHH:mm';
const TEMPLATE_KINDS: MessageTemplateKind[] = ['invite', 'approval', 'rejection'];

const REMINDER_OPTIONS = [
  { value: '', label: 'Sem lembrete' },
  { value: '15', label: 'Lembrar 15 minutos antes' },
  { value: '60', label: 'Lembrar 1 hora antes' },
  { value: '1440', label: 'Lembrar 1 dia antes' },
];

const TEXTAREA_CLASS =
  'w-full rounded-2xl border border-border bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted resize-y min-h-[88px]';

export interface CandidateDetailDialogProps {
  processId: string;
  entry: SelectionProcessCandidateEntry | null;
  stages: CandidateStage[];
  jobTitle: string | null;
  isReadOnly: boolean;
  promptRejectionReason?: boolean;
  onClose: () => void;
}

export function CandidateDetailDialog(props: CandidateDetailDialogProps) {
  const { entry, onClose } = props;

  return (
    <Modal isOpen={Boolean(entry)} onClose={onClose} elevated size="lg" className="max-h-[90vh]">
      {entry && <CandidateDetailForm key={entry.id} {...props} entry={entry} />}
    </Modal>
  );
}

function CandidateDetailForm({
  processId,
  entry,
  stages,
  jobTitle,
  isReadOnly,
  promptRejectionReason,
  onClose,
}: CandidateDetailDialogProps & { entry: SelectionProcessCandidateEntry }) {
  const formId = useId();
  const session = useSessionUser();
  const updateCandidateMutation = useUpdateCandidateMutation(processId);
  const historyQuery = useCandidateHistoryQuery(entry.resumeId);
  const eventsQuery = useCandidateEventsQuery(processId, entry.id);

  const [stage, setStage] = useState<CandidateStage>(entry.stage);
  const [notes, setNotes] = useState(entry.notes ?? '');
  const [tags, setTags] = useState<string[]>(entry.tags);
  const [rejectionReason, setRejectionReason] = useState(entry.rejectionReason ?? '');
  const [interviewAt, setInterviewAt] = useState(entry.interviewAt ? dayjs(entry.interviewAt).format(DATETIME_INPUT_FORMAT) : '');
  const [interviewLocation, setInterviewLocation] = useState(entry.interviewLocation ?? '');
  const [reminder, setReminder] = useState(entry.interviewReminderMinutes === null ? '' : String(entry.interviewReminderMinutes));
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copiedKind, setCopiedKind] = useState<MessageTemplateKind | null>(null);

  const fullName = entry.resume.dataJson?.fullName ?? entry.resume.fullName;
  const email = entry.resume.dataJson?.email;
  const whatsappNumber = toWhatsappNumber(entry.resume.dataJson?.phones?.[0]);
  const companyName = session?.companyName ?? 'nossa empresa';
  const consentGivenAt = entry.resume.candidate?.consentGivenAt ?? null;

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    updateCandidateMutation.mutate(
      {
        candidateId: entry.id,
        input: {
          stage,
          notes: notes.trim() || null,
          tags,
          rejectionReason: stage === 'REJECTED' ? rejectionReason.trim() || null : null,
          interviewAt: interviewAt ? dayjs(interviewAt).toISOString() : null,
          interviewLocation: interviewAt ? interviewLocation.trim() || null : null,
          interviewReminderMinutes: interviewAt && reminder !== '' ? Number(reminder) : null,
        },
      },
      {
        onSuccess: onClose,
        onError: (error) => setErrorMessage(extractErrorMessage(error)),
      },
    );
  }

  async function handleCopy(kind: MessageTemplateKind) {
    const { body } = buildMessage(kind, { entry, companyName, jobTitle });

    try {
      await navigator.clipboard.writeText(body);
      setCopiedKind(kind);
      setTimeout(() => setCopiedKind(null), 2000);
    } catch {
      setCopiedKind(null);
    }
  }

  const stageOptions = stages.map((value) => ({ value, label: CANDIDATE_STAGE_LABELS[value] }));
  const otherProcesses = (historyQuery.data ?? []).filter((item) => item.processId !== processId);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-6">
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col">
            <h2 className="text-2xl font-semibold text-accent">{fullName}</h2>
            <span className="text-xs text-muted">{[email, entry.resume.dataJson?.phones?.[0]].filter(Boolean).join(' · ') || 'Sem contato'}</span>
          </div>
          <Badge tone={CANDIDATE_STAGE_TONES[entry.stage]}>{CANDIDATE_STAGE_LABELS[entry.stage]}</Badge>
        </div>

        <p className="text-xs text-muted -mt-3">
          {consentGivenAt
            ? `Consentimento LGPD aceito em ${dayjs(consentGivenAt).format('DD/MM/YYYY [às] HH:mm')} (candidatura pelo link público).`
            : 'Sem registro de consentimento: currículo importado pela equipe.'}
        </p>

        <form id={formId} onSubmit={handleSubmit} className="flex flex-col gap-5">
          <fieldset disabled={isReadOnly} className="flex flex-col gap-5 min-w-0">
            <label className="flex flex-col gap-1.5">
              <span className="text-sm text-muted">Etapa</span>
              <Select options={stageOptions} value={stage} onChange={(event) => setStage(event.target.value as CandidateStage)} />
            </label>

            {stage === 'REJECTED' && (
              <label className="flex flex-col gap-1.5">
                <span className={promptRejectionReason && !rejectionReason ? 'text-sm text-danger font-medium' : 'text-sm text-muted'}>
                  Motivo da reprovação
                </span>
                <textarea
                  className={TEXTAREA_CLASS}
                  value={rejectionReason}
                  onChange={(event) => setRejectionReason(event.target.value)}
                  maxLength={500}
                  placeholder="Ex: Não atende ao requisito de experiência com logística"
                  autoFocus={promptRejectionReason}
                />
              </label>
            )}

            <label className="flex flex-col gap-1.5">
              <span className="text-sm text-muted">Anotações</span>
              <textarea
                className={TEXTAREA_CLASS}
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                maxLength={4000}
                placeholder="Impressões, pontos fortes, combinados com o candidato..."
              />
            </label>

            <TagListInput label="Etiquetas" values={tags} onChange={setTags} placeholder="Ex: Indicação, Fala inglês, Urgente" />

            <div className="flex flex-col gap-3 border border-border rounded-2xl p-4">
              <p className="text-sm font-medium text-foreground">Entrevista</p>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs text-muted">Data e horário</span>
                <input
                  type="datetime-local"
                  value={interviewAt}
                  onChange={(event) => setInterviewAt(event.target.value)}
                  className="w-full h-[50px] px-4 rounded-full border border-border bg-surface text-foreground"
                />
              </label>

              {interviewAt && (
                <>
                  <Input label="Local ou link da reunião" value={interviewLocation} onChange={(event) => setInterviewLocation(event.target.value)} maxLength={300} />

                  <Select options={REMINDER_OPTIONS} value={reminder} onChange={(event) => setReminder(event.target.value)} />
                </>
              )}

              <p className="text-xs text-muted">
                O lembrete aparece no quadro do processo quando o horário se aproxima. Ele não envia mensagens sozinho.
              </p>
            </div>
          </fieldset>
        </form>

        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium text-foreground">Linha do tempo</p>

          {eventsQuery.isLoading ? (
            <p className="text-xs text-muted">Carregando...</p>
          ) : (eventsQuery.data ?? []).length === 0 ? (
            <p className="text-xs text-muted">Nenhum evento registrado.</p>
          ) : (
            <ol className="flex flex-col gap-2 border-l border-border pl-4">
              {(eventsQuery.data ?? []).map((event) => (
                <li key={event.id} className="text-xs text-foreground">
                  <span className="text-muted">{dayjs(event.createdAt).format('DD/MM/YYYY HH:mm')}</span>
                  {' · '}
                  {event.type === 'ADDED'
                    ? `Entrou no processo${event.toStage ? ` em ${CANDIDATE_STAGE_LABELS[event.toStage]}` : ''}`
                    : `${event.fromStage ? CANDIDATE_STAGE_LABELS[event.fromStage] : '—'} → ${event.toStage ? CANDIDATE_STAGE_LABELS[event.toStage] : '—'}`}
                  {event.performedByName ? <span className="text-muted"> ({event.performedByName})</span> : null}
                </li>
              ))}
            </ol>
          )}
        </div>

        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium text-foreground">Mensagens prontas</p>

          <ul className="flex flex-col gap-2">
            {TEMPLATE_KINDS.map((kind) => {
              const { subject, body } = buildMessage(kind, { entry, companyName, jobTitle });

              return (
                <li key={kind} className="flex items-center justify-between gap-2 border border-border rounded-xl px-4 py-2">
                  <span className="text-sm text-foreground">{MESSAGE_TEMPLATE_LABELS[kind]}</span>

                  <span className="flex items-center gap-1">
                    {whatsappNumber ? (
                      <a
                        href={buildWhatsappUrl(whatsappNumber, body)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-accent hover:text-accent-dark px-2 py-1"
                      >
                        <MessageCircle size={14} />
                        WhatsApp
                      </a>
                    ) : null}

                    {email ? (
                      <a
                        href={buildMailtoUrl(email, subject, body)}
                        className="inline-flex items-center gap-1 text-xs text-accent hover:text-accent-dark px-2 py-1"
                      >
                        <Mail size={14} />
                        E-mail
                      </a>
                    ) : null}

                    <button
                      type="button"
                      onClick={() => handleCopy(kind)}
                      className="inline-flex items-center gap-1 text-xs text-muted hover:text-foreground px-2 py-1"
                    >
                      <Copy size={14} />
                      {copiedKind === kind ? 'Copiado' : 'Copiar'}
                    </button>
                  </span>
                </li>
              );
            })}
          </ul>

          <p className="text-xs text-muted">
            Abre o WhatsApp ou o seu e-mail com o texto pronto. Você revisa e envia. A Orm não envia nada sozinha.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium text-foreground">Histórico em outras vagas</p>

          {historyQuery.isLoading ? (
            <p className="text-xs text-muted">Carregando histórico...</p>
          ) : otherProcesses.length === 0 ? (
            <p className="text-xs text-muted">Este candidato ainda não participou de outros processos.</p>
          ) : (
            <ul className="flex flex-col gap-2">
              {otherProcesses.map((item) => (
                <li key={item.processId} className="flex items-center justify-between gap-3 border border-border rounded-xl px-4 py-2">
                  <span className="flex flex-col min-w-0">
                    <span className="text-sm text-foreground truncate">{item.jobOpeningTitle ?? item.processName}</span>
                    <span className="text-xs text-muted truncate">
                      {dayjs(item.addedAt).format('DD/MM/YYYY')}
                      {item.rejectionReason ? ` · ${item.rejectionReason}` : ''}
                    </span>
                  </span>
                  <Badge tone={CANDIDATE_OUTCOME_TONES[item.outcome]} className="shrink-0">
                    {CANDIDATE_OUTCOME_LABELS[item.outcome]}
                  </Badge>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="border-t border-border pt-4">
        {isReadOnly ? (
          <button type="button" onClick={onClose} className="w-full py-3 rounded-full border border-border text-muted">
            Fechar
          </button>
        ) : (
          <ModalActions formId={formId} submitLabel="Salvar" cancelLabel="Fechar" onCancel={onClose} isSubmitting={updateCandidateMutation.isPending} />
        )}
      </div>

      {errorMessage && <Toast message={errorMessage} onDismiss={() => setErrorMessage(null)} />}
    </div>
  );
}
