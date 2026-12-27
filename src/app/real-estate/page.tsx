import type { Metadata } from 'next';
import CategoryLandingPage, { CategoryLandingConfig } from '@/components/CategoryLandingPage';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Real Estate, Homes & Rentals in Canada | HitAds',
  description:
    'Find houses, apartments, condos and commercial properties for sale or rent across Canada. Browse local real estate listings on HitAds.ca.',
  keywords: [
    'Apartments for rent Canada',
    'houses for sale',
    'condos for rent',
    'rooms for rent',
    'real estate Canada',
    'basements for rent Canada',
    'free classified ads Canada',
    'HitAds.ca',
  ],
  alternates: {
    canonical: 'https://hitads.ca/real-estate',
  },
  openGraph: {
    title: 'Real Estate, Homes & Rentals in Canada | HitAds',
    description:
      'Find houses, apartments, condos and commercial properties for sale or rent across Canada. Browse local real estate listings on HitAds.ca.',
    url: 'https://hitads.ca/real-estate',
    siteName: 'HitAds.ca',
    locale: 'en_CA',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Real Estate, Homes & Rentals in Canada | HitAds',
    description:
      'Find houses, apartments, condos and commercial properties for sale or rent across Canada. Browse local real estate listings on HitAds.ca.',
  },
};

const REAL_ESTATE_CONFIG: CategoryLandingConfig = {
  slug: 'real-estate',
  categoryName: 'Real Estate',
  categoryAliases: ['Real Estate'],
  badgeLabel: 'Canada Homes & Rentals',
  h1: 'Real Estate for Sale & Rent in Canada',
  subtitle:
    'Explore apartments for rent in Canada, detached houses for sale, modern condos for rent, private rooms for rent, townhouses, basements, and commercial properties posted by landlords, owners, and agents nationwide.',
  heroImage:
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80',
  heroImageAlt: 'Real estate, houses for sale, and apartments for rent in Canada on HitAds.ca',
  subcategories: [
    { name: 'Apartments for Rent', icon: 'apartment', desc: 'Studio, 1-bedroom, and family apartments for rent across Canada' },
    { name: 'Houses for Sale', icon: 'home', desc: 'Detached, semi-detached, and family houses for sale locally' },
    { name: 'Condos for Sale', icon: 'location_city', desc: 'Downtown high-rise condos and urban living opportunities' },
    { name: 'Townhouses', icon: 'holiday_village', desc: 'Spacious townhouses for rent and sale in growing neighbourhoods' },
    { name: 'Basements for Rent', icon: 'meeting_room', desc: 'Private separate-entrance basement suites for rent' },
    { name: 'Room Rentals', icon: 'bed', desc: 'Affordable furnished and unfurnished rooms for rent near transit' },
    { name: 'Commercial Property', icon: 'storefront', desc: 'Retail storefronts, offices, and industrial warehouse spaces' },
    { name: 'Land for Sale', icon: 'landscape', desc: 'Residential lots, acreage, and investment land across Canada' },
  ],
  popularCities: [
    'Toronto, ON',
    'Mississauga, ON',
    'Brampton, ON',
    'Scarborough, ON',
    'Kitchener, ON',
    'Waterloo, ON',
    'Ottawa, ON',
    'Vancouver, BC',
    'Calgary, AB',
    'Edmonton, AB',
    'Montreal, QC',
  ],
  seoHeading: 'Apartments for Rent in Canada, Houses for Sale, Condos & Rooms for Rent',
  seoParagraphs: [
    'Whether you are relocating to a new city, searching for apartments for rent in Canada close to transit and schools, comparing condos for rent downtown, or looking for affordable rooms for rent and basement apartments, HitAds.ca brings local rental and property listings together in one transparent Canada classifieds marketplace.',
    'Homeowners, landlords, and real estate professionals can also list houses for sale, townhouses, and commercial spaces for free. Post free ads in Canada with clear photos, monthly rent or sale price, neighbourhood details, and direct inquiry messaging to connect with qualified tenants and buyers faster.',
  ],
  seoBullets: [
    {
      title: 'Apartments & Condos for Rent',
      text: 'Browse verified 1-bedroom, 2-bedroom, and luxury condos for rent across Toronto, Mississauga, Brampton, Vancouver, and Calgary.',
    },
    {
      title: 'Houses & Townhouses for Sale',
      text: 'Find family houses for sale, investment properties, and modern townhouses across growing Canadian communities.',
    },
    {
      title: 'Rooms & Basements for Rent',
      text: 'Discover budget-friendly private rooms for rent and separate-entrance basement units ideal for students and newcomers.',
    },
  ],
  ctaTitle: 'Have a Property to Rent or Sell in Canada?',
  ctaDescription:
    'Reach thousands of local renters and home buyers across Canada. Post your real estate listing free on HitAds.ca today.',
  ctaButtonText: 'Post a Real Estate Ad Free',
};

export default function RealEstatePage() {
  return <CategoryLandingPage config={REAL_ESTATE_CONFIG} />;
}
