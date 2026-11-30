'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '@/lib/query/keys';
import { updateSelectionProcessStages } from '../api';
import type { CandidateStage } from '@/types/selection-process';

export function useUpdateStagesMutation(processId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (stages: CandidateStage[]) => updateSelectionProcessStages(processId, stages),
    onSuccess: (detail) => {
      queryClient.setQueryData(queryKeys.selectionProcesses.detail(processId), detail);
    },
  });
}
