import type { CandidateStage } from './selection-process';

export type ResumeSource = 'IMPORT' | 'PUBLIC_LINK' | 'WHATSAPP';

export interface FunnelRow {
  jobOpeningId: string | null;
  title: string;
  stages: Record<CandidateStage, number>;
  totalCandidates: number;
  hires: number;
  avgTimeToHireDays: number | null;
}

export interface RecruiterRow {
  userId: string | null;
  name: string;
  processes: number;
  hires: number;
  avgTimeToHireDays: number | null;
}

export interface SourceRow {
  source: ResumeSource;
  count: number;
}

export interface RetentionRow {
  days: 30 | 60 | 90;
  answered: number;
  stayed: number;
}

export interface RecruitmentReport {
  funnel: FunnelRow[];
  byRecruiter: RecruiterRow[];
  sources: SourceRow[];
  totals: {
    hires: number;
    avgTimeToHireDays: number | null;
    retention: RetentionRow[];
  };
}
