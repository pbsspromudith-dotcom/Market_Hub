import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(req: Request) {
  try {
    const data = await req.json();

    if (!data.id || !data.title || data.price === undefined) {
      return NextResponse.json({ success: false, error: 'Required fields missing' }, { status: 400 });
    }

    const rawImages = data.images !== undefined ? data.images : data.image;
    let imageToSave: string | null = null;
    if (Array.isArray(rawImages)) {
      imageToSave = rawImages.length > 0 ? JSON.stringify(rawImages) : null;
    } else if (typeof rawImages === 'string' && rawImages.trim()) {
      imageToSave = rawImages.trim();
    }

    // 1. Fetch current listing to verify owner/auth
    const { data: listing, error: findError } = await supabase
      .from('listings')
      .select('user_id, parent_id')
      .eq('id', parseInt(data.id, 10))
      .maybeSingle();

    if (findError || !listing) {
      return NextResponse.json({ success: false, error: 'Listing not found' }, { status: 404 });
    }

    // Verify owner or admin status
    const reqUserId = data.user_id ? parseInt(data.user_id, 10) : null;
    const isAdmin = data.is_admin === true;

    if (!isAdmin && reqUserId !== listing.user_id) {
      if (reqUserId) {
        const { data: user } = await supabase
          .from('users')
          .select('role')
          .eq('id', reqUserId)
          .maybeSingle();
        
        const userRole = user?.role?.trim().toLowerCase() || '';
        
        if (userRole !== 'admin' && userRole !== 'superadmin') {
          return NextResponse.json({ success: false, error: 'Unauthorized to edit this listing' }, { status: 403 });
        }
      } else {
        return NextResponse.json({ success: false, error: 'Unauthorized to edit this listing' }, { status: 403 });
      }
    }

    // 2. Perform UPDATE
    const updatePayload: any = {
      title: data.title,
      price: parseFloat(data.price) || 0,
      category: data.category || null,
      location: data.location || null,
      description: data.description || null,
      image: imageToSave,
      contact_email: data.contact_email || null,
      contact_phone: data.contact_phone || null,
      postal_code: data.postal_code || null,
      youtube_link: data.youtube_link || null,
      facebook_link: data.facebook_link || null,
      price_type: data.price_type || 'amount',
      latitude: data.latitude || null,
      longitude: data.longitude || null,
      ...(data.status ? { status: data.status } : {}),
    };

    const { error: updateError } = await supabase
      .from('listings')
      .update(updatePayload)
      .eq('id', parseInt(data.id, 10));

    if (updateError) throw updateError;

    // Sync edits to child/sibling listings (multi-city copies)
    const pId = listing.parent_id || parseInt(data.id, 10);

    const { error: syncError } = await supabase
      .from('listings')
      .update({
        title: data.title,
        price: parseFloat(data.price) || 0,
        category: data.category || null,
        description: data.description || null,
        image: imageToSave,
        contact_email: data.contact_email || null,
        contact_phone: data.contact_phone || null,
        youtube_link: data.youtube_link || null,
        facebook_link: data.facebook_link || null,
        price_type: data.price_type || 'amount',
      })
      .or(`id.eq.${pId},parent_id.eq.${pId}`)
      .neq('id', parseInt(data.id, 10));

    if (syncError) throw syncError;

    return NextResponse.json({ success: true, message: 'Listing updated successfully' }, { status: 200 });

  } catch (error: any) {
    console.error('Update listing error:', error);
    return NextResponse.json({ success: false, error: 'Database error: ' + error.message }, { status: 500 });
  }
}
