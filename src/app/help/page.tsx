import type { Metadata } from 'next';
import Help from '@/old_pages/Help';

export const metadata: Metadata = {
  title: 'Help Centre & FAQs | Post Free Ads Canada | HitAds.ca',
  description:
    'Find answers about how to post free ads in Canada, edit listings, promote ads, and buy and sell safely on HitAds.ca.',
  keywords: [
    'Post free ads Canada',
    'free classified ads Canada',
    'Canada classifieds help',
    'Buy and sell Canada',
  ],
  alternates: { canonical: 'https://hitads.ca/help' },
};

export default function Page() {
  return <Help />;
}
