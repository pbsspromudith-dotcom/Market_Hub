"use client";

import React, { Suspense } from 'react';
import Login from '@/old_pages/Login';

export default function Page() {
  const handleLogin = () => {
    window.dispatchEvent(new Event('auth_updated'));
  };
  return (
    <Suspense
      fallback={
        <div className="min-h-[40vh] flex items-center justify-center text-sm font-bold text-slate-400">
          Loading...
        </div>
      }
    >
      <Login onLogin={handleLogin} />
    </Suspense>
  );
}
