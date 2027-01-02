import type { Metadata } from 'next';
import CategoryLandingPage, { CategoryLandingConfig } from '@/components/CategoryLandingPage';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Community Groups & Volunteering in Canada | HitAds.ca',
  description:
    'Explore local clubs, volunteer opportunities and community notices across Canada. Find a group near you or share an announcement with neighbours.',
  keywords: [
    'community groups in Canada',
    'volunteer opportunities Canada',
    'local clubs Canada',
    'community notices Canada',
    'neighbourhood announcements',
    'local meetups Canada',
    'free classified ads Canada',
    'HitAds.ca',
  ],
  alternates: {
    canonical: 'https://hitads.ca/community',
  },
  openGraph: {
    title: 'Community Groups & Volunteering in Canada | HitAds.ca',
    description:
      'Explore local clubs, volunteer opportunities and community notices across Canada. Find a group near you or share an announcement with neighbours.',
    url: 'https://hitads.ca/community',
    siteName: 'HitAds.ca',
    locale: 'en_CA',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Community Groups & Volunteering in Canada | HitAds.ca',
    description:
      'Explore local clubs, volunteer opportunities and community notices across Canada. Find a group near you or share an announcement with neighbours.',
  },
};

const COMMUNITY_CONFIG: CategoryLandingConfig = {
  slug: 'community',
  categoryName: 'Community',
  categoryAliases: ['Community'],
  badgeLabel: 'Canada Community Board',
  h1: 'Community Groups and Volunteer Opportunities in Canada',
  subtitle:
    'Explore local clubs, volunteer opportunities, classes, and community notices across Canada. Find an active group in your neighbourhood or post a free announcement to connect with neighbours.',
  heroImage:
    'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1400&q=80',
  heroImageAlt: 'Community groups, local clubs, and volunteer opportunities in Canada on HitAds.ca',
  subcategories: [
    { name: 'Volunteers & Charities', icon: 'volunteer_activism', desc: 'Non-profit drives, food banks, fundraisers, and local volunteering' },
    { name: 'Local Clubs & Groups', icon: 'groups', desc: 'Hobby clubs, book circles, cultural groups, and neighbourhood meetups' },
    { name: 'Classes & Workshops', icon: 'school', desc: 'Language classes, music lessons, tutoring, and skill workshops' },
    { name: 'Community Notices', icon: 'campaign', desc: 'Neighbourhood announcements, town halls, and public notices' },
    { name: 'Lost & Found', icon: 'travel_explore', desc: 'Report missing pets, keys, bikes, or found personal items nearby' },
    { name: 'Sports & Recreation', icon: 'sports_soccer', desc: 'Rec leagues, running clubs, pickup games, and fitness groups' },
    { name: 'Rideshare & Carpool', icon: 'commute', desc: 'Local commuter carpools and shared city-to-city rides' },
    { name: 'Garage Sales', icon: 'storefront', desc: 'Weekend yard sales, estate sales, and community swap meets' },
  ],
  popularCities: [
    'Toronto, ON',
    'Mississauga, ON',
    'Brampton, ON',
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
  seoHeading: 'Connect With Local Clubs, Volunteer Programs & Neighbourhood Notices Across Canada',
  seoParagraphs: [
    'Strong neighbourhoods start with easy ways to stay informed and get involved. HitAds.ca brings together community groups, volunteer opportunities, charity drives, hobby clubs, classes, and local notices from coast to coast—helping newcomers, families, students, and long-time residents find meaningful activities close to home.',
    'Organizing a local fundraiser, looking for volunteers, announcing a weekend garage sale, or launching a neighbourhood club? Share your community notice free on HitAds.ca with dates, venue details, and contact information so neighbours across your city can join in.',
  ],
  seoBullets: [
    {
      title: 'Volunteering & Non-Profits',
      text: 'Discover volunteer opportunities with community kitchens, youth programs, animal rescues, and local charities.',
    },
    {
      title: 'Clubs, Classes & Activities',
      text: 'Find recreational sports leagues, cultural associations, workshops, and study or hobby groups near you.',
    },
    {
      title: 'Free Neighbourhood Announcements',
      text: 'Post lost-and-found alerts, yard sales, and local community notices at zero cost across Canada.',
    },
  ],
  ctaTitle: 'Have a Community Notice or Volunteer Call to Share?',
  ctaDescription:
    'Reach neighbours across your city in minutes. Post your local club, announcement, or volunteer opportunity free on HitAds.ca.',
  ctaButtonText: 'Post a Community Notice Free',
};

export default function CommunityPage() {
  return <CategoryLandingPage config={COMMUNITY_CONFIG} />;
}
