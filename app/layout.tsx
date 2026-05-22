/**
 * @file app/layout.tsx
 * @description Root layout file for CampusPass. Loads global styling, fonts, custom Navbar, canvas starfields, and state providers.
 */

import React from 'react';
import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Providers from '@/components/layout/Providers';
import ParticleBackground from '@/components/ParticleBackground';

export const metadata: Metadata = {
  title: 'CampusPass — Gasless NFT Achievement Badges',
  description: 'Forging Standard ERC-721 Student Credentials and Badges on Base Sepolia with UGF Gas Sponsorship',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <Providers>
          {/* Neon Canvas Starfield */}
          <ParticleBackground />

          <div className="relative min-h-screen flex flex-col">
            {/* Header Nav bar */}
            <Navbar />

            {/* Main Application Routes */}
            <main className="flex-1 flex flex-col items-center">
              {children}
            </main>

            {/* Footer */}
            <footer className="w-full text-center py-6 text-xs text-slate-500 border-t border-white/5 bg-[#030308]/65 mt-auto">
              <span>© {new Date().getFullYear()} CampusPass Platform. Sponsored by <b>UGF</b>. Built with ❤️ for HackWithMumbai.</span>
            </footer>
          </div>
        </Providers>
      </body>
    </html>
  );
}
