'use client';

import dynamic from 'next/dynamic';
import React from 'react';
import { Loader2 } from 'lucide-react';

// ⛔ Dynamic import with SSR disabled. 
// CRITICAL: File reading and clipboard APIs are browser-only. Disabling SSR prevents hydration mismatches.
const JsonToCsvClient = dynamic(
  () => import('@/components/tools/data/JsonToCsvClient'),
  {
    ssr: false,
    loading: () => (
      <div className="flex flex-col items-center justify-center p-12 min-h-[500px] bg-base-200 rounded-[2rem] border-2 border-dashed border-base-300 shadow-sm">
        <Loader2 className="w-10 h-10 animate-spin text-primary mb-4" />
        <p className="text-foreground font-medium">Initializing JSON Engine...</p>
      </div>
    ),
  }
);

export default function ClientWrapper() {
  return <ClientWrapperInner />;
}

function ClientWrapperInner() {
  return <JsonToCsvClient />;
}