import React from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { assignCanonicalListingUrls } from '@/lib/listingSlug';
import { formatPrice } from '@/constants';
import {
  getChildSubcategories,
  getSubcategorySeoHref,
  getTopLevelSubcategoriesForCategory,
  normalizeCategoryLabel,
  SubcategorySeoEntry,
} from '@/lib/subcategorySeo';

const CATEGORY_HERO_IMAGES: Record<string, string> = {
  vehicles:
    'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=80',
  'real estate':
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80',
  jobs:
    'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1400&q=80',
  'local services':
    'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1400&q=80',
  'buy & sell':
    'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1400&q=80',
  'business & industrial':
    'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=80',
  community:
    'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1400&q=80',
  pets:
    'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=1400&q=80',
  'home & garden':
    'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1400&q=80',
  'electronics & computers':
    'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1400&q=80',
  'fashion & beauty':
    'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=80',
  'events & entertainment':
    'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1400&q=80',
};

const POPULAR_CITIES = [
  'Toronto, ON',
  'Mississauga, ON',
  'Brampton, ON',
  'Ottawa, ON',
  'Hamilton, ON',
  'Vancouver, BC',
  'Calgary, AB',
  'Edmonton, AB',
  'Montreal, QC',
  'Winnipeg, MB',
  'Halifax, NS',
];

interface ListingRow {
  id: number;
  title: string;
  price: number | string;
  price_type?: string | null;
  category?: string | null;
  location?: string | null;
  image?: string | null;
  status?: string | null;
  created_at?: string | null;
  is_top_ad?: boolean | null;
  is_featured?: boolean | null;
  promotion_expires_at?: string | null;
  slug_url?: string;
}

const fixImagePath = (path: string | null | undefined) => {
  if (!path) return null;
  if (path.startsWith('/api/uploads/')) return path;
  if (path.startsWith('/uploads/')) return '/api' + path;
  return path;
};

function matchesSubcategoryListing(
  row: ListingRow,
  entry: SubcategorySeoEntry,
  childSubcategories: SubcategorySeoEntry[]
): boolean {
  const isActive = row.status === 'active' || row.status === null || row.status === undefined;
  if (!isActive || !row.category) return false;

  const segments = String(row.category)
    .split('>')
    .map((part) => normalizeCategoryLabel(part))
    .filter(Boolean);

  if (segments.length === 0) return false;

  const targetCat = normalizeCategoryLabel(entry.category);
  const targetSub = normalizeCategoryLabel(entry.subcategory);
  const targetParentSub = entry.parentSubcategory
    ? normalizeCategoryLabel(entry.parentSubcategory)
    : null;

  const catMatches =
    segments[0] === targetCat ||
    (targetCat === 'vehicles' && segments[0] === 'cars') ||
    (targetCat === 'electronics & computers' && segments[0] === 'electronics') ||
    (targetCat === 'local services' && segments[0] === 'services');

  if (!catMatches) return false;

  if (targetParentSub) {
    // Level-3 entry (e.g. Local Services > Home & Appliances Repair > Plumbing)
    if (segments.length >= 3 && segments[1] === targetParentSub && segments[2] === targetSub) {
      return true;
    }
    return segments.includes(targetSub);
  }

  // Level-2 entry: match exact subcategory segment or any nested child under it
  if (segments[1] === targetSub) {
    return true;
  }

  if (childSubcategories.length > 0) {
    const childNorms = new Set(
      childSubcategories.map((c) => normalizeCategoryLabel(c.subcategory))
    );
    if (segments.some((seg) => childNorms.has(seg))) {
      return true;
    }
  }

  return segments.includes(targetSub);
}

