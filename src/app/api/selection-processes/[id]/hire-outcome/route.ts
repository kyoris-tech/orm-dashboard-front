import { proxyHandler } from '@/lib/http/proxy-handler';

export const PATCH = proxyHandler({
  method: 'patch',
  path: ({ id }) => `/selection-processes/${id}/hire-outcome`,
  errorMessage: 'Não foi possível salvar o acompanhamento pós-contratação.',
  body: true,
});
