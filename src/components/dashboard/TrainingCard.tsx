import { Card, SectionHeader } from '../shared/Card';
import { ProgressBar } from '../shared/ProgressBar';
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

  // 7-day avg load
  let sum = 0;
  for (let i = 1; i <= 7; i += 1) {
    const d = addDays(new Date(), -i);
    sum += dailyLoad(training.sessions, toDateKey(d));
  }
  const avg7 = Math.round(sum / 7);
  const maxBar = Math.max(todayLoad, avg7, 100);

  return (
    <Card className="cursor-pointer" onClick={onOpen}>
      <SectionHeader
        title="Today's training"
        subtitle={`${completedSessionsToday} / ${plannedSessionsToday} done`}
      />
      {plannedList.length === 0 ? (
        <p className="text-sm text-gray-500">Rest day — no sessions planned.</p>
      ) : (
        <div className="flex flex-wrap gap-1.5 mb-3">
          {plannedList.map((t, i) => (
            <span
              key={`${t}-${i}`}
              className="text-[11px] px-2 py-1 rounded-md bg-blue-50 text-blue-700 font-medium"
            >
              {SESSION_TYPE_LABELS[t]}
            </span>
          ))}
        </div>
      )}
      <div className="space-y-2">
        <ProgressBar
          label="Today's load"
          rightLabel={`${Math.round(todayLoad)}`}
          value={todayLoad}
          max={maxBar}
          color="blue"
          height="sm"
        />
        <ProgressBar
          label="7-day avg"
          rightLabel={`${avg7}`}
          value={avg7}
          max={maxBar}
          color="gray"
          height="sm"
        />
      </div>
    </Card>
  );
}
