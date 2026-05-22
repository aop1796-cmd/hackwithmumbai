'use client';

/**
 * @file components/GlowCard.tsx
 * @description Neon glowing container using CSS custom properties and subtle glow shadows.
 */

import React from 'react';
import { cn } from '@/lib/utils';

interface GlowCardProps extends React.HTMLAttributes<HTMLDivElement> {
  color?: 'purple' | 'cyan' | 'pink';
  children: React.ReactNode;
}

export default function GlowCard({ color = 'purple', className, children, ...props }: GlowCardProps) {
  const borderStyles = {
    purple: 'border-[rgba(139,92,246,0.15)] hover:border-[rgba(139,92,246,0.4)] hover:shadow-[0_0_20px_rgba(139,92,246,0.15)]',
    cyan: 'border-[rgba(6,182,212,0.15)] hover:border-[rgba(6,182,212,0.4)] hover:shadow-[0_0_20px_rgba(6,182,212,0.15)]',
    pink: 'border-[rgba(236,72,153,0.15)] hover:border-[rgba(236,72,153,0.4)] hover:shadow-[0_0_20px_rgba(236,72,153,0.15)]',
  };

  return (
    <div
      className={cn(
        'glassmorphism-card rounded-2xl p-6 border',
        borderStyles[color],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
