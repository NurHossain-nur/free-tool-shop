'use client';
import dynamic from 'next/dynamic';
import React from 'react';

const HeicToJpgClient = dynamic(
  () => import('@/components/tools/converters/HeicToJpgClient'),
  {
    ssr: false,
    loading: () => <p>Loading converter...</p>,
  }
);

export default function ClientWrapper() {
  return <HeicToJpgClient />;
}