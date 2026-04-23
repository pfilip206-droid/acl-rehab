import { useApp } from '@/context/AppContext';
import { formatLongDate, greetingForHour } from '@/utils/date';
import { SettingsIcon } from '../components/shared/Icons';
import { SectionLabel } from '../components/shared/Card';
import { DashboardHero } from '../components/shared/Illustrations';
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
    <div className="px-4 pt-5 pb-28 max-w-xl mx-auto">
      <header className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-text-primary tracking-apple-tight">
            {greeting}, {profile.name}
          </h1>
          <p className="text-sm font-normal text-text-secondary mt-0.5">
            {formatLongDate(now)}
          </p>
        </div>
        <button
          type="button"
          aria-label="Open settings"
          onClick={onOpenSettings}
          className="p-2 rounded-full hover:bg-bg-tertiary"
        >
          <SettingsIcon className="h-5 w-5 stroke-text-secondary" />
        </button>
      </header>

      <DashboardHero className="w-full h-28 rounded-3xl mb-2" />

      <SectionLabel>Today</SectionLabel>
      <div className="space-y-2">
        <RehabStatusCard onOpen={() => onNavigate('rehab')} />
        <TrainingCard onOpen={() => onNavigate('training')} />
        <NutritionCard onOpen={() => onNavigate('nutrition')} />
      </div>

      <SectionLabel>Alerts</SectionLabel>
      <SmartNudges />

      <SectionLabel>This week</SectionLabel>
      <ComplianceBar />
    </div>
  );
}
