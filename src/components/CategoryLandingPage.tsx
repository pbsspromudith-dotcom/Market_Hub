import React from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { assignCanonicalListingUrls } from '@/lib/listingSlug';
import { formatPrice } from '@/constants';
import {
  getSubcategorySeoHref,
  getTopLevelSubcategoriesForCategory,
  normalizeCategoryLabel,
} from '@/lib/subcategorySeo';

export interface CategoryLandingConfig {
  slug: string;
  categoryName: string;
  categoryAliases: string[];
  badgeLabel: string;
  h1: string;
  subtitle: string;
  heroImage: string;
  heroImageAlt: string;
  subcategories: { name: string; icon: string; desc: string }[];
  popularCities: string[];
  seoHeading: string;
  seoParagraphs: string[];
  seoBullets: { title: string; text: string }[];
  ctaTitle: string;
  ctaDescription: string;
  ctaButtonText: string;
}

const fixImagePath = (path: string | null) => {
  if (!path) return null;
  if (path.startsWith('/api/uploads/')) return path;
  if (path.startsWith('/uploads/')) return '/api' + path;
  return path;
};

async function fetchCategoryListings(aliases: string[]) {
  const matchesAlias = (row: { category?: string | null; status?: string | null }) => {
    const isActive = row.status === 'active' || row.status === null || row.status === undefined;
    if (!isActive) return false;
    const cat = String(row.category || '').toLowerCase();
    return aliases.some((a) => {
      const al = a.toLowerCase();
      return cat === al || cat.startsWith(al + ' > ');
    });
  };

  try {
    const orFilters = aliases
      .flatMap((alias) => {
        const escaped = alias.replace(/"/g, '\\"');
        return [`category.eq."${escaped}"`, `category.ilike."${escaped} > %"`];
      })
      .join(',');

    const { data, error } = await supabase
      .from('listings')
      .select('*')
      .or('status.eq.active,status.is.null')
      .or(orFilters)
      .order('created_at', { ascending: false })
      .limit(60);

    if (error || !data) {
      // Fallback query if chained .or() is unsupported on a PostgREST version
      const { data: allActive } = await supabase
        .from('listings')
        .select('*')
        .or('status.eq.active,status.is.null')
        .order('created_at', { ascending: false })
        .limit(200);

      const filtered = (allActive || []).filter(matchesAlias);
      return normalizeListings(filtered.slice(0, 24));
    }

    return normalizeListings(data.filter(matchesAlias).slice(0, 24));
  } catch (err) {
    console.error('CategoryLandingPage listings fetch error:', err);
    return [];
  }
}

function normalizeListings(rows: any[]) {
  const now = new Date();
  const mapped = rows.map((row) => {
    let image = row.image;
    if (typeof image === 'string' && image.startsWith('[')) {
      try {
        const parsed = JSON.parse(image);
        image = Array.isArray(parsed) && parsed.length > 0 ? parsed[0] : null;
      } catch {}
    }
    const expired = row.promotion_expires_at && new Date(row.promotion_expires_at) < now;
    return {
      ...row,
      is_top_ad: expired ? false : row.is_top_ad,
      is_featured: expired ? false : row.is_featured,
      image: fixImagePath(image),
    };
  });

  const withSlugs = assignCanonicalListingUrls(mapped);
  withSlugs.sort((a: any, b: any) => {
    if (a.is_top_ad && !b.is_top_ad) return -1;
    if (!a.is_top_ad && b.is_top_ad) return 1;
    const da = a.created_at ? new Date(a.created_at).getTime() : 0;
    const db = b.created_at ? new Date(b.created_at).getTime() : 0;
    return db - da;
  });
  return withSlugs;
}

export default async function CategoryLandingPage({
  config,
}: {
  config: CategoryLandingConfig;
}) {
  const listings = await fetchCategoryListings(config.categoryAliases);
  const seoSubcategories = getTopLevelSubcategoriesForCategory(config.categoryName);
  const configuredIconBySub = new Map(
    config.subcategories.map((sub) => [normalizeCategoryLabel(sub.name), sub.icon])
  );
  const displaySubcategories =
    seoSubcategories.length > 0
      ? seoSubcategories.map((entry) => ({
          name: entry.subcategory,
          desc: entry.p1,
          href: entry.path,
          icon:
            configuredIconBySub.get(normalizeCategoryLabel(entry.subcategory)) ||
            'category',
        }))
      : config.subcategories.map((sub) => ({
          name: sub.name,
          desc: sub.desc,
          href: getSubcategorySeoHref(config.categoryName, sub.name),
          icon: sub.icon,
        }));

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Banner */}
      <section className="relative bg-slate-900 text-white py-16 sm:py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <img
            src={config.heroImage}
            alt={config.heroImageAlt}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/75 to-slate-900/60" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-6">
          <nav aria-label="Breadcrumb" className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-300">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-primary-soft">{config.categoryName}</span>
          </nav>

          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[11px] font-black uppercase tracking-[0.2em]">
            <span className="material-icons text-sm text-secondary">verified</span>
            {config.badgeLabel}
          </span>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.1]">
            {config.h1}
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-slate-200 font-medium max-w-3xl mx-auto leading-relaxed">
            {config.subtitle}
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <Link
              href="/post-ad"
              className="bg-secondary hover:bg-secondary-hover text-white font-black px-7 py-4 rounded-2xl text-xs uppercase tracking-widest shadow-xl shadow-secondary/25 transition-all inline-flex items-center gap-2"
            >
              <span className="material-icons text-lg">add_circle_outline</span>
              {config.ctaButtonText}
            </Link>
            <Link
              href={`/search?cat=${encodeURIComponent(config.categoryName)}`}
              className="bg-white/10 hover:bg-white/20 text-white border border-white/25 font-black px-7 py-4 rounded-2xl text-xs uppercase tracking-widest backdrop-blur-sm transition-all inline-flex items-center gap-2"
            >
              <span className="material-icons text-lg">tune</span>
              Filter All {config.categoryName} Ads
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
        {/* Subcategories Quick Browse */}
        <section>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">
                Browse by Type
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
                Popular {config.categoryName} Subcategories
              </h2>
            </div>
            <Link
              href={`/search?cat=${encodeURIComponent(config.categoryName)}`}
              className="text-xs font-black text-primary uppercase tracking-widest hover:underline inline-flex items-center gap-1"
            >
              View All <span className="material-icons text-sm">arrow_forward</span>
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {displaySubcategories.map((sub) => (
              <Link
                key={sub.href}
                href={sub.href}
                className="group bg-white rounded-2xl p-5 border border-slate-200/80 hover:border-primary/50 shadow-xs hover:shadow-lg transition-all flex items-start gap-3.5"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                  <span className="material-icons text-xl">{sub.icon}</span>
                </div>
                <div className="min-w-0">
                  <h3 className="font-black text-sm text-slate-900 group-hover:text-primary transition-colors">
                    {sub.name}
                  </h3>
                  <p className="text-xs text-slate-500 font-medium mt-0.5 line-clamp-2">
                    {sub.desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Live Listings Grid */}
        <section>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">
                Latest Canada-Wide Listings
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
                Recent {config.categoryName} Ads ({listings.length})
              </h2>
            </div>
            <Link
              href={`/search?cat=${encodeURIComponent(config.categoryName)}`}
              className="text-xs font-black text-primary uppercase tracking-widest hover:underline inline-flex items-center gap-1"
            >
              Search &amp; Filter All <span className="material-icons text-sm">arrow_forward</span>
            </Link>
          </div>

          {listings.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-200 p-10 text-center space-y-4">
              <span className="material-icons text-4xl text-slate-300">inventory_2</span>
              <p className="font-black text-slate-800 text-lg">
                No {config.categoryName.toLowerCase()} listings posted yet.
              </p>
              <Link
                href="/post-ad"
                className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white font-black px-6 py-3 rounded-xl text-xs uppercase tracking-widest"
              >
                <span className="material-icons text-base">add_circle_outline</span>
                Be the First to Post Free
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {listings.map((item: any) => (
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
                      src={item.image || 'https://picsum.photos/seed/default/800/600'}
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
                        {formatPrice(item.price, item.price_type)}
                      </p>
                      <span className="inline-block px-2 py-1 bg-slate-100 rounded-md text-[10px] font-bold text-slate-500 uppercase tracking-wide truncate max-w-full">
                        {item.category}
                      </span>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      <span className="flex items-center gap-1 truncate">
                        <span className="material-icons text-[12px]">location_on</span>
                        {item.location || 'Canada'}
                      </span>
                      <span className="shrink-0 ml-2">
                        {item.created_at
                          ? new Date(item.created_at).toLocaleDateString('en-CA', {
                              month: 'short',
                              day: 'numeric',
                            })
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
            Browse {config.categoryName} Across Major Canadian Cities
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {config.popularCities.map((city) => (
              <Link
                key={city}
                href={`/search?cat=${encodeURIComponent(config.categoryName)}&loc=${encodeURIComponent(city)}`}
                className="px-4 py-2 rounded-xl bg-slate-50 hover:bg-primary hover:text-white border border-slate-200 text-xs font-bold text-slate-700 transition-colors"
              >
                {config.categoryName} in {city}
              </Link>
            ))}
          </div>
        </section>

        {/* Rich SEO Buying & Selling Guide Content */}
        <article className="bg-white rounded-3xl sm:rounded-[2.5rem] border border-slate-200/80 p-8 sm:p-12 shadow-sm space-y-8">
          <div className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {config.seoHeading}
            </h2>
            {config.seoParagraphs.map((para, idx) => (
              <p key={idx} className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
                {para}
              </p>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 pt-2">
            {config.seoBullets.map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-100 space-y-2"
              >
                <h3 className="font-black text-slate-900 text-sm">{item.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">{item.text}</p>
              </div>
            ))}
          </div>
        </article>

        {/* Bottom CTA */}
        <section className="bg-slate-900 rounded-[2.5rem] p-8 sm:p-14 text-white text-center space-y-5">
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight">{config.ctaTitle}</h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto font-medium">
            {config.ctaDescription}
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <Link
              href="/post-ad"
              className="bg-secondary hover:bg-secondary-hover text-white font-black px-8 py-4 rounded-2xl text-xs uppercase tracking-widest shadow-xl shadow-secondary/25 transition-all inline-flex items-center gap-2"
            >
              <span className="material-icons text-base">add_circle_outline</span>
              {config.ctaButtonText}
            </Link>
            <Link
              href="/selling-advice"
              className="bg-white/10 hover:bg-white/20 text-white border border-white/20 font-black px-7 py-4 rounded-2xl text-xs uppercase tracking-widest transition-all"
            >
              Read Selling Advice
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
