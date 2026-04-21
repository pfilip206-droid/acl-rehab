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
    <div className="px-4 pt-5 pb-24 max-w-xl mx-auto space-y-4">
      <h1 className="text-xl font-semibold text-gray-900">Rehab</h1>
      <div
        role="tablist"
        className="flex gap-1 p-1 bg-gray-100 rounded-xl text-sm"
      >
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`flex-1 py-1.5 rounded-lg font-medium transition-colors ${
              tab === t.id ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'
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
