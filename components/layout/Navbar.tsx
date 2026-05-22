'use client';

/**
 * @file components/layout/Navbar.tsx
 * @description Renders a glassmorphism nav shell with sandbox overrides.
 */

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useWallet } from '@/hooks/useWallet';
import { truncateAddress } from '@/utils/formatAddress';
import { Award, Zap, Layers, Home, PlusCircle } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const { address, isConnected, isSandboxMode, toggleSandboxMode, connectSandbox } = useWallet();

  const navItems = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'Mint Badge', path: '/mint', icon: PlusCircle },
    { label: 'Registry', path: '/badges', icon: Layers },
  ];

  return (
    <header className="sticky top-0 w-full z-50 glassmorphism border-b border-white/5 py-4 px-6 md:px-12 flex items-center justify-between shadow-[0_4px_30px_rgba(3,3,8,0.3)]">
      {/* Brand Logo */}
      <Link href="/" className="flex items-center gap-2 group">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-600 to-cyber-pink flex items-center justify-center shadow-[0_0_15px_rgba(139,92,246,0.2)] group-hover:scale-105 transition duration-300">
          <Award className="w-5.5 h-5.5 text-white" />
        </div>
        <span className="text-lg font-extrabold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-400">
          CAMPUS<span className="text-violet-400">PASS</span>
        </span>
      </Link>

      {/* Nav Menu */}
      <nav className="hidden md:flex items-center gap-6 bg-[#0c0c1b]/60 px-5 py-2 rounded-2xl border border-white/5 shadow-2xl">
        {navItems.map((item) => {
          const isActive = pathname === item.path;
          const Icon = item.icon;

          return (
            <Link
              key={item.path}
              href={item.path}
              className={`flex items-center gap-1.5 text-sm font-semibold tracking-wide transition ${
                isActive
                  ? 'text-violet-400'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Wallet Actions / Sandbox Toggles */}
      <div className="flex items-center gap-3">
        {/* Sandbox Switcher status pill */}
        {isConnected ? (
          <div
            onClick={toggleSandboxMode}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold font-mono cursor-pointer transition select-none ${
              isSandboxMode
                ? 'bg-violet-500/10 border-violet-500/25 text-violet-400 hover:bg-violet-500/20'
                : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/15'
            }`}
            title="Click to toggle sandbox/live MetaMask wallet"
          >
            <Zap className={`w-3.5 h-3.5 ${isSandboxMode ? 'animate-pulse' : ''}`} />
            <span>{isSandboxMode ? 'SANDBOX ACTIVE' : truncateAddress(address || '')}</span>
          </div>
        ) : (
          <button
            onClick={connectSandbox}
            className="flex items-center gap-1.5 bg-violet-600/15 hover:bg-violet-600/25 border border-violet-500/30 text-violet-400 font-bold px-4 py-2 rounded-xl text-xs transition duration-200 neon-glow-purple cursor-pointer shadow-lg tracking-wide shrink-0"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>⚡ Try Sandbox</span>
          </button>
        )}
      </div>
    </header>
  );
}
