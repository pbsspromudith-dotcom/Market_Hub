import type { Metadata } from 'next';
import SafetyTips from '@/old_pages/SafetyTips';

export const metadata: Metadata = {
  title: 'Safety Tips for Safe Local Buying & Selling in Canada | HitAds.ca',
  description:
    'Stay safe when you buy and sell in Canada on HitAds.ca. Essential fraud prevention, safe meeting zones, and verified classifieds advice.',
  keywords: [
    'Buy and sell Canada',
    'Canada classifieds',
    'free classified ads Canada',
    'classifieds safety tips Canada',
  ],
  alternates: { canonical: 'https://hitads.ca/safety-tips' },
};

export default function Page() {
  return <SafetyTips />;
}
