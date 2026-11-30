import type { Metadata } from 'next';
import { EraseMyDataView } from '@/features/public-job-opening/components/EraseMyDataView';

export const metadata: Metadata = {
  title: 'Apagar meus dados · Orm',
  robots: { index: false, follow: false },
};

export default function EraseMyDataPage() {
  return <EraseMyDataView />;
}
