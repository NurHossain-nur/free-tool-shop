'use client';

import dynamic from 'next/dynamic';
import React from 'react';
import { Loader2, Mic } from 'lucide-react';

// ⛔ Dynamic import with SSR disabled. 
// CRITICAL: We MUST disable SSR here because your tool reads from `localStorage` 
// on initial load to fetch the user's Global Defaults (Sponsors, Socials). 
// If SSR is enabled, the server and client will mismatch, causing a hydration error.
const PodcastNotesClient = dynamic(
  () => import('@/components/tools/creator/PodcastNotesClient'),
  {
    ssr: false,
    loading: () => (
      <div className="flex flex-col items-center justify-center p-12 min-h-[600px] bg-base-200/50 rounded-[2.5rem] border-2 border-dashed border-base-300 shadow-sm max-w-6xl mx-auto">
        <Loader2 className="w-12 h-12 animate-spin text-primary mb-4" />
        <p className="text-foreground font-bold tracking-wide flex items-center gap-2">
          <Mic size={18} className="text-primary"/> Loading Studio Environment...
        </p>
      </div>
    ),
  }
);

export default function ClientWrapper() {
  return <ClientWrapperInner />;
}

function ClientWrapperInner() {
  return <PodcastNotesClient />;
}