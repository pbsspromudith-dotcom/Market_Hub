import type { Metadata } from 'next';
import CategoryLandingPage, { CategoryLandingConfig } from '@/components/CategoryLandingPage';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Used Electronics, Phones & Laptops in Canada | HitAds.ca',
  description:
    'Compare used phones, laptops, gaming PCs and accessories for sale across Canada. Check model details, storage and condition before contacting sellers.',
  keywords: [
    'used electronics Canada',
    'used phones for sale Canada',
    'used laptops Canada',
    'gaming PCs Canada',
    'used computers for sale',
    'tech accessories Canada',
    'free classified ads Canada',
    'HitAds.ca',
  ],
  alternates: {
    canonical: 'https://hitads.ca/electronics-computers',
  },
  openGraph: {
    title: 'Used Electronics, Phones & Laptops in Canada | HitAds.ca',
    description:
      'Compare used phones, laptops, gaming PCs and accessories for sale across Canada. Check model details, storage and condition before contacting sellers.',
    url: 'https://hitads.ca/electronics-computers',
    siteName: 'HitAds.ca',
    locale: 'en_CA',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Used Electronics, Phones & Laptops in Canada | HitAds.ca',
    description:
      'Compare used phones, laptops, gaming PCs and accessories for sale across Canada. Check model details, storage and condition before contacting sellers.',
  },
};

const ELECTRONICS_COMPUTERS_CONFIG: CategoryLandingConfig = {
  slug: 'electronics-computers',
  categoryName: 'Electronics & Computers',
  categoryAliases: ['Electronics & Computers', 'Electronics and Computers', 'Electronics', 'Computers'],
  badgeLabel: 'Canada Tech & Electronics',
  h1: 'Used Electronics and Computers for Sale in Canada',
  subtitle:
    'Compare unlocked phones, laptops, gaming PCs, monitors, cameras, and tech accessories for sale across Canada. Check model numbers, storage capacity, battery health, and condition before messaging local sellers.',
  heroImage:
    'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1400&q=80',
  heroImageAlt: 'Used electronics, smartphones, laptops, and gaming PCs for sale in Canada on HitAds.ca',
  subcategories: [
    { name: 'Cell Phones & Tablets', icon: 'smartphone', desc: 'Unlocked iPhones, Samsung Galaxy phones, iPads, and e-readers' },
    { name: 'Laptops & MacBooks', icon: 'laptop_mac', desc: 'MacBooks, ThinkPads, gaming laptops, and student ultrabooks' },
    { name: 'Desktop & Gaming PCs', icon: 'desktop_windows', desc: 'Custom gaming rigs, workstations, GPUs, and PC components' },
    { name: 'Video Games & Consoles', icon: 'sports_esports', desc: 'PlayStation, Xbox, Nintendo Switch consoles, controllers, and games' },
    { name: 'TVs & Home Audio', icon: 'tv', desc: '4K smart TVs, soundbars, speakers, receivers, and headphones' },
    { name: 'Cameras & Photography', icon: 'photo_camera', desc: 'DSLR and mirrorless cameras, lenses, drones, and tripods' },
    { name: 'Monitors & Peripherals', icon: 'keyboard', desc: '4K monitors, mechanical keyboards, mice, docks, and printers' },
    { name: 'Smart Home & Wearables', icon: 'watch', desc: 'Smartwatches, Wi-Fi routers, security cameras, and smart speakers' },
  ],
  popularCities: [
    'Toronto, ON',
    'Mississauga, ON',
    'Brampton, ON',
    'Ottawa, ON',
    'Waterloo, ON',
    'Vancouver, BC',
    'Burnaby, BC',
    'Calgary, AB',
    'Edmonton, AB',
    'Montreal, QC',
    'Winnipeg, MB',
    'Halifax, NS',
  ],
  seoHeading: 'Compare Used Phones, Laptops, Gaming PCs & Tech Deals Across Canada',
  seoParagraphs: [
    'Looking to upgrade your smartphone, laptop, monitor, or gaming setup without paying full retail? HitAds.ca connects Canadian tech buyers with local sellers offering used phones, MacBooks, Windows laptops, custom gaming PCs, consoles, cameras, and accessories. Review model specs, RAM, storage, battery cycle counts, and included chargers, then test the device in person before you buy.',
    'Selling electronics you no longer need? Post a free classified ad on HitAds.ca with clear photos of the screen, ports, and system specs screen. Listing the exact model number, storage size, carrier lock status, and factory-reset confirmation helps attract serious local buyers quickly.',
  ],
  seoBullets: [
    {
      title: 'Used Phones & Tablets',
      text: 'Find unlocked smartphones, tablets, and wearables locally with clear storage, battery, and condition details.',
    },
    {
      title: 'Laptops & Gaming PCs',
      text: 'Compare MacBooks, student laptops, custom gaming desktops, graphics cards, and monitors across Canadian cities.',
    },
    {
      title: 'Consoles, Audio & Cameras',
      text: 'Shop local deals on PlayStation, Xbox, Nintendo Switch, headphones, lenses, and smart-home electronics.',
    },
  ],
  ctaTitle: 'Upgrading? Sell Your Used Phone, Laptop or Tech Free',
  ctaDescription:
    'List your electronics with model specs and photos in under two minutes and connect directly with local buyers across Canada.',
  ctaButtonText: 'Post an Electronics Ad Free',
};

export default function ElectronicsComputersPage() {
  return <CategoryLandingPage config={ELECTRONICS_COMPUTERS_CONFIG} />;
}
