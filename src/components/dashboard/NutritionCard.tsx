import { Card, SectionHeader } from '../shared/Card';
import { CircularProgress } from '../shared/CircularProgress';
import {
  CaloriesGlyph,
  CarbsGlyph,
  FatGlyph,
  ProteinGlyph,
} from '../shared/Illustrations';
import { useApp } from '@/context/AppContext';

interface NutritionCardProps {
  onOpen: () => void;
}

function pct(v: number, max: number) {
  if (max <= 0) return 0;
  return (v / max) * 100;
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
      <div className="grid grid-cols-4 gap-2 justify-items-center">
        <MacroTile glyph={<CaloriesGlyph className="h-5 w-5" />}>
          <CircularProgress
            value={pct(todayMacros.calories, t.calories)}
            size={64}
            strokeWidth={7}
            color="gray"
            label={`${Math.round(todayMacros.calories)}/${t.calories} kcal`}
          />
        </MacroTile>
        <MacroTile glyph={<ProteinGlyph className="h-5 w-5" />}>
          <CircularProgress
            value={pct(todayMacros.protein, t.protein)}
            size={64}
            strokeWidth={7}
            color="green"
            label={`${Math.round(todayMacros.protein)}/${t.protein}g P`}
          />
        </MacroTile>
        <MacroTile glyph={<CarbsGlyph className="h-5 w-5" />}>
          <CircularProgress
            value={pct(todayMacros.carbs, t.carbs)}
            size={64}
            strokeWidth={7}
            color="amber"
            label={`${Math.round(todayMacros.carbs)}/${t.carbs}g C`}
          />
        </MacroTile>
        <MacroTile glyph={<FatGlyph className="h-5 w-5" />}>
          <CircularProgress
            value={pct(todayMacros.fat, t.fat)}
            size={64}
            strokeWidth={7}
            color="purple"
            label={`${Math.round(todayMacros.fat)}/${t.fat}g F`}
          />
        </MacroTile>
      </div>
    </Card>
  );
}

function MacroTile({
  glyph,
  children,
}: {
  glyph: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center gap-1">
      {glyph}
      {children}
    </div>
  );
}
