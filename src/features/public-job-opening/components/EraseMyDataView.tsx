'use client';

import { useState, useSyncExternalStore } from 'react';
import { ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { extractErrorMessage } from '@/lib/utils/error';
import { eraseCandidateData } from '../api';

function subscribeToHash(onChange: () => void) {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
}

const readToken = () => window.location.hash.replace(/^#/, '');
const readTokenOnServer = () => '';

export function EraseMyDataView() {
  // O token vem no fragmento (#), que o navegador não envia ao servidor.
  const token = useSyncExternalStore(subscribeToHash, readToken, readTokenOnServer);
  const [status, setStatus] = useState<'idle' | 'working' | 'done'>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleErase() {
    setStatus('working');
    setErrorMessage(null);

    try {
      await eraseCandidateData(token);
      setStatus('done');
    } catch (error) {
      setErrorMessage(extractErrorMessage(error, 'Não foi possível apagar os dados. Tente novamente.'));
      setStatus('idle');
    }
  }

  return (
    <div className="w-full max-w-md px-6 py-10 flex flex-col items-center text-center gap-4">
      <span className="bg-surface text-accent rounded-full p-4">
        <ShieldCheck size={28} />
      </span>

      {status === 'done' ? (
        <>
          <h1 className="text-2xl font-bold text-foreground">Dados apagados</h1>
          <p className="text-sm text-muted">Seu currículo e seus dados de contato foram removidos. Este link não funciona mais.</p>
        </>
      ) : !token ? (
        <>
          <h1 className="text-2xl font-bold text-foreground">Link incompleto</h1>
          <p className="text-sm text-muted">Use o link completo que você recebeu ao enviar seu currículo.</p>
        </>
      ) : (
        <>
          <h1 className="text-2xl font-bold text-foreground">Apagar meus dados</h1>
          <p className="text-sm text-muted">
            Isso remove o seu currículo, nome, e-mail e telefone da plataforma. Não dá para desfazer. O registro de que houve uma candidatura continua, sem identificar você.
          </p>

          {errorMessage && <p className="text-sm text-danger">{errorMessage}</p>}

          <Button type="button" onClick={handleErase} loading={status === 'working'}>
            Apagar meus dados
          </Button>
        </>
      )}
    </div>
  );
}
