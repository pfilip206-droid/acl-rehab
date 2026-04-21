interface MacroRingProps {
  protein: number;
  carbs: number;
  fat: number;
  caloriesLabel?: string;
  size?: number;
}

export function MacroRing({
  protein,
  carbs,
  fat,
  caloriesLabel,
  size = 140,
}: MacroRingProps) {
  const proteinKcal = protein * 4;
  const carbsKcal = carbs * 4;
  const fatKcal = fat * 9;
  const total = proteinKcal + carbsKcal + fatKcal;
  const stroke = 14;
  const radius = size / 2 - stroke / 2;
  const circumference = 2 * Math.PI * radius;
  const pP = total === 0 ? 0 : proteinKcal / total;
  const pC = total === 0 ? 0 : carbsKcal / total;
  const pF = total === 0 ? 0 : fatKcal / total;
  const segments = [
    { color: 'var(--accent)', length: pP },
    { color: 'var(--accent-teal)', length: pC },
    { color: 'var(--accent-orange)', length: pF },
  ];
  let offset = 0;
  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--bg-tertiary)"
          strokeWidth={stroke}
        />
        {segments.map((seg, i) => {
          const dash = seg.length * circumference;
          const gap = circumference - dash;
          const segOffset = -offset * circumference;
          offset += seg.length;
          if (dash === 0) return null;
          return (
            <circle
              key={i}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={seg.color}
              strokeWidth={stroke}
              strokeDasharray={`${dash} ${gap}`}
              strokeDashoffset={segOffset}
              strokeLinecap="butt"
            />
          );
        })}
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-xl font-extrabold text-text-primary tabular-nums tracking-apple-tight">
          {caloriesLabel ?? `${Math.round(total / 4)}`}
        </span>
        <span className="text-[10px] uppercase tracking-apple-wide text-text-secondary font-semibold mt-0.5">
          kcal
        </span>
      </div>
    </div>
  );
}
