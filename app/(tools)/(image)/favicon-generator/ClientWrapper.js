'use client';

import dynamic from 'next/dynamic';
import React from 'react';
import { Loader2, Package } from 'lucide-react';

// ⛔ Dynamic import with SSR disabled. 
// CRITICAL: We MUST disable SSR here because the HTML5 <canvas> API 
// and JSZip library rely entirely on browser-side execution to generate images.
const FaviconGeneratorClient = dynamic(
  () => import('@/components/tools/image/FaviconGeneratorClient'),
  {
    ssr: false,
    loading: () => (
      <div className="flex flex-col items-center justify-center p-12 min-h-[600px] bg-base-200/50 rounded-[2.5rem] border-2 border-dashed border-base-300 shadow-sm max-w-6xl mx-auto">
        <Loader2 className="w-12 h-12 animate-spin text-primary mb-4" />
        <p className="text-foreground font-bold tracking-wide flex items-center gap-2">
          <Package size={18} className="text-primary"/> Loading Canvas Engine...
        </p>
      </div>
    ),
  }
);

export default function ClientWrapper() {
  return <ClientWrapperInner />;
}

function ClientWrapperInner() {
  return <FaviconGeneratorClient />;
}