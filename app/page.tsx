'use client';

/**
 * @file app/page.tsx
 * @description Beautiful landing/hero showcase page for CampusPass featuring neon cyberpunk accents and responsive call-to-actions.
 */

import React from 'react';
import { useRouter } from 'next/navigation';
import { Award, Shield, Zap, Sparkles, ChevronRight } from 'lucide-react';
import NFTPreviewCard from '@/components/NFTPreviewCard';

export default function Home() {
  const router = useRouter();

  const features = [
    {
      title: 'ETH-Free Minting',
      desc: 'Users never need to hold or purchase ETH. Gas fees are sponsored directly by UGF.',
      icon: Zap,
      color: 'text-violet-400 border-violet-500/20 bg-violet-500/5',
    },
    {
      title: 'ERC-721 Standards',
      desc: 'Badges are compiled standard compliance NFTs fully traceable on the Base Sepolia Explorer.',
      icon: Award,
      color: 'text-cyber-cyan border-cyan-500/20 bg-cyan-500/5',
    },
    {
      title: 'Stablecoin Gas Settlement',
      desc: 'Gas fees are sponsored in exchange for simple MockUSD payments behind the scenes.',
      icon: Shield,
      color: 'text-cyber-pink border-pink-500/20 bg-pink-500/5',
    },
  ];

  return (
    <div className="w-full max-w-6xl px-6 py-12 md:py-20 flex flex-col gap-16 md:gap-24 relative">
      {/* Radial neon glow behind landing */}
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[350px] md:w-[600px] h-[350px] bg-violet-600/10 blur-3xl rounded-full pointer-events-none" />

      {/* Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center z-10">
        {/* Pitch content */}
        <div className="lg:col-span-7 flex flex-col gap-6 text-center lg:text-left items-center lg:items-start">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 text-xs font-semibold tracking-wider text-violet-300 uppercase animate-pulse">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Gasless Web3 Accomplishments</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-white max-w-xl">
            Sponsor Academic Achievements <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-cyber-pink to-cyber-cyan">On-Chain</span>
          </h1>

          <p className="text-slate-400 text-sm md:text-base max-w-lg leading-relaxed">
            CampusPass leverages the **Universal Gas Framework (UGF)** to let students mint standard NFT achievement badges **without ever needing ETH**. Seamless stablecoin payments, premium artwork, and standard compatibility.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full justify-center lg:justify-start items-center mt-3">
            <button
              onClick={() => router.push('/mint')}
              className="w-full sm:w-auto flex items-center justify-center gap-1 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold py-3.5 px-8 rounded-xl transition duration-200 neon-glow-purple cursor-pointer shadow-lg tracking-wide hover:-translate-y-0.5"
            >
              <span>Mint Achievement Badge</span>
              <ChevronRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => router.push('/badges')}
              className="w-full sm:w-auto flex items-center justify-center gap-1.5 glassmorphism hover:bg-white/5 text-slate-300 hover:text-white font-semibold py-3.5 px-8 rounded-xl transition duration-200 border border-white/10 cursor-pointer shadow-lg"
            >
              <span>View Registry</span>
            </button>
          </div>
        </div>

        {/* Floating holographic card display */}
        <div className="lg:col-span-5 flex justify-center scale-95 sm:scale-100 relative">
          {/* Card backing glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-cyber-cyan/15 to-violet-500/15 blur-3xl rounded-full" />
          <NFTPreviewCard
            formData={{
              fullName: 'Alex Rivers',
              organization: 'Tychi Labs Guild',
              eventName: 'HackWithMumbai 2026',
              achievementTitle: 'Grand Prize Winner',
              tier: 'gold',
              colorTheme: 'purple',
            }}
          />
        </div>
      </div>

      {/* Feature Grid */}
      <div className="flex flex-col gap-10 border-t border-white/5 pt-12 md:pt-16 z-10">
        <div className="text-center max-w-xl mx-auto flex flex-col gap-2">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white">
            ETH-Free Web3 Accomplishments
          </h2>
          <p className="text-slate-400 text-xs md:text-sm">
            CampusPass removes the heavy gas barriers of standard blockchains, simplifying Web3 interactions down to a single click.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f, idx) => {
            const Icon = f.icon;
            return (
              <div
                key={idx}
                className="glassmorphism p-6 rounded-2xl border border-white/10 flex flex-col gap-4 hover:border-violet-500/30 transition-all duration-300 group"
              >
                <div className={`w-12 h-12 rounded-xl border flex items-center justify-center ${f.color} group-hover:scale-105 transition duration-300`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-extrabold text-white">{f.title}</h3>
                <p className="text-slate-400 text-xs leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
