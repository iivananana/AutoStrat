import { NumberFormatPreference } from './firebase';

export function formatCount(value: number, mode: NumberFormatPreference = 'indian'): string {
  const locale = mode === 'indian' ? 'en-IN' : 'en-US';
  return Math.round(value).toLocaleString(locale);
}

export function formatInrExact(valueInr: number, mode: NumberFormatPreference = 'indian'): string {
  const sign = valueInr < 0 ? '-' : '';
  const abs = Math.abs(Math.round(valueInr));
  const locale = mode === 'indian' ? 'en-IN' : 'en-US';
  return `${sign}₹${abs.toLocaleString(locale)}`;
}

export function formatInrCompact(valueInr: number, mode: NumberFormatPreference = 'indian'): string {
  const sign = valueInr < 0 ? '-' : '';
  const abs = Math.abs(valueInr);
  if (mode === 'indian') {
    if (abs >= 10_000_000) return `${sign}₹${(abs / 10_000_000).toFixed(2)} Cr`;
    if (abs >= 100_000) return `${sign}₹${(abs / 100_000).toFixed(2)}L`;
    return `${sign}₹${Math.round(abs).toLocaleString('en-IN')}`;
  }
  if (abs >= 1_000_000) return `${sign}₹${(abs / 1_000_000).toFixed(2)}M`;
  if (abs >= 1_000) return `${sign}₹${(abs / 1_000).toFixed(1)}K`;
  return `${sign}₹${Math.round(abs).toLocaleString('en-US')}`;
}

export function formatLakhs(lakhs: number, mode: NumberFormatPreference = 'indian'): string {
  if (mode === 'indian') {
    return `₹${lakhs.toFixed(2)}L`;
  }
  const inr = lakhs * 100_000;
  return `₹${(inr / 1_000).toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}K`;
}

export function formatCrores(cr: number, mode: NumberFormatPreference = 'indian'): string {
  const sign = cr < 0 ? '-' : '';
  const abs = Math.abs(cr);
  if (mode === 'indian') {
    return `${sign}₹${abs.toLocaleString('en-IN', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} Cr`;
  }
  const millions = abs * 10;
  return `${sign}₹${millions.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}M`;
}
