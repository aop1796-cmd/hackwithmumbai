'use client';

/**
 * @file components/MintButton.tsx
 * @description Active Web3 transaction state timeline controller.
 */

import React from 'react';
import { MintStatus } from '@/types/badge';
import { Loader2, CheckCircle2, AlertTriangle, Sparkles, KeyRound, Radio, ShieldCheck } from 'lucide-react';

interface MintButtonProps {
  status: MintStatus;
  onClick: () => void;
  error?: string | null;
}

export default function MintButton({ status, onClick, error }: MintButtonProps) {
  const isIdle = status === 'idle';
  const isMinting = !isIdle && status !== 'success' && status !== 'error';

  const steps = [
    { key: 'approving', label: '1. ERC-3009 Approval', desc: 'MockUSD balance validation', icon: ShieldCheck },
    { key: 'signing', label: '2. EIP-712 Meta-Sign', desc: 'Secure off-chain authorization', icon: KeyRound },
    { key: 'relaying', label: '3. UGF Gas Relay', desc: 'Sponsoring transaction gas', icon: Radio },
    { key: 'confirming', label: '4. Chain Settlement', desc: 'Awaiting block confirmation', icon: Loader2 },
  ];

  const getStepStatus = (stepKey: string) => {
    const statusOrder = ['approving', 'signing', 'relaying', 'confirming', 'success'];
    const currentIdx = statusOrder.indexOf(status);
    const stepIdx = statusOrder.indexOf(stepKey);

    if (currentIdx > stepIdx) return 'completed';
    if (currentIdx === stepIdx) return 'active';
    return 'pending';
  };

  return (
    <div className="flex flex-col gap-5 w-full">
      {/* Dynamic Status Progress Flow */}
      {isMinting && (
        <div className="glassmorphism p-5 rounded-2xl border border-white/10 flex flex-col gap-4 shadow-xl">
          <h4 className="text-sm font-semibold tracking-wider uppercase text-slate-400 flex items-center gap-1.5">
            <Loader2 className="w-4 h-4 animate-spin text-violet-400" />
            <span>GASLESS TRANSACTION PIPELINE</span>
          </h4>

          <div className="flex flex-col gap-3.5">
            {steps.map((step) => {
              const stepStatus = getStepStatus(step.key);
              const StepIcon = step.icon;

              return (
                <div
                  key={step.key}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl border transition-all duration-300 ${
                    stepStatus === 'active'
                      ? 'bg-violet-500/10 border-violet-500/30 text-white'
                      : stepStatus === 'completed'
                      ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-400 opacity-60'
                      : 'bg-transparent border-transparent text-slate-500 opacity-40'
                  }`}
                >
                  <div className="shrink-0">
                    {stepStatus === 'completed' ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    ) : stepStatus === 'active' ? (
                      <StepIcon className={`w-5 h-5 text-violet-400 ${step.key === 'confirming' ? 'animate-spin' : 'animate-pulse'}`} />
                    ) : (
                      <StepIcon className="w-5 h-5" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold tracking-wide truncate">{step.label}</p>
                    <p className="text-xs text-slate-400 truncate mt-0.5">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {error && (
        <div className="glassmorphism p-4 rounded-xl border border-red-500/20 flex items-start gap-2.5 bg-red-950/15">
          <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-red-300">Transaction Failed</p>
            <p className="text-xs text-red-400/80 mt-0.5 leading-relaxed">{error}</p>
          </div>
        </div>
      )}

      {/* Action Button */}
      {isIdle && (
        <button
          onClick={onClick}
          className="w-full bg-gradient-to-r from-violet-600 via-indigo-600 to-cyber-cyan hover:from-violet-500 hover:via-indigo-500 hover:to-cyber-cyan/90 text-white font-bold py-4 px-6 rounded-xl transition duration-200 neon-glow-purple flex justify-center items-center gap-2 text-base cursor-pointer shadow-lg tracking-wide hover:-translate-y-0.5 duration-200"
        >
          <Sparkles className="w-5 h-5" />
          <span>Mint Badge Gaslessly</span>
        </button>
      )}

      {isMinting && (
        <button
          disabled
          className="w-full bg-[#121226] text-slate-500 font-bold py-4 px-6 rounded-xl border border-white/5 flex justify-center items-center gap-2 text-base cursor-not-allowed"
        >
          <Loader2 className="w-5 h-5 animate-spin text-violet-400" />
          <span>Processing Gasless Mint...</span>
        </button>
      )}
    </div>
  );
}
