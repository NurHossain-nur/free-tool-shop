'use client';

import dynamic from 'next/dynamic';
import React from 'react';
import { Loader2 } from 'lucide-react';

// ⛔ Dynamic import with SSR disabled. 
// CRITICAL: We MUST disable SSR here because react-easy-crop and the HTML5 Canvas API 
// rely entirely on browser-side window and document objects to manipulate images.
const DiscordResizerClient = dynamic(
  () => import('@/components/tools/creator/DiscordResizerClient'),
  {
    ssr: false,
    loading: () => (
      <div className="flex flex-col items-center justify-center p-12 min-h-[600px] bg-base-200/50 rounded-[2.5rem] border-2 border-dashed border-base-300 shadow-sm max-w-6xl mx-auto">
        <Loader2 className="w-12 h-12 animate-spin text-[#5865F2] mb-4" />
        <p className="text-foreground font-bold tracking-wide">Loading Studio Canvas...</p>
      </div>
    ),
  }
);

export default function ClientWrapper() {
  return <ClientWrapperInner />;
}

function ClientWrapperInner() {
  return <DiscordResizerClient />;
}