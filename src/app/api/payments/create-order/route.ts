import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { createPayPalOrder, extractPayPalError, getPayPalCurrency } from '@/lib/paypal';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      listing_id,
      user_id,
      plan,
      is_top_ad,
      top_ad_duration = 7,
      is_highlighted,
      highlighted_duration = 7,
      is_urgent,
      urgent_duration = 7,
      is_home_gallery,
      home_gallery_duration = 7,
      payment_source,
    } = body;

    const parsedUserId = parseInt(String(user_id), 10) || 1;
    const parsedListingId = parseInt(String(listing_id), 10);

    if (!parsedListingId || isNaN(parsedListingId)) {
      return NextResponse.json(
        { success: false, message: 'listing_id is required' },
        { status: 400 }
      );
    }

    // Fetch all active pricing options from DB
    const { data: rawOptions, error: pricingError } = await supabase
      .from('promotion_pricing')
      .select('promotion_type, duration_days, price')
      .eq('is_active', true);

    if (pricingError) throw pricingError;

    const pricingOptions = (rawOptions || []).map((r: any) => ({
      promotion_type: String(r.promotion_type || '').toLowerCase().replace(/\s+/g, '_'),
      duration_days: Number(r.duration_days),
      price: Number(r.price),
    }));

    const calculatePrice = (
      promoType: string,
      duration: number,
      fallbackPrice: number
    ) => {
      const normType = promoType.toLowerCase().replace(/\s+/g, '_');
      const options = pricingOptions.filter((p) => p.promotion_type === normType);
      if (options.length > 0) {
        const match = options.find((p) => Number(p.duration_days) === Number(duration));
        if (match) return Number(match.price);
        return Number(options[0].price);
      }
      return fallbackPrice;
    };

    const getPlanPrice = (planKey: string, fallbackPrice: number) => {
      const match = pricingOptions.find(
        (p) => p.promotion_type === `plan_${planKey}` || p.promotion_type === planKey
      );
      return match ? Number(match.price) : fallbackPrice;
    };

    let subtotal = 0;
    const selectedPromotions: string[] = [];

    if (plan === 'boost') {
      subtotal += getPlanPrice('boost', 9.99);
      selectedPromotions.push('plan_boost:30', 'top_ad:30');
    } else if (plan === 'premium') {
      subtotal += getPlanPrice('premium', 24.99);
      selectedPromotions.push(
        'plan_premium:30',
        'top_ad:30',
        'home_gallery:30',
        'highlighted:30'
      );
    }

    // Add individual add-ons (if not already included by the selected plan)
    if (is_top_ad && plan !== 'boost' && plan !== 'premium') {
      subtotal += calculatePrice('top_ad', top_ad_duration, 9.99);
      selectedPromotions.push(`top_ad:${top_ad_duration}`);
    }
    if (is_highlighted && plan !== 'premium') {
      subtotal += calculatePrice('highlighted', highlighted_duration, 4.99);
      selectedPromotions.push(`highlighted:${highlighted_duration}`);
    }
    if (is_urgent) {
      subtotal += calculatePrice('urgent', urgent_duration, 5.99);
      selectedPromotions.push(`urgent:${urgent_duration}`);
    }
    if (is_home_gallery && plan !== 'premium') {
      subtotal += calculatePrice('home_gallery', home_gallery_duration, 14.99);
      selectedPromotions.push(`home_gallery:${home_gallery_duration}`);
    }

    if (subtotal <= 0) {
      return NextResponse.json(
        { success: false, message: 'No paid promotions selected' },
        { status: 400 }
      );
    }

    // Apply 13% HST Tax (Ontario / Canada)
    const tax = Math.round(subtotal * 0.13 * 100) / 100;
    const total = Math.round((subtotal + tax) * 100) / 100;
    const currency = getPayPalCurrency();
    const orderNo = `HITADS-${parsedListingId}-${Date.now()}`;

    // Create PayPal order server-side
    const normalizedSource = String(payment_source || '').trim().toLowerCase();
    const { orderId } = await createPayPalOrder({
      amount: total,
      currency,
      referenceId: orderNo,
      customId: `listing:${parsedListingId}|user:${parsedUserId}`,
      description: `HitAds.ca Listing #${parsedListingId} Promotion`,
      paymentSource: normalizedSource || undefined,
    });

    const initialPaymentType =
      normalizedSource === 'card' || normalizedSource === 'card_fields'
        ? 'paypal_card'
        : 'paypal_checkout';

    // Save pending transaction record in database (stores PayPal Order ID in `ticket`)
    const { error: insertError } = await supabase.from('transactions').insert({
      user_id: parsedUserId,
      listing_id: parsedListingId,
      ticket: orderId,
      amount: total,
      promotions: selectedPromotions.join(','),
      payment_type: initialPaymentType,
      status: 'pending',
    });

    if (insertError) throw insertError;

    return NextResponse.json({
      success: true,
      orderId,
      subtotal,
      tax,
      amount: total,
      currency,
      order_no: orderNo,
    });
  } catch (error: any) {
    console.error('PayPal create-order error:', error);
    const parsed = extractPayPalError(error, 'Failed to create PayPal order');
    const status =
      parsed.httpStatus && parsed.httpStatus >= 400 && parsed.httpStatus < 600
        ? parsed.httpStatus
        : 500;
    return NextResponse.json(
      {
        success: false,
        message: parsed.message,
        issue: parsed.issue || null,
        debugId: parsed.debugId || null,
      },
      { status }
    );
  }
}
