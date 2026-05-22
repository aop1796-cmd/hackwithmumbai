'use client';

/**
 * @file components/layout/Providers.tsx
 * @description Provider wrapper rendering react-hot-toast alerts.
 */

import React from 'react';
import { Toaster } from 'react-hot-toast';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          className: 'glassmorphism border border-white/10 text-white font-semibold',
          style: {
            background: '#0d0d1b',
            color: '#fff',
            border: '1px solid rgba(139, 92, 246, 0.2)',
          },
        }}
      />
      {children}
    </>
  );
}
