import { REHAB_PHASES, TOTAL_REHAB_WEEKS } from '@/constants';
import type {
  FoodItem,
  FoodLogEntry,
  NutritionTargets,
  TrainingSession,
} from '@/types';
import { toDateKey, startOfWeek, addDays } from '@/utils/date';

export const sessionLoad = (s: Pick<TrainingSession, 'duration' | 'rpe' | 'status'>): number => {
  if (s.status === 'skipped') return 0;
  return s.duration * s.rpe;
};

export const dailyLoad = (sessions: TrainingSession[], dateKey: string): number =>
  sessions
    .filter((s) => s.date === dateKey)
    .reduce((sum, s) => sum + sessionLoad(s), 0);

export const weeklyLoad = (sessions: TrainingSession[], weekStart: Date): number => {
  const start = toDateKey(weekStart);
  const end = toDateKey(addDays(weekStart, 6));
  return sessions
    .filter((s) => s.date >= start && s.date <= end)
    .reduce((sum, s) => sum + sessionLoad(s), 0);
};

export const getPhaseForWeek = (week: number) =>
  REHAB_PHASES.find((p) => week >= p.startWeek && week <= p.endWeek) ??
  REHAB_PHASES[REHAB_PHASES.length - 1]!;

export const progressPercentWeek = (week: number): number =>
  Math.min(100, Math.round((week / TOTAL_REHAB_WEEKS) * 100));

export const acwr = (sessions: TrainingSession[], now: Date): number | null => {
  const msWeek = 7 * 24 * 60 * 60 * 1000;
  const last7 = now.getTime() - msWeek;
  const last28 = now.getTime() - 4 * msWeek;
  let acute = 0;
  let chronic = 0;
  for (const s of sessions) {
    const t = s.timestamp;
    if (t >= last28) chronic += sessionLoad(s);
    if (t >= last7) acute += sessionLoad(s);
  }
  if (chronic === 0) return null;
  const chronicAvg = chronic / 4;
  if (chronicAvg === 0) return null;
  return Number((acute / chronicAvg).toFixed(2));
};

export const consecutiveSessionDays = (sessions: TrainingSession[]): number => {
  if (sessions.length === 0) return 0;
  const dateSet = new Set(sessions.filter((s) => s.status !== 'skipped').map((s) => s.date));
  let streak = 0;
  const cursor = new Date();
  while (dateSet.has(toDateKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
};

export const weeklyCompliance = (
  sessions: TrainingSession[],
  plannedPerDay: number[],
  weekStart: Date,
): { completed: number; planned: number; percent: number; activeDays: number } => {
  const planned = plannedPerDay.reduce((a, b) => a + b, 0);
  const completedByDay: number[] = Array(7).fill(0);
  for (let i = 0; i < 7; i += 1) {
    const dk = toDateKey(addDays(weekStart, i));
    completedByDay[i] = sessions.filter(
      (s) => s.date === dk && s.status === 'completed',
    ).length;
  }
  const completed = completedByDay.reduce((a, b) => a + b, 0);
  const activeDays = completedByDay.filter((c) => c > 0).length;
  const percent = planned === 0 ? 0 : Math.min(100, Math.round((completed / planned) * 100));
  return { completed, planned, percent, activeDays };
};

export interface MacroTotals {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export const emptyMacros = (): MacroTotals => ({
  calories: 0,
  protein: 0,
  carbs: 0,
  fat: 0,
});

export const macrosForEntry = (
  entry: FoodLogEntry,
  foods: FoodItem[],
): MacroTotals => {
  const food = foods.find((f) => f.id === entry.foodId);
  if (!food) return emptyMacros();
  const factor = entry.portionGrams / 100;
  return {
    calories: food.kcalPer100g * factor,
    protein: food.proteinPer100g * factor,
    carbs: food.carbsPer100g * factor,
    fat: food.fatPer100g * factor,
  };
};

export const totalsForDate = (
  log: FoodLogEntry[],
  foods: FoodItem[],
  dateKey: string,
): MacroTotals => {
  const totals = emptyMacros();
  for (const entry of log) {
    if (entry.date !== dateKey) continue;
    const m = macrosForEntry(entry, foods);
    totals.calories += m.calories;
    totals.protein += m.protein;
    totals.carbs += m.carbs;
    totals.fat += m.fat;
  }
  return totals;
};

export const adjustTargetsForLoad = (
  targets: NutritionTargets,
  todayLoad: number,
): { targets: NutritionTargets; bump: number } => {
  const bump = todayLoad > 50 ? 200 : 0;
  return {
    targets: { ...targets, calories: targets.calories + bump },
    bump,
  };
};

export const startOfCurrentWeek = (): Date => startOfWeek(new Date());