async function fetchSubcategoryListings(
  entry: SubcategorySeoEntry,
  childSubcategories: SubcategorySeoEntry[]
) {
  try {
    const firstWord = entry.category.split(/[\s&-]+/)[0] || entry.category;
    const { data, error } = await supabase
      .from('listings')
      .select('*')
      .or('status.eq.active,status.is.null')
      .ilike('category', `%${firstWord}%`)
      .order('created_at', { ascending: false })
      .limit(200);

    const rows: ListingRow[] = !error && Array.isArray(data) ? (data as ListingRow[]) : [];
    const matched = rows.filter((row) =>
      matchesSubcategoryListing(row, entry, childSubcategories)
    );

    const now = new Date();
    const mapped = matched.slice(0, 24).map((row) => {
      let image = row.image || null;
      if (typeof image === 'string' && image.startsWith('[')) {
        try {
          const parsed = JSON.parse(image);
          image = Array.isArray(parsed) && parsed.length > 0 ? parsed[0] : null;
        } catch {
          // keep original string
        }
      }
      const expired =
        row.promotion_expires_at && new Date(row.promotion_expires_at) < now;
      return {
        ...row,
        is_top_ad: expired ? false : row.is_top_ad,
        is_featured: expired ? false : row.is_featured,
        image: fixImagePath(image),
      };
    });

    const withSlugs = assignCanonicalListingUrls(mapped);
    withSlugs.sort((a, b) => {
      if (a.is_top_ad && !b.is_top_ad) return -1;
      if (!a.is_top_ad && b.is_top_ad) return 1;
      const da = a.created_at ? new Date(a.created_at).getTime() : 0;
      const db = b.created_at ? new Date(b.created_at).getTime() : 0;
      return db - da;
    });
    return withSlugs;
  } catch (err) {
    console.error('SubcategoryLandingPage listings fetch error:', err);
    return [];
  }
}

function getOrderedCities(localKeywordExample: string): string[] {
  const lower = localKeywordExample.toLowerCase();
  const match = POPULAR_CITIES.find((city) =>
    lower.includes(city.split(',')[0].toLowerCase())
  );
  if (!match) return POPULAR_CITIES;
  return [match, ...POPULAR_CITIES.filter((c) => c !== match)];
}

export default async function SubcategoryLandingPage({
  entry,
}: {
  entry: SubcategorySeoEntry;
}) {
  const childSubcategories = entry.parentSubcategory
    ? []
    : getChildSubcategories(entry.category, entry.subcategory);

  const listings = await fetchSubcategoryListings(entry, childSubcategories);

  const siblingSubcategories = entry.parentSubcategory
    ? getChildSubcategories(entry.category, entry.parentSubcategory).filter(
        (s) => s.path !== entry.path
      )
    : getTopLevelSubcategoriesForCategory(entry.category).filter(
        (s) => s.path !== entry.path
      );

  const parentSubcategoryHref = entry.parentSubcategory
    ? getSubcategorySeoHref(entry.category, entry.parentSubcategory)
    : null;

  const heroImage =
    CATEGORY_HERO_IMAGES[normalizeCategoryLabel(entry.category)] ||
    CATEGORY_HERO_IMAGES['buy & sell'];

  const cities = getOrderedCities(entry.localKeywordExample);
  const citySearchSeparator = entry.legacyMenuPath.includes('?') ? '&' : '?';

  const breadcrumbItems = [
    { name: 'Home', url: 'https://hitads.ca' },
    { name: entry.category, url: `https://hitads.ca${entry.parentCategoryPath}` },
    ...(entry.parentSubcategory && parentSubcategoryHref
      ? [
          {
            name: entry.parentSubcategory,
            url: `https://hitads.ca${parentSubcategoryHref}`,
          },
        ]
      : []),
    { name: entry.subcategory, url: `https://hitads.ca${entry.path}` },
  ];

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero Banner */}
      <section className="relative bg-slate-900 text-white py-14 sm:py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <img
            src={heroImage}
            alt={entry.h1}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/75 to-slate-900/60" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-5">
          <nav
            aria-label="Breadcrumb"
            className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-300 flex flex-wrap items-center justify-center gap-x-2 gap-y-1"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link
              href={entry.parentCategoryPath}
              className="hover:text-white transition-colors"
            >
              {entry.category}
            </Link>
            {entry.parentSubcategory && parentSubcategoryHref && (
              <>
                <span>/</span>
                <Link
                  href={parentSubcategoryHref}
                  className="hover:text-white transition-colors"
                >
                  {entry.parentSubcategory}
                </Link>
              </>
            )}
            <span>/</span>
            <span className="text-primary-soft">{entry.subcategory}</span>
          </nav>

          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[11px] font-black uppercase tracking-[0.2em]">
            <span className="material-icons text-sm text-secondary">verified</span>
            {entry.category} &bull; Canada Classifieds
          </span>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.1]">
            {entry.h1}
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-slate-200 font-medium max-w-3xl mx-auto leading-relaxed">
            {entry.p1}
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <Link
              href="/post-ad"
              className="bg-secondary hover:bg-secondary-hover text-white font-black px-7 py-4 rounded-2xl text-xs uppercase tracking-widest shadow-xl shadow-secondary/25 transition-all inline-flex items-center gap-2"
            >
              <span className="material-icons text-lg">add_circle_outline</span>
              Post a Free {entry.subcategory} Ad
            </Link>
            <Link
              href={entry.legacyMenuPath}
              className="bg-white/10 hover:bg-white/20 text-white border border-white/25 font-black px-7 py-4 rounded-2xl text-xs uppercase tracking-widest backdrop-blur-sm transition-all inline-flex items-center gap-2"
            >
              <span className="material-icons text-lg">tune</span>
              Filter by City &amp; Price
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-14">
        {/* Level-3 Child Subcategories (e.g. Home & Appliances Repair -> Plumbing, Electrical, etc.) */}
        {childSubcategories.length > 0 && (
          <section>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
              <div>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">
                  Specialized Categories
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
                  Browse {entry.subcategory} Specialties
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {childSubcategories.map((child) => (
                <Link
                  key={child.path}
                  href={child.path}
                  className="group bg-white rounded-2xl p-5 border border-slate-200/80 hover:border-primary/50 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between gap-2"
                >
                  <div>
                    <h3 className="font-black text-sm text-slate-900 group-hover:text-primary transition-colors">
                      {child.subcategory}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium mt-1 line-clamp-2">
                      {child.p1}
                    </p>
                  </div>
                  <span className="text-[11px] font-black text-primary uppercase tracking-wider inline-flex items-center gap-1 pt-1">
                    Explore <span className="material-icons text-sm">arrow_forward</span>
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Live Listings Grid */}
        <section>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">
                Latest Canada-Wide Listings
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
                Recent {entry.subcategory} Ads ({listings.length})
              </h2>
            </div>
            <Link
              href={entry.legacyMenuPath}
              className="text-xs font-black text-primary uppercase tracking-widest hover:underline inline-flex items-center gap-1"
            >
              Search &amp; Filter All{' '}
              <span className="material-icons text-sm">arrow_forward</span>
            </Link>
          </div>

          {listings.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-200 p-10 text-center space-y-4">
              <span className="material-icons text-4xl text-slate-300">
                inventory_2
              </span>
              <p className="font-black text-slate-800 text-lg">
                No {entry.subcategory.toLowerCase()} listings posted yet.
              </p>
              <p className="text-sm text-slate-500 font-medium max-w-lg mx-auto">
                Be the first to list in {entry.subcategory} or browse all active{' '}
                {entry.category} listings across Canada.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <Link
                  href="/post-ad"
                  className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white font-black px-6 py-3 rounded-xl text-xs uppercase tracking-widest"
                >
                  <span className="material-icons text-base">
                    add_circle_outline
                  </span>
                  Post Free Ad
                </Link>
                <Link
                  href={entry.parentCategoryPath}
                  className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-black px-6 py-3 rounded-xl text-xs uppercase tracking-widest"
                >
                  Browse All {entry.category}
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {listings.map((item) => (
                <Link
                  key={item.id}
                  href={item.slug_url || `/item/${item.id}`}
                  className={`group flex flex-col bg-white rounded-2xl border overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all ${
                    item.is_top_ad
                      ? 'border-amber-400/80 ring-2 ring-amber-400/20'
                      : 'border-slate-200'
                  }`}
                >
                  <div className="w-full aspect-[4/3] relative bg-slate-100 overflow-hidden">
                    <img
                      src={
                        item.image ||
                        'https://picsum.photos/seed/default/800/600'
                      }
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {item.is_top_ad ? (
                      <span className="absolute top-3 left-3 bg-amber-500 text-slate-900 text-[10px] font-black px-2.5 py-0.5 rounded-md uppercase tracking-wide">
                        TOP AD
                      </span>
                    ) : item.is_featured ? (
                      <span className="absolute top-3 left-3 bg-primary text-white text-[10px] font-black px-2.5 py-0.5 rounded-md uppercase tracking-wide">
                        FEATURED
                      </span>
                    ) : null}
                  </div>
                  <div className="p-5 flex-grow flex flex-col justify-between">
                    <div>
                      <h3 className="text-base font-bold text-slate-900 group-hover:text-primary transition-colors line-clamp-2 leading-tight mb-2">
                        {item.title}
                      </h3>
                      <p className="text-xl font-black text-slate-900 mb-2">
                        {formatPrice(item.price, item.price_type || undefined)}
                      </p>
                      <span className="inline-block px-2 py-1 bg-slate-100 rounded-md text-[10px] font-bold text-slate-500 uppercase tracking-wide truncate max-w-full">
                        {item.category}
                      </span>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      <span className="flex items-center gap-1 truncate">
                        <span className="material-icons text-[12px]">
                          location_on
                        </span>
                        {item.location || 'Canada'}
                      </span>
                      <span className="shrink-0 ml-2">
                        {item.created_at
                          ? new Date(item.created_at).toLocaleDateString(
                              'en-CA',
                              {
                                month: 'short',
                                day: 'numeric',
                              }
                            )
                          : 'Recent'}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* Browse by Canadian City */}
        <section className="bg-white rounded-3xl border border-slate-200/80 p-7 sm:p-10 shadow-xs">
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mb-4">
            Browse {entry.subcategory} Across Canadian Cities
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {cities.map((city) => (
              <Link
                key={city}
                href={`${entry.legacyMenuPath}${citySearchSeparator}loc=${encodeURIComponent(city)}`}
                className="px-4 py-2 rounded-xl bg-slate-50 hover:bg-primary hover:text-white border border-slate-200 text-xs font-bold text-slate-700 transition-colors"
              >
                {entry.subcategory} in {city}
              </Link>
            ))}
          </div>
        </section>

        {/* Related Subcategories Internal Links */}
        {siblingSubcategories.length > 0 && (
          <section className="bg-white rounded-3xl border border-slate-200/80 p-7 sm:p-10 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                More in {entry.parentSubcategory || entry.category}
              </h2>
              <Link
                href={parentSubcategoryHref || entry.parentCategoryPath}
                className="text-xs font-black text-primary uppercase tracking-widest hover:underline inline-flex items-center gap-1"
              >
                All {entry.parentSubcategory || entry.category}{' '}
                <span className="material-icons text-sm">arrow_forward</span>
              </Link>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {siblingSubcategories.map((sib) => (
                <Link
                  key={sib.path}
                  href={sib.path}
                  className="px-4 py-2 rounded-xl bg-slate-50 hover:bg-primary hover:text-white border border-slate-200 text-xs font-bold text-slate-700 transition-colors"
                >
                  {sib.subcategory}
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Local SEO Guide */}
        <article className="bg-white rounded-3xl sm:rounded-[2.5rem] border border-slate-200/80 p-8 sm:p-12 shadow-sm space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            {entry.h1} on HitAds.ca
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
            {entry.p1} On HitAds.ca, you can browse{' '}
            <strong className="text-slate-900">{entry.primaryKeyword}</strong>{' '}
            directly from local neighbours and businesses across Canada—whether
            you are searching for{' '}
            {entry.relatedKeywords.length > 0 ? (
              <>
                <strong className="text-slate-900">
                  {entry.relatedKeywords.join(' and ')}
                </strong>{' '}
                or specific local deals like{' '}
                <strong className="text-slate-900">
                  {entry.localKeywordExample}
                </strong>
              </>
            ) : (
              <strong className="text-slate-900">
                {entry.localKeywordExample}
              </strong>
            )}
            .
          </p>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
            Posting in {entry.subcategory}? Create a free classified ad on
            HitAds.ca with clear photos, accurate specifications, transparent
            pricing, and your city or postal code so nearby buyers and clients
            can contact you directly without middleman fees.
          </p>
        </article>

        {/* Bottom CTA */}
        <section className="bg-slate-900 rounded-[2.5rem] p-8 sm:p-14 text-white text-center space-y-5">
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight">
            Ready to Post in {entry.subcategory}?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto font-medium">
            Publish your free classified ad on HitAds.ca in minutes with up to
            10 photos free and reach local buyers across Canada.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <Link
              href="/post-ad"
              className="bg-secondary hover:bg-secondary-hover text-white font-black px-8 py-4 rounded-2xl text-xs uppercase tracking-widest shadow-xl shadow-secondary/25 transition-all inline-flex items-center gap-2"
            >
              <span className="material-icons text-base">
                add_circle_outline
              </span>
              Post Free Ad
            </Link>
            <Link
              href={entry.parentCategoryPath}
              className="bg-white/10 hover:bg-white/20 text-white border border-white/20 font-black px-7 py-4 rounded-2xl text-xs uppercase tracking-widest transition-all"
            >
              Explore {entry.category}
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
