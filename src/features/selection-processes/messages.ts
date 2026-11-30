import dayjs from 'dayjs';
import type { ResumeListItem } from '@/types/resumes';
import type { SelectionProcessCandidateEntry } from '@/types/selection-process';

export type MessageTemplateKind = 'invite' | 'approval' | 'rejection';

export const MESSAGE_TEMPLATE_LABELS: Record<MessageTemplateKind, string> = {
  invite: 'Convite para entrevista',
  approval: 'Aprovação',
  rejection: 'Reprovação',
};

export interface MessageContext {
  entry: SelectionProcessCandidateEntry;
  companyName: string;
  jobTitle: string | null;
}

function firstName(resume: ResumeListItem): string {
  const fullName = resume.dataJson?.fullName ?? resume.fullName ?? '';
  return fullName.trim().split(/\s+/)[0] || 'tudo bem';
}

function describeInterview(entry: SelectionProcessCandidateEntry): string {
  if (!entry.interviewAt) {
    return 'Em breve entraremos em contato com a data e o local.';
  }

  const when = dayjs(entry.interviewAt).format('DD/MM/YYYY [às] HH:mm');
  const where = entry.interviewLocation ? ` Local: ${entry.interviewLocation}.` : '';

  return `Sugerimos ${when}.${where} Pode confirmar sua presença?`;
}

export function buildMessage(kind: MessageTemplateKind, { entry, companyName, jobTitle }: MessageContext): { subject: string; body: string } {
  const name = firstName(entry.resume);
  const role = jobTitle ? `a vaga de ${jobTitle}` : 'o nosso processo seletivo';

  switch (kind) {
    case 'invite':
      return {
        subject: `Convite para entrevista - ${companyName}`,
        body: `Olá, ${name}! Aqui é da ${companyName}. Gostamos do seu currículo para ${role} e queremos conversar com você. ${describeInterview(entry)}`,
      };
    case 'approval':
      return {
        subject: `Atualização do seu processo - ${companyName}`,
        body: `Olá, ${name}! Temos uma boa notícia: você avançou no processo para ${role} na ${companyName}. Em breve falaremos sobre os próximos passos. Parabéns!`,
      };
    case 'rejection':
      return {
        subject: `Retorno do processo seletivo - ${companyName}`,
        body: `Olá, ${name}! Agradecemos muito o seu interesse em ${role} na ${companyName}. Neste momento seguiremos com outros candidatos, mas manteremos seu currículo em nosso banco para futuras oportunidades. Desejamos sucesso!`,
      };
  }
}

export function toWhatsappNumber(rawPhone: string | undefined): string {
  const digits = (rawPhone ?? '').replace(/\D/g, '');

  if (digits.length < 10) {
    return '';
  }

  return digits.length <= 11 ? `55${digits}` : digits;
}

export function buildWhatsappUrl(phone: string, body: string): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(body)}`;
}

export function buildMailtoUrl(email: string, subject: string, body: string): string {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
