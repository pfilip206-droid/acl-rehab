import { useMemo } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Card, SectionHeader } from '../shared/Card';
import { useApp } from '@/context/AppContext';
import { ROM_GOAL_DEGREES } from '@/constants';
import { addDays, startOfWeek, toDateKey } from '@/utils/date';

export function RehabCharts() {
  const { rehab, training, profile } = useApp();

  const last30 = useMemo(() => {
    const out: { date: string; pain: number | null; rom: number | null }[] = [];
    for (let i = 29; i >= 0; i -= 1) {
      const d = addDays(new Date(), -i);
      const key = toDateKey(d);
      const c = rehab.checkIns.find((x) => x.date === key);
      out.push({
        date: `${d.getMonth() + 1}/${d.getDate()}`,
        pain: c ? c.pain : null,
        rom: c ? c.rom : null,
      });
    }
    return out;
  }, [rehab.checkIns]);

  const weekly = useMemo(() => {
    const out: { week: string; completed: number; planned: number }[] = [];
    const plannedPerWeek = Object.values(profile.weeklyTemplate).reduce(
      (a, b) => a + b.length,
      0,
    );
    for (let i = 3; i >= 0; i -= 1) {
      const weekStart = addDays(startOfWeek(new Date()), -7 * i);
      const start = toDateKey(weekStart);
      const end = toDateKey(addDays(weekStart, 6));
      const completed = training.sessions.filter(
        (s) => s.date >= start && s.date <= end && s.status === 'completed',
      ).length;
      out.push({
        week: `${weekStart.getMonth() + 1}/${weekStart.getDate()}`,
        completed,
        planned: plannedPerWeek,
      });
    }
    return out;
  }, [training.sessions, profile.weeklyTemplate]);

  return (
    <div className="space-y-4">
      <Card>
        <SectionHeader title="Pain — last 30 days" />
        <div className="h-40">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={last30}>
              <CartesianGrid stroke="var(--border)" vertical={false} />
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: 'var(--text-secondary)' }} />
              <YAxis
                domain={[0, 10]}
                tick={{ fontSize: 10, fill: 'var(--text-secondary)' }}
                width={22}
              />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="pain"
                stroke="var(--destructive)"
                strokeWidth={2}
                dot={{ r: 2 }}
                connectNulls
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card>
        <SectionHeader title="ROM progression" subtitle={`Goal: ${ROM_GOAL_DEGREES}°`} />
        <div className="h-40">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={last30}>
              <CartesianGrid stroke="var(--border)" vertical={false} />
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: 'var(--text-secondary)' }} />
              <YAxis
                domain={[0, 140]}
                tick={{ fontSize: 10, fill: 'var(--text-secondary)' }}
                width={28}
              />
              <ReferenceLine
                y={ROM_GOAL_DEGREES}
                stroke="var(--accent)"
                strokeDasharray="3 3"
              />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="rom"
                stroke="var(--accent-teal)"
                strokeWidth={2}
                dot={{ r: 2 }}
                connectNulls
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card>
        <SectionHeader title="Weekly session compliance" />
        <div className="h-40">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weekly}>
              <CartesianGrid stroke="#f3f4f6" vertical={false} />
              <XAxis dataKey="week" tick={{ fontSize: 10, fill: '#9ca3af' }} />
              <YAxis tick={{ fontSize: 10, fill: 'var(--text-secondary)' }} width={22} />
              <Tooltip />
              <Bar dataKey="planned" fill="var(--bg-tertiary)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="completed" fill="var(--accent)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}
