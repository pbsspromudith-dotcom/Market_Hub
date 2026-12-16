import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { getSessionUser } from '@/lib/adminAuth';

export async function PUT(req: Request) {
  const sessionUser = await getSessionUser();
  if (!sessionUser) {
    return NextResponse.json({ success: false, message: 'Unauthorized. Please sign in.' }, { status: 401 });
  }

  try {
    const data = await req.json();

    if (!data.id) {
      return NextResponse.json({ success: false, message: 'User ID is required' }, { status: 400 });
    }

    const isAdmin = sessionUser.role === 'admin';
    if (!isAdmin && String(sessionUser.id) !== String(data.id)) {
      return NextResponse.json({ success: false, message: 'Forbidden.' }, { status: 403 });
    }

    const { id, join_date, ...rawUpdateData } = data;
    const allowedFields = isAdmin
      ? ['name', 'email', 'role', 'avatar', 'phone']
      : ['name', 'avatar', 'phone'];
    const updateData: Record<string, any> = {};
    for (const key of allowedFields) {
      if (rawUpdateData[key] !== undefined) {
        updateData[key] = rawUpdateData[key];
      }
    }

    if (Object.keys(updateData).length === 0) {
      return NextResponse.json({ success: false, message: 'No valid fields to update' }, { status: 400 });
    }

    const { data: updatedUser, error } = await supabase
      .from('users')
      .update(updateData)
      .eq('id', id)
      .select('id, name, email, role, avatar, join_date, phone')
      .single();

    if (error) {
      console.error('Supabase update error:', error);
      return NextResponse.json({ success: false, message: error.message || 'Failed to update user' }, { status: 500 });
    }

    return NextResponse.json({ success: true, user: updatedUser, message: 'User updated successfully' });
  } catch (error: any) {
    console.error('Users update error:', error);
    return NextResponse.json({ success: false, message: error.message || 'Server error' }, { status: 500 });
  }
}
