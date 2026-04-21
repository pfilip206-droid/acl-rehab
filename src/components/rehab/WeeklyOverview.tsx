import { useMemo } from 'react';
import { Card, SectionHeader } from '../shared/Card';
import { CircularProgress } from '../shared/CircularProgress';
import { useApp } from '@/context/AppContext';
import { REHAB_PHASES, TOTAL_REHAB_WEEKS } from '@/constants';
import { addDays, startOfWeek, toDateKey } from '@/utils/date';

export function WeeklyOverview() {
  const { aggregates, rehab, training, profile } = useApp();
  const { rehabWeek, rehabPhase } = aggregates;

  const stats = useMemo(() => {
    const ws = startOfWeek(new Date());
    const start = toDateKey(ws);
    const end = toDateKey(addDays(ws, 6));
    const inWeek = rehab.checkIns.filter((c) => c.date >= start && c.date <= end);
    const avgPain =
      inWeek.length === 0
        ? null
        : inWeek.reduce((s, c) => s + c.pain, 0) / inWeek.length;
    const avgRom =
      inWeek.length === 0
        ? null
        : inWeek.reduce((s, c) => s + c.rom, 0) / inWeek.length;
    const completed = training.sessions.filter(
      (s) => s.date >= start && s.date <= end && s.status === 'completed',
    ).length;
    const planned = Object.values(profile.weeklyTemplate).reduce(
      (a, b) => a + b.length,
      0,
    );
    return { avgPain, avgRom, completed, planned };
  }, [rehab.checkIns, training.sessions, profile.weeklyTemplate]);

  return (
    <Card>
      <SectionHeader
        title={`Week ${rehabWeek} of ${TOTAL_REHAB_WEEKS}`}
        subtitle={rehabPhase.label}
      />
      <div className="mb-4 flex justify-center">
        <CircularProgress
          value={(rehabWeek / TOTAL_REHAB_WEEKS) * 100}
          size={96}
          color="blue"
          label={`Week ${rehabWeek}/${TOTAL_REHAB_WEEKS}`}
        />
      </div>
      <div className="grid grid-cols-3 gap-3 text-center">
        <Stat
          label="Avg pain"
          value={stats.avgPain === null ? '—' : stats.avgPain.toFixed(1)}
          suffix="/10"
        />
        <Stat
          label="Avg ROM"
          value={stats.avgRom === null ? '—' : Math.round(stats.avgRom).toString()}
          suffix="°"
        />
        <Stat
          label="Sessions"
          value={`${stats.completed}/${stats.planned}`}
        />
      </div>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {REHAB_PHASES.map((p) => {
          const active = p.id === rehabPhase.id;
          return (
            <span
              key={p.id}
              className={`text-[10px] px-2 py-1 rounded-md font-medium ${
                active
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-600'
              }`}
            >
              W{p.startWeek}-{p.endWeek}
            </span>
          );
        })}
      </div>
    </Card>
  );
}

function Stat({ label, value, suffix }: { label: string; value: string; suffix?: string }) {
  return (
    <div>
      <div className="text-lg font-semibold text-gray-900 tabular-nums">
        {value}
        {suffix && <span className="text-xs text-gray-500 ml-0.5">{suffix}</span>}
      </div>
      <div className="text-[10px] uppercase tracking-wider text-gray-500">
        {label}
      </div>
    </div>
  );
}
