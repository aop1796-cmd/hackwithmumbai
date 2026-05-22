'use client';

/**
 * @file app/mint/page.tsx
 * @description The main interactive Badge Minting Wizard. 
 * Allows users to customize details and triggers the gasless minting pipeline.
 */

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useWallet } from '@/hooks/useWallet';
import { useMintBadge } from '@/hooks/useMintBadge';
import { BadgeFormData } from '@/types/badge';
import BadgeForm from '@/components/BadgeForm';
import NFTPreviewCard from '@/components/NFTPreviewCard';
import MintButton from '@/components/MintButton';
import GlowCard from '@/components/GlowCard';
import { Award, Zap, HelpCircle, ArrowLeft, ArrowRight, ShieldCheck, Compass } from 'lucide-react';
import Link from 'next/link';

export default function MintPage() {
  const router = useRouter();
  const { isConnected, isSandboxMode, connect, connectSandbox } = useWallet();
  const { mintBadge, status, error } = useMintBadge();

  // Wizard Step: 'customize' | 'checkout'
  const [step, setStep] = useState<'customize' | 'checkout'>('customize');

  // Form State
  const [formData, setFormData] = useState<BadgeFormData>({
    fullName: '',
    organization: '',
    eventName: '',
    achievementTitle: '',
    tier: 'bronze',
    colorTheme: 'purple',
  });

  // Redirect to success screen once the mint is successful
  useEffect(() => {
    if (status === 'success') {
      router.push('/success');
    }
  }, [status, router]);

  const handleFormChange = (newFormData: BadgeFormData) => {
    setFormData(newFormData);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('checkout');
  };

  const handleMintTrigger = () => {
    mintBadge(formData);
  };

  // Render onboarding/connect screen inline if wallet is not connected
  if (!isConnected) {
    return (
      <div className="w-full max-w-4xl px-4 py-12 md:py-20 flex flex-col items-center justify-center relative min-h-[80vh]">
        <div className="absolute top-[15%] left-1/2 -translate-x-1/2 w-[350px] h-[350px] bg-violet-600/10 blur-3xl rounded-full pointer-events-none" />

        <div className="w-full max-w-xl glassmorphism border border-white/10 rounded-3xl p-8 flex flex-col items-center text-center gap-6 shadow-2xl relative overflow-hidden">
          {/* Futuristic border line accents */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-violet-500 to-transparent" />
          
          <div className="w-16 h-16 rounded-2xl bg-[#0b0b1a] border border-white/10 flex items-center justify-center shadow-2xl shrink-0">
            <Award className="w-8 h-8 text-violet-400 animate-pulse" />
          </div>

          <div className="flex flex-col gap-2">
            <h2 className="text-2xl font-extrabold tracking-tight text-white uppercase">
              Secure Credentials
            </h2>
            <p className="text-slate-400 text-xs md:text-sm leading-relaxed max-w-sm">
              Connect your MetaMask wallet or access our instant Sandbox Playground to begin minting academic achievement badges.
            </p>
          </div>

          <div className="flex flex-col gap-3 w-full mt-4">
            <button
              onClick={connect}
              className="w-full flex items-center justify-center gap-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold py-3.5 px-6 rounded-xl transition duration-200 neon-glow-purple cursor-pointer shadow-lg tracking-wide shrink-0"
            >
              <Zap className="w-4 h-4" />
              <span>Connect with MetaMask</span>
            </button>

            <button
              onClick={connectSandbox}
              className="w-full flex items-center justify-center gap-2.5 glassmorphism hover:bg-white/5 border border-white/15 text-slate-300 hover:text-white font-semibold py-3.5 px-6 rounded-xl transition duration-200 cursor-pointer shadow-md"
            >
              <Compass className="w-4 h-4 text-violet-400" />
              <span>Try Sandbox Playground</span>
            </button>
          </div>

          <div className="flex items-start gap-2.5 bg-[#03030a]/50 p-4 rounded-xl border border-white/5 text-left text-[11px] text-slate-500 mt-2 leading-relaxed">
            <ShieldCheck className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" />
            <span>
              All transaction gas fees are fully sponsored under both Live MetaMask and Sandbox settings via the Universal Gas Framework (UGF).
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-6xl px-4 py-8 md:py-12 flex flex-col gap-8 relative">
      {/* Background neon elements */}
      <div className="absolute top-[20%] right-[10%] w-[300px] h-[300px] bg-violet-600/5 blur-3xl rounded-full pointer-events-none" />

      {/* Header bar */}
      <div className="flex items-center justify-between border-b border-white/5 pb-5">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white uppercase flex items-center gap-2.5">
            <Award className="w-6 h-6 text-violet-400" />
            <span>MINT ACHIEVEMENTS</span>
          </h1>
          <p className="text-slate-400 text-xs mt-1 font-semibold">
            {isSandboxMode ? 'SANDBOX MODE ACTIVE — Simulated meta-transaction pipeline' : 'LIVE BLOCKCHAIN MODE — Base Sepolia deployment'}
          </p>
        </div>

        {step === 'checkout' && (
          <button
            onClick={() => setStep('customize')}
            disabled={status !== 'idle' && status !== 'error'}
            className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition cursor-pointer font-bold disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Edit</span>
          </button>
        )}
      </div>

      {step === 'customize' ? (
        /* ================= STEP 1: CUSTOMIZE FORM & PREVIEW ================= */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Input Form Column */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <GlowCard className="p-6">
              <h2 className="text-lg font-bold text-white mb-4 uppercase tracking-wider border-b border-white/5 pb-2">
                1. Customize Credentials
              </h2>
              <BadgeForm
                formData={formData}
                onChange={handleFormChange}
                onSubmit={handleFormSubmit}
              />
            </GlowCard>
          </div>

          {/* Interactive Live 3D Preview Column */}
          <div className="lg:col-span-6 flex flex-col gap-6 items-center sticky top-24">
            <div className="w-full flex flex-col items-center">
              <span className="text-[10px] uppercase font-extrabold tracking-widest text-slate-500 mb-3 block self-start">
                DYNAMIC HOLOGRAM PREVIEW
              </span>
              <div className="relative w-full max-w-sm flex justify-center scale-95 sm:scale-100">
                <NFTPreviewCard formData={formData} />
              </div>
            </div>

            {/* Helper Info Card */}
            <div className="w-full glassmorphism p-4 rounded-xl border border-white/5 flex gap-3 text-left max-w-sm">
              <HelpCircle className="w-5 h-5 text-violet-400 shrink-0 mt-0.5 animate-pulse" />
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">Holographic Rendering</h4>
                <p className="text-[10px] text-slate-400 leading-relaxed mt-0.5">
                  Our badges are fully interactive vector graphics. The final NFT stores standard-compliant metadata rendering directly inside wallets and marketplaces.
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* ================= STEP 2: GASLESS CHECKOUT PIPELINE ================= */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center justify-center max-w-4xl mx-auto py-4">
          {/* Left Block: Summary details and Mint Button status */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <GlowCard className="p-6 flex flex-col gap-5">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-violet-400 font-mono">
                  STEP 2 OF 2
                </span>
                <h2 className="text-xl font-extrabold text-white mt-1 uppercase">
                  Sponsored Checkout
                </h2>
                <p className="text-slate-400 text-xs mt-1 leading-relaxed">
                  Review your credentials. The Universal Gas Relayer will sponsor blockchain network fees on your behalf.
                </p>
              </div>

              {/* Summary Items */}
              <div className="flex flex-col gap-3.5 bg-[#080812] border border-white/5 rounded-xl p-4 text-sm">
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-slate-500 text-xs">Recipient</span>
                  <span className="text-white font-semibold truncate max-w-[180px]">{formData.fullName}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-slate-500 text-xs">Award Title</span>
                  <span className="text-white font-semibold truncate max-w-[180px]">{formData.achievementTitle}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-slate-500 text-xs">Tier Level</span>
                  <span className="text-violet-400 font-bold capitalize">{formData.tier}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 text-xs">Gas Sponsorship Fee</span>
                  <span className="text-emerald-400 font-extrabold flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5 animate-pulse" />
                    <span>100% FREE (UGF)</span>
                  </span>
                </div>
              </div>

              {/* Sponsored Mint Execution Area */}
              <MintButton
                status={status}
                onClick={handleMintTrigger}
                error={error}
              />
            </GlowCard>
          </div>

          {/* Right Block: Preview Card visual */}
          <div className="lg:col-span-6 flex justify-center py-4">
            <div className="relative scale-95 sm:scale-100 max-w-sm w-full flex justify-center">
              <div className="absolute inset-0 bg-gradient-to-r from-violet-600/10 to-cyber-cyan/10 blur-3xl rounded-full" />
              <NFTPreviewCard formData={formData} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
