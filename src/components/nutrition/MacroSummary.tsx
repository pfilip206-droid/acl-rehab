import { Card, SectionHeader } from '../shared/Card';
import { CircularProgress } from '../shared/CircularProgress';
import { MacroRing } from '../shared/MacroRing';
import { useApp } from '@/context/AppContext';

function pct(v: number, max: number) {
  if (max <= 0) return 0;
  return (v / max) * 100;
}

export function MacroSummary() {
  const { aggregates } = useApp();
  const { todayMacros, adjustedTargets } = aggregates;
  const t = adjustedTargets.targets;
  return (
    <Card>
      <SectionHeader
        title="Today's macros"
        subtitle={
          adjustedTargets.bump > 0
            ? `+${adjustedTargets.bump} kcal (training bump)`
            : undefined
        }
      />
      <div className="flex items-center gap-4">
        <MacroRing
          protein={todayMacros.protein}
          carbs={todayMacros.carbs}
          fat={todayMacros.fat}
          caloriesLabel={`${Math.round(todayMacros.calories)}`}
        />
        <div className="flex-1 grid grid-cols-2 gap-3 justify-items-center">
          <CircularProgress
            value={pct(todayMacros.calories, t.calories)}
            size={56}
            strokeWidth={6}
            color="gray"
            label={`${Math.round(todayMacros.calories)}/${t.calories} kcal`}
          />
          <CircularProgress
            value={pct(todayMacros.protein, t.protein)}
            size={56}
            strokeWidth={6}
            color="green"
            label={`${Math.round(todayMacros.protein)}/${t.protein}g P`}
          />
          <CircularProgress
            value={pct(todayMacros.carbs, t.carbs)}
            size={56}
            strokeWidth={6}
            color="amber"
            label={`${Math.round(todayMacros.carbs)}/${t.carbs}g C`}
          />
          <CircularProgress
            value={pct(todayMacros.fat, t.fat)}
            size={56}
            strokeWidth={6}
            color="purple"
            label={`${Math.round(todayMacros.fat)}/${t.fat}g F`}
          />
        </div>
      </div>
    </Card>
  );
}
