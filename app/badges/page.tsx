'use client';

/**
 * @file app/badges/page.tsx
 * @description Academic Achievement Registry Explorer. 
 * Integrates the collection grid displaying both baseline and sandbox achievements.
 */

import React from 'react';
import BadgeCollection from '@/components/BadgeCollection';

export default function BadgesRegistryPage() {
  return (
    <div className="w-full max-w-6xl px-4 py-8 md:py-12 flex flex-col items-center relative min-h-[85vh]">
      {/* Background cyber radial glow */}
      <div className="absolute top-[15%] left-1/2 -translate-x-1/2 w-[350px] md:w-[650px] h-[350px] bg-indigo-600/5 blur-3xl rounded-full pointer-events-none" />

      {/* Grid wrapper container */}
      <div className="w-full z-10">
        <BadgeCollection />
      </div>
    </div>
  );
}
