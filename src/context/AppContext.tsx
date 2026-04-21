import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  type ReactNode,
} from 'react';
import {
  DEFAULT_PROFILE,
  STORAGE_KEYS,
  SMART_NUDGE_THRESHOLDS,
} from '@/constants';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import type {
  NutritionState,
  Profile,
  RehabState,
  TrainingState,
  ExportBundle,
  DayKey,
} from '@/types';
import {
  acwr,
  adjustTargetsForLoad,
  consecutiveSessionDays,
  dailyLoad,
  getPhaseForWeek,
  progressPercentWeek,
  totalsForDate,
  weeklyCompliance,
} from '@/utils/calculations';
import {
  dayKeyFromDate,
  getRehabWeek,
  startOfWeek,
  todayKey,
} from '@/utils/date';

interface AppAggregates {
  rehabWeek: number;
  rehabPhase: ReturnType<typeof getPhaseForWeek>;
  rehabProgressPercent: number;
  hasCheckInToday: boolean;
  todayLoad: number;
  adjustedTargets: ReturnType<typeof adjustTargetsForLoad>;
  todayMacros: ReturnType<typeof totalsForDate>;
  plannedToday: DayKey;
  plannedSessionsToday: number;
  completedSessionsToday: number;
  weeklyCompliance: ReturnType<typeof weeklyCompliance>;
  acwrValue: number | null;
  streak: number;
  loadScore: number; // 0-10 for UI
  proteinBehind: boolean;
}

interface AppContextValue {
  profile: Profile;
  setProfile: (next: Profile | ((prev: Profile) => Profile)) => void;
  rehab: RehabState;
  setRehab: (next: RehabState | ((prev: RehabState) => RehabState)) => void;
  training: TrainingState;
  setTraining: (
    next: TrainingState | ((prev: TrainingState) => TrainingState),
  ) => void;
  nutrition: NutritionState;
  setNutrition: (
    next: NutritionState | ((prev: NutritionState) => NutritionState),
  ) => void;
  aggregates: AppAggregates;
  exportAll: () => ExportBundle;
  importAll: (bundle: ExportBundle) => void;
  resetAll: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useLocalStorage<Profile>(
    STORAGE_KEYS.profile,
    DEFAULT_PROFILE,
  );
  const [rehab, setRehab] = useLocalStorage<RehabState>(STORAGE_KEYS.rehab, {
    checkIns: [],
  });
  const [training, setTraining] = useLocalStorage<TrainingState>(
    STORAGE_KEYS.training,
    { sessions: [] },
  );
  const [nutrition, setNutrition] = useLocalStorage<NutritionState>(
    STORAGE_KEYS.nutrition,
    { foods: [], log: [] },
  );

  const aggregates = useMemo<AppAggregates>(() => {
    const now = new Date();
    const tKey = todayKey();
    const rehabWeek = getRehabWeek(profile.surgeryDate);
    const rehabPhase = getPhaseForWeek(rehabWeek);
    const rehabProgressPercent = progressPercentWeek(rehabWeek);
    const hasCheckInToday = rehab.checkIns.some((c) => c.date === tKey);

    const todayLoad = dailyLoad(training.sessions, tKey);
    const adjustedTargets = adjustTargetsForLoad(profile.targets, todayLoad);
    const todayMacros = totalsForDate(nutrition.log, nutrition.foods, tKey);

    const dayKey = dayKeyFromDate(now);
    const plannedTodayList = profile.weeklyTemplate[dayKey] ?? [];
    const plannedSessionsToday = plannedTodayList.length;
    const completedSessionsToday = training.sessions.filter(
      (s) => s.date === tKey && s.status === 'completed',
    ).length;

    const weekStart = startOfWeek(now);
    const plannedPerDay = Array.from({ length: 7 }, (_, i) => {
      const idx = (i + 0) % 7; // Monday=0 already
      const key = (
        ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] as DayKey[]
      )[idx]!;
      return profile.weeklyTemplate[key].length;
    });
    const compliance = weeklyCompliance(training.sessions, plannedPerDay, weekStart);
    const acwrValue = acwr(training.sessions, now);
    const streak = consecutiveSessionDays(training.sessions);

    const loadScore = Math.min(10, Math.round(todayLoad / 50));

    const proteinRatio = adjustedTargets.targets.protein === 0
      ? 1
      : todayMacros.protein / adjustedTargets.targets.protein;
    const hour = now.getHours();
    const proteinBehind =
      hour >= 18 && proteinRatio < SMART_NUDGE_THRESHOLDS.proteinBehindPctBy6pm;

    return {
      rehabWeek,
      rehabPhase,
      rehabProgressPercent,
      hasCheckInToday,
      todayLoad,
      adjustedTargets,
      todayMacros,
      plannedToday: dayKey,
      plannedSessionsToday,
      completedSessionsToday,
      weeklyCompliance: compliance,
      acwrValue,
      streak,
      loadScore,
      proteinBehind,
    };
  }, [profile, rehab, training, nutrition]);

  const exportAll = useCallback<AppContextValue['exportAll']>(
    () => ({
      profile,
      rehab,
      training,
      nutrition,
      exportedAt: Date.now(),
    }),
    [profile, rehab, training, nutrition],
  );

  const importAll = useCallback<AppContextValue['importAll']>(
    (bundle) => {
      if (bundle.profile) setProfile(bundle.profile);
      if (bundle.rehab) setRehab(bundle.rehab);
      if (bundle.training) setTraining(bundle.training);
      if (bundle.nutrition) setNutrition(bundle.nutrition);
    },
    [setProfile, setRehab, setTraining, setNutrition],
  );

  const resetAll = useCallback(() => {
    setProfile(DEFAULT_PROFILE);
    setRehab({ checkIns: [] });
    setTraining({ sessions: [] });
    setNutrition({ foods: [], log: [] });
  }, [setProfile, setRehab, setTraining, setNutrition]);

  const value: AppContextValue = {
    profile,
    setProfile,
    rehab,
    setRehab,
    training,
    setTraining,
    nutrition,
    setNutrition,
    aggregates,
    exportAll,
    importAll,
    resetAll,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
