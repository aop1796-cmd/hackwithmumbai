'use client';

/**
 * @file components/BadgeForm.tsx
 * @description Renders form inputs to customize the achievements and SVG badges.
 */

import React from 'react';
import { BadgeFormData } from '@/types/badge';

interface BadgeFormProps {
  formData: BadgeFormData;
  onChange: (data: BadgeFormData) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export default function BadgeForm({ formData, onChange, onSubmit }: BadgeFormProps) {
  const updateField = (key: keyof BadgeFormData, value: string) => {
    onChange({
      ...formData,
      [key]: value,
    });
  };

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <label className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Recipient Full Name</label>
        <input
          type="text"
          required
          value={formData.fullName}
          onChange={(e) => updateField('fullName', e.target.value)}
          placeholder="e.g. Aditya Singh"
          className="glassmorphism border border-white/10 focus:border-violet-500 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none transition w-full text-sm"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <label className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Organization</label>
          <input
            type="text"
            required
            value={formData.organization}
            onChange={(e) => updateField('organization', e.target.value)}
            placeholder="e.g. University of Mumbai"
            className="glassmorphism border border-white/10 focus:border-violet-500 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none transition w-full text-sm"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Event Name</label>
          <input
            type="text"
            required
            value={formData.eventName}
            onChange={(e) => updateField('eventName', e.target.value)}
            placeholder="e.g. HackWithMumbai 2026"
            className="glassmorphism border border-white/10 focus:border-violet-500 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none transition w-full text-sm"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Achievement Title</label>
        <input
          type="text"
          required
          value={formData.achievementTitle}
          onChange={(e) => updateField('achievementTitle', e.target.value)}
          placeholder="e.g. Smart Contract General"
          className="glassmorphism border border-white/10 focus:border-violet-500 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none transition w-full text-sm"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <label className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Badge Tier</label>
          <select
            value={formData.tier}
            onChange={(e) => updateField('tier', e.target.value as any)}
            className="glassmorphism border border-white/10 focus:border-violet-500 rounded-xl px-4 py-3 text-white focus:outline-none transition w-full text-sm [&>option]:bg-[#0c0c1b] cursor-pointer"
          >
            <option value="bronze">🥉 Bronze Tier</option>
            <option value="silver">🥈 Silver Tier</option>
            <option value="gold">🥇 Gold Tier</option>
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Color Accent Theme</label>
          <select
            value={formData.colorTheme}
            onChange={(e) => updateField('colorTheme', e.target.value as any)}
            className="glassmorphism border border-white/10 focus:border-violet-500 rounded-xl px-4 py-3 text-white focus:outline-none transition w-full text-sm [&>option]:bg-[#0c0c1b] cursor-pointer"
          >
            <option value="purple">🔮 Cyber Purple</option>
            <option value="cyan">🧬 Cyber Cyan</option>
            <option value="pink">🎀 Cyber Pink</option>
          </select>
        </div>
      </div>

      <button
        type="submit"
        className="w-full mt-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold py-3.5 px-6 rounded-xl transition duration-200 neon-glow-purple cursor-pointer flex justify-center items-center gap-2"
      >
        <span>Preview Badge Generation</span>
      </button>
    </form>
  );
}
