/**
 * @file utils/formatAddress.ts
 * @description Helper functions to format cryptographic addresses and dates.
 */

export function truncateAddress(address: string): string {
  if (!address) return '';
  return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
}

export function formatDate(timestampSec: number): string {
  if (!timestampSec) return '';
  const date = new Date(timestampSec * 1000);
  return date.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}
