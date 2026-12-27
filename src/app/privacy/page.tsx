import type { Metadata } from 'next';
import LegalDocumentView from '@/components/LegalDocumentView';
import { PRIVACY_SECTIONS } from '@/lib/legalContent';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Privacy Policy | HitAds.ca',
  description:
    'Read the official HitAds.ca Privacy Policy detailing personal information collection, Google Sign-In user data usage and Limited Use compliance, cookies, security, retention, and deletion rights.',
  alternates: {
    canonical: 'https://hitads.ca/privacy',
  },
};

export default function PrivacyPage() {
  return <LegalDocumentView mode="privacy" sections={PRIVACY_SECTIONS} />;
}
