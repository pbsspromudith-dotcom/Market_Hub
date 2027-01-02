import type { Metadata } from 'next';
import CategoryLandingPage, { CategoryLandingConfig } from '@/components/CategoryLandingPage';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Pets for Sale, Adoption & Pet Supplies in Canada | HitAds.ca',
  description:
    'Browse dogs and cats for adoption or sale across Canada. Find pet supplies nearby and contact owners or shelters about care and adoption details.',
  keywords: [
    'pets for sale in Canada',
    'pet adoption Canada',
    'dogs for adoption Canada',
    'cats for adoption Canada',
    'pet supplies Canada',
    'puppies and kittens Canada',
    'free classified ads Canada',
    'HitAds.ca',
  ],
  alternates: {
    canonical: 'https://hitads.ca/pets',
  },
  openGraph: {
    title: 'Pets for Sale, Adoption & Pet Supplies in Canada | HitAds.ca',
    description:
      'Browse dogs and cats for adoption or sale across Canada. Find pet supplies nearby and contact owners or shelters about care and adoption details.',
    url: 'https://hitads.ca/pets',
    siteName: 'HitAds.ca',
    locale: 'en_CA',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pets for Sale, Adoption & Pet Supplies in Canada | HitAds.ca',
    description:
      'Browse dogs and cats for adoption or sale across Canada. Find pet supplies nearby and contact owners or shelters about care and adoption details.',
  },
};

const PETS_CONFIG: CategoryLandingConfig = {
  slug: 'pets',
  categoryName: 'Pets',
  categoryAliases: ['Pets', 'Animals'],
  badgeLabel: 'Canada Pets & Adoption',
  h1: 'Pets for Sale and Adoption in Canada',
  subtitle:
    'Browse dogs, cats, small pets, and pet supplies across Canada. Ask owners, rescues, or local shelters about vaccination history, temperament, care routines, and adoption details before meeting in person.',
  heroImage:
    'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=1400&q=80',
  heroImageAlt: 'Dogs, cats for adoption or sale, and pet supplies in Canada on HitAds.ca',
  subcategories: [
    { name: 'Dogs & Puppies', icon: 'pets', desc: 'Dogs and puppies for adoption, rehoming, or responsible sale' },
    { name: 'Cats & Kittens', icon: 'cruelty_free', desc: 'Friendly cats and kittens looking for caring Canadian homes' },
    { name: 'Birds & Aviary', icon: 'flutter_dash', desc: 'Budgies, cockatiels, finches, cages, and bird accessories' },
    { name: 'Fish & Aquariums', icon: 'water', desc: 'Freshwater fish, tanks, filters, heaters, and aquarium decor' },
    { name: 'Small Pets', icon: 'pest_control_rodent', desc: 'Rabbits, guinea pigs, hamsters, and habitat enclosures' },
    { name: 'Pet Supplies & Crates', icon: 'shopping_bag', desc: 'Crates, beds, cat trees, leashes, bowls, and carriers' },
    { name: 'Pet Care & Grooming', icon: 'content_cut', desc: 'Local dog walkers, pet sitters, trainers, and groomers' },
    { name: 'Rehoming & Shelters', icon: 'favorite', desc: 'Shelter adoptions and local pet rescue listings nearby' },
  ],
  popularCities: [
    'Toronto, ON',
    'Mississauga, ON',
    'Brampton, ON',
    'Ottawa, ON',
    'London, ON',
    'Vancouver, BC',
    'Surrey, BC',
    'Calgary, AB',
    'Edmonton, AB',
    'Montreal, QC',
    'Winnipeg, MB',
    'Halifax, NS',
  ],
  seoHeading: 'Find Dogs & Cats for Adoption, Rehoming & Pet Supplies Across Canada',
  seoParagraphs: [
    'Whether you are ready to welcome a new dog or cat into your home or shopping for affordable crates, cat trees, aquariums, and pet supplies nearby, HitAds.ca connects animal lovers with local owners, rescues, and shelters across Canada. Always ask about age, vet records, vaccinations, diet, and temperament, and arrange an in-person visit so you can make a responsible choice.',
    'Rehoming a pet, posting shelter adoptions, or selling gently used pet accessories? Publish a free listing on HitAds.ca with clear photos, care requirements, and your city so responsible local families can contact you directly.',
  ],
  seoBullets: [
    {
      title: 'Dogs & Cats for Adoption',
      text: 'Explore local adoption and rehoming listings across Ontario, BC, Alberta, Quebec, and Atlantic Canada.',
    },
    {
      title: 'Affordable Local Pet Supplies',
      text: 'Save on gently used dog crates, cat towers, fish tanks, carriers, and everyday pet essentials nearby.',
    },
    {
      title: 'Direct Contact With Owners & Shelters',
      text: 'Message owners and local rescues directly on HitAds.ca to discuss health history, care needs, and meet-and-greets.',
    },
  ],
  ctaTitle: 'Posting a Pet Adoption or Pet Supplies Locally?',
  ctaDescription:
    'Connect with caring families and pet owners in your community. Post your free pet or pet supplies listing on HitAds.ca today.',
  ctaButtonText: 'Post a Pet Ad Free',
};

export default function PetsPage() {
  return <CategoryLandingPage config={PETS_CONFIG} />;
}
