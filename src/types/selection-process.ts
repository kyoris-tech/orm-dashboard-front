import type { ResumeListItem } from './resumes';
import type { JobOpeningStatus } from './job-opening';

export type CandidateStage = 'SCREENING' | 'INTERVIEW' | 'TEST' | 'OFFER' | 'HIRED' | 'REJECTED';

export type SelectionProcessStatus = 'OPEN' | 'CLOSED' | 'CANCELLED' | 'CONCLUDED';

export interface SelectionProcessJobOpeningRef {
  id: string;
  title: string;
  status: JobOpeningStatus;
}

export interface SelectionProcessSelectedResumeRef {
  id: string;
  fullName: string;
  dataJson?: { fullName?: string } | null;
}

export interface SelectionProcessSummary {
  id: string;
  name: string;
  status: SelectionProcessStatus;
  createdAt: string;
  closedAt: string | null;
  cancelledAt: string | null;
  concludedAt: string | null;
  /** Pós-contratação. Nulo = ainda não informado. */
  stayed30Days: boolean | null;
  stayed60Days: boolean | null;
  stayed90Days: boolean | null;
  stages: CandidateStage[];
  jobOpening: SelectionProcessJobOpeningRef | null;
  selectedResume: SelectionProcessSelectedResumeRef | null;
  _count: {
    candidates: number;
  };
}

export type MatchCriterionKind = 'requirement' | 'differential';

export interface MatchCriterionDetail {
  term: string;
  kind: MatchCriterionKind;
  weight: number;
  matched: boolean;
}

export interface SelectionProcessCandidateEntry {
  id: string;
  resumeId: string;
  addedAt: string;
  matchScore: number | null;
  matchDetails?: MatchCriterionDetail[];
  stage: CandidateStage;
  stageChangedAt: string;
  notes: string | null;
  tags: string[];
  rejectionReason: string | null;
  interviewAt: string | null;
  interviewLocation: string | null;
  interviewReminderMinutes: number | null;
  resume: ResumeListItem;
}

export interface SelectionProcessDetail extends SelectionProcessSummary {
  candidates: SelectionProcessCandidateEntry[];
}

export interface CreateSelectionProcessInput {
  name: string;
  resumeIds: string[];
  jobOpeningId?: string;
}

export interface UpdateCandidateInput {
  stage?: CandidateStage;
  notes?: string | null;
  tags?: string[];
  rejectionReason?: string | null;
  interviewAt?: string | null;
  interviewLocation?: string | null;
  interviewReminderMinutes?: number | null;
}

export type CandidateOutcome = 'HIRED' | 'REJECTED' | 'NOT_SELECTED' | 'PROCESS_ENDED' | 'IN_PROGRESS';

export interface CandidateHistoryItem {
  processId: string;
  processName: string;
  jobOpeningTitle: string | null;
  processStatus: SelectionProcessStatus;
  stage: CandidateStage;
  rejectionReason: string | null;
  outcome: CandidateOutcome;
  addedAt: string;
}

export interface UpdateHireOutcomeInput {
  stayed30Days?: boolean | null;
  stayed60Days?: boolean | null;
  stayed90Days?: boolean | null;
}

export interface CandidateEvent {
  id: string;
  type: 'ADDED' | 'STAGE_CHANGED';
  fromStage: CandidateStage | null;
  toStage: CandidateStage | null;
  performedByName: string | null;
  createdAt: string;
}
