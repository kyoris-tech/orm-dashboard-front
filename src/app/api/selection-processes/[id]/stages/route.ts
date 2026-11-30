import { proxyHandler } from '@/lib/http/proxy-handler';

export const PATCH = proxyHandler({
  method: 'patch',
  path: ({ id }) => `/selection-processes/${id}/stages`,
  errorMessage: 'Não foi possível atualizar as etapas do processo.',
  body: true,
});
