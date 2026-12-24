import { supabase } from '@/lib/supabase';
import { assignCanonicalListingUrls, buildBaseListingPath } from '@/lib/listingSlug';

const RESERVED_ROOT_SEGMENTS = new Set([
  'about',
  'about-us',
  'admin',
  'admin-login',
  'api',
  'auth',
  'buy-and-sell-toronto',
  'buying-guides',
  'contact',
  'dashboard',
  'help',
  'item',
  'jobs-toronto',
  'local-services-toronto',
  'login',
  'market-trends',
  'payment-portal',
  'payments',
  'post-ad',
  'privacy',
  'profile',
  'real-estate-toronto',
  'safety-tips',
  'search',
  'selling-advice',
  'sri-lankan-marketplace-canada',
  'terms',
  'toronto-classifieds',
  '_next',
]);

export interface ResolvedListingRecord {
  id: number;
  title: string;
  category: string | null;
  location: string | null;
  description: string | null;
  price: number | string | null;
  price_type: string | null;
  image: string | null;
  status: string | null;
  created_at: string | null;
  slug_url: string;
}

/**
 * Computes the canonical slug URL for a specific listing ID by checking siblings
 * with the same category so multi-city duplicates disambiguate consistently.
 */
export async function getCanonicalUrlForListing(listing: {
  id: number;
  title?: string | null;
  category?: string | null;
  location?: string | null;
}): Promise<string> {
  try {
    let query = supabase
      .from('listings')
      .select('id, title, category, location')
      .order('id', { ascending: true });

    if (listing.category) {
      query = query.eq('category', listing.category);
    }

    const { data: siblings } = await query;
    if (siblings && siblings.length > 0) {
      const hasCurrent = siblings.some((s: any) => s.id === listing.id);
      const list = hasCurrent ? siblings : [...siblings, listing];
      const withUrls = assignCanonicalListingUrls(list);
      const found = withUrls.find((item: any) => item.id === listing.id);
      if (found) return found.slug_url;
    }
  } catch (err) {
    console.error('Error computing canonical listing URL:', err);
  }
  return buildBaseListingPath(listing);
}

/**
 * Resolves a catch-all URL path like ["Vehicles", "Auto_Parts", "18_inch_rim_set"]
 * to the matching listing in Supabase.
 */
export async function resolveListingBySlug(
  rawSegments: string[]
): Promise<ResolvedListingRecord | null> {
  if (!Array.isArray(rawSegments) || rawSegments.length < 2) {
    return null;
  }

  const segments = rawSegments.map((s) => {
    try {
      return decodeURIComponent(s).trim();
    } catch {
      return s.trim();
    }
  });

  if (segments.some((s) => !s)) return null;
  if (RESERVED_ROOT_SEGMENTS.has(segments[0].toLowerCase())) {
    return null;
  }

  const targetPath = '/' + segments.join('/');
  const targetLower = targetPath.toLowerCase();

  // Narrow DB query using the first word of the root category segment (e.g. "Buy_and_Sell" -> "Buy")
  const firstWord = segments[0].split(/[_-\s]+/)[0] || '';
  let candidates: any[] = [];

  if (firstWord && firstWord.toLowerCase() !== 'general') {
    const { data, error } = await supabase
      .from('listings')
      .select('id, title, category, location, description, price, price_type, image, status, created_at')
      .ilike('category', `${firstWord}%`)
      .order('id', { ascending: true });

    if (!error && data) {
      candidates = data;
    }
  }

  // Fallback query if category prefix didn't return anything (e.g. alias or General)
  if (candidates.length === 0) {
    const { data, error } = await supabase
      .from('listings')
      .select('id, title, category, location, description, price, price_type, image, status, created_at')
      .order('id', { ascending: true });

    if (!error && data) {
      candidates = data;
    }
  }

  if (candidates.length === 0) return null;

  const withUrls = assignCanonicalListingUrls(candidates);

  // 1. Exact case-insensitive match against canonical slug_url
  const exactMatch = withUrls.find((item) => item.slug_url.toLowerCase() === targetLower);
  if (exactMatch) {
    return exactMatch as ResolvedListingRecord;
  }

  // 2. Match against base path (e.g. if user navigated to unsuffixed path of a multi-city ad)
  const baseMatch = withUrls.find(
    (item) => buildBaseListingPath(item).toLowerCase() === targetLower
  );
  if (baseMatch) {
    return baseMatch as ResolvedListingRecord;
  }

  // 3. Trailing numeric ID fallback (e.g. ..._72)
  const lastSegment = segments[segments.length - 1];
  const trailingIdMatch = lastSegment.match(/_(\d+)$/);
  if (trailingIdMatch) {
    const idNum = parseInt(trailingIdMatch[1], 10);
    const byId = withUrls.find((item) => item.id === idNum);
    if (byId) {
      return byId as ResolvedListingRecord;
    }
  }

  return null;
}
