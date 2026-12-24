import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import ItemDetails from '@/old_pages/ItemDetails';
import { resolveListingBySlug } from '@/lib/listingSlugServer';
import { supabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

interface SlugPageProps {
  params: Promise<{ slug: string[] }>;
}

export async function generateMetadata({ params }: SlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const listing = await resolveListingBySlug(slug);

  if (!listing) {
    return {
      title: 'Listing Not Found | HitAds.ca',
    };
  }

  let seoRow: any = null;
  try {
    const { data } = await supabase
      .from('listing_seo')
      .select('meta_title, meta_desc, keywords')
      .eq('listing_id', listing.id)
      .maybeSingle();
    seoRow = data;
  } catch {
    // ignore SEO table lookup errors
  }

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://hitads.ca';
  const canonicalUrl = `${baseUrl}${listing.slug_url}`;
  const title = seoRow?.meta_title || `${listing.title} | ${listing.category || 'Classifieds'} | HitAds.ca`;
  const description =
    seoRow?.meta_desc ||
    (listing.description
      ? String(listing.description).replace(/\s+/g, ' ').trim().slice(0, 160)
      : `View ${listing.title} in ${listing.location || 'Canada'} on HitAds.ca.`);

  let ogImage: string | undefined;
  if (listing.image) {
    try {
      const parsed = listing.image.startsWith('[') ? JSON.parse(listing.image) : [listing.image];
      if (Array.isArray(parsed) && parsed[0]) {
        ogImage = parsed[0];
      }
    } catch {
      ogImage = listing.image;
    }
  }

  return {
    title,
    description,
    keywords: seoRow?.keywords || undefined,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type: 'website',
      images: ogImage ? [{ url: ogImage }] : undefined,
    },
  };
}

export default async function ListingSlugPage({ params }: SlugPageProps) {
  const { slug } = await params;
  const listing = await resolveListingBySlug(slug);

  if (!listing) {
    notFound();
  }

  const requestedPath = '/' + slug.map((s) => {
    try {
      return decodeURIComponent(s);
    } catch {
      return s;
    }
  }).join('/');

  // Redirect non-canonical casing/variants cleanly to canonical slug URL
  if (requestedPath !== listing.slug_url) {
    permanentRedirect(listing.slug_url);
  }

  return <ItemDetails listingId={String(listing.id)} />;
}
