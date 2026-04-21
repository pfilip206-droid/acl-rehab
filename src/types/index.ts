export type SwellingLevel = 'none' | 'mild' | 'moderate' | 'significant';
export type StabilityFeeling = 'unstable' | 'ok' | 'confident';
export type KneeResponse = 'fine' | 'mild' | 'pain';
export type SessionStatus = 'completed' | 'skipped' | 'modified';
export type MealSection = 'breakfast' | 'lunch' | 'dinner' | 'snacks';

export type SessionType =
  | 'rehab'
  | 'gym_upper'
  | 'gym_lower'
  | 'jogging'
  | 'cycling'
  | 'football';

export type DayKey =
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday'
  | 'sunday';

export interface RehabCheckIn {
  id: string;
  date: string; // YYYY-MM-DD
  timestamp: number;
  pain: number; // 0-10
  swelling: SwellingLevel;
  rom: number; // flexion degrees
  stability: StabilityFeeling;
  notes?: string;
}

export interface Milestone {
  id: string;
  phase: string;
  label: string;
  completedAt?: number;
}

export interface NutritionTargets {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface Profile {
  name: string;
  surgeryDate: string; // YYYY-MM-DD
  targets: NutritionTargets;
  weeklyTemplate: Record<DayKey, SessionType[]>;
  milestones: Milestone[];
}

export interface ExerciseEntry {
  name: string;
  sets?: number;
  reps?: number;
  weight?: number;
  distance?: number;
  time?: number;
}

export interface TrainingSession {
  id: string;
  date: string; // YYYY-MM-DD
  timestamp: number;
  type: SessionType;
  duration: number; // minutes
  rpe: number; // 1-10
  kneeResponse: KneeResponse;
  exercises: ExerciseEntry[];
  notes?: string;
  status: SessionStatus;
  plannedFromTemplate: boolean;
}

export interface FoodItem {
  id: string;
  name: string;
  barcode?: string;
  kcalPer100g: number;
  proteinPer100g: number;
  carbsPer100g: number;
  fatPer100g: number;
  createdAt: number;
}

export interface FoodLogEntry {
  id: string;
  foodId: string;
  date: string; // YYYY-MM-DD
  timestamp: number;
  meal: MealSection;
  portionGrams: number;
}

export interface RehabState {
  checkIns: RehabCheckIn[];
}

export interface TrainingState {
  sessions: TrainingSession[];
}

export interface NutritionState {
  foods: FoodItem[];
  log: FoodLogEntry[];
}

export interface ExportBundle {
  profile: Profile;
  rehab: RehabState;
  training: TrainingState;
  nutrition: NutritionState;
  exportedAt: number;
}
