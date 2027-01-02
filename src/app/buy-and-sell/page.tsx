import type { Metadata } from 'next';
import CategoryLandingPage, { CategoryLandingConfig } from '@/components/CategoryLandingPage';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Buy & Sell Used Items in Canada | HitAds.ca',
  description:
    'Browse second-hand goods across Canada, from bikes and books to sports gear. Find local deals or post a free ad for items you want to sell.',
  keywords: [
    'buy and sell used items in Canada',
    'second-hand goods',
    'local marketplace',
    'sell used items online',
    'used sports equipment',
    'used bikes for sale in Ottawa',
    'free classified ads Canada',
    'HitAds.ca',
  ],
  alternates: {
    canonical: 'https://hitads.ca/buy-and-sell',
  },
  openGraph: {
    title: 'Buy & Sell Used Items in Canada | HitAds.ca',
    description:
      'Browse second-hand goods across Canada, from bikes and books to sports gear. Find local deals or post a free ad for items you want to sell.',
    url: 'https://hitads.ca/buy-and-sell',
    siteName: 'HitAds.ca',
    locale: 'en_CA',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Buy & Sell Used Items in Canada | HitAds.ca',
    description:
      'Browse second-hand goods across Canada, from bikes and books to sports gear. Find local deals or post a free ad for items you want to sell.',
  },
};

const BUY_AND_SELL_CONFIG: CategoryLandingConfig = {
  slug: 'buy-and-sell',
  categoryName: 'Buy & Sell',
  categoryAliases: ['Buy & Sell', 'Buy and Sell'],
  badgeLabel: 'Canada Local Marketplace',
  h1: 'Buy and Sell Used Items in Canada',
  subtitle:
    'Explore what people nearby are selling, from a used bicycle to a set of hockey skates. Check the condition and pickup location, or list your own items with photos and a price.',
  heroImage:
    'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1400&q=80',
  heroImageAlt: 'Buy and sell used items and second-hand goods in Canada on HitAds.ca',
  subcategories: [
    { name: 'Bikes & Cycling', icon: 'pedal_bike', desc: 'Road bikes, mountain bikes, e-bikes, and kids bicycles nearby' },
    { name: 'Sports & Outdoors', icon: 'sports_hockey', desc: 'Hockey skates, skis, weights, golf clubs, and camping gear' },
    { name: 'Books & Media', icon: 'menu_book', desc: 'Textbooks, novels, vinyl records, board games, and movies' },
    { name: 'Tools & Hardware', icon: 'handyman', desc: 'Power drills, saws, toolboxes, ladders, and workshop gear' },
    { name: 'Furniture & Decor', icon: 'chair', desc: 'Tables, sofas, desks, lighting, and everyday home finds' },
    { name: 'Baby & Kids', icon: 'child_care', desc: 'Strollers, cribs, toys, clothing bundles, and kids gear' },
    { name: 'Musical Instruments', icon: 'music_note', desc: 'Guitars, keyboards, drum kits, amps, and studio gear' },
    { name: 'Collectibles & Hobbies', icon: 'collections', desc: 'Vintage finds, trading cards, antiques, and hobby items' },
  ],
  popularCities: [
    'Ottawa, ON',
    'Toronto, ON',
    'Mississauga, ON',
    'Brampton, ON',
    'Hamilton, ON',
    'London, ON',
    'Vancouver, BC',
    'Calgary, AB',
    'Edmonton, AB',
    'Montreal, QC',
    'Winnipeg, MB',
    'Halifax, NS',
  ],
  seoHeading: 'Your Local Marketplace to Buy and Sell Used Items in Canada',
  seoParagraphs: [
    'HitAds.ca makes it easy to buy and sell used items in Canada directly within your neighbourhood. Whether you are hunting for second-hand goods like used bikes for sale in Ottawa, gently worn hockey skates and used sports equipment, textbooks, musical instruments, or everyday household bargains, our local marketplace lets you inspect condition details, compare prices, and arrange convenient local pickup with zero shipping markups.',
    'Ready to declutter and sell used items online? List your goods free on HitAds.ca in under two minutes. Upload clear daylight photos, note the condition and dimensions, set a fair price or mark items as Free or Swap, and message interested buyers directly across Canada.',
  ],
  seoBullets: [
    {
      title: 'Bikes, Books & Second-Hand Goods',
      text: 'Find local deals on bicycles—such as used bikes for sale in Ottawa—plus books, furniture, tools, and household essentials.',
    },
    {
      title: 'Used Sports Equipment & Gear',
      text: 'Save on hockey skates, sticks, skis, snowboards, home gym weights, and seasonal outdoor gear from local families.',
    },
    {
      title: 'Sell Used Items Online Free',
      text: 'Post up to 10 photos per ad free on our local marketplace and connect directly with verified nearby buyers.',
    },
  ],
  ctaTitle: 'Have Used Items Ready to Sell Locally?',
  ctaDescription:
    'Turn unused bikes, sports gear, books, and household items into cash. Post a free ad on HitAds.ca with photos and your pickup area.',
  ctaButtonText: 'Sell Your Item Free',
};

export default function BuyAndSellPage() {
  return <CategoryLandingPage config={BUY_AND_SELL_CONFIG} />;
}
