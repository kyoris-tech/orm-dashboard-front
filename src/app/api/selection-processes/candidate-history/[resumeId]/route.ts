import { proxyHandler } from '@/lib/http/proxy-handler';

export const GET = proxyHandler({
  method: 'get',
  path: ({ resumeId }) => `/selection-processes/candidate-history/${resumeId}`,
  errorMessage: 'Não foi possível carregar o histórico do candidato.',
});
