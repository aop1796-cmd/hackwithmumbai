'use client';

/**
 * @file app/connect/page.tsx
 * @description Stunning onboarding portal for CampusPass. 
 * Allows users to easily connect their MetaMask wallet (Base Sepolia) or instantly enter Sandbox/Playground Mode.
 */

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useWallet } from '@/hooks/useWallet';
import WalletConnect from '@/components/WalletConnect';
import GlowCard from '@/components/GlowCard';
import { ShieldCheck, Zap, Info, ArrowLeft, Cpu } from 'lucide-react';
import Link from 'next/link';

export default function ConnectPage() {
  const { isConnected, connectSandbox, isSandboxMode } = useWallet();
  const router = useRouter();

  // If already connected, redirect to minting wizard
  useEffect(() => {
    if (isConnected) {
      router.push('/mint');
    }
  }, [isConnected, router]);

  return (
    <div className="w-full max-w-4xl px-4 py-12 md:py-20 flex flex-col items-center justify-center relative min-h-[80vh]">
      {/* Background neon glows */}
      <div className="absolute top-[10%] left-1/4 w-[250px] h-[250px] bg-violet-600/10 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute bottom-[10%] right-1/4 w-[250px] h-[250px] bg-cyber-pink/10 blur-3xl rounded-full pointer-events-none" />

      {/* Back button */}
      <div className="w-full max-w-2xl mb-8 self-center">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white transition duration-200"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Landing</span>
        </Link>
      </div>

      <div className="w-full max-w-2xl flex flex-col items-center text-center gap-6 z-10">
        <div className="flex flex-col items-center gap-2">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-violet-600 to-cyber-pink flex items-center justify-center shadow-[0_0_20px_rgba(139,92,246,0.3)] animate-pulse">
            <Cpu className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white mt-3">
            AUTHENTICATE <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-cyber-pink">WORKSPACE</span>
          </h1>
          <p className="text-slate-400 text-xs md:text-sm max-w-md">
            Choose your connection protocol. Forge standard cryptographic badges either live on-chain or instantly in Sandbox Mode.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full mt-4">
          {/* Live Wallet Connection Card */}
          <GlowCard className="flex flex-col justify-between p-6 gap-6 text-left h-full">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-400 font-mono bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                  Live Web3
                </span>
              </div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <span>MetaMask Connector</span>
              </h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                Connect your standard browser wallet. Secure real accomplishments on the **Base Sepolia** network. Requires mock ERC-20 gas sponsoring credits.
              </p>
            </div>

            <div className="flex flex-col gap-2 mt-auto">
              <div className="flex justify-center py-2">
                <WalletConnect />
              </div>
              <span className="text-[10px] text-slate-500 text-center flex items-center justify-center gap-1">
                <Info className="w-3 h-3 text-slate-600" />
                <span>Requires Base Sepolia chain selection.</span>
              </span>
            </div>
          </GlowCard>

          {/* Sandbox Playground Entry Card */}
          <GlowCard className="flex flex-col justify-between p-6 gap-6 text-left h-full">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold tracking-widest text-violet-400 font-mono bg-violet-500/10 border border-violet-500/20 px-2 py-0.5 rounded animate-pulse">
                  Playground
                </span>
              </div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <span>Zero-Friction Sandbox</span>
              </h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                Instantly simulate the complete Web3 pipeline. No MetaMask, browser plugins, or testnet tokens required. Great for fast evaluation and testing.
              </p>
            </div>

            <div className="flex flex-col gap-2 mt-auto">
              <button
                onClick={connectSandbox}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-violet-600/20 to-indigo-600/20 hover:from-violet-600/30 hover:to-indigo-600/30 border border-violet-500/40 text-violet-300 hover:text-white font-bold py-3 px-6 rounded-xl transition duration-200 neon-glow-purple cursor-pointer shadow-lg tracking-wide shrink-0"
              >
                <Zap className="w-4 h-4 animate-bounce" />
                <span>Enter Sandbox Mode</span>
              </button>
              <span className="text-[10px] text-slate-500 text-center flex items-center justify-center gap-1">
                <ShieldCheck className="w-3 h-3 text-slate-600" />
                <span>Saves minted achievements locally.</span>
              </span>
            </div>
          </GlowCard>
        </div>

        {/* Informational banner */}
        <div className="w-full glassmorphism p-4 rounded-xl border border-white/5 flex gap-3 text-left max-w-xl mt-4">
          <Info className="w-5 h-5 text-violet-400 shrink-0 mt-0.5" />
          <div className="flex flex-col gap-0.5">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Universal Gas Sponsorship</h4>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              CampusPass uses the Universal Gas Framework. Under both Live and Sandbox systems, your blockchain actions are gasless. Transaction gas is sponsored and settled transparently behind the scenes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
