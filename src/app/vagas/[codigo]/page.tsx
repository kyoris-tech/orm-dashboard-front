import type { Metadata } from 'next';
import { isAxiosError } from 'axios';
import { backendClient } from '@/lib/http/backend-client';
import { PublicJobOpeningView } from '@/features/public-job-opening/components/PublicJobOpeningView';
import { CONTRACT_TYPE_LABELS, WORK_MODEL_LABELS } from '@/features/job-openings/labels';
import type { PublicJobOpening } from '@/types/public-job-opening';

type FetchResult = { status: 'ok'; jobOpening: PublicJobOpening } | { status: 'restricted' } | { status: 'not-found' };

async function fetchJobOpening(code: string): Promise<FetchResult> {
  try {
    const { data } = await backendClient.get<PublicJobOpening>(`/public/job-openings/${code}`);
    return { status: 'ok', jobOpening: data };
  } catch (error) {
    return isAxiosError(error) && error.response?.status === 403 ? { status: 'restricted' } : { status: 'not-found' };
  }
}

export async function generateMetadata({ params }: { params: Promise<{ codigo: string }> }): Promise<Metadata> {
  const { codigo } = await params;
  const result = await fetchJobOpening(codigo);

  if (result.status === 'restricted') {
    return {
      title: 'Vaga com acesso restrito · Orm',
      robots: { index: false, follow: false },
    };
  }

  if (result.status === 'not-found') {
    return {
      title: 'Vaga não encontrada · Orm',
      robots: { index: false, follow: false },
    };
  }

  const { jobOpening } = result;

  const title = `${jobOpening.title} na ${jobOpening.companyName} · Orm`;
  const description = `Vaga de ${jobOpening.title} na ${jobOpening.companyName}: ${WORK_MODEL_LABELS[jobOpening.workModel]}, ${CONTRACT_TYPE_LABELS[jobOpening.contractType]}. Candidate-se enviando seu currículo pela Orm Intelligence.`;
  const isIndexable = jobOpening.status === 'OPEN' && jobOpening.visibility === 'PUBLIC';

  return {
    title,
    description,
    robots: isIndexable ? undefined : { index: false, follow: false },
    alternates: isIndexable ? { canonical: `/vagas/${codigo}` } : undefined,
    openGraph: {
      title,
      description,
      url: `/vagas/${codigo}`,
      type: 'website',
    },
  };
}

export default async function PublicJobOpeningPage({ params }: { params: Promise<{ codigo: string }> }) {
  const { codigo } = await params;

  return <PublicJobOpeningView code={codigo} />;
}
