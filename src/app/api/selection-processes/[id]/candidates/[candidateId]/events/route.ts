import { proxyHandler } from '@/lib/http/proxy-handler';

export const GET = proxyHandler({
  method: 'get',
  path: ({ id, candidateId }) => `/selection-processes/${id}/candidates/${candidateId}/events`,
  errorMessage: 'Não foi possível carregar a linha do tempo do candidato.',
});
