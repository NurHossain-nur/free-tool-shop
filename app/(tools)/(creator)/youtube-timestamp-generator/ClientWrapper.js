'use client';

import dynamic from 'next/dynamic';
import React from 'react';
import { Loader2 } from 'lucide-react';

// ⛔ Dynamic import with SSR disabled. 
// CRITICAL: This tool uses localStorage to auto-save the user's chapters. 
// If SSR is not disabled, React will throw a hydration mismatch error.
const TimestampGeneratorClient = dynamic(
  () => import('@/components/tools/creator/TimestampGeneratorClient'),
  {
    ssr: false,
    loading: () => (
      <div className="flex flex-col items-center justify-center p-12 min-h-[500px] bg-base-200 rounded-[2rem] border-2 border-dashed border-base-300 shadow-sm">
        <Loader2 className="w-10 h-10 animate-spin text-primary mb-4" />
        <p className="text-foreground font-medium">Loading Chapter Engine...</p>
      </div>
    ),
  }
);

export default function ClientWrapper() {
  return <ClientWrapperInner />;
}

function ClientWrapperInner() {
  return <TimestampGeneratorClient />;
}