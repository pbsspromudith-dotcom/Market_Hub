import type { Metadata } from 'next';
import CategoryLandingPage, { CategoryLandingConfig } from '@/components/CategoryLandingPage';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Local Services & Contractors in Canada | HitAds.ca',
  description:
    'Find plumbers, cleaners, handymen and other local service providers across Canada. Compare services in your area and contact providers for quotes.',
  keywords: [
    'local services in Canada',
    'cleaning services',
    'local contractors',
    'handyman services',
    'plumbers near me',
    'emergency drain cleaning in Calgary',
    'free classified ads Canada',
    'HitAds.ca',
  ],
  alternates: {
    canonical: 'https://hitads.ca/local-services',
  },
  openGraph: {
    title: 'Local Services & Contractors in Canada | HitAds.ca',
    description:
      'Find plumbers, cleaners, handymen and other local service providers across Canada. Compare services in your area and contact providers for quotes.',
    url: 'https://hitads.ca/local-services',
    siteName: 'HitAds.ca',
    locale: 'en_CA',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Local Services & Contractors in Canada | HitAds.ca',
    description:
      'Find plumbers, cleaners, handymen and other local service providers across Canada. Compare services in your area and contact providers for quotes.',
  },
};

const LOCAL_SERVICES_CONFIG: CategoryLandingConfig = {
  slug: 'local-services',
  categoryName: 'Local Services',
  categoryAliases: ['Local Services', 'Services'],
  badgeLabel: 'Canada Local Services & Contractors',
  h1: 'Find Local Services and Contractors in Canada',
  subtitle:
    'Need a drain cleared or a hand with a move? Look for providers who serve your neighbourhood. Share the details of the job and your preferred date when requesting a quote.',
  heroImage:
    'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1400&q=80',
  heroImageAlt: 'Local services, plumbers, cleaners, handymen, and contractors in Canada on HitAds.ca',
  subcategories: [
    { name: 'Skilled Trades', icon: 'construction', desc: 'Local carpenters, welders, and skilled tradespeople across Canada' },
    { name: 'Home & Appliances Repair', icon: 'home_repair_service', desc: 'Plumbing, electrical, roofing, appliance repair, snow and junk removal' },
    { name: 'Home Improvement', icon: 'handyman', desc: 'Kitchen renovations, bathroom contractors, flooring, and painting' },
    { name: 'Cleaning Services', icon: 'cleaning_services', desc: 'House cleaning, deep cleaning, office and move-out cleaners' },
    { name: 'Landscaping & Outdoor', icon: 'yard', desc: 'Lawn care, garden maintenance, tree pruning, and outdoor upkeep' },
    { name: 'Moving & Transportation', icon: 'local_shipping', desc: 'Local movers, furniture delivery, and hauling across cities' },
    { name: 'Automotive Services', icon: 'car_repair', desc: 'Car detailing, mobile tire changes, and local auto specialists' },
    { name: 'Technology Services', icon: 'computer', desc: 'Computer repair, Wi-Fi setup, and small-business IT support' },
  ],
  popularCities: [
    'Calgary, AB',
    'Toronto, ON',
    'Mississauga, ON',
    'Brampton, ON',
    'Ottawa, ON',
    'Hamilton, ON',
    'Vancouver, BC',
    'Edmonton, AB',
    'Montreal, QC',
    'Winnipeg, MB',
    'Halifax, NS',
  ],
  seoHeading: 'Compare Cleaning Services, Local Contractors, Handymen & Plumbers Across Canada',
  seoParagraphs: [
    'Finding reliable local services in Canada starts with connecting directly to tradespeople and service pros who already work in your neighbourhood. Whether you need emergency drain cleaning in Calgary, plumbers near me for a sudden leak, house cleaning services before a move, handyman services for small repairs, or local contractors for a full home renovation, HitAds.ca lets you compare local providers and request quotes directly with zero platform markups.',
    'Run a local service business or trade? Post a free listing on HitAds.ca detailing your service area, qualifications, availability, and typical scope of work so nearby homeowners and businesses can reach out directly.',
  ],
  seoBullets: [
    {
      title: 'Plumbers, Electricians & Home Repairs',
      text: 'Find local trades for urgent repairs—including emergency drain cleaning in Calgary—plus appliance technicians, roofers, and locksmiths.',
    },
    {
      title: 'Cleaning, Moving & Yard Care',
      text: 'Compare residential and commercial cleaning services, local movers, junk removal, landscaping, and winter snow clearing.',
    },
    {
      title: 'Local Contractors & Handyman Services',
      text: 'Connect directly with neighbourhood contractors for renovations, carpentry, IT support, tutoring, and event services.',
    },
  ],
  ctaTitle: 'Offer Local Services or Contracting in Canada?',
  ctaDescription:
    'Get discovered by homeowners and businesses searching in your city. Post your service listing free on HitAds.ca today.',
  ctaButtonText: 'Post a Service Ad Free',
};

export default function LocalServicesPage() {
  return <CategoryLandingPage config={LOCAL_SERVICES_CONFIG} />;
}
