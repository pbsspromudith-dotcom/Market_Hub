import React, { Suspense } from 'react';
import SearchResults from '@/old_pages/SearchResults';

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[40vh] flex items-center justify-center text-sm font-bold text-slate-400">
          Loading...
        </div>
      }
    >
      <SearchResults />
    </Suspense>
  );
}
