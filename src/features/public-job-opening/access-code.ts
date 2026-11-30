import { isAxiosError } from 'axios';

export const ACCESS_CODE_HEADER = 'x-access-code';

export type AccessCodeProblem = 'required' | 'invalid';

export function getAccessCodeProblem(error: unknown): AccessCodeProblem | null {
  if (!isAxiosError<{ code?: string }>(error) || error.response?.status !== 403) {
    return null;
  }

  switch (error.response.data?.code) {
    case 'ACCESS_CODE_REQUIRED':
      return 'required';
    case 'ACCESS_CODE_INVALID':
      return 'invalid';
    default:
      return null;
  }
}

export function accessCodeHeaders(accessCode?: string) {
  return accessCode ? { [ACCESS_CODE_HEADER]: accessCode } : undefined;
}

const storageKey = (code: string) => `orm:job-access-code:${code}`;

export function readStoredAccessCode(code: string): string | undefined {
  try {
    return window.sessionStorage.getItem(storageKey(code)) ?? undefined;
  } catch {
    return undefined;
  }
}

export function storeAccessCode(code: string, accessCode: string | undefined) {
  try {
    if (accessCode) {
      window.sessionStorage.setItem(storageKey(code), accessCode);
    } else {
      window.sessionStorage.removeItem(storageKey(code));
    }
  } catch {}
}
