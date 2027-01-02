import type { Metadata } from 'next';
import CategoryLandingPage, { CategoryLandingConfig } from '@/components/CategoryLandingPage';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Jobs in Canada | Full-Time & Part-Time Jobs | HitAds.ca',
  description:
    'Search full-time, part-time and remote jobs across Canada. Browse openings by city and role, or post a job to reach local candidates.',
  keywords: [
    'jobs in Canada',
    'full-time jobs Canada',
    'part-time jobs Canada',
    'remote jobs Canada',
    'local jobs Canada',
    'hiring near me',
    'post free job ads Canada',
    'free classified ads Canada',
    'HitAds.ca',
  ],
  alternates: {
    canonical: 'https://hitads.ca/jobs',
  },
  openGraph: {
    title: 'Jobs in Canada | Full-Time & Part-Time Jobs | HitAds.ca',
    description:
      'Search full-time, part-time and remote jobs across Canada. Browse openings by city and role, or post a job to reach local candidates.',
    url: 'https://hitads.ca/jobs',
    siteName: 'HitAds.ca',
    locale: 'en_CA',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jobs in Canada | Full-Time & Part-Time Jobs | HitAds.ca',
    description:
      'Search full-time, part-time and remote jobs across Canada. Browse openings by city and role, or post a job to reach local candidates.',
  },
};

const JOBS_CONFIG: CategoryLandingConfig = {
  slug: 'jobs',
  categoryName: 'Jobs',
  categoryAliases: ['Jobs', 'Careers'],
  badgeLabel: 'Canada Jobs & Hiring',
  h1: 'Find Jobs in Canada',
  subtitle:
    'Looking for full-time, part-time, contract, or remote work across Canada? Browse local job openings by city and role, review shift schedules and pay details, or post a free job ad to reach qualified local candidates.',
  heroImage:
    'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1400&q=80',
  heroImageAlt: 'Full-time, part-time, and remote jobs in Canada on HitAds.ca',
  subcategories: [
    { name: 'Full-Time Jobs', icon: 'work', desc: 'Permanent full-time roles across offices, warehouses, and retail' },
    { name: 'Part-Time Jobs', icon: 'schedule', desc: 'Flexible weekend, evening, student, and part-time positions' },
    { name: 'Remote Jobs', icon: 'laptop_mac', desc: 'Work-from-home and hybrid roles open to Canadian applicants' },
    { name: 'General Labour', icon: 'engineering', desc: 'Warehouse, packing, factory, and entry-level hands-on roles' },
    { name: 'Construction & Trades', icon: 'construction', desc: 'Electricians, carpenters, plumbers, and skilled site crews' },
    { name: 'Driving & Delivery', icon: 'local_shipping', desc: 'AZ/DZ truck drivers, couriers, and local delivery routes' },
    { name: 'IT & Tech', icon: 'code', desc: 'Software developers, IT support, analysts, and digital roles' },
    { name: 'Hospitality & Retail', icon: 'restaurant', desc: 'Kitchen staff, servers, baristas, cashiers, and store leads' },
  ],
  popularCities: [
    'Toronto, ON',
    'Mississauga, ON',
    'Brampton, ON',
    'Scarborough, ON',
    'Ottawa, ON',
    'Hamilton, ON',
    'Vancouver, BC',
    'Surrey, BC',
    'Calgary, AB',
    'Edmonton, AB',
    'Montreal, QC',
    'Winnipeg, MB',
    'Halifax, NS',
  ],
  seoHeading: 'Search Full-Time, Part-Time & Remote Jobs Across Canada',
  seoParagraphs: [
    'HitAds.ca connects job seekers with local employers, small businesses, and hiring managers looking to fill full-time, part-time, contract, and remote jobs across Canada. Whether you are searching for warehouse and general labour shifts in Toronto and Mississauga, skilled trades in Calgary and Edmonton, hospitality and retail jobs in Vancouver, or remote customer support and tech roles nationwide, you can filter listings by city and contact employers directly.',
    'Hiring for your business? Skip expensive job board fees and post a free job ad on HitAds.ca in minutes. Include the role title, work location or remote option, shift schedule, wage or salary range, and clear application instructions so local candidates can apply right away.',
  ],
  seoBullets: [
    {
      title: 'Full-Time & Part-Time Roles',
      text: 'Discover permanent careers, entry-level positions, and flexible part-time schedules across every Canadian province.',
    },
    {
      title: 'Remote & Hybrid Opportunities',
      text: 'Browse work-from-home roles in tech, administration, sales, and customer support open to candidates across Canada.',
    },
    {
      title: 'Free Hiring for Local Employers',
      text: 'Post free job listings in Canada with zero per-click fees and connect directly with nearby applicants.',
    },
  ],
  ctaTitle: 'Hiring Locally? Post Your Job Opening Free',
  ctaDescription:
    'Reach active local job seekers across Canada without high recruiting fees. Publish your job ad free on HitAds.ca today.',
  ctaButtonText: 'Post a Job Ad Free',
};

export default function JobsPage() {
  return <CategoryLandingPage config={JOBS_CONFIG} />;
}
