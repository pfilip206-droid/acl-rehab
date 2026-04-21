import { motion } from 'framer-motion';

type CircularProgressColor =
  | 'blue'
  | 'amber'
  | 'purple'
  | 'gray'
  | 'green'
  | 'red';

interface CircularProgressProps {
  value: number;
  size?: number;
  strokeWidth?: number;
  color?: CircularProgressColor;
  label?: string;
}

const STROKE_COLOR: Record<CircularProgressColor, string> = {
  blue: 'var(--accent-teal)',
  amber: 'var(--accent-orange)',
  purple: 'var(--accent-teal)',
  gray: 'var(--text-secondary)',
  green: 'var(--accent)',
  red: 'var(--destructive)',
};

export function CircularProgress({
  value,
  size = 80,
  strokeWidth = 8,
  color = 'green',
  label,
}: CircularProgressProps) {
  const clamped = Math.max(0, Math.min(100, value));
  const radius = size / 2 - strokeWidth / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - clamped / 100);
  const percentFontSize = Math.max(10, Math.round(size * 0.24));
  const labelFontSize = Math.max(9, Math.round(size * 0.12));

  return (
    <div
      className="inline-flex flex-col items-center justify-center"
      role="progressbar"
      aria-valuenow={Math.round(clamped)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
    >
      <div className="relative" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="-rotate-90"
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="var(--bg-tertiary)"
            strokeWidth={strokeWidth}
          />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={STROKE_COLOR[color]}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          />
        </svg>
        <div
          className="absolute inset-0 flex items-center justify-center font-extrabold text-text-primary tabular-nums tracking-apple-tight"
          style={{ fontSize: percentFontSize }}
        >
          {Math.round(clamped)}%
        </div>
      </div>
      {label && (
        <div
          className="mt-1.5 text-text-secondary text-center tabular-nums"
          style={{ fontSize: labelFontSize }}
        >
          {label}
        </div>
      )}
    </div>
  );
}
