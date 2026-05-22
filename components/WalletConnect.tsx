'use client';

/**
 * @file components/WalletConnect.tsx
 * @description Controls MetaMask integration and manual Sandbox connectivity.
 */

import React from 'react';
import { useWallet } from '@/hooks/useWallet';
import { truncateAddress } from '@/utils/formatAddress';
import { Wallet, LogOut, ShieldAlert } from 'lucide-react';

export default function WalletConnect() {
  const { address, isConnected, isConnecting, chainId, error, connect, disconnect, isSandboxMode } = useWallet();

  const isNetworkWrong = isConnected && !isSandboxMode && chainId !== 84532;

  return (
    <div className="flex flex-col items-center gap-3">
      {error && (
        <div className="text-red-400 text-sm glassmorphism border border-red-500/20 px-4 py-2.5 rounded-xl flex items-center gap-2 max-w-sm">
          <ShieldAlert className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {isNetworkWrong && (
        <div className="text-amber-400 text-sm glassmorphism border border-amber-500/20 px-4 py-2.5 rounded-xl flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 shrink-0 animate-pulse" />
          <span>Wrong chain! Please switch to <b>Base Sepolia</b>.</span>
        </div>
      )}

      {!isConnected ? (
        <button
          onClick={connect}
          disabled={isConnecting}
          className="flex items-center gap-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold px-6 py-3 rounded-xl transition duration-200 neon-glow-purple disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          <Wallet className="w-5 h-5" />
          <span>{isConnecting ? 'Connecting MetaMask...' : 'Connect MetaMask'}</span>
        </button>
      ) : (
        <div className="flex flex-col sm:flex-row items-center gap-3 glassmorphism p-3 rounded-2xl border border-white/10 shadow-2xl">
          <div className="flex items-center gap-2.5 px-3 py-1.5 bg-[#0f0f23] rounded-xl border border-white/5">
            <div className={`w-2.5 h-2.5 rounded-full ${isSandboxMode ? 'bg-violet-400 animate-pulse' : 'bg-emerald-400 animate-pulse'}`} />
            <span className="text-sm font-semibold tracking-wider font-mono">
              {isSandboxMode ? 'SANDBOX WALLET' : 'METAMASK'}
            </span>
            <span className="text-slate-400 font-mono text-xs border-l border-slate-700 pl-2">
              {truncateAddress(address || '')}
            </span>
          </div>

          <button
            onClick={disconnect}
            className="flex items-center gap-1.5 text-xs text-rose-400 hover:text-rose-300 font-semibold px-3 py-2 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 rounded-xl transition cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Disconnect</span>
          </button>
        </div>
      )}
    </div>
  );
}
