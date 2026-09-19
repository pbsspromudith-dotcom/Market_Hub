import Home from '@/old_pages/Home';
import { prisma } from '@/lib/db';

// Make page fully dynamic so it doesn't attempt to connect to the DB during build
export const dynamic = 'force-dynamic';

export default async function Page() {
  let initialCategories: any[] = [];
  let initialSeoSettings: Record<string, string> = {};

  try {
    const [categories, seoSettings] = await Promise.all([
      prisma.category.findMany({
        where: { IsActive: true, ParentCategoryID: null },
        orderBy: { SortOrder: 'asc' },
      }),
      prisma.seo_settings.findMany(),
    ]);

    if (categories) {
      initialCategories = categories.map((cat: any) => ({
        name: cat.CategoryName,
        icon: cat.Icon || 'category'
      }));
    }

    if (seoSettings) {
      for (const row of seoSettings) {
        initialSeoSettings[row.setting_key] = row.setting_value;
      }
    }
  } catch (error) {
    console.error("Error fetching initial data in Page:", error);
  }

  return (
    <Home 
      isLoggedIn={false} 
      initialCategories={initialCategories} 
      initialSeoSettings={initialSeoSettings} 
    />
  );
}
