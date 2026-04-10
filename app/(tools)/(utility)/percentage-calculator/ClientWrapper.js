'use client';

import dynamic from 'next/dynamic';
import React from 'react';
import { Calculator } from 'lucide-react';

// ⛔ Dynamic import with SSR disabled. 
// This ensures the interactive input fields mount cleanly on the client
// without causing React hydration mismatches.
const PercentageCalculatorClient = dynamic(
  () => import('@/components/tools/utility/PercentageCalculatorClient'),
  {
    ssr: false,
    loading: () => (
      <div className="flex flex-col items-center justify-center p-12 min-h-[500px] max-w-4xl mx-auto bg-base-200 rounded-[2rem] border-2 border-dashed border-base-300 shadow-sm">
        <Calculator className="w-10 h-10 animate-pulse text-primary mb-4" />
        <p className="text-foreground font-medium">Loading Math Engine...</p>
      </div>
    ),
  }
);

export default function ClientWrapper() {
  return <ClientWrapperInner />;
}

function ClientWrapperInner() {
  return <PercentageCalculatorClient />;
}