import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import LegalDocumentView from '@/components/LegalDocumentView';
import { TERMS_SECTIONS } from '@/lib/legalContent';

export const metadata: Metadata = {
  title: 'Terms of Service | HitAds.ca',
  description:
    'Read the official HitAds.ca Terms of Service governing account usage, classified listings, fees, and legal policies for Global Canadian Media House Inc.',
  alternates: {
    canonical: 'https://hitads.ca/terms',
  },
};

export default async function TermsPage({
  searchParams,
}: {
  searchParams?: Promise<{ tab?: string }>;
}) {
  const params = searchParams ? await searchParams : undefined;
  if (params?.tab === 'privacy') {
    redirect('/privacy');
  }

  return <LegalDocumentView mode="terms" sections={TERMS_SECTIONS} />;
}
