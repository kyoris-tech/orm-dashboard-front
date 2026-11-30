import { proxyHandler } from '@/lib/http/proxy-handler';

export const GET = proxyHandler({
  method: 'get',
  path: '/reports/recruitment',
  errorMessage: 'Não foi possível carregar os relatórios.',
});
