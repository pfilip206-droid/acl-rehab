import type { ReactNode } from 'react';

type Tone = 'info' | 'warning' | 'danger' | 'success';

const STYLES: Record<Tone, string> = {
  info: 'bg-blue-50 border-blue-200 text-blue-900',
  warning: 'bg-amber-50 border-amber-200 text-amber-900',
  danger: 'bg-red-50 border-red-200 text-red-900',
  success: 'bg-green-50 border-green-200 text-green-900',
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
      className={`rounded-xl border px-3 py-2.5 text-sm ${STYLES[tone]}`}
    >
      {title && <div className="font-semibold mb-0.5">{title}</div>}
      <div className="leading-snug">{children}</div>
    </div>
  );
}
