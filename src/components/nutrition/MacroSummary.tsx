import { Card, SectionHeader } from '../shared/Card';
import { ProgressBar } from '../shared/ProgressBar';
import { MacroRing } from '../shared/MacroRing';
import { useApp } from '@/context/AppContext';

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
        <div className="flex-1 space-y-2">
          <ProgressBar
            label="Calories"
            rightLabel={`${Math.round(todayMacros.calories)} / ${t.calories}`}
            value={todayMacros.calories}
            max={t.calories}
            color="gray"
            height="sm"
          />
          <ProgressBar
            label="Protein"
            rightLabel={`${Math.round(todayMacros.protein)} / ${t.protein} g`}
            value={todayMacros.protein}
            max={t.protein}
            color="blue"
            height="sm"
          />
          <ProgressBar
            label="Carbs"
            rightLabel={`${Math.round(todayMacros.carbs)} / ${t.carbs} g`}
            value={todayMacros.carbs}
            max={t.carbs}
            color="amber"
            height="sm"
          />
          <ProgressBar
            label="Fat"
            rightLabel={`${Math.round(todayMacros.fat)} / ${t.fat} g`}
            value={todayMacros.fat}
            max={t.fat}
            color="purple"
            height="sm"
          />
        </div>
      </div>
    </Card>
  );
}
