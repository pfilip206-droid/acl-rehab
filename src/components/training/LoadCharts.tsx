import { useMemo } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Card, SectionHeader } from '../shared/Card';
import { useApp } from '@/context/AppContext';
import { SMART_NUDGE_THRESHOLDS } from '@/constants';
import { addDays, startOfWeek, toDateKey } from '@/utils/date';
import { weeklyLoad } from '@/utils/calculations';

export function LoadCharts() {
  const { training, aggregates } = useApp();

  const weeks = useMemo(() => {
    const out: { week: string; load: number }[] = [];
    for (let i = 4; i >= 0; i -= 1) {
      const ws = addDays(startOfWeek(new Date()), -7 * i);
      out.push({
        week: `${ws.getMonth() + 1}/${ws.getDate()}`,
        load: weeklyLoad(training.sessions, ws),
      });
    }
    return out;
  }, [training.sessions]);

  const weekStart = startOfWeek(new Date());
  const currentWeekLoad = weeklyLoad(training.sessions, weekStart);

  return (
    <div className="space-y-4">
      <Card>
        <SectionHeader
          title="Training load"
          subtitle={`Week ${toDateKey(weekStart)}: ${Math.round(currentWeekLoad)}`}
        />
        <div className="h-40">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeks}>
              <CartesianGrid stroke="var(--border)" vertical={false} />
              <XAxis dataKey="week" tick={{ fontSize: 10, fill: 'var(--text-secondary)' }} />
              <YAxis tick={{ fontSize: 10, fill: 'var(--text-secondary)' }} width={32} />
              <Tooltip />
              <Bar dataKey="load" fill="var(--accent)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card>
        <SectionHeader title="Ratios & streaks" />
        <div className="grid grid-cols-3 gap-3 text-center">
          <Stat
            label="ACWR"
            value={aggregates.acwrValue === null ? '—' : aggregates.acwrValue.toFixed(2)}
            warn={
              aggregates.acwrValue !== null &&
              aggregates.acwrValue > SMART_NUDGE_THRESHOLDS.acwrWarning
            }
          />
          <Stat label="Streak" value={`${aggregates.streak}d`} />
          <Stat
            label="Today load"
            value={`${Math.round(aggregates.todayLoad)}`}
          />
        </div>
        {aggregates.acwrValue !== null &&
          aggregates.acwrValue > SMART_NUDGE_THRESHOLDS.acwrWarning && (
            <p className="text-xs font-semibold text-destructive mt-3">
              Acute:Chronic ratio above 1.3 — injury risk zone.
            </p>
          )}
      </Card>
    </div>
  );
}

function Stat({
  label,
  value,
  warn,
}: {
  label: string;
  value: string;
  warn?: boolean;
}) {
  return (
    <div>
      <div
        className={`text-lg font-extrabold tabular-nums tracking-apple-tight ${
          warn ? 'text-destructive' : 'text-text-primary'
        }`}
      >
        {value}
      </div>
      <div className="text-[10px] uppercase tracking-apple-wide font-semibold text-text-secondary mt-0.5">
        {label}
      </div>
    </div>
  );
}
