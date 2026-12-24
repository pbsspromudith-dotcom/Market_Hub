import { extractCityName } from '@/utils';

export interface ListingSlugInput {
  id?: number | string | null;
  category?: string | null;
  title?: string | null;
  location?: string | null;
  slug_url?: string | null;
}

/**
 * Converts a category, subcategory, city, or listing title into a clean URL segment
 * using underscores to match the HitAds.ca format:
 *   "Vehicles" + "Auto Parts" + "18 inch rim set . "
 *   -> "/Vehicles/Auto_Parts/18_inch_rim_set"
 */
export function slugifySegment(raw: string | null | undefined, fallback = 'Listing'): string {
  if (!raw) return fallback;
  const cleaned = String(raw)
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '') // strip diacritics
    .replace(/&/g, ' and ')
    .replace(/[’']/g, '')
    .replace(/[^a-zA-Z0-9\s_-]+/g, ' ') // remove punctuation, emojis, symbols
    .trim()
    .replace(/[\s_-]+/g, '_') // collapse spaces/hyphens/underscores to single underscore
    .replace(/^_+|_+$/g, '');

  return cleaned || fallback;
}

/**
 * Builds the base slug path (without duplicate disambiguation):
 * e.g. "/Vehicles/Auto_Parts/18_inch_rim_set"
 */
export function buildBaseListingPath(listing: ListingSlugInput): string {
  const categoryParts = (listing.category || '')
    .split('>')
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => slugifySegment(part, 'General'));

  const segments = categoryParts.length > 0 ? categoryParts : ['General'];
  const titleSlug = slugifySegment(listing.title, listing.id ? `Ad_${listing.id}` : 'Listing');
  segments.push(titleSlug);

  return '/' + segments.join('/');
}

/**
 * Assigns canonical `slug_url` to a list of listings.
 * - Unique category+title listings keep their exact clean URL (e.g. /Vehicles/Auto_Parts/18_inch_rim_set).
 * - Multi-city / duplicate title listings in the same category are disambiguated by city,
 *   and by numeric ID only if both title and city collide.
 */
export function assignCanonicalListingUrls<T extends ListingSlugInput>(
  listings: T[]
): Array<T & { slug_url: string }> {
  const basePaths = listings.map((item) => buildBaseListingPath(item));

  // Count collisions per base path (case-insensitive)
  const baseCounts = new Map<string, number>();
  for (const bp of basePaths) {
    const key = bp.toLowerCase();
    baseCounts.set(key, (baseCounts.get(key) || 0) + 1);
  }

  // First pass: append city slug when base path collides
  const candidatePaths = listings.map((item, idx) => {
    const basePath = basePaths[idx];
    if ((baseCounts.get(basePath.toLowerCase()) || 0) <= 1) {
      return basePath;
    }
    const city = extractCityName(item.location || '');
    const citySlug = city ? slugifySegment(city, '') : '';
    if (citySlug) {
      return `${basePath}_${citySlug}`;
    }
    return item.id != null ? `${basePath}_${item.id}` : basePath;
  });

  // Count collisions after city disambiguation
  const candidateCounts = new Map<string, number>();
  for (const cp of candidatePaths) {
    const key = cp.toLowerCase();
    candidateCounts.set(key, (candidateCounts.get(key) || 0) + 1);
  }

  // Final pass: if still colliding (same title + same city), append _<id>
  return listings.map((item, idx) => {
    let finalPath = candidatePaths[idx];
    if ((candidateCounts.get(finalPath.toLowerCase()) || 0) > 1 && item.id != null) {
      finalPath = `${finalPath}_${item.id}`;
    }
    return {
      ...item,
      slug_url: finalPath,
    };
  });
}

/**
 * Returns the canonical URL for a listing on both client and server.
 * Falls back to `/item/:id` only when neither `slug_url` nor `title`/`category` is available.
 */
export function getListingUrl(listing: ListingSlugInput | null | undefined): string {
  if (!listing) return '/search';
  if (listing.slug_url && listing.slug_url.startsWith('/')) {
    return listing.slug_url;
  }
  if (listing.title || listing.category) {
    return buildBaseListingPath(listing);
  }
  if (listing.id != null) {
    return `/item/${listing.id}`;
  }
  return '/search';
}
