/**
 * @file lib/metadata.ts
 * @description Helpers for building NFT metadata and generating badge images.
 */

import { BadgeFormData, NFTMetadata } from '@/types/badge';
import { tierLabel, getInitials, themeColor, tierColor } from './utils';

/**
 * Builds the ERC-721 standard metadata object.
 */
export function buildNFTMetadata(form: BadgeFormData, imageUri: string): NFTMetadata {
  return {
    name: `${form.fullName} — ${form.achievementTitle}`,
    description: `Official achievement badge for ${form.fullName} from ${form.organization} at ${form.eventName}.`,
    image: imageUri,
    attributes: [
      { trait_type: "Recipient", value: form.fullName },
      { trait_type: "Organization", value: form.organization },
      { trait_type: "Event", value: form.eventName },
      { trait_type: "Achievement", value: form.achievementTitle },
      { trait_type: "Tier", value: tierLabel(form.tier) },
      { trait_type: "Platform", value: "CampusPass" },
      { trait_type: "Network", value: "Base Sepolia" },
      { trait_type: "Minted At", value: new Date().toISOString() }
    ]
  };
}

/**
 * Generates a simple SVG representation of the badge as a data URI.
 */
export function generateSVGBadge(form: BadgeFormData): string {
  const accent = themeColor(form.colorTheme);
  const tColor = tierColor(form.tier);
  const initials = getInitials(form.fullName);
  const label = tierLabel(form.tier);

  const svg = `
    <svg width="400" height="400" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="400" fill="#030308"/>
      <rect x="10" y="10" width="380" height="380" rx="20" stroke="${accent}" stroke-opacity="0.3" stroke-width="2"/>
      <circle cx="200" cy="120" r="50" fill="${accent}" fill-opacity="0.1" stroke="${accent}" stroke-width="2"/>
      <text x="200" y="130" text-anchor="middle" fill="${accent}" font-family="sans-serif" font-size="40" font-weight="bold">${initials}</text>
      <text x="200" y="210" text-anchor="middle" fill="white" font-family="sans-serif" font-size="24" font-weight="bold">${form.fullName}</text>
      <text x="200" y="240" text-anchor="middle" fill="#94A3B8" font-family="sans-serif" font-size="16">${form.organization}</text>
      <line x1="100" y1="260" x2="300" y2="260" stroke="white" stroke-opacity="0.1"/>
      <text x="200" y="290" text-anchor="middle" fill="${accent}" font-family="sans-serif" font-size="18" font-weight="bold">${form.achievementTitle}</text>
      <text x="200" y="315" text-anchor="middle" fill="#64748B" font-family="sans-serif" font-size="14">${form.eventName}</text>
      <rect x="140" y="340" width="120" height="30" rx="15" fill="${tColor}" fill-opacity="0.1" stroke="${tColor}" stroke-opacity="0.4"/>
      <text x="200" y="360" text-anchor="middle" fill="${tColor}" font-family="sans-serif" font-size="12" font-weight="bold">${label} Tier</text>
    </svg>
  `.trim();

  const base64Svg = typeof window !== 'undefined'
    ? btoa(unescape(encodeURIComponent(svg)))
    : Buffer.from(svg).toString('base64');

  return `data:image/svg+xml;base64,${base64Svg}`;
}
