'use client';

import dynamic from 'next/dynamic';
import React from 'react';
import { Loader2 } from 'lucide-react';

// ⛔ Dynamic import with SSR disabled. 
// We MUST disable SSR here because the tracker uses window.localStorage 
// to save the user's subscription array, and Recharts relies on the window 
// object to render SVG charts properly without hydration mismatches.
const SubscriptionTrackerClient = dynamic(
  () => import('@/components/tools/utility/SubscriptionTrackerClient'),
  {
    ssr: false,
    loading: () => (
      <div className="flex flex-col items-center justify-center p-12 min-h-[600px] bg-base-200/50 rounded-[2.5rem] border-2 border-dashed border-base-300 shadow-sm max-w-6xl mx-auto">
        <Loader2 className="w-12 h-12 animate-spin text-primary mb-4" />
        <p className="text-foreground font-bold tracking-wide">Loading Subscription Dashboard...</p>
      </div>
    ),
  }
);

export default function ClientWrapper() {
  return <ClientWrapperInner />;
}

function ClientWrapperInner() {
  return <SubscriptionTrackerClient />;
}