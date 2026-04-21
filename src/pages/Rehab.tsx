import { useState } from 'react';
import { DailyCheckIn } from '../components/rehab/DailyCheckIn';
import { WeeklyOverview } from '../components/rehab/WeeklyOverview';
import { MilestoneChecklist } from '../components/rehab/MilestoneChecklist';
import { CalendarView } from '../components/rehab/CalendarView';
import { RehabCharts } from '../components/rehab/RehabCharts';

type Tab = 'today' | 'overview' | 'calendar' | 'trends';

const TABS: { id: Tab; label: string }[] = [
  { id: 'today', label: 'Today' },
  { id: 'overview', label: 'Overview' },
  { id: 'calendar', label: 'Calendar' },
  { id: 'trends', label: 'Trends' },
];

export function Rehab() {
  const [tab, setTab] = useState<Tab>('today');
  return (
    <div className="px-4 pt-5 pb-28 max-w-xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold text-text-primary tracking-apple-tight">
        Rehab
      </h1>
      <div
        role="tablist"
        className="flex gap-1 p-1 bg-bg-tertiary rounded-[10px] text-sm"
      >
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`flex-1 py-1.5 rounded-[8px] font-semibold tracking-apple-tight transition-colors ${
              tab === t.id
                ? 'bg-bg-secondary text-text-primary'
                : 'text-text-secondary'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tab === 'today' && <DailyCheckIn />}
      {tab === 'overview' && (
        <div className="space-y-4">
          <WeeklyOverview />
          <MilestoneChecklist />
        </div>
      )}
      {tab === 'calendar' && <CalendarView />}
      {tab === 'trends' && <RehabCharts />}
    </div>
  );
}
