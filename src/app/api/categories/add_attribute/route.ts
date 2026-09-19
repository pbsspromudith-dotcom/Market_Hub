import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const { category_id, attribute_name, attribute_type, is_required, options } = await request.json();

    if (!category_id || !attribute_name) {
      return NextResponse.json({ success: false, message: 'category_id and attribute_name are required.' }, { status: 400 });
    }

    const attr = await prisma.categoryattribute.create({
      data: {
        CategoryID: category_id,
        AttributeName: attribute_name,
        AttributeType: attribute_type || 'Text',
        IsRequired: Boolean(is_required),
      },
    });

    if (Array.isArray(options) && options.length > 0 && attr?.AttributeID) {
      for (const opt of options) {
        await prisma.categoryattributeoption.create({
          data: { AttributeID: attr.AttributeID, OptionValue: opt.trim() },
        });
      }
    }

    return NextResponse.json({ success: true, message: 'Attribute added successfully.', data: attr });
  } catch (error: any) {
    console.error('Error adding attribute:', error);
    return NextResponse.json({ success: false, message: error.message || 'Failed to add attribute.' }, { status: 500 });
  }
}
