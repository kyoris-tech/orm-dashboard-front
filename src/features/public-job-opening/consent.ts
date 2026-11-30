/** Versão gravada junto com o aceite. Mudou o texto, mude a versão (e a do backend: CONSENT_VERSION). */
export const CONSENT_VERSION = 'lgpd-v1';

export function buildConsentText(companyName: string): string {
  return `Li e concordo que a ${companyName} e a Orm Intelligence tratem os dados do meu currículo, inclusive os extraídos automaticamente por inteligência artificial, para avaliar a minha candidatura a esta vaga e entrar em contato comigo sobre o processo seletivo. Posso pedir a exclusão dos meus dados a qualquer momento.`;
}
