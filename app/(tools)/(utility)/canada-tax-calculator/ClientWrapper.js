'use client';

import dynamic from 'next/dynamic';
import React from 'react';
import { Loader2 } from 'lucide-react';

// ⛔ Dynamic import with SSR disabled. 
// We disable SSR to ensure the bi-directional math engine initializes 
// purely on the client, preventing hydration mismatches and guaranteeing privacy.
const CanadaTaxCalculatorClient = dynamic(
  () => import('@/components/tools/utility/CanadaTaxCalculatorClient'),
  {
    ssr: false,
    loading: () => (
      <div className="flex flex-col items-center justify-center p-12 min-h-[500px] bg-base-200/50 rounded-[2.5rem] border-2 border-dashed border-base-300 shadow-sm max-w-6xl mx-auto">
        <Loader2 className="w-12 h-12 animate-spin text-primary mb-4" />
        <p className="text-foreground font-bold tracking-wide">Loading Canada Tax Engine...</p>
      </div>
    ),
  }
);

export default function ClientWrapper() {
  return <ClientWrapperInner />;
}

function ClientWrapperInner() {
  return <CanadaTaxCalculatorClient />;
}