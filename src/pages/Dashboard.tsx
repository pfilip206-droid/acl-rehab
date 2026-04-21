import { useApp } from '@/context/AppContext';
import { formatLongDate, greetingForHour } from '@/utils/date';
import { SettingsIcon } from '../components/shared/Icons';
import { RehabStatusCard } from '../components/dashboard/RehabStatusCard';
import { TrainingCard } from '../components/dashboard/TrainingCard';
import { NutritionCard } from '../components/dashboard/NutritionCard';
import { SmartNudges } from '../components/dashboard/SmartNudges';
import { ComplianceBar } from '../components/dashboard/ComplianceBar';
import type { Tab } from '../components/shared/BottomNav';

interface DashboardProps {
  onNavigate: (tab: Tab) => void;
  onOpenSettings: () => void;
}

export function Dashboard({ onNavigate, onOpenSettings }: DashboardProps) {
  const { profile } = useApp();
  const now = new Date();
  const greeting = greetingForHour(now.getHours());

  return (
    <div className="px-4 pt-5 pb-24 max-w-xl mx-auto space-y-4">
      <header className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">
            {greeting}, {profile.name}
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">{formatLongDate(now)}</p>
        </div>
        <button
          type="button"
          aria-label="Open settings"
          onClick={onOpenSettings}
          className="p-2 rounded-lg hover:bg-gray-100"
        >
          <SettingsIcon className="h-5 w-5 stroke-gray-500" />
        </button>
      </header>

      <RehabStatusCard onOpen={() => onNavigate('rehab')} />
      <TrainingCard onOpen={() => onNavigate('training')} />
      <NutritionCard onOpen={() => onNavigate('nutrition')} />
      <SmartNudges />
      <ComplianceBar />
    </div>
  );
}
