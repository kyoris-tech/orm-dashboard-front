import { proxyHandler } from '@/lib/http/proxy-handler';

export const PATCH = proxyHandler({
  method: 'patch',
  path: ({ id, candidateId }) => `/selection-processes/${id}/candidates/${candidateId}`,
  errorMessage: 'Não foi possível atualizar o candidato.',
  body: true,
});
