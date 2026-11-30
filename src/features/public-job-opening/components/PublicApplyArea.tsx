'use client';

import { useMemo, useRef, useState, type ChangeEvent, type DragEvent } from 'react';
import { CircleCheck, CircleFadingArrowUp, Copy, ShieldCheck } from 'lucide-react';
import { buildConsentText } from '../consent';
import { ModalPortal } from '@/components/ui/ModalPortal';
import { extractErrorMessage } from '@/lib/utils/error';
import { useApplyMutation } from '../hooks/use-apply-mutation';

const ALLOWED_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

const MAX_SIZE_MB = 25;
const DEFAULT_ERROR_MESSAGE = 'Falha ao enviar o currículo. Tente novamente.';

export interface PublicApplyAreaProps {
  code: string;
  accessCode?: string;
  companyName: string;
}

export function PublicApplyArea({ code, accessCode, companyName }: PublicApplyAreaProps) {
  const applyMutation = useApplyMutation(code, accessCode);

  const [dragging, setDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [consent, setConsent] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const uploading = applyMutation.isPending;

  function validateFile(candidate: File): boolean {
    if (!ALLOWED_TYPES.includes(candidate.type)) {
      setValidationError('Apenas arquivos PDF ou Word são permitidos.');
      return false;
    }

    if (candidate.size > MAX_SIZE_MB * 1024 * 1024) {
      setValidationError('O arquivo excede o limite de 25 MB.');
      return false;
    }

    setValidationError(null);
    return true;
  }

  function handleFiles(fileList: FileList | null) {
    if (!fileList || fileList.length === 0) {
      return;
    }

    setValidationError(null);
    applyMutation.reset();

    if (!consent) {
      setValidationError('Aceite o tratamento dos seus dados para enviar o currículo.');
      return;
    }

    const candidate = fileList[0];

    if (!validateFile(candidate)) {
      setFile(null);
      return;
    }

    setFile(candidate);
    applyMutation.mutate(candidate, {
      onSuccess: () => {
        setFile(null);

        if (inputRef.current) {
          inputRef.current.value = '';
        }
      },
    });
  }

  function handleInputChange(event: ChangeEvent<HTMLInputElement>) {
    handleFiles(event.target.files);
  }

  function handleDrag(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    event.stopPropagation();

    if (event.type === 'dragenter' || event.type === 'dragover') {
      setDragging(true);
    } else if (event.type === 'dragleave') {
      setDragging(false);
    }
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    event.stopPropagation();
    setDragging(false);
    handleFiles(event.dataTransfer.files);
  }

  const errorMessage = useMemo(() => {
    if (validationError) {
      return validationError;
    }

    if (applyMutation.isError) {
      return extractErrorMessage(applyMutation.error, DEFAULT_ERROR_MESSAGE);
    }

    return null;
  }, [validationError, applyMutation.isError, applyMutation.error]);

  const successMessage = applyMutation.isSuccess ? 'Currículo enviado e processado com sucesso!' : null;
  const deletionToken = applyMutation.data?.deletionToken ?? null;
  const deletionUrl = deletionToken && typeof window !== 'undefined' ? `${window.location.origin}/privacidade/excluir#${deletionToken}` : null;

  async function handleCopyDeletionLink() {
    if (!deletionUrl) {
      return;
    }

    try {
      await navigator.clipboard.writeText(deletionUrl);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    } catch {
      setLinkCopied(false);
    }
  }

  return (
    <div className="relative">
      <label className="flex items-start gap-3 mb-4 text-sm text-foreground cursor-pointer text-left">
        <input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} className="mt-1 shrink-0" />
        <span>{buildConsentText(companyName)}</span>
      </label>

      <div
        className={`border-2 border-dashed rounded-3xl p-10 flex flex-col justify-center items-center text-center transition-all ${
          dragging ? 'border-accent bg-surface-soft' : 'border-muted bg-surface-soft/50'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <div className="flex flex-col items-center gap-4 w-full max-w-sm mx-auto text-center">
          <CircleFadingArrowUp className="h-14 w-14 text-foreground shrink-0" />

          <div className="flex flex-col items-center">
            <h3 className="font-semibold text-2xl text-foreground">{file ? 'Arquivo selecionado' : 'Selecionar arquivo'}</h3>

            {!file && (
              <p className="text-sm text-muted mt-1 leading-snug">
                Tipo de arquivo: PDF ou Word
                <br />
                Limite: 25 MB
              </p>
            )}

            {file && (
              <p className="text-sm text-muted mt-1 leading-snug">
                <span className="font-medium text-foreground">{file.name}</span>
                <br />
                {(file.size / (1024 * 1024)).toFixed(2)} MB
              </p>
            )}
          </div>

          <label
            className={`bg-accent gap-3 h-[3.125rem] w-[12.5rem] flex flex-row items-center text-white justify-center rounded-full text-base font-medium transition mt-2 ${
              consent ? 'cursor-pointer hover:bg-accent-dark' : 'opacity-50 cursor-not-allowed'
            }`}
          >
            <CircleFadingArrowUp size={20} />
            {uploading ? 'Enviando...' : 'Importar'}
            <input
              ref={inputRef}
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleInputChange}
              disabled={uploading || !consent}
              className="hidden"
            />
          </label>

          <p className="text-sm text-muted font-medium">ou arraste o arquivo nessa área</p>
        </div>
      </div>

      {(errorMessage || successMessage) && (
        <p
          className={`mt-6 w-full h-12 flex flex-row items-center justify-center text-sm rounded-2xl text-center font-medium text-foreground ${
            errorMessage ? 'bg-danger/15 border-2 border-danger' : 'bg-accent/15 border-2 border-accent'
          }`}
        >
          <CircleCheck size={22} className="mr-2 text-foreground" />
          {errorMessage || successMessage}
        </p>
      )}

      {deletionUrl && (
        <div className="mt-4 rounded-2xl border border-border bg-surface px-4 py-3 text-left text-sm">
          <p className="flex items-center gap-2 font-medium text-foreground">
            <ShieldCheck size={16} className="text-accent shrink-0" />
            Quer apagar seus dados depois?
          </p>
          <p className="text-muted mt-1">Guarde este link. Ele aparece só agora e é a única forma de apagar o seu currículo por conta própria.</p>
          <div className="mt-2 flex items-center gap-2 rounded-xl bg-surface-soft px-3 py-2">
            <span className="text-xs break-all flex-1">{deletionUrl}</span>
            <button type="button" onClick={handleCopyDeletionLink} aria-label="Copiar link de exclusão" className="shrink-0 text-accent hover:text-accent-dark">
              {linkCopied ? 'Copiado' : <Copy size={16} />}
            </button>
          </div>
        </div>
      )}

      {uploading && (
        <ModalPortal>
          <div className="fixed inset-0 flex flex-col -mt-16 items-center justify-center bg-surface/90 backdrop-blur-md z-[9999] animate-fade-in-delayed">
            <img src="/loader.gif" alt="Carregando" className="w-64 h-64" />
            <p className="text-foreground text-xl -mt-8 font-medium">Aguarde, estamos processando o currículo...</p>
          </div>
        </ModalPortal>
      )}
    </div>
  );
}
