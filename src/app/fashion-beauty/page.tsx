import type { Metadata } from 'next';
import CategoryLandingPage, { CategoryLandingConfig } from '@/components/CategoryLandingPage';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Second-Hand Clothing, Shoes & Beauty in Canada | HitAds.ca',
  description:
    'Browse pre-owned clothing, shoes, handbags and accessories across Canada. Explore local fashion and beauty listings by brand, size and condition.',
  keywords: [
    'second-hand clothing Canada',
    'pre-owned shoes Canada',
    'used handbags Canada',
    'fashion and beauty Canada',
    'winter coats for sale Canada',
    'vintage clothing Canada',
    'free classified ads Canada',
    'HitAds.ca',
  ],
  alternates: {
    canonical: 'https://hitads.ca/fashion-beauty',
  },
  openGraph: {
    title: 'Second-Hand Clothing, Shoes & Beauty in Canada | HitAds.ca',
    description:
      'Browse pre-owned clothing, shoes, handbags and accessories across Canada. Explore local fashion and beauty listings by brand, size and condition.',
    url: 'https://hitads.ca/fashion-beauty',
    siteName: 'HitAds.ca',
    locale: 'en_CA',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Second-Hand Clothing, Shoes & Beauty in Canada | HitAds.ca',
    description:
      'Browse pre-owned clothing, shoes, handbags and accessories across Canada. Explore local fashion and beauty listings by brand, size and condition.',
  },
};

const FASHION_BEAUTY_CONFIG: CategoryLandingConfig = {
  slug: 'fashion-beauty',
  categoryName: 'Fashion & Beauty',
  categoryAliases: ['Fashion & Beauty', 'Fashion and Beauty', 'Fashion', 'Beauty'],
  badgeLabel: 'Canada Fashion & Style',
  h1: 'Second-Hand Clothing, Accessories and Beauty Products in Canada',
  subtitle:
    'Browse pre-owned clothing, winter coats, shoes, handbags, jewellery, and beauty essentials across Canada. Explore local fashion listings by brand, size, and condition—or clear out your closet for free.',
  heroImage:
    'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=80',
  heroImageAlt: 'Second-hand clothing, shoes, handbags, and beauty products in Canada on HitAds.ca',
  subcategories: [
    { name: "Women's Clothing", icon: 'checkroom', desc: 'Dresses, denim, activewear, sweaters, and seasonal outerwear' },
    { name: "Men's Clothing", icon: 'styler', desc: 'Jackets, suits, hoodies, casual wear, and workwear staples' },
    { name: 'Shoes & Boots', icon: 'hiking', desc: 'Sneakers, dress shoes, running shoes, and Canadian winter boots' },
    { name: 'Handbags & Wallets', icon: 'shopping_bag', desc: 'Totes, crossbody bags, backpacks, designer bags, and luggage' },
    { name: 'Jewellery & Watches', icon: 'watch', desc: 'Watches, rings, necklaces, sunglasses, and fine accessories' },
    { name: 'Winter Coats & Parkas', icon: 'ac_unit', desc: 'Down parkas, wool coats, ski jackets, and cold-weather gear' },
    { name: 'Beauty & Grooming', icon: 'spa', desc: 'Unopened skincare, hair styling tools, fragrances, and salon gear' },
    { name: 'Wedding & Formalwear', icon: 'auto_awesome', desc: 'Gowns, tuxedos, prom dresses, cultural attire, and formal shoes' },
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
  seoHeading: 'Shop Pre-Owned Fashion, Footwear, Handbags & Beauty Locally Across Canada',
  seoParagraphs: [
    'Refresh your wardrobe sustainably while saving money on quality brands. HitAds.ca connects local shoppers with second-hand clothing, lightly worn shoes and winter boots, designer handbags, formalwear, watches, and unopened beauty tools across Canada. Compare brand labels, sizing, fabric care, and condition photos before arranging a convenient local meetup.',
    'Have closet favourites you no longer wear? Post your fashion and beauty items free on HitAds.ca with well-lit photos of tags, sizing, and any signs of wear so local buyers can shop with confidence and zero consignment commissions.',
  ],
  seoBullets: [
    {
      title: 'Brand-Name Clothing & Outerwear',
      text: 'Discover pre-owned winter parkas, streetwear, denim, formalwear, and everyday outfits sorted by city and size.',
    },
    {
      title: 'Shoes, Boots & Handbags',
      text: 'Browse sneakers, leather boots, backpacks, totes, and watches posted directly by local Canadian sellers.',
    },
    {
      title: 'Zero Commission Closet Selling',
      text: 'Keep 100% of your sale price when you list clothing, accessories, and beauty items free on HitAds.ca.',
    },
  ],
  ctaTitle: 'Clearing Out Your Closet? Sell Fashion Items Free',
  ctaDescription:
    'Turn unworn coats, shoes, handbags, and accessories into cash with zero listing fees on HitAds.ca.',
  ctaButtonText: 'Post a Fashion Ad Free',
};

export default function FashionBeautyPage() {
  return <CategoryLandingPage config={FASHION_BEAUTY_CONFIG} />;
}
