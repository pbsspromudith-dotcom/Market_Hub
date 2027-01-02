import type { Metadata } from 'next';
import CategoryLandingPage, { CategoryLandingConfig } from '@/components/CategoryLandingPage';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Used Commercial & Industrial Equipment in Canada | HitAds.ca',
  description:
    'Find used machinery, restaurant equipment, cash registers and office supplies for sale across Canada. Contact sellers about condition and pickup.',
  keywords: [
    'used industrial equipment for sale in Canada',
    'commercial equipment',
    'used machinery',
    'restaurant equipment',
    'used cash registers',
    'used cash registers for sale in New Brunswick',
    'office supplies Canada',
    'free classified ads Canada',
    'HitAds.ca',
  ],
  alternates: {
    canonical: 'https://hitads.ca/business-industrial',
  },
  openGraph: {
    title: 'Used Commercial & Industrial Equipment in Canada | HitAds.ca',
    description:
      'Find used machinery, restaurant equipment, cash registers and office supplies for sale across Canada. Contact sellers about condition and pickup.',
    url: 'https://hitads.ca/business-industrial',
    siteName: 'HitAds.ca',
    locale: 'en_CA',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Used Commercial & Industrial Equipment in Canada | HitAds.ca',
    description:
      'Find used machinery, restaurant equipment, cash registers and office supplies for sale across Canada. Contact sellers about condition and pickup.',
  },
};

const BUSINESS_INDUSTRIAL_CONFIG: CategoryLandingConfig = {
  slug: 'business-industrial',
  categoryName: 'Business & Industrial',
  categoryAliases: ['Business & Industrial', 'Business and Industrial', 'Business'],
  badgeLabel: 'Canada Commercial & Industrial',
  h1: 'Business and Industrial Equipment for Sale in Canada',
  subtitle:
    'Equipping a shop, restaurant or workshop? Compare model numbers, dimensions and power requirements. Ask whether accessories are included and how to arrange collection.',
  heroImage:
    'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=80',
  heroImageAlt: 'Used commercial and industrial equipment, machinery, and restaurant gear for sale in Canada on HitAds.ca',
  subcategories: [
    { name: 'Restaurant Equipment', icon: 'restaurant_menu', desc: 'Commercial ovens, prep tables, coolers, fryers, and café gear' },
    { name: 'Used Machinery', icon: 'precision_manufacturing', desc: 'Lathes, CNC machines, compressors, welders, and shop equipment' },
    { name: 'Cash Registers & POS', icon: 'point_of_sale', desc: 'Used cash registers, barcode scanners, scales, and POS terminals' },
    { name: 'Office Supplies & Furniture', icon: 'desk', desc: 'Conference tables, ergonomic chairs, printers, and filing cabinets' },
    { name: 'Warehouse & Forklifts', icon: 'forklift', desc: 'Pallet jacks, racking systems, forklifts, and shipping supplies' },
    { name: 'Construction Equipment', icon: 'construction', desc: 'Generators, skid steers, scaffolding, and heavy job-site tools' },
    { name: 'Retail Fixtures & Displays', icon: 'storefront', desc: 'Shelving units, glass display cases, signage, and store counters' },
    { name: 'Commercial Tools', icon: 'build', desc: 'Industrial power tools, diagnostic kits, and workshop benches' },
  ],
  popularCities: [
    'Moncton, NB',
    'Fredericton, NB',
    'Saint John, NB',
    'Toronto, ON',
    'Mississauga, ON',
    'Brampton, ON',
    'Ottawa, ON',
    'Montreal, QC',
    'Calgary, AB',
    'Edmonton, AB',
    'Vancouver, BC',
    'Halifax, NS',
    'Winnipeg, MB',
  ],
  seoHeading: 'Find Used Industrial Equipment, Machinery & Restaurant Gear Across Canada',
  seoParagraphs: [
    'Outfitting a new retail store, commercial kitchen, warehouse, or fabrication workshop does not have to break your budget. HitAds.ca brings together used industrial equipment for sale in Canada from local business owners, contractors, and liquidators. Browse dependable commercial equipment, heavy-duty used machinery, stainless-steel restaurant equipment, office furniture, and used cash registers—such as used cash registers for sale in New Brunswick—while reviewing model numbers, dimensions, voltage, and operating condition directly with the seller.',
    'Upgrading your shop or clearing surplus commercial inventory? Post free ads on HitAds.ca to reach Canadian business buyers nationwide. Include clear photos of serial plates, dimensions, power requirements, included accessories, and pickup or freight-loading details so serious buyers can arrange collection smoothly.',
  ],
  seoBullets: [
    {
      title: 'Commercial & Restaurant Equipment',
      text: 'Compare commercial refrigeration, ranges, prep stations, coffee machines, and kitchen equipment across Canada.',
    },
    {
      title: 'Used Machinery & Workshop Gear',
      text: 'Source forklifts, pallet racking, compressors, woodworking machines, and construction equipment directly from local operators.',
    },
    {
      title: 'Cash Registers, POS & Office Supplies',
      text: 'Save on retail fixtures, printers, desks, and used cash registers—including used cash registers for sale in New Brunswick and across Canada.',
    },
  ],
  ctaTitle: 'Selling Surplus Business or Industrial Equipment?',
  ctaDescription:
    'Connect directly with Canadian business owners, restaurateurs, and contractors. Post your commercial equipment ad free on HitAds.ca.',
  ctaButtonText: 'Post Commercial Equipment Free',
};

export default function BusinessIndustrialPage() {
  return <CategoryLandingPage config={BUSINESS_INDUSTRIAL_CONFIG} />;
}
