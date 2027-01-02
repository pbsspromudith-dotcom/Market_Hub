import type { Metadata } from 'next';
import CategoryLandingPage, { CategoryLandingConfig } from '@/components/CategoryLandingPage';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Upcoming Events & Concert Tickets in Canada | HitAds.ca',
  description:
    'Discover concerts, festivals, comedy shows and local events across Canada. Browse ticket listings and check dates and venues before making plans.',
  keywords: [
    'upcoming events in Canada',
    'concert tickets Canada',
    'local events Canada',
    'festivals in Canada',
    'comedy shows Canada',
    'sports tickets Canada',
    'free classified ads Canada',
    'HitAds.ca',
  ],
  alternates: {
    canonical: 'https://hitads.ca/events-entertainment',
  },
  openGraph: {
    title: 'Upcoming Events & Concert Tickets in Canada | HitAds.ca',
    description:
      'Discover concerts, festivals, comedy shows and local events across Canada. Browse ticket listings and check dates and venues before making plans.',
    url: 'https://hitads.ca/events-entertainment',
    siteName: 'HitAds.ca',
    locale: 'en_CA',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Upcoming Events & Concert Tickets in Canada | HitAds.ca',
    description:
      'Discover concerts, festivals, comedy shows and local events across Canada. Browse ticket listings and check dates and venues before making plans.',
  },
};

const EVENTS_ENTERTAINMENT_CONFIG: CategoryLandingConfig = {
  slug: 'events-entertainment',
  categoryName: 'Events & Entertainment',
  categoryAliases: ['Events & Entertainment', 'Events and Entertainment', 'Events'],
  badgeLabel: 'Canada Events & Tickets',
  h1: 'Upcoming Events and Entertainment in Canada',
  subtitle:
    'Discover concerts, cultural festivals, comedy nights, sporting events, and local shows across Canada. Browse ticket listings and event announcements, and verify dates, seating, and venue details before making plans.',
  heroImage:
    'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1400&q=80',
  heroImageAlt: 'Upcoming concerts, festivals, comedy shows, and local events in Canada on HitAds.ca',
  subcategories: [
    { name: 'Concert Tickets', icon: 'music_note', desc: 'Live music tours, arena concerts, and intimate club shows' },
    { name: 'Sports Tickets', icon: 'stadium', desc: 'Hockey, basketball, soccer, baseball, and local game tickets' },
    { name: 'Festivals & Cultural', icon: 'celebration', desc: 'Food festivals, heritage celebrations, parades, and fairs' },
    { name: 'Comedy & Theatre', icon: 'theater_comedy', desc: 'Stand-up comedy nights, plays, musicals, and live performances' },
    { name: 'Family & Kids Events', icon: 'attractions', desc: 'Weekend expos, seasonal markets, and family-friendly outings' },
    { name: 'DJ & Event Services', icon: 'headphones', desc: 'DJs, live bands, event photographers, and party rentals' },
    { name: 'Nightlife & Socials', icon: 'nightlife', desc: 'Gala dinners, networking mixers, and community social nights' },
    { name: 'Workshops & Expos', icon: 'event', desc: 'Trade shows, craft fairs, seminars, and pop-up showcases' },
  ],
  popularCities: [
    'Toronto, ON',
    'Mississauga, ON',
    'Brampton, ON',
    'Ottawa, ON',
    'Montreal, QC',
    'Vancouver, BC',
    'Calgary, AB',
    'Edmonton, AB',
    'Winnipeg, MB',
    'Halifax, NS',
    'Hamilton, ON',
  ],
  seoHeading: 'Explore Concerts, Festivals, Comedy Shows & Local Events Across Canada',
  seoParagraphs: [
    'Looking for something exciting to do this weekend? HitAds.ca helps Canadians discover upcoming concerts, music festivals, cultural celebrations, stand-up comedy shows, theatre performances, sports tickets, and local community gatherings in cities from Vancouver to Halifax. Check event dates, start times, venues, and transfer details directly with organizers or ticket holders.',
    'Promoting a local show, cultural festival, workshop, or selling extra event tickets you can no longer use? Post your listing free on HitAds.ca with the event date, venue address, seating section or admission info, and contact details to reach local attendees fast.',
  ],
  seoBullets: [
    {
      title: 'Concerts, Comedy & Live Theatre',
      text: 'Find local live music, stand-up shows, arena tours, and stage performances happening in major Canadian venues.',
    },
    {
      title: 'Festivals & Community Events',
      text: 'Stay up to date on cultural festivals, weekend markets, expos, and family-friendly events across your province.',
    },
    {
      title: 'Free Event Promotion & Tickets',
      text: 'Promote upcoming local events or list spare tickets free on HitAds.ca with clear date and venue details.',
    },
  ],
  ctaTitle: 'Hosting a Local Event or Have Extra Tickets?',
  ctaDescription:
    'Spread the word to local audiences across Canada. Post your upcoming event or ticket listing free on HitAds.ca.',
  ctaButtonText: 'Post an Event Ad Free',
};

export default function EventsEntertainmentPage() {
  return <CategoryLandingPage config={EVENTS_ENTERTAINMENT_CONFIG} />;
}
