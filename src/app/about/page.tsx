import type { Metadata } from 'next';
import AboutUs from '@/old_pages/AboutUs';

export const metadata: Metadata = {
  title: 'About Us | Free Classified Ads Canada | HitAds.ca',
  description:
    'Learn about HitAds.ca, one of Canada’s trusted free advertising sites to buy and sell locally. Post free ads in Canada for vehicles, real estate, jobs, furniture, and local services.',
  keywords: [
    'free classified ads Canada',
    'Canada classifieds',
    'Buy and sell Canada',
    'Post free ads Canada',
    'Free advertising sites Canada',
    'About HitAds.ca',
  ],
  alternates: {
    canonical: 'https://hitads.ca/about',
  },
  openGraph: {
    title: 'About Us | Free Classified Ads Canada | HitAds.ca',
    description:
      'Discover how HitAds.ca powers Canada classifieds so buyers, sellers, and local businesses can post free ads in Canada safely and transparently.',
    url: 'https://hitads.ca/about',
    type: 'website',
  },
};

export default function AboutPage() {
  return <AboutUs />;
}
