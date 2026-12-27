import type { Metadata } from 'next';
import CategoryLandingPage, { CategoryLandingConfig } from '@/components/CategoryLandingPage';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Used Cars, Trucks & Vehicles for Sale in Canada | HitAds',
  description:
    'Browse used cars, SUVs, trucks, motorcycles and auto parts for sale across Canada. Discover local vehicle listings or post your vehicle ad on HitAds.ca.',
  keywords: [
    'Used cars for sale Canada',
    'cars for sale',
    'used trucks',
    'SUVs for sale',
    'auto parts',
    'vehicles for sale Canada',
    'free classified ads Canada',
    'HitAds.ca',
  ],
  alternates: {
    canonical: 'https://hitads.ca/vehicles',
  },
  openGraph: {
    title: 'Used Cars, Trucks & Vehicles for Sale in Canada | HitAds',
    description:
      'Browse used cars, SUVs, trucks, motorcycles and auto parts for sale across Canada. Discover local vehicle listings or post your vehicle ad on HitAds.ca.',
    url: 'https://hitads.ca/vehicles',
    siteName: 'HitAds.ca',
    locale: 'en_CA',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Used Cars, Trucks & Vehicles for Sale in Canada | HitAds',
    description:
      'Browse used cars, SUVs, trucks, motorcycles and auto parts for sale across Canada. Discover local vehicle listings or post your vehicle ad on HitAds.ca.',
  },
};

const VEHICLES_CONFIG: CategoryLandingConfig = {
  slug: 'vehicles',
  categoryName: 'Vehicles',
  categoryAliases: ['Vehicles', 'Cars'],
  badgeLabel: 'Canada Vehicles Marketplace',
  h1: 'Cars, Trucks & Vehicles for Sale in Canada',
  subtitle:
    'Browse used cars for sale across Canada, compare SUVs for sale, shop dependable used trucks, motorcycles, tires, and OEM auto parts from verified local sellers—or post your vehicle ad free on HitAds.ca.',
  heroImage:
    'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=80',
  heroImageAlt: 'Used cars, trucks, and vehicles for sale in Canada on HitAds.ca',
  subcategories: [
    { name: 'Cars & Trucks', icon: 'directions_car', desc: 'Sedans, hatchbacks, coupes, and everyday commuter cars for sale' },
    { name: 'SUVs', icon: 'airport_shuttle', desc: 'AWD family SUVs and crossovers built for Canadian winters' },
    { name: 'Pickup Trucks', icon: 'local_shipping', desc: 'Half-ton, heavy-duty, and work-ready used trucks' },
    { name: 'Vans', icon: 'rv_hookup', desc: 'Minivans, cargo vans, and commercial fleet vehicles' },
    { name: 'Motorcycles', icon: 'two_wheeler', desc: 'Cruisers, sport bikes, touring bikes, and scooters' },
    { name: 'Auto Parts', icon: 'build', desc: 'Bumpers, engines, lights, brakes, and replacement auto parts' },
    { name: 'Tires & Rims', icon: 'tire_repair', desc: 'Winter tires, all-season sets, and alloy rim packages' },
    { name: 'Commercial Vehicles', icon: 'fire_truck', desc: 'Box trucks, utility vans, and business transport' },
  ],
  popularCities: [
    'Toronto, ON',
    'Mississauga, ON',
    'Scarborough, ON',
    'Brampton, ON',
    'Ottawa, ON',
    'Vancouver, BC',
    'Calgary, AB',
    'Edmonton, AB',
    'Montreal, QC',
    'Winnipeg, MB',
    'Halifax, NS',
  ],
  seoHeading: 'Find Used Cars for Sale in Canada, Used Trucks, SUVs & Auto Parts',
  seoParagraphs: [
    'HitAds.ca makes it easy to browse used cars for sale in Canada directly from local private owners and dealerships across every province. Whether you are shopping for reliable commuter cars for sale, all-wheel-drive SUVs for sale ready for winter roads, heavy-duty used trucks, or affordable replacement auto parts and winter tires, you can filter listings by city, price, and model with zero middleman fees.',
    'Selling a car, pickup truck, motorcycle, or spare auto parts? HitAds.ca is one of the fastest free advertising sites in Canada to list your vehicle. Include your make, model, year, mileage, VIN, and clear exterior and interior photos to reach serious local buyers across Canada classifieds.',
  ],
  seoBullets: [
    {
      title: 'Used Cars & SUVs for Sale',
      text: 'Compare certified, low-kilometre sedans, hybrids, and family SUVs for sale across Toronto, the GTA, BC, Alberta, and Quebec.',
    },
    {
      title: 'Work & Personal Used Trucks',
      text: 'Discover 4x4 pickup trucks, commercial vans, and fleet-ready used trucks posted directly by Canadian owners and dealers.',
    },
    {
      title: 'Auto Parts, Tires & Rims',
      text: 'Save money on OEM bumpers, alloy rims, winter tire sets, and mechanical auto parts available for local pickup.',
    },
  ],
  ctaTitle: 'Selling a Car, Truck, SUV or Auto Parts?',
  ctaDescription:
    'Post free ads in Canada in under 2 minutes with up to 10 photos free and connect directly with local vehicle buyers.',
  ctaButtonText: 'Post Your Vehicle Ad Free',
};

export default function VehiclesPage() {
  return <CategoryLandingPage config={VEHICLES_CONFIG} />;
}
