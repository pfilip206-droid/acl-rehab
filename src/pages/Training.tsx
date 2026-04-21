import { useState } from 'react';
import { WeeklyPlan } from '../components/training/WeeklyPlan';
import { LoadCharts } from '../components/training/LoadCharts';
import { HistoryView } from '../components/training/HistoryView';

type Tab = 'plan' | 'load' | 'history';

const TABS: { id: Tab; label: string }[] = [
  { id: 'plan', label: 'Plan' },
  { id: 'load', label: 'Load' },
  { id: 'history', label: 'History' },
];

export function Training() {
  const [tab, setTab] = useState<Tab>('plan');
  return (
    <div className="px-4 pt-5 pb-24 max-w-xl mx-auto space-y-4">
      <h1 className="text-xl font-semibold text-gray-900">Training</h1>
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
      {tab === 'plan' && <WeeklyPlan />}
      {tab === 'load' && <LoadCharts />}
      {tab === 'history' && <HistoryView />}
    </div>
  );
}
