'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '@/lib/query/keys';
import { updateHireOutcome } from '../api';
import type { UpdateHireOutcomeInput } from '@/types/selection-process';

export function useUpdateHireOutcomeMutation(processId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: UpdateHireOutcomeInput) => updateHireOutcome(processId, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.selectionProcesses.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.reports.all });
    },
  });
}
