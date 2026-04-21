import type {
  DayKey,
  NutritionTargets,
  Profile,
  SessionType,
} from '@/types';

export const STORAGE_KEYS = {
  profile: 'app:profile',
  rehab: 'app:rehab',
  training: 'app:training',
  nutrition: 'app:nutrition',
} as const;

export const DEFAULT_TARGETS: NutritionTargets = {
  calories: 2400,
  protein: 185,
  carbs: 250,
  fat: 70,
};

export const DAY_KEYS: DayKey[] = [
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
  'sunday',
];

export const DAY_LABELS: Record<DayKey, string> = {
  monday: 'Monday',
  tuesday: 'Tuesday',
  wednesday: 'Wednesday',
  thursday: 'Thursday',
  friday: 'Friday',
  saturday: 'Saturday',
  sunday: 'Sunday',
};

export const DAY_SHORT: Record<DayKey, string> = {
  monday: 'Mon',
  tuesday: 'Tue',
  wednesday: 'Wed',
  thursday: 'Thu',
  friday: 'Fri',
  saturday: 'Sat',
  sunday: 'Sun',
};

export const SESSION_TYPES: SessionType[] = [
  'rehab',
  'gym_upper',
  'gym_lower',
  'jogging',
  'cycling',
  'football',
];

export const SESSION_TYPE_LABELS: Record<SessionType, string> = {
  rehab: 'Rehab',
  gym_upper: 'Gym (Upper)',
  gym_lower: 'Gym (Lower)',
  jogging: 'Jogging',
  cycling: 'Cycling',
  football: 'Football',
};

export const DEFAULT_WEEKLY_TEMPLATE: Record<DayKey, SessionType[]> = {
  monday: ['rehab', 'gym_lower'],
  tuesday: ['jogging', 'cycling'],
  wednesday: ['gym_upper'],
  thursday: ['rehab', 'gym_lower'],
  friday: ['jogging'],
  saturday: ['cycling', 'gym_upper'],
  sunday: [],
};

export interface RehabPhase {
  id: string;
  label: string;
  startWeek: number;
  endWeek: number;
  milestones: string[];
}

export const REHAB_PHASES: RehabPhase[] = [
  {
    id: 'acute',
    label: 'Acute recovery',
    startWeek: 1,
    endWeek: 6,
    milestones: [
      'Full knee extension (0°)',
      'Flexion ≥ 120°',
      'Quad activation — no lag',
      'Walk without crutches',
    ],
  },
  {
    id: 'early_strength',
    label: 'Early strength',
    startWeek: 7,
    endWeek: 12,
    milestones: [
      'Single-leg bridge × 15',
      'Step-up 20cm × 10',
      'Bike 30 min continuous',
      'Full range squat bodyweight',
    ],
  },
  {
    id: 'neuro',
    label: 'Neuromuscular control',
    startWeek: 13,
    endWeek: 20,
    milestones: [
      'Single-leg squat 60 sec',
      'Jog 20 min pain-free',
      'Single-leg balance eyes closed 30s',
      'Lateral bounds controlled landing',
    ],
  },
  {
    id: 'sport',
    label: 'Sport-specific conditioning',
    startWeek: 21,
    endWeek: 28,
    milestones: [
      'Straight-line sprints at 80%',
      'Cutting drills low intensity',
      'Plyometric progression',
      'Sport-specific agility work',
    ],
  },
  {
    id: 'rtp',
    label: 'Return to play',
    startWeek: 29,
    endWeek: 36,
    milestones: [
      'Full sprint — no apprehension',
      'Cutting at full intensity',
      'Contact drills cleared',
      'Match-fit conditioning',
    ],
  },
];

export const TOTAL_REHAB_WEEKS = 36;
export const ROM_GOAL_DEGREES = 135;

export const SMART_NUDGE_THRESHOLDS = {
  proteinBehindPctBy6pm: 0.8,
  highPainLevel: 7,
  highLoadDaily: 400,
  trainingLoadCalorieBump: 50,
  acwrWarning: 1.3,
};

const surgeryDefault = (() => {
  const d = new Date();
  d.setDate(d.getDate() - 17 * 7); // ~17 weeks ago so current week is 18
  return d.toISOString().slice(0, 10);
})();

export const DEFAULT_PROFILE: Profile = {
  name: 'Filip',
  surgeryDate: surgeryDefault,
  targets: DEFAULT_TARGETS,
  weeklyTemplate: DEFAULT_WEEKLY_TEMPLATE,
  milestones: REHAB_PHASES.flatMap((phase) =>
    phase.milestones.map((label, i) => ({
      id: `${phase.id}-${i}`,
      phase: phase.id,
      label,
    })),
  ),
};

export const OPEN_FOOD_FACTS_BASE = 'https://world.openfoodfacts.org/api/v0/product';
