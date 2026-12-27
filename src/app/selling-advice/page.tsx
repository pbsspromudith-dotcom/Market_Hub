import type { Metadata } from 'next';
import SellingAdvice from '@/old_pages/SellingAdvice';

export const metadata: Metadata = {
  title: 'Selling Advice — How to Post Free Ads in Canada & Sell Faster | HitAds.ca',
  description:
    'Learn how to post free ads in Canada that sell faster on HitAds.ca. Expert tips on photos, pricing, titles, and safe local transactions on Canada classifieds.',
  keywords: [
    'Post free ads Canada',
    'free classified ads Canada',
    'Buy and sell Canada',
    'Canada classifieds',
    'Free advertising sites Canada',
    'selling tips Canada',
  ],
  alternates: { canonical: 'https://hitads.ca/selling-advice' },
};

export default function Page() {
  return <SellingAdvice />;
}
