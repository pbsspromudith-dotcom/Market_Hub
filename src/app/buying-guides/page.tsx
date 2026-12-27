import type { Metadata } from 'next';
import BuyingGuides from '@/old_pages/BuyingGuides';

export const metadata: Metadata = {
  title: 'Buying Guides — Smart Tips to Buy and Sell in Canada | HitAds.ca',
  description:
    'Read smart buying guides for Canada classifieds on HitAds.ca. Learn how to inspect used cars, rentals, electronics, and furniture before buying locally.',
  keywords: [
    'Buy and sell Canada',
    'Canada classifieds',
    'free classified ads Canada',
    'used car buying guide Canada',
    'local deals Canada',
  ],
  alternates: { canonical: 'https://hitads.ca/buying-guides' },
};

export default function Page() {
  return <BuyingGuides />;
}
