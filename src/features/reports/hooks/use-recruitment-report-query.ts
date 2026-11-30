'use client';

import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@/lib/query/keys';
import { getRecruitmentReport } from '../api';

const REPORT_STALE_TIME_MS = 60_000;

export function useRecruitmentReportQuery() {
  return useQuery({
    queryKey: queryKeys.reports.recruitment(),
    queryFn: getRecruitmentReport,
    staleTime: REPORT_STALE_TIME_MS,
  });
}
