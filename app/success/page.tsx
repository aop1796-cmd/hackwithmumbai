'use client';

/**
 * @file app/success/page.tsx
 * @description Dedicated checkout success screen featuring confetti animations and direct block explorer redirects.
 */

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import SuccessScreen from '@/components/SuccessScreen';
import { BadgeFormData } from '@/types/badge';
import { Loader2 } from 'lucide-react';

export default function SuccessPage() {
  const router = useRouter();
  const [mintResult, setMintResult] = useState<{
    txHash: string;
    tokenId: number;
    badgeData: BadgeFormData;
  } | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        const rawResult = sessionStorage.getItem('campuspass_mint_result');
        if (rawResult) {
          const parsed = JSON.parse(rawResult);
          
          // Map properties safely from storage model back to form model
          const mappedFormData: BadgeFormData = {
            fullName: parsed.badgeData.recipientName || parsed.badgeData.fullName || 'Alex Rivers',
            organization: parsed.badgeData.organization || 'CampusPass',
            eventName: parsed.badgeData.eventName || 'Hackathon Event',
            achievementTitle: parsed.badgeData.achievementTitle || 'Achievement Unlocked',
            tier: parsed.badgeData.tier || 'bronze',
            colorTheme: parsed.badgeData.colorTheme || 'purple',
          };

          setMintResult({
            txHash: parsed.txHash || '0x',
            tokenId: parsed.tokenId || 0,
            badgeData: mappedFormData,
          });
        } else {
          // No mint result found, redirect back to minting screen
          router.push('/mint');
        }
      } catch (err) {
        console.error('Error parsing success session data:', err);
        router.push('/mint');
      } finally {
        setIsLoading(false);
      }
    }
  }, [router]);

  if (isLoading) {
    return (
      <div className="w-full flex-1 flex flex-col items-center justify-center min-h-[70vh] gap-3 text-slate-400">
        <Loader2 className="w-8 h-8 animate-spin text-violet-400" />
        <span className="text-sm font-semibold tracking-wider font-mono">LOADING TRANSACTION RECEIPTS...</span>
      </div>
    );
  }

  if (!mintResult) return null;

  return (
    <SuccessScreen
      txHash={mintResult.txHash}
      tokenId={mintResult.tokenId}
      badgeData={mintResult.badgeData}
    />
  );
}
