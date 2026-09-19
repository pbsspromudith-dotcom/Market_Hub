import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { CategoryName, ParentCategoryID, Slug, Icon, Description, SortOrder, IsActive, template_config } = body;

    if (!CategoryName) {
      return NextResponse.json({ success: false, message: 'CategoryName is required.' }, { status: 400 });
    }

    const newCategory = await prisma.category.create({
      data: {
        CategoryName,
        ParentCategoryID: ParentCategoryID || null,
        Slug: Slug || null,
        Icon: Icon || null,
        Description: Description || null,
        SortOrder: SortOrder || 0,
        IsActive: IsActive !== undefined ? IsActive : true,
        template_config: template_config || null,
      },
    });

    return NextResponse.json({ success: true, message: 'Category created successfully.', data: newCategory });
  } catch (error: any) {
    console.error('Error creating category:', error);
    return NextResponse.json({ success: false, message: error.message || 'Failed to create category.' }, { status: 500 });
  }
}
