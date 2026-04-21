import { DAY_KEYS } from '@/constants';
import type { DayKey } from '@/types';

export const toDateKey = (d: Date): string => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

export const todayKey = (): string => toDateKey(new Date());

export const parseDateKey = (key: string): Date => {
  const [y, m, d] = key.split('-').map((n) => Number.parseInt(n, 10));
  return new Date(y, (m ?? 1) - 1, d ?? 1);
};

export const addDays = (d: Date, n: number): Date => {
  const copy = new Date(d);
  copy.setDate(copy.getDate() + n);
  return copy;
};

export const diffDays = (a: Date, b: Date): number => {
  const MS = 24 * 60 * 60 * 1000;
  const startA = new Date(a.getFullYear(), a.getMonth(), a.getDate()).getTime();
  const startB = new Date(b.getFullYear(), b.getMonth(), b.getDate()).getTime();
  return Math.floor((startA - startB) / MS);
};

export const getRehabWeek = (surgeryDateKey: string): number => {
  const surgery = parseDateKey(surgeryDateKey);
  const days = diffDays(new Date(), surgery);
  return Math.max(1, Math.floor(days / 7) + 1);
};

export const dayKeyFromDate = (d: Date): DayKey => {
  // JS: 0 = Sunday … 6 = Saturday. Map so Monday = 0.
  const idx = (d.getDay() + 6) % 7;
  return DAY_KEYS[idx]!;
};

export const startOfWeek = (d: Date): Date => {
  const copy = new Date(d);
  const idx = (copy.getDay() + 6) % 7; // Monday anchored
  copy.setDate(copy.getDate() - idx);
  copy.setHours(0, 0, 0, 0);
  return copy;
};

export const formatLongDate = (d: Date): string =>
  d.toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

export const greetingForHour = (h: number): string => {
  if (h < 5) return 'Good evening';
  if (h < 12) return 'Good morning';
  if (h < 18) return 'Good afternoon';
  return 'Good evening';
};
