import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function DELETE(request: Request) {
  try {
    const { CategoryID } = await request.json();

    if (!CategoryID) {
      return NextResponse.json({ success: false, message: 'CategoryID is required.' }, { status: 400 });
    }

    // Delete subcategories first
    await prisma.category.deleteMany({ where: { ParentCategoryID: CategoryID } });

    // Delete the category itself
    await prisma.category.delete({ where: { CategoryID } });

    return NextResponse.json({ success: true, message: 'Category deleted successfully.' });
  } catch (error: any) {
    console.error('Error deleting category:', error);
    return NextResponse.json({ success: false, message: error.message || 'Failed to delete category.' }, { status: 500 });
  }
}
