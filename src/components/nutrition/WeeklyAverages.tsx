import { useMemo } from 'react';
import { Card, SectionHeader } from '../shared/Card';
import { useApp } from '@/context/AppContext';
import { addDays, toDateKey } from '@/utils/date';
import { totalsForDate } from '@/utils/calculations';

export function WeeklyAverages() {
  const { nutrition, profile } = useApp();
  const avg = useMemo(() => {
    const totals = { calories: 0, protein: 0, carbs: 0, fat: 0 };
    for (let i = 0; i < 7; i += 1) {
      const key = toDateKey(addDays(new Date(), -i));
      const t = totalsForDate(nutrition.log, nutrition.foods, key);
      totals.calories += t.calories;
      totals.protein += t.protein;
      totals.carbs += t.carbs;
      totals.fat += t.fat;
    }
    return {
      calories: totals.calories / 7,
      protein: totals.protein / 7,
      carbs: totals.carbs / 7,
      fat: totals.fat / 7,
    };
  }, [nutrition.log, nutrition.foods]);

  const t = profile.targets;
  const proteinReached = t.protein > 0 && avg.protein >= t.protein * 0.9;

  return (
    <Card>
      <SectionHeader title="7-day average" />
      <div className="grid grid-cols-4 gap-3 text-center">
        <Cell label="kcal" value={Math.round(avg.calories)} target={t.calories} />
        <Cell
          label="Protein"
          value={avg.protein.toFixed(0)}
          target={t.protein}
          color={proteinReached ? 'text-accent' : 'text-text-primary'}
        />
        <Cell
          label="Carbs"
          value={avg.carbs.toFixed(0)}
          target={t.carbs}
          color="text-text-primary"
        />
        <Cell
          label="Fat"
          value={avg.fat.toFixed(0)}
          target={t.fat}
          color="text-text-primary"
        />
      </div>
    </Card>
  );
}

function Cell({
  label,
  value,
  target,
  color,
}: {
  label: string;
  value: number | string;
  target: number;
  color?: string;
}) {
  return (
    <div>
      <div
        className={`text-lg font-extrabold tabular-nums tracking-apple-tight ${
          color ?? 'text-text-primary'
        }`}
      >
        {value}
      </div>
      <div className="text-[10px] uppercase tracking-apple-wide font-semibold text-text-secondary mt-0.5">
        {label}
      </div>
      <div className="text-[10px] font-normal text-text-secondary opacity-70 tabular-nums">
        target {target}
      </div>
    </div>
  );
}
