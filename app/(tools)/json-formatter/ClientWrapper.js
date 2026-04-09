'use client';

import dynamic from 'next/dynamic';
import React from 'react';
import { Loader2 } from 'lucide-react';

// ⛔ Dynamic import with SSR disabled to prevent hydration issues with browser-only clipboard APIs
const JsonFormatterClient = dynamic(
  () => import('@/components/tools/developer/JsonFormatterClient'),
  {
    ssr: false,
    loading: () => (
      <div className="flex flex-col items-center justify-center p-12 min-h-[600px] bg-base-200 rounded-2xl border-2 border-dashed border-gray-300">
        <Loader2 className="w-10 h-10 animate-spin text-primary mb-4" />
        <p className="text-foreground font-medium">Initializing JSON Editor...</p>
      </div>
    ),
  }
);

export default function ClientWrapper() {
  return <ClientWrapperInner />;
}

// Inner component to ensure clear separation
function ClientWrapperInner() {
  return <JsonFormatterClient />;
}