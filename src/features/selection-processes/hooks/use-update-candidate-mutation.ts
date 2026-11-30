'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '@/lib/query/keys';
import { updateSelectionProcessCandidate } from '../api';
import type { UpdateCandidateInput } from '@/types/selection-process';

export function useUpdateCandidateMutation(processId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ candidateId, input }: { candidateId: string; input: UpdateCandidateInput }) =>
      updateSelectionProcessCandidate(processId, candidateId, input),
    onSuccess: (detail) => {
      queryClient.setQueryData(queryKeys.selectionProcesses.detail(processId), detail);
      queryClient.invalidateQueries({ queryKey: [...queryKeys.selectionProcesses.all, 'candidate-history'] });
      queryClient.invalidateQueries({ queryKey: [...queryKeys.selectionProcesses.all, 'candidate-events'] });
    },
  });
}
