'use client';

import dynamic from 'next/dynamic';
import React from 'react';
import { Loader2, Maximize } from 'lucide-react';

// ⛔ Dynamic import with SSR disabled. 
// We disable SSR to ensure the math logic and visualizer box dimensions 
// perfectly match the client's window without hydration mismatches.
const AspectRatioClient = dynamic(
  () => import('@/components/tools/image/AspectRatioClient'),
  {
    ssr: false,
    loading: () => (
      <div className="flex flex-col items-center justify-center p-12 min-h-[600px] bg-base-200/50 rounded-[2.5rem] border-2 border-dashed border-base-300 shadow-sm max-w-6xl mx-auto">
        <Loader2 className="w-12 h-12 animate-spin text-primary mb-4" />
        <p className="text-foreground font-bold tracking-wide flex items-center gap-2">
          <Maximize size={18} className="text-primary"/> Loading Visualizer...
        </p>
      </div>
    ),
  }
);

export default function ClientWrapper() {
  return <ClientWrapperInner />;
}

function ClientWrapperInner() {
  return <AspectRatioClient />;
}