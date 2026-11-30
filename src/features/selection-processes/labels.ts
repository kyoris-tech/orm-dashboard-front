import type { CandidateOutcome, CandidateStage, SelectionProcessStatus } from '@/types/selection-process';

export const SELECTION_PROCESS_STATUS_LABELS: Record<SelectionProcessStatus, string> = {
  OPEN: 'Em andamento',
  CLOSED: 'Fechado',
  CANCELLED: 'Cancelado',
  CONCLUDED: 'Concluído',
};

export const SELECTION_PROCESS_STATUS_TONES: Record<SelectionProcessStatus, 'neutral' | 'success' | 'danger' | 'accent'> = {
  OPEN: 'success',
  CLOSED: 'neutral',
  CANCELLED: 'danger',
  CONCLUDED: 'accent',
};

export const CANDIDATE_STAGE_ORDER: CandidateStage[] = ['SCREENING', 'INTERVIEW', 'TEST', 'OFFER', 'HIRED', 'REJECTED'];

export const REQUIRED_CANDIDATE_STAGES: CandidateStage[] = ['SCREENING', 'HIRED', 'REJECTED'];

export const CANDIDATE_STAGE_LABELS: Record<CandidateStage, string> = {
  SCREENING: 'Triagem',
  INTERVIEW: 'Entrevista',
  TEST: 'Teste',
  OFFER: 'Proposta',
  HIRED: 'Contratado',
  REJECTED: 'Reprovado',
};

export const CANDIDATE_STAGE_TONES: Record<CandidateStage, 'neutral' | 'success' | 'danger' | 'accent'> = {
  SCREENING: 'neutral',
  INTERVIEW: 'accent',
  TEST: 'accent',
  OFFER: 'accent',
  HIRED: 'success',
  REJECTED: 'danger',
};

export const CANDIDATE_OUTCOME_LABELS: Record<CandidateOutcome, string> = {
  HIRED: 'Contratado',
  REJECTED: 'Reprovado',
  NOT_SELECTED: 'Outro candidato foi escolhido',
  PROCESS_ENDED: 'Processo encerrado sem contratação',
  IN_PROGRESS: 'Em andamento',
};

export const CANDIDATE_OUTCOME_TONES: Record<CandidateOutcome, 'neutral' | 'success' | 'danger' | 'accent'> = {
  HIRED: 'success',
  REJECTED: 'danger',
  NOT_SELECTED: 'neutral',
  PROCESS_ENDED: 'neutral',
  IN_PROGRESS: 'accent',
};
