'use client';

/**
 * @file components/NFTPreviewCard.tsx
 * @description Dynamic rendering of custom inline SVG credentials with smooth motion feedback.
 */

import React, { useRef, useState } from 'react';
import { BadgeFormData } from '@/types/badge';
import { themeColor, tierColor, tierLabel, getInitials } from '@/lib/utils';

interface NFTPreviewCardProps {
  formData: BadgeFormData;
}

export default function NFTPreviewCard({ formData }: NFTPreviewCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [rotateX, setRotateX] = useState<number>(0);
  const [rotateY, setRotateY] = useState<number>(0);

  const accentColor = themeColor(formData.colorTheme);
  const tColor = tierColor(formData.tier);
  const initials = getInitials(formData.fullName);
  const label = tierLabel(formData.tier);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const maxRotation = 10; // degrees
    const rX = ((centerY - y) / centerY) * maxRotation;
    const rY = ((x - centerX) / centerX) * maxRotation;

    setRotateX(rX);
    setRotateY(rY);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <div className="flex flex-col items-center justify-center p-4">
      {/* 3D Interactive Card Wrapper */}
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          transition: rotateX === 0 && rotateY === 0 ? 'all 0.5s ease' : 'none',
        }}
        className="w-[340px] h-[340px] relative rounded-3xl overflow-hidden glassmorphism shadow-[0_0_50px_rgba(3,3,8,0.8)] border border-white/10 group cursor-grab active:cursor-grabbing"
      >
        {/* Dynamic Glowing Radial Overlay */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${accentColor} 0%, transparent 70%)`,
          }}
        />

        {/* Live SVG Badge Renders Inline */}
        <svg className="w-full h-full" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Background grid / structure */}
          <rect width="400" height="400" fill="#060613" />
          
          {/* Neon Border */}
          <rect
            x="12"
            y="12"
            width="376"
            height="376"
            rx="24"
            stroke={accentColor}
            strokeOpacity="0.25"
            strokeWidth="2.5"
            className="group-hover:stroke-opacity-70 transition-colors duration-300"
          />

          {/* Holographic glowing lines in bg */}
          <circle cx="200" cy="200" r="170" stroke={accentColor} strokeOpacity="0.03" strokeWidth="1" />
          <circle cx="200" cy="200" r="140" stroke={accentColor} strokeOpacity="0.02" strokeWidth="1" />

          {/* Badge Initials Circle */}
          <circle
            cx="200"
            cy="115"
            r="46"
            fill={`${accentColor}10`}
            stroke={accentColor}
            strokeWidth="2.5"
            strokeDasharray="4 2"
          />
          <text
            x="200"
            y="126"
            textAnchor="middle"
            fill={accentColor}
            fontFamily="'Space Grotesk', sans-serif"
            fontSize="36"
            fontWeight="bold"
          >
            {initials}
          </text>

          {/* Student details */}
          <text
            x="200"
            y="200"
            textAnchor="middle"
            fill="white"
            fontFamily="'Space Grotesk', sans-serif"
            fontSize="22"
            fontWeight="bold"
          >
            {formData.fullName || 'Recipient Name'}
          </text>

          <text
            x="200"
            y="228"
            textAnchor="middle"
            fill="#94A3B8"
            fontFamily="'Space Grotesk', sans-serif"
            fontSize="14"
            fontWeight="medium"
          >
            {formData.organization || 'Organization / Team'}
          </text>

          {/* Horizontal neon divider */}
          <line
            x1="120"
            y1="250"
            x2="280"
            y2="250"
            stroke={accentColor}
            strokeOpacity="0.3"
            strokeWidth="1.5"
          />

          {/* Achievement Title */}
          <text
            x="200"
            y="282"
            textAnchor="middle"
            fill={accentColor}
            fontFamily="'Space Grotesk', sans-serif"
            fontSize="16"
            fontWeight="bold"
            letterSpacing="0.05em"
          >
            {(formData.achievementTitle || 'ACHIEVEMENT AWARD').toUpperCase()}
          </text>

          {/* Event Context */}
          <text
            x="200"
            y="306"
            textAnchor="middle"
            fill="#64748B"
            fontFamily="'Space Grotesk', sans-serif"
            fontSize="12"
            fontWeight="medium"
          >
            {formData.eventName || 'Event Name'}
          </text>

          {/* Badge Tier Capsule */}
          <rect
            x="135"
            y="336"
            width="130"
            height="28"
            rx="14"
            fill={`${tColor}12`}
            stroke={tColor}
            strokeOpacity="0.4"
            strokeWidth="1"
          />
          <text
            x="200"
            y="354"
            textAnchor="middle"
            fill={tColor}
            fontFamily="'Space Grotesk', sans-serif"
            fontSize="11"
            fontWeight="bold"
            letterSpacing="0.1em"
          >
            {`${label.toUpperCase()} TIER`}
          </text>
        </svg>
      </div>

      <span className="text-slate-500 text-xs mt-3 text-center">
        💡 Hover or drag to experience 3D interactive reflection
      </span>
    </div>
  );
}
