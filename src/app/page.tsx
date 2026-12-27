import type { Metadata } from 'next';
import Home from '@/old_pages/Home';
import { supabase } from '@/lib/supabase';

// Make page fully dynamic so it doesn't attempt to connect to the DB during build
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Free Classified Ads in Canada | Buy & Sell | HitAds.ca',
  description:
    'Buy and sell locally across Canada on HitAds.ca. Post free classified ads, find used cars, rentals, jobs, electronics, furniture and local services.',
  keywords: [
    'free classified ads Canada',
    'Canada classifieds',
    'Buy and sell Canada',
    'Post free ads Canada',
    'Free advertising sites Canada',
    'used cars Canada',
    'rentals Canada',
    'jobs Canada',
    'electronics',
    'furniture',
    'local services Canada',
    'HitAds.ca',
  ],
  alternates: {
    canonical: 'https://hitads.ca',
  },
  openGraph: {
    title: 'Free Classified Ads in Canada | Buy & Sell | HitAds.ca',
    description:
      'Buy and sell locally across Canada on HitAds.ca. Post free classified ads, find used cars, rentals, jobs, electronics, furniture and local services.',
    url: 'https://hitads.ca',
    siteName: 'HitAds.ca',
    locale: 'en_CA',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Classified Ads in Canada | Buy & Sell | HitAds.ca',
    description:
      'Buy and sell locally across Canada on HitAds.ca. Post free classified ads, find used cars, rentals, jobs, electronics, furniture and local services.',
  },
};

export default async function Page() {
  let initialCategories: any[] = [];
  let initialSeoSettings: Record<string, string> = {};

  try {
    // Fetch Top-Level Categories and SEO/Homepage Settings in parallel to cut TTFB latency
    const [catResult, seoResult] = await Promise.all([
      supabase
        .from('category')
        .select('*')
        .eq('IsActive', true)
        .is('ParentCategoryID', null)
        .order('SortOrder', { ascending: true }),
      supabase
        .from('seo_settings')
        .select('*')
    ]);

    if (!catResult.error && catResult.data) {
      initialCategories = catResult.data.map((cat: any) => ({
        name: cat.CategoryName,
        icon: cat.Icon || 'category'
      }));
    }

    if (!seoResult.error && seoResult.data) {
      for (const row of seoResult.data) {
        initialSeoSettings[row.setting_key] = row.setting_value;
      }
    }
  } catch (error) {
    console.error("Error fetching initial data in Page:", error);
  }

  return (
    <Home 
      isLoggedIn={false} 
      initialCategories={initialCategories} 
      initialSeoSettings={initialSeoSettings} 
    />
  );
}
