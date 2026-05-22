/**
 * @file types/badge.ts
 * @description Type definitions for Badges, forms, and transactions.
 */

export interface BadgeFormData {
  fullName: string;
  organization: string;
  eventName: string;
  achievementTitle: string;
  tier: 'bronze' | 'silver' | 'gold';
  colorTheme: 'cyan' | 'purple' | 'pink';
}

export interface NFTMetadata {
  name: string;
  description: string;
  image: string;
  attributes: Array<{
    trait_type: string;
    value: string | number;
  }>;
}

export type MintStatus = 'idle' | 'approving' | 'signing' | 'relaying' | 'confirming' | 'success' | 'error';

export interface MintedBadge {
  tokenId: number;
  recipientName: string;
  eventName: string;
  achievementTitle: string;
  organization: string;
  tier: 'bronze' | 'silver' | 'gold';
  recipient: string;
  mintedAt: number;
  ipfsCid?: string;
  tokenURI?: string;
  txHash?: string;
  isSandbox?: boolean;
}
