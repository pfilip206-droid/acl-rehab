import { useMemo, useState } from 'react';
import { Card, SectionHeader } from '../shared/Card';
import { SessionCard } from '../shared/SessionCard';
import { Button } from '../shared/Button';
import { useApp } from '@/context/AppContext';
import { DAY_KEYS, DAY_SHORT } from '@/constants';
import type { DayKey, SessionType, TrainingSession } from '@/types';
import { addDays, dayKeyFromDate, startOfWeek, toDateKey } from '@/utils/date';
import { SessionLogForm } from './SessionLogForm';
import { PlusIcon } from '../shared/Icons';

export function WeeklyPlan() {
  const { profile, training } = useApp();
  const weekStart = useMemo(() => startOfWeek(new Date()), []);
  const todayDK = dayKeyFromDate(new Date());

  const [logOpen, setLogOpen] = useState(false);
  const [logType, setLogType] = useState<SessionType>('rehab');
  const [logDate, setLogDate] = useState<string>(toDateKey(new Date()));
  const [logPlanned, setLogPlanned] = useState(false);
  const [editing, setEditing] = useState<TrainingSession | undefined>();

  const sessionsForDate = (key: string) =>
    training.sessions.filter((s) => s.date === key);

  const openPlanned = (dk: DayKey, i: number, type: SessionType) => {
    const idx = DAY_KEYS.indexOf(dk);
    const date = toDateKey(addDays(weekStart, idx));
    const already = sessionsForDate(date).find((s) => s.type === type);
    if (already) {
      setEditing(already);
    } else {
      setEditing(undefined);
    }
    setLogType(type);
    setLogDate(date);
    setLogPlanned(true);
    setLogOpen(true);
  };

  const addAdhoc = () => {
    setEditing(undefined);
    setLogType('rehab');
    setLogDate(toDateKey(new Date()));
    setLogPlanned(false);
    setLogOpen(true);
  };

  return (
    <Card>
      <SectionHeader
        title="This week"
        action={
          <Button size="sm" variant="secondary" onClick={addAdhoc}>
            <PlusIcon className="h-4 w-4 stroke-text-primary" />
            Add
          </Button>
        }
      />
      <div className="space-y-3">
        {DAY_KEYS.map((dk, idx) => {
          const date = toDateKey(addDays(weekStart, idx));
          const planned = profile.weeklyTemplate[dk];
          const logged = sessionsForDate(date);
          const adhoc = logged.filter(
            (s) => !planned.includes(s.type),
          );
          const isToday = dk === todayDK;
          return (
            <div
              key={dk}
              className={`rounded-2xl p-3 ${
                isToday ? 'bg-accent-light' : 'bg-bg-tertiary/50'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="font-semibold text-text-primary text-sm tracking-apple-tight">
                  {DAY_SHORT[dk]}{' '}
                  <span className="text-xs font-normal text-text-secondary tabular-nums">
                    {new Date(date).getDate()}
                  </span>
                </div>
                {isToday && (
                  <span className="text-[10px] font-semibold uppercase tracking-apple-wide text-accent">
                    Today
                  </span>
                )}
              </div>
              {planned.length === 0 && adhoc.length === 0 && (
                <p className="text-xs font-normal text-text-secondary">Rest day</p>
              )}
              <div className="space-y-2">
                {planned.map((t, i) => {
                  const logEntry = logged.find((s) => s.type === t);
                  return (
                    <SessionCard
                      key={`${t}-${i}`}
                      type={t}
                      status={logEntry?.status ?? 'planned'}
                      durationLabel={
                        logEntry
                          ? `${logEntry.duration} min · RPE ${logEntry.rpe}`
                          : 'Planned'
                      }
                      onClick={() => openPlanned(dk, i, t)}
                    />
                  );
                })}
                {adhoc.map((s) => (
                  <SessionCard
                    key={s.id}
                    type={s.type}
                    status={s.status}
                    durationLabel={`${s.duration} min · RPE ${s.rpe}`}
                    onClick={() => {
                      setEditing(s);
                      setLogType(s.type);
                      setLogDate(s.date);
                      setLogPlanned(false);
                      setLogOpen(true);
                    }}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <SessionLogForm
        open={logOpen}
        onClose={() => setLogOpen(false)}
        defaultType={logType}
        defaultDate={logDate}
        planned={logPlanned}
        existing={editing}
      />
    </Card>
  );
}
