'use client';

import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@/lib/query/keys';
import { getCandidateHistory } from '../api';

export function useCandidateHistoryQuery(resumeId: string | null) {
  return useQuery({
    queryKey: queryKeys.selectionProcesses.candidateHistory(resumeId ?? 'idle'),
    queryFn: () => getCandidateHistory(resumeId as string),
    enabled: Boolean(resumeId),
  });
}
