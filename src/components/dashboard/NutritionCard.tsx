import { Card, SectionHeader } from '../shared/Card';
import { ProgressBar } from '../shared/ProgressBar';
import { useApp } from '@/context/AppContext';

interface NutritionCardProps {
  onOpen: () => void;
}

export function NutritionCard({ onOpen }: NutritionCardProps) {
  const { aggregates } = useApp();
  const { todayMacros, adjustedTargets } = aggregates;
  const t = adjustedTargets.targets;

  return (
    <Card className="cursor-pointer" onClick={onOpen}>
      <SectionHeader
        title="Nutrition"
        subtitle={
          adjustedTargets.bump > 0
            ? `+${adjustedTargets.bump} kcal (training)`
            : undefined
        }
      />
      <div className="space-y-2.5">
        <ProgressBar
          label="Calories"
          rightLabel={`${Math.round(todayMacros.calories)} / ${t.calories} kcal`}
          value={todayMacros.calories}
          max={t.calories}
          color="gray"
        />
        <ProgressBar
          label="Protein"
          rightLabel={`${Math.round(todayMacros.protein)} / ${t.protein} g`}
          value={todayMacros.protein}
          max={t.protein}
          color="blue"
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
    </Card>
  );
}
