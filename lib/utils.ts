import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Standard utility to combine Tailwind class names.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function tierLabel(tier: 'bronze' | 'silver' | 'gold'): string {
  switch (tier) {
    case 'bronze': return 'Bronze';
    case 'silver': return 'Silver';
    case 'gold': return 'Gold';
    default: return 'Bronze';
  }
}

export function getInitials(name: string): string {
  if (!name) return 'CP';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function themeColor(theme: 'cyan' | 'purple' | 'pink'): string {
  switch (theme) {
    case 'cyan': return '#06b6d4';
    case 'purple': return '#8b5cf6';
    case 'pink': return '#ec4899';
    default: return '#8b5cf6';
  }
}

export function tierColor(tier: 'bronze' | 'silver' | 'gold'): string {
  switch (tier) {
    case 'bronze': return '#cd7f32';
    case 'silver': return '#c0c0c0';
    case 'gold': return '#ffd700';
    default: return '#cd7f32';
  }
}
