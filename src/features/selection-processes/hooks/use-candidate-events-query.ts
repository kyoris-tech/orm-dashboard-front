'use client';

import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@/lib/query/keys';
import { getCandidateEvents } from '../api';

export function useCandidateEventsQuery(processId: string, candidateId: string) {
  return useQuery({
    queryKey: queryKeys.selectionProcesses.candidateEvents(processId, candidateId),
    queryFn: () => getCandidateEvents(processId, candidateId),
  });
}
