import { MetadataRoute } from 'next';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://hitads.ca';

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}`, lastModified: new Date(), changeFrequency: 'daily', priority: 1.0 },
    { url: `${baseUrl}/search`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.9 },
    { url: `${baseUrl}/jobs-toronto`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.8 },
    { url: `${baseUrl}/contact`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/safety-tips`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/help`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/terms`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
  ];

  let categoryRoutes: MetadataRoute.Sitemap = [];
  try {
    const categories = await prisma.category.findMany({
      where: { IsActive: true },
      select: { Slug: true, CategoryName: true },
    });
    categoryRoutes = categories.map((cat) => ({
      url: `${baseUrl}/search?category=${encodeURIComponent(cat.Slug || cat.CategoryName)}`,
      lastModified: new Date(), changeFrequency: 'daily', priority: 0.85,
    }));
  } catch (error) { console.error('Sitemap category fetch error:', error); }

  let listingRoutes: MetadataRoute.Sitemap = [];
  try {
    const listings = await prisma.listings.findMany({
      where: { status: { notIn: ['deleted', 'expired'] } },
      select: { id: true, created_at: true },
      orderBy: { created_at: 'desc' },
      take: 10000,
    });
    listingRoutes = listings.map((listing) => ({
      url: `${baseUrl}/item/${listing.id}`,
      lastModified: listing.created_at || new Date(), changeFrequency: 'weekly', priority: 0.7,
    }));
  } catch (error) { console.error('Sitemap listings fetch error:', error); }

  return [...staticRoutes, ...categoryRoutes, ...listingRoutes];
}
