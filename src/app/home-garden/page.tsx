import type { Metadata } from 'next';
import CategoryLandingPage, { CategoryLandingConfig } from '@/components/CategoryLandingPage';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Used Furniture & Garden Equipment in Canada | HitAds.ca',
  description:
    'Shop local listings for used sofas, bedroom sets, appliances and patio furniture across Canada. Compare prices and ask sellers about delivery or pickup.',
  keywords: [
    'used furniture Canada',
    'home decor Canada',
    'garden equipment Canada',
    'used sofas Canada',
    'bedroom sets for sale',
    'used appliances Canada',
    'patio furniture Canada',
    'free classified ads Canada',
    'HitAds.ca',
  ],
  alternates: {
    canonical: 'https://hitads.ca/home-garden',
  },
  openGraph: {
    title: 'Used Furniture & Garden Equipment in Canada | HitAds.ca',
    description:
      'Shop local listings for used sofas, bedroom sets, appliances and patio furniture across Canada. Compare prices and ask sellers about delivery or pickup.',
    url: 'https://hitads.ca/home-garden',
    siteName: 'HitAds.ca',
    locale: 'en_CA',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Used Furniture & Garden Equipment in Canada | HitAds.ca',
    description:
      'Shop local listings for used sofas, bedroom sets, appliances and patio furniture across Canada. Compare prices and ask sellers about delivery or pickup.',
  },
};

const HOME_GARDEN_CONFIG: CategoryLandingConfig = {
  slug: 'home-garden',
  categoryName: 'Home & Garden',
  categoryAliases: ['Home & Garden', 'Home and Garden', 'Furniture', 'Garden'],
  badgeLabel: 'Canada Home & Garden',
  h1: 'Used Furniture, Home Decor and Garden Equipment in Canada',
  subtitle:
    'Shop local listings for used sofas, dining and bedroom sets, kitchen appliances, decor, and patio or lawn equipment across Canada. Compare dimensions and prices, and ask sellers about delivery or pickup.',
  heroImage:
    'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1400&q=80',
  heroImageAlt: 'Used furniture, home decor, appliances, and garden equipment in Canada on HitAds.ca',
  subcategories: [
    { name: 'Sofas & Living Room', icon: 'weekend', desc: 'Sectionals, loveseats, coffee tables, TV stands, and armchairs' },
    { name: 'Bedroom Furniture', icon: 'bed', desc: 'Bed frames, dressers, nightstands, wardrobes, and bedroom sets' },
    { name: 'Dining & Kitchen', icon: 'table_restaurant', desc: 'Dining tables, chairs, bar stools, islands, and cookware' },
    { name: 'Home Appliances', icon: 'kitchen', desc: 'Washers, dryers, fridges, stoves, dishwashers, and microwaves' },
    { name: 'Patio & Outdoor', icon: 'deck', desc: 'Patio sets, BBQ grills, fire pits, umbrellas, and hammocks' },
    { name: 'Lawn & Garden Equipment', icon: 'yard', desc: 'Lawn mowers, snow blowers, trimmers, planters, and yard tools' },
    { name: 'Home Decor & Lighting', icon: 'light', desc: 'Rugs, mirrors, floor lamps, framed art, and curtains' },
    { name: 'Renovation & Materials', icon: 'carpenter', desc: 'Flooring, lumber, doors, sinks, vanities, and fixtures' },
  ],
  popularCities: [
    'Toronto, ON',
    'Mississauga, ON',
    'Brampton, ON',
    'Ottawa, ON',
    'Kitchener, ON',
    'Hamilton, ON',
    'Vancouver, BC',
    'Calgary, AB',
    'Edmonton, AB',
    'Montreal, QC',
    'Winnipeg, MB',
    'Halifax, NS',
  ],
  seoHeading: 'Save on Used Furniture, Appliances, Home Decor & Garden Gear in Canada',
  seoParagraphs: [
    'Furnishing an apartment, upgrading your living room, or preparing your backyard for the season is far more affordable when you shop locally. HitAds.ca features used sofas, solid-wood bedroom sets, dining tables, major appliances, patio furniture, lawn mowers, and snow blowers from sellers right in your community. Check measurements, condition notes, and photos, then message sellers directly to arrange pickup or local delivery.',
    'Moving or redecorating? List your furniture, decor, or garden equipment free on HitAds.ca in minutes. Include clear measurements, note whether the item comes from a smoke-free or pet-free home, and mention whether loading help or delivery is available to sell faster.',
  ],
  seoBullets: [
    {
      title: 'Used Sofas & Bedroom Sets',
      text: 'Find quality sectionals, solid wood dressers, dining sets, and stylish decor at a fraction of retail prices.',
    },
    {
      title: 'Appliances & Everyday Essentials',
      text: 'Compare local washers, dryers, refrigerators, air conditioners, and small kitchen appliances across Canada.',
    },
    {
      title: 'Patio Furniture & Seasonal Yard Gear',
      text: 'Browse outdoor seating, BBQs, lawn mowers, garden tools, and winter snow blowers near your neighbourhood.',
    },
  ],
  ctaTitle: 'Selling Used Furniture, Appliances or Garden Gear?',
  ctaDescription:
    'Reach local buyers furnishing their homes across Canada. Post your free Home & Garden ad on HitAds.ca with up to 10 photos.',
  ctaButtonText: 'Post a Home & Garden Ad Free',
};

export default function HomeGardenPage() {
  return <CategoryLandingPage config={HOME_GARDEN_CONFIG} />;
}
