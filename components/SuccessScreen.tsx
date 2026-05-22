'use client';

/**
 * @file components/SuccessScreen.tsx
 * @description confetti celebrations, transaction hashes, and redirection options.
 */

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import NFTPreviewCard from './NFTPreviewCard';
import { BadgeFormData } from '@/types/badge';
import { ExternalLink, Award, Share2, Clipboard, Layers } from 'lucide-react';
import toast from 'react-hot-toast';

interface SuccessScreenProps {
  txHash: string;
  tokenId: number;
  badgeData: BadgeFormData;
}

export default function SuccessScreen({ txHash, tokenId, badgeData }: SuccessScreenProps) {
  const router = useRouter();
  const [confetti, setConfetti] = useState<Array<{ id: number; left: string; delay: string; color: string }>>([]);

  // Generate confetti items
  useEffect(() => {
    const colors = ['#8b5cf6', '#06b6d4', '#ec4899', '#ffd700', '#10b981'];
    const items = Array.from({ length: 60 }, (_, idx) => ({
      id: idx,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 2}s`,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));
    setSimulatedConfetti(items);
  }, []);

  const setSimulatedConfetti = (items: any) => {
    setConfetti(items);
  };

  const copyTxHash = () => {
    navigator.clipboard.writeText(txHash);
    toast.success('Transaction Hash Copied!', {
      style: {
        background: '#0d0d1b',
        color: '#fff',
        border: '1px solid rgba(139, 92, 246, 0.2)',
      },
    });
  };

  return (
    <div className="relative w-full flex flex-col items-center justify-center py-6 min-h-screen overflow-hidden px-4">
      {/* Falling Confetti Pieces */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
        {confetti.map((c) => (
          <div
            key={c.id}
            className="confetti-piece"
            style={{
              left: c.left,
              animationDelay: c.delay,
              backgroundColor: c.color,
            }}
          />
        ))}
      </div>

      <div className="w-full max-w-xl flex flex-col items-center text-center gap-6 z-10">
        {/* Animated Badge Header */}
        <div className="flex flex-col items-center gap-2 mt-4 animate-bounce">
          <div className="w-16 h-16 rounded-full bg-emerald-500/10 border-2 border-emerald-400 flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.3)]">
            <Award className="w-8 h-8 text-emerald-400" />
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-teal-300 to-cyber-cyan mt-2">
            ACHIEVEMENT UNLOCKED
          </h2>
          <p className="text-slate-400 text-sm max-w-sm">
            Your cryptographic badge has been secured on the blockchain, fully sponsored by **UGF** (Universal Gas Framework)!
          </p>
        </div>

        {/* Floating holographic card display */}
        <div className="relative scale-95 md:scale-100">
          <div className="absolute inset-0 bg-gradient-to-r from-violet-500/20 to-cyber-cyan/20 blur-3xl -z-10 rounded-full" />
          <NFTPreviewCard formData={badgeData} />
        </div>

        {/* Transaction Summary Panel */}
        <div className="w-full glassmorphism border border-white/10 rounded-2xl p-5 flex flex-col gap-4 text-left shadow-2xl">
          <h3 className="text-xs uppercase font-extrabold tracking-widest text-slate-400">
            TRANSACTION CREDENTIALS
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-[#0b0b18] border border-white/5 p-3.5 rounded-xl flex flex-col gap-1">
              <span className="text-[10px] uppercase font-semibold text-slate-500 tracking-wider">TOKEN ID</span>
              <span className="text-lg font-mono font-bold text-white">#{tokenId}</span>
            </div>

            <div className="bg-[#0b0b18] border border-white/5 p-3.5 rounded-xl flex flex-col gap-1">
              <span className="text-[10px] uppercase font-semibold text-slate-500 tracking-wider">NETWORK</span>
              <span className="text-base font-bold text-violet-400 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-violet-500 animate-ping" />
                <span>Base Sepolia</span>
              </span>
            </div>
          </div>

          <div className="bg-[#0b0b18] border border-white/5 p-3.5 rounded-xl flex flex-col gap-1.5 relative overflow-hidden group">
            <span className="text-[10px] uppercase font-semibold text-slate-500 tracking-wider">TRANSACTION HASH</span>
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-mono text-slate-300 truncate select-all">{txHash}</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={copyTxHash}
                  className="p-1.5 hover:bg-white/5 rounded-lg transition text-slate-400 hover:text-white cursor-pointer"
                  title="Copy Hash"
                >
                  <Clipboard className="w-4 h-4" />
                </button>
                <a
                  href={`https://sepolia.basescan.org/tx/${txHash}`}
                  target="_blank"
                  rel="noreferrer"
                  className="p-1.5 hover:bg-white/5 rounded-lg transition text-slate-400 hover:text-white flex items-center justify-center"
                  title="View on BaseScan"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Secondary Navigation Actions */}
        <div className="flex flex-col sm:flex-row gap-3.5 w-full items-center justify-center mt-2">
          <button
            onClick={() => router.push('/badges')}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold px-8 py-3.5 rounded-xl transition duration-200 neon-glow-purple cursor-pointer shadow-lg tracking-wide shrink-0"
          >
            <Layers className="w-5 h-5" />
            <span>VIEW BADGE GALLERY</span>
          </button>

          <button
            onClick={() => {
              navigator.clipboard.writeText(`Look at my official NFT achievement badge minted gaslessly on CampusPass! Transaction: https://sepolia.basescan.org/tx/${txHash}`);
              toast.success('Share link copied to clipboard!');
            }}
            className="w-full sm:w-auto flex items-center justify-center gap-2 glassmorphism hover:bg-white/5 text-slate-300 hover:text-white font-semibold px-8 py-3.5 rounded-xl transition duration-200 border border-white/10 cursor-pointer shadow-lg"
          >
            <Share2 className="w-4 h-4" />
            <span>SHARE</span>
          </button>
        </div>
      </div>
    </div>
  );
}
