import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}

const VARIANTS: Record<Variant, string> = {
  primary:
    'bg-accent text-white hover:brightness-95 active:brightness-90 disabled:opacity-40',
  secondary:
    'bg-bg-tertiary text-text-primary hover:brightness-95 active:brightness-90 disabled:opacity-40',
  ghost:
    'bg-transparent text-text-secondary hover:bg-bg-tertiary',
  danger:
    'bg-bg-tertiary text-destructive hover:brightness-95 active:brightness-90',
};

const SIZES: Record<Size, string> = {
  sm: 'px-3 h-9 text-sm rounded-[10px]',
  md: 'px-4 h-11 text-sm rounded-[12px]',
  lg: 'px-5 h-[50px] text-base rounded-[14px]',
};

export function Button({
  variant = 'primary',
  size = 'lg',
  className = '',
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type="button"
      {...rest}
      className={`inline-flex items-center justify-center gap-2 font-semibold tracking-apple-tight transition-[filter,background,color] disabled:cursor-not-allowed ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
    >
      {children}
    </button>
  );
}
