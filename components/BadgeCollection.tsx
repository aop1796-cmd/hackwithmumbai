'use client';

/**
 * @file components/BadgeCollection.tsx
 * @description Renders a grid of minted credentials.
 */

import React, { useState } from 'react';
import { useBadgeCollection } from '@/hooks/useBadgeCollection';
import { themeColor, tierColor, tierLabel, getInitials } from '@/lib/utils';
import { Award, ShieldCheck, Search, Filter, Calendar, ExternalLink } from 'lucide-react';
import { formatDate } from '@/utils/formatAddress';

export default function BadgeCollection() {
  const { badges, isLoading } = useBadgeCollection();
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [tierFilter, setTierFilter] = useState<string>('all');

  const filteredBadges = badges.filter((b) => {
    const matchesSearch =
      b.recipientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.achievementTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.eventName.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesTier = tierFilter === 'all' || b.tier === tierFilter;

    return matchesSearch && matchesTier;
  });

  return (
    <div className="flex flex-col gap-8 w-full max-w-6xl px-4 py-8">
      {/* Header Info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-6">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-white flex items-center gap-2">
            <Award className="w-6 h-6 text-violet-400" />
            <span>Achievement Badge Registry</span>
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Browse cryptographic credentials and academic awards secured on Base Sepolia.
          </p>
        </div>

        {/* Total Badges Counter */}
        <div className="glassmorphism border border-violet-500/20 px-4 py-2 rounded-xl flex items-center gap-2 max-w-xs shrink-0 self-start md:self-auto shadow-[0_0_15px_rgba(139,92,246,0.1)]">
          <ShieldCheck className="w-5 h-5 text-violet-400 animate-pulse" />
          <span className="text-sm font-semibold">
            SECURED BADGES: <span className="font-mono text-violet-400">{badges.length}</span>
          </span>
        </div>
      </div>

      {/* Interactive Controls Bar */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-[#080813]/60 p-4 rounded-2xl border border-white/5">
        {/* Search Input */}
        <div className="relative w-full sm:max-w-xs flex items-center">
          <Search className="absolute left-3 w-4 h-4 text-slate-500" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by name, award..."
            className="w-full pl-9 pr-4 py-2.5 glassmorphism border border-white/10 focus:border-violet-500 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none transition"
          />
        </div>

        {/* Tier Filters */}
        <div className="flex items-center gap-2 w-full sm:w-auto shrink-0 justify-end">
          <Filter className="w-4 h-4 text-slate-500 mr-1 hidden sm:block" />
          {['all', 'gold', 'silver', 'bronze'].map((tier) => (
            <button
              key={tier}
              onClick={() => setTierFilter(tier)}
              className={`px-3 py-1.5 rounded-xl border text-xs font-semibold capitalize transition-all duration-200 cursor-pointer ${
                tierFilter === tier
                  ? 'bg-violet-500/15 border-violet-500/35 text-white'
                  : 'bg-transparent border-white/5 text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {tier === 'all' ? 'All Tiers' : tier}
            </button>
          ))}
        </div>
      </div>

      {/* Badges Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div key={idx} className="h-[360px] rounded-2xl border border-white/5 bg-[#0b0b18]/60 animate-pulse flex flex-col items-center justify-center gap-4">
              <div className="w-20 h-20 rounded-full bg-white/5" />
              <div className="w-1/2 h-4 bg-white/5 rounded" />
              <div className="w-2/3 h-3 bg-white/5 rounded" />
            </div>
          ))}
        </div>
      ) : filteredBadges.length === 0 ? (
        <div className="flex flex-col items-center text-center p-12 glassmorphism border border-white/5 rounded-3xl mt-4">
          <Award className="w-12 h-12 text-slate-600 mb-3" />
          <h3 className="text-lg font-bold text-white">No Credentials Found</h3>
          <p className="text-slate-500 text-xs mt-1 max-w-xs leading-relaxed">
            Try adjusting your search criteria or toggle the playground sandbox mode to mint your first test award!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBadges.map((badge) => {
            const initials = getInitials(badge.recipientName);
            const bColor = themeColor('purple'); // Accent styling color
            const tColor = tierColor(badge.tier);

            return (
              <div
                key={badge.tokenId}
                className="relative rounded-2xl overflow-hidden bg-[#070715]/95 border border-white/10 p-5 flex flex-col gap-4 shadow-2xl hover:border-violet-500/40 hover:shadow-[0_0_30px_rgba(139,92,246,0.15)] transition-all duration-300 group hover:-translate-y-1"
              >
                {/* Status tag */}
                {badge.isSandbox && (
                  <span className="absolute top-4 right-4 bg-violet-500/10 text-violet-400 text-[10px] font-extrabold uppercase px-2 py-0.5 rounded border border-violet-500/20 tracking-wider">
                    Sandbox Mode
                  </span>
                )}

                {/* Badge Visual Section */}
                <div className="w-full aspect-video rounded-xl bg-[#03030b] border border-white/5 flex items-center justify-center relative overflow-hidden shrink-0">
                  {/* Glowing halo in bg */}
                  <div
                    className="absolute inset-0 opacity-15 pointer-events-none"
                    style={{
                      background: `radial-gradient(circle at 50% 50%, ${tColor} 0%, transparent 70%)`,
                    }}
                  />

                  {/* SVG initials circle */}
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center border border-dashed font-bold font-mono text-xl"
                    style={{
                      borderColor: tColor,
                      color: tColor,
                      backgroundColor: `${tColor}0d`,
                    }}
                  >
                    {initials}
                  </div>
                </div>

                {/* Details Section */}
                <div className="flex-1 flex flex-col justify-between gap-4">
                  <div className="flex flex-col gap-1">
                    <span
                      className="text-[10px] uppercase font-bold tracking-widest font-mono"
                      style={{ color: tColor }}
                    >
                      {tierLabel(badge.tier)} Tier Badge
                    </span>
                    <h3 className="text-base font-extrabold text-white group-hover:text-violet-400 transition-colors truncate">
                      {badge.achievementTitle}
                    </h3>
                    <p className="text-xs text-slate-400 truncate">{badge.recipientName}</p>
                    <p className="text-[10px] text-slate-500 truncate mt-1">
                      Issuer: <b>{badge.organization}</b> @ {badge.eventName}
                    </p>
                  </div>

                  {/* Footer details */}
                  <div className="border-t border-white/5 pt-3.5 flex items-center justify-between text-[10px] text-slate-500">
                    <div className="flex items-center gap-1.5 font-mono">
                      <Calendar className="w-3.5 h-3.5 text-slate-600" />
                      <span>{formatDate(badge.mintedAt)}</span>
                    </div>

                    {badge.txHash && (
                      <a
                        href={badge.isSandbox ? '#' : `https://sepolia.basescan.org/tx/${badge.txHash}`}
                        target={badge.isSandbox ? '_self' : '_blank'}
                        rel="noreferrer"
                        className="flex items-center gap-1 text-slate-400 hover:text-white transition cursor-pointer font-bold"
                        onClick={(e) => {
                          if (badge.isSandbox) {
                            e.preventDefault();
                            alert(`This transaction is simulated inside the local sandbox network:\n\nHash: ${badge.txHash}`);
                          }
                        }}
                      >
                        <span>Verified</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
