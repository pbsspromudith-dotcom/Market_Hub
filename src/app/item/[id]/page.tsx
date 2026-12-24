import { permanentRedirect } from 'next/navigation';
import ItemDetails from '@/old_pages/ItemDetails';
import { supabase } from '@/lib/supabase';
import { getCanonicalUrlForListing } from '@/lib/listingSlugServer';

export const dynamic = 'force-dynamic';

interface LegacyItemPageProps {
  params: Promise<{ id: string }>;
}

export default async function Page({ params }: LegacyItemPageProps) {
  const { id } = await params;
  const numericId = parseInt(id, 10);

  if (!isNaN(numericId)) {
    const { data: listing } = await supabase
      .from('listings')
      .select('id, title, category, location')
      .eq('id', numericId)
      .maybeSingle();

    if (listing) {
      const canonicalUrl = await getCanonicalUrlForListing(listing);
      permanentRedirect(canonicalUrl);
    }
  }

  return <ItemDetails listingId={id} />;
}
