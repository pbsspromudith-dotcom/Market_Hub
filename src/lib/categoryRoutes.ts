const CATEGORY_LANDING_ROUTES: Record<string, string> = {
  vehicles: '/vehicles',
  'real estate': '/real-estate',
  jobs: '/jobs',
  'local services': '/local-services',
  services: '/local-services',
  'buy & sell': '/buy-and-sell',
  'buy and sell': '/buy-and-sell',
  'business & industrial': '/business-industrial',
  'business and industrial': '/business-industrial',
  community: '/community',
  pets: '/pets',
  'home & garden': '/home-garden',
  'home and garden': '/home-garden',
  'electronics & computers': '/electronics-computers',
  'electronics and computers': '/electronics-computers',
  'fashion & beauty': '/fashion-beauty',
  'fashion and beauty': '/fashion-beauty',
  'events & entertainment': '/events-entertainment',
  'events and entertainment': '/events-entertainment',
};

export function getCategoryHref(categoryName: string): string {
  const normalized = categoryName.trim().toLowerCase();
  return (
    CATEGORY_LANDING_ROUTES[normalized] ||
    `/search?cat=${encodeURIComponent(categoryName)}`
  );
}
