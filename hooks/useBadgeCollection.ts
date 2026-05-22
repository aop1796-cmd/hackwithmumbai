/**
 * @file hooks/useBadgeCollection.ts
 * @description Hook querying the collection of minted badges. Integrates sandbox achievements with default baseline demo assets.
 */

import { useState, useEffect } from 'react';
import { MintedBadge } from '@/types/badge';
import { useWallet } from './useWallet';

export const DEMO_BADGES: MintedBadge[] = [
  {
    tokenId: 7771,
    recipientName: 'Alex Rivers',
    eventName: 'HackWithMumbai 2026',
    achievementTitle: 'Grand Prize Winner',
    organization: 'Tychi Labs',
    tier: 'gold',
    recipient: '0x5A7D35Cc6634c0532925A3B844bC454E4438f44E',
    mintedAt: 1779456000, // May 2026
    txHash: '0x7e8a9f0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f',
  },
  {
    tokenId: 7772,
    recipientName: 'Sophia Chen',
    eventName: 'ETHGlobal Mumbai',
    achievementTitle: 'Best Gasless UX',
    organization: 'Universal Gas Framework',
    tier: 'silver',
    recipient: '0x8b5cf69a23c4d5ef725e3b844bc454e4438f44e',
    mintedAt: 1779369600,
    txHash: '0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b',
  },
  {
    tokenId: 7773,
    recipientName: 'Marcus Aurelius',
    eventName: 'Base Builder Quest',
    achievementTitle: 'Smart Contract General',
    organization: 'Base Foundation',
    tier: 'gold',
    recipient: '0x5a7d35cc6634c0532925a3b844bc454e4438f44e',
    mintedAt: 1779283200,
    txHash: '0x9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b',
  }
];

export function useBadgeCollection() {
  const { address, isConnected, isSandboxMode } = useWallet();
  const [badges, setBadges] = useState<MintedBadge[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const fetchCollection = () => {
    setIsLoading(true);
    try {
      if (isSandboxMode) {
        const raw = localStorage.getItem('campuspass_sandbox_badges');
        const sandboxBadges = raw ? JSON.parse(raw) : [];
        setBadges([...sandboxBadges, ...DEMO_BADGES]);
      } else if (isConnected && address) {
        const raw = localStorage.getItem('campuspass_live_badges');
        const liveBadges = raw ? JSON.parse(raw) : [];
        setBadges([...liveBadges, ...DEMO_BADGES.filter(b => b.recipient.toLowerCase() === address.toLowerCase())]);
      } else {
        setBadges(DEMO_BADGES);
      }
    } catch (error) {
      console.error('Failed to load badge collection:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Re-fetch when connection, address, or sandbox toggle state changes
  useEffect(() => {
    fetchCollection();

    // Listen to changes in localstorage in case a new badge is minted
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'campuspass_sandbox_badges' || e.key === 'campuspass_live_badges') {
        fetchCollection();
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [isConnected, address, isSandboxMode]);

  return {
    badges,
    isLoading,
    refresh: fetchCollection,
  };
}
