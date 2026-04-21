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

  return (
    <Card>
      <SectionHeader title="7-day average" />
      <div className="grid grid-cols-4 gap-3 text-center">
        <Cell label="kcal" value={Math.round(avg.calories)} target={t.calories} />
        <Cell
          label="Protein"
          value={avg.protein.toFixed(0)}
          target={t.protein}
          color="text-blue-600"
        />
        <Cell
          label="Carbs"
          value={avg.carbs.toFixed(0)}
          target={t.carbs}
          color="text-amber-600"
        />
        <Cell
          label="Fat"
          value={avg.fat.toFixed(0)}
          target={t.fat}
          color="text-purple-600"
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
      <div className={`text-lg font-semibold tabular-nums ${color ?? 'text-gray-900'}`}>
        {value}
      </div>
      <div className="text-[10px] uppercase tracking-wider text-gray-500">
        {label}
      </div>
      <div className="text-[10px] text-gray-400">target {target}</div>
    </div>
  );
}
