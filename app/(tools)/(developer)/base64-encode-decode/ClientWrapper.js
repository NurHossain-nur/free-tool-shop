'use client';

import dynamic from 'next/dynamic';
import React from 'react';
import { Loader2 } from 'lucide-react';

// ⛔ Dynamic import with SSR disabled. 
// CRITICAL: We disable SSR here because the tool relies heavily on browser-native APIs 
// like FileReader, TextEncoder, and the Clipboard API for 100% local, private processing.
const Base64Client = dynamic(
  () => import('@/components/tools/developer/Base64Client'),
  {
    ssr: false,
    loading: () => (
      <div className="flex flex-col items-center justify-center p-12 min-h-[600px] bg-base-200 rounded-[2.5rem] border-2 border-dashed border-base-300 shadow-sm max-w-6xl mx-auto">
        <Loader2 className="w-10 h-10 animate-spin text-primary mb-4" />
        <p className="text-foreground font-medium tracking-wide">Loading Base64 Engine...</p>
      </div>
    ),
  }
);

export default function ClientWrapper() {
  return <ClientWrapperInner />;
}

function ClientWrapperInner() {
  return <Base64Client />;
}