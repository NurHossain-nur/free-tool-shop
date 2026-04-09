'use client';

import dynamic from 'next/dynamic';
import React from 'react';
import { Loader2 } from 'lucide-react';

// ⛔ Dynamic import with SSR disabled. 
// CRITICAL: Cryptographic functions (window.crypto) are browser-only APIs and will crash if rendered on the server.
const PasswordGeneratorClient = dynamic(
  () => import('@/components/tools/text/PasswordGeneratorClient'),
  {
    ssr: false,
    loading: () => (
      <div className="flex flex-col items-center justify-center p-12 min-h-[500px] max-w-2xl mx-auto bg-base-200 rounded-[2rem] border-2 border-dashed border-base-300 shadow-sm">
        <Loader2 className="w-10 h-10 animate-spin text-primary mb-4" />
        <p className="text-foreground font-medium">Initializing Secure Cryptography Engine...</p>
      </div>
    ),
  }
);

export default function ClientWrapper() {
  return <ClientWrapperInner />;
}

function ClientWrapperInner() {
  return <PasswordGeneratorClient />;
}