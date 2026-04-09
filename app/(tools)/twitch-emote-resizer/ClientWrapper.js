'use client';

import dynamic from 'next/dynamic';
import React from 'react';
import { Loader2 } from 'lucide-react';

// ⛔ SSR not allowed to prevent canvas/browser API hydration errors
const TwitchEmoteClient = dynamic(
  () => import('@/components/tools/creator/TwitchEmoteClient'),
  {
    ssr: false,
    loading: () => (
      <div className="flex flex-col items-center justify-center p-12 bg-base-200 rounded-xl border-2 border-dashed border-gray-300">
        <Loader2 className="w-10 h-10 animate-spin text-primary mb-4" />
        <p className="text-foreground font-medium">Loading Emote Resizer...</p>
      </div>
    ),
  }
);

export default function ClientWrapper() {
  return <TwitchEmoteClient />;
}