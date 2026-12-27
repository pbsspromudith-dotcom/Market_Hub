import type { Metadata } from 'next';
import Contact from '@/old_pages/Contact';

export const metadata: Metadata = {
  title: 'Contact Us | HitAds.ca — Canada Classifieds Support',
  description:
    'Contact the HitAds.ca support team in Toronto, Ontario for help posting free classified ads in Canada, managing listings, or business advertising inquiries.',
  keywords: [
    'HitAds.ca contact',
    'free classified ads Canada',
    'Canada classifieds',
    'Free advertising sites Canada',
  ],
  alternates: { canonical: 'https://hitads.ca/contact' },
};

export default function Page() {
  return <Contact />;
}
