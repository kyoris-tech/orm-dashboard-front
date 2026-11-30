'use client';

import { useState } from 'react';
import { Lock } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import type { AccessCodeProblem } from '../access-code';

export interface PublicAccessCodeGateProps {
  problem: AccessCodeProblem;
  isChecking?: boolean;
  onSubmit: (accessCode: string) => void;
}

export function PublicAccessCodeGate({ problem, isChecking, onSubmit }: PublicAccessCodeGateProps) {
  const [value, setValue] = useState('');

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    const trimmed = value.trim();

    if (trimmed) {
      onSubmit(trimmed);
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] w-full px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-sm flex flex-col items-center text-center gap-4">
        <span className="bg-surface-soft text-accent rounded-full p-4">
          <Lock size={28} />
        </span>

        <h1 className="text-2xl font-bold text-foreground">Vaga com acesso restrito</h1>
        <p className="text-sm text-muted">Digite o código de acesso que você recebeu junto com o link para ver a vaga e se candidatar.</p>

        <Input
          label="Código de acesso"
          icon={Lock}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          error={problem === 'invalid' && !isChecking ? 'Código de acesso inválido.' : undefined}
          autoComplete="off"
          autoFocus
        />

        <Button type="submit" disabled={isChecking || !value.trim()}>
          {isChecking ? 'Verificando...' : 'Acessar vaga'}
        </Button>
      </form>
    </div>
  );
}
