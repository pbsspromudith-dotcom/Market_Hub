export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET(req: Request) {
  try {
    const now = new Date();
    const getPastDate = (days: number) => { const d = new Date(now); d.setDate(d.getDate() - days); return d; };
    const date24hAgo = getPastDate(1);
    const date48hAgo = getPastDate(2);
    const date30DaysAgo = getPastDate(30);
    const date60DaysAgo = getPastDate(60);

    const [totalListings, totalUsers, newUsersToday, allPrices, recentActivity] = await Promise.all([
      prisma.listings.count(),
      prisma.users.count(),
      prisma.users.count({ where: { join_date: { gte: date24hAgo } } }),
      prisma.listings.findMany({ select: { price: true } }),
      prisma.listings.findMany({ select: { id: true, title: true, created_at: true }, orderBy: { created_at: 'desc' }, take: 5 }),
    ]);

    const revenue = allPrices.reduce((acc, curr) => acc + (Number(curr.price) || 0), 0);

    const recentListings = await prisma.listings.findMany({
      where: { created_at: { gte: date30DaysAgo } },
      select: { created_at: true },
    });

    const rawTrends: Record<string, number> = {};
    for (const listing of recentListings) {
      if (!listing.created_at) continue;
      const dateStr = listing.created_at.toISOString().split('T')[0];
      rawTrends[dateStr] = (rawTrends[dateStr] || 0) + 1;
    }

    const listingTrends = [];
    for (let i = 30; i >= 0; i--) {
      const d = getPastDate(i);
      const dateStr = d.toISOString().split('T')[0];
      const month = d.toLocaleString('en-US', { month: 'short' });
      const day = String(d.getDate()).padStart(2, '0');
      listingTrends.push({ name: `${month} ${day}`, value: rawTrends[dateStr] || 0 });
    }

    const calculatePercentageChange = (current: number, previous: number) => {
      if (previous === 0) return current > 0 ? '+100%' : '0%';
      const diff = ((current - previous) / previous) * 100;
      return (diff >= 0 ? '+' : '') + diff.toFixed(1) + '%';
    };

    const [listingsCurrent, listingsPrevious, usersCurrent, usersPrevious, newUsersYesterday] = await Promise.all([
      prisma.listings.count({ where: { created_at: { gte: date30DaysAgo } } }),
      prisma.listings.count({ where: { created_at: { gte: date60DaysAgo, lt: date30DaysAgo } } }),
      prisma.users.count({ where: { join_date: { gte: date30DaysAgo } } }),
      prisma.users.count({ where: { join_date: { gte: date60DaysAgo, lt: date30DaysAgo } } }),
      prisma.users.count({ where: { join_date: { gte: date48hAgo, lt: date24hAgo } } }),
    ]);

    const revCurr = (await prisma.listings.findMany({ where: { created_at: { gte: date30DaysAgo } }, select: { price: true } })).reduce((a, c) => a + (Number(c.price) || 0), 0);
    const revPrev = (await prisma.listings.findMany({ where: { created_at: { gte: date60DaysAgo, lt: date30DaysAgo } }, select: { price: true } })).reduce((a, c) => a + (Number(c.price) || 0), 0);

    return NextResponse.json({
      success: true,
      stats: {
        totalListings, totalUsers, newUsersToday, revenue, recentActivity, listingTrends,
        listingsChange: calculatePercentageChange(listingsCurrent, listingsPrevious),
        usersChange: calculatePercentageChange(usersCurrent, usersPrevious),
        newUsersTodayChange: calculatePercentageChange(newUsersToday, newUsersYesterday),
        revenueChange: calculatePercentageChange(revCurr, revPrev),
      }
    }, { status: 200 });
  } catch (error: any) {
    console.error('Admin stats error:', error);
    return NextResponse.json({ error: 'Failed to fetch admin stats' }, { status: 500 });
  }
}
