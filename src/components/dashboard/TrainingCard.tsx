import { Card, SectionHeader } from '../shared/Card';
import { CircularProgress } from '../shared/CircularProgress';
import { useApp } from '@/context/AppContext';
import { SESSION_TYPE_LABELS } from '@/constants';
import { toDateKey, addDays } from '@/utils/date';
import { dailyLoad } from '@/utils/calculations';

interface TrainingCardProps {
  onOpen: () => void;
}

export function TrainingCard({ onOpen }: TrainingCardProps) {
  const { aggregates, profile, training } = useApp();
  const {
    plannedToday,
    plannedSessionsToday,
    completedSessionsToday,
    todayLoad,
  } = aggregates;
  const plannedList = profile.weeklyTemplate[plannedToday] ?? [];

  let sum = 0;
  for (let i = 1; i <= 7; i += 1) {
    const d = addDays(new Date(), -i);
    sum += dailyLoad(training.sessions, toDateKey(d));
  }
  const avg7 = Math.round(sum / 7);
  const maxBar = Math.max(todayLoad, avg7, 100);
  const todayPct = (todayLoad / maxBar) * 100;
  const avgPct = (avg7 / maxBar) * 100;

  return (
    <Card className="cursor-pointer" onClick={onOpen}>
      <SectionHeader
        title="Today's training"
        subtitle={`${completedSessionsToday} / ${plannedSessionsToday} done`}
      />
      {plannedList.length === 0 ? (
        <p className="text-sm font-normal text-text-secondary">
          Rest day — no sessions planned.
        </p>
      ) : (
        <div className="flex flex-wrap gap-1.5 mb-3">
          {plannedList.map((t, i) => (
            <span
              key={`${t}-${i}`}
              className="text-[11px] px-2.5 py-1 rounded-full bg-bg-tertiary text-text-primary font-semibold tracking-apple-tight"
            >
              {SESSION_TYPE_LABELS[t]}
            </span>
          ))}
        </div>
      )}
      <div className="grid grid-cols-2 gap-3 justify-items-center">
        <CircularProgress
          value={todayPct}
          size={72}
          color="green"
          label={`Today · ${Math.round(todayLoad)}`}
        />
        <CircularProgress
          value={avgPct}
          size={72}
          color="gray"
          label={`7-day avg · ${avg7}`}
        />
      </div>
    </Card>
  );
}
