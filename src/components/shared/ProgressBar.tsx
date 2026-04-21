interface ProgressBarProps {
  value: number;
  max: number;
  label?: string;
  rightLabel?: string;
  color?: 'blue' | 'amber' | 'purple' | 'gray' | 'green' | 'red';
  height?: 'sm' | 'md';
}

const COLOR_CLASS: Record<NonNullable<ProgressBarProps['color']>, string> = {
  blue: 'bg-blue-600',
  amber: 'bg-amber-500',
  purple: 'bg-purple-500',
  gray: 'bg-gray-700',
  green: 'bg-green-600',
  red: 'bg-red-500',
};

export function ProgressBar({
  value,
  max,
  label,
  rightLabel,
  color = 'blue',
  height = 'md',
}: ProgressBarProps) {
  const pct = max === 0 ? 0 : Math.min(100, Math.round((value / max) * 100));
  const h = height === 'sm' ? 'h-1.5' : 'h-2';
  return (
    <div>
      {(label || rightLabel) && (
        <div className="flex items-baseline justify-between mb-1">
          {label && <span className="text-xs text-gray-600">{label}</span>}
          {rightLabel && (
            <span className="text-xs font-medium text-gray-700 tabular-nums">
              {rightLabel}
            </span>
          )}
        </div>
      )}
      <div
        className={`${h} w-full rounded-full bg-gray-100 overflow-hidden`}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemax={max}
      >
        <div
          className={`${h} ${COLOR_CLASS[color]} rounded-full transition-all`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
