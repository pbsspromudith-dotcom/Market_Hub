import type { Metadata } from 'next';
import React, { Suspense } from 'react';
import SearchResults from '@/old_pages/SearchResults';

export const metadata: Metadata = {
  title: 'Search Free Classified Ads in Canada | HitAds.ca',
  description:
    'Search all free classified ads across Canada on HitAds.ca. Filter used cars, apartments for rent, jobs, electronics, furniture, and local services by city and price.',
  keywords: [
    'free classified ads Canada',
    'Canada classifieds',
    'Buy and sell Canada',
    'Free advertising sites Canada',
  ],
  alternates: { canonical: 'https://hitads.ca/search' },
};

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[40vh] flex items-center justify-center text-sm font-bold text-slate-400">
          Loading...
        </div>
      }
    >
      <SearchResults />
    </Suspense>
  );
}
