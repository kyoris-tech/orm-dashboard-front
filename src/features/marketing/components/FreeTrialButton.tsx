import { cn } from '@/lib/utils/cn';
import { buildWhatsappLink } from '@/lib/utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

const TRIAL_MESSAGE = 'Olá! Gostaria de solicitar o acesso de 7 dias grátis à Orm Intelligence.';

export interface FreeTrialButtonProps {
  className?: string;
}

export function FreeTrialButton({ className }: FreeTrialButtonProps) {
  return (
    <a
      href={buildWhatsappLink(TRIAL_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full border border-accent text-accent font-semibold hover:bg-accent hover:text-white transition',
        className,
      )}
    >
      <WhatsAppIcon className="h-5 w-5" />
      Pegar acesso de 7 dias grátis
    </a>
  );
}
