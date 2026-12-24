import type { Metadata } from 'next';
import AboutUs from '@/old_pages/AboutUs';

export const metadata: Metadata = {
  title: 'About Us | HitAds.ca — Canada’s Trusted Local Classifieds Marketplace',
  description:
    'Learn about HitAds.ca, Canada’s community-first online classifieds marketplace for buying, selling, vehicles, real estate, jobs, and local services across all provinces.',
  alternates: {
    canonical: 'https://hitads.ca/about',
  },
  openGraph: {
    title: 'About Us | HitAds.ca',
    description:
      'Discover how HitAds.ca connects buyers, sellers, and local businesses across Canada with safe, transparent, free local classifieds.',
    url: 'https://hitads.ca/about',
    type: 'website',
  },
};

export default function AboutPage() {
  return <AboutUs />;
}
