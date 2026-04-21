import type { ReactNode } from 'react';

type Tone = 'info' | 'warning' | 'danger' | 'success';

const STYLES: Record<Tone, string> = {
  info: 'bg-bg-tertiary text-text-primary',
  warning: 'bg-bg-tertiary text-accent-orange',
  danger: 'bg-bg-tertiary text-destructive',
  success: 'bg-accent-light text-accent',
};

interface BannerProps {
  tone?: Tone;
  title?: string;
  children: ReactNode;
}

export function Banner({ tone = 'info', title, children }: BannerProps) {
  return (
    <div
      role="status"
      className={`rounded-2xl px-4 py-3 text-sm ${STYLES[tone]}`}
    >
      {title && <div className="font-semibold mb-0.5 tracking-apple-tight">{title}</div>}
      <div className="leading-snug text-text-secondary">{children}</div>
    </div>
  );
}
