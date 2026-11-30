import { proxyHandler } from '@/lib/http/proxy-handler';

export const POST = proxyHandler({
  method: 'post',
  path: '/public/candidates/erase',
  errorMessage: 'Não foi possível apagar os dados.',
  body: true,
  public: true,
});
