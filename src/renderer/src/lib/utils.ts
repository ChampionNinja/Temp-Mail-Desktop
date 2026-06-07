import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function detectOTPs(text: string): string[] {
  // Regex for 4-8 digit numbers
  // Often surrounded by spaces or in a specific sentence
  const otpRegex = /\b\d{4,8}\b/g;
  const matches = text.match(otpRegex);
  return matches ? Array.from(new Set(matches)) : [];
}
