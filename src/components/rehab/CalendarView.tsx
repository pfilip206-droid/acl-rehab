import { useMemo, useState } from 'react';
import { Card, SectionHeader } from '../shared/Card';
import { useApp } from '@/context/AppContext';
import { ChevronLeftIcon, ChevronRightIcon } from '../shared/Icons';
import { toDateKey } from '@/utils/date';

function monthLabel(d: Date): string {
  return d.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
}

export function CalendarView() {
  const { rehab } = useApp();
  const [cursor, setCursor] = useState(() => {
    const d = new Date();
    d.setDate(1);
    return d;
  });
  const [selected, setSelected] = useState<string | null>(null);

  const cells = useMemo(() => {
    const year = cursor.getFullYear();
    const month = cursor.getMonth();
    const first = new Date(year, month, 1);
    const leading = (first.getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const list: { key: string; date: Date; inMonth: boolean }[] = [];
    for (let i = 0; i < leading; i += 1) {
      const d = new Date(year, month, 1 - (leading - i));
      list.push({ key: toDateKey(d), date: d, inMonth: false });
    }
    for (let d = 1; d <= daysInMonth; d += 1) {
      const date = new Date(year, month, d);
      list.push({ key: toDateKey(date), date, inMonth: true });
    }
    while (list.length % 7 !== 0) {
      const last = list[list.length - 1]!.date;
      const next = new Date(last);
      next.setDate(last.getDate() + 1);
      list.push({ key: toDateKey(next), date: next, inMonth: false });
    }
    return list;
  }, [cursor]);

  const byKey = useMemo(() => {
    const map = new Map<string, (typeof rehab.checkIns)[number]>();
    for (const c of rehab.checkIns) map.set(c.date, c);
    return map;
  }, [rehab.checkIns]);

  const todayKeyStr = toDateKey(new Date());
  const selectedCheckIn = selected ? byKey.get(selected) : undefined;

  return (
    <Card>
      <SectionHeader
        title={monthLabel(cursor)}
        action={
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="Previous month"
              onClick={() =>
                setCursor((d) => new Date(d.getFullYear(), d.getMonth() - 1, 1))
              }
              className="p-1.5 rounded-full hover:bg-bg-tertiary"
            >
              <ChevronLeftIcon className="h-5 w-5 stroke-text-secondary" />
            </button>
            <button
              type="button"
              aria-label="Next month"
              onClick={() =>
                setCursor((d) => new Date(d.getFullYear(), d.getMonth() + 1, 1))
              }
              className="p-1.5 rounded-full hover:bg-bg-tertiary"
            >
              <ChevronRightIcon className="h-5 w-5 stroke-text-secondary" />
            </button>
          </div>
        }
      />
      <div className="grid grid-cols-7 gap-1 text-[10px] font-semibold uppercase tracking-apple-wide text-text-secondary mb-1">
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((l, i) => (
          <div key={i} className="text-center py-1">
            {l}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {cells.map(({ key, date, inMonth }) => {
          const c = byKey.get(key);
          const dotColor = !c
            ? 'bg-transparent'
            : c.swelling === 'significant' || c.pain >= 7
            ? 'bg-destructive'
            : c.pain >= 4
            ? 'bg-accent-orange'
            : 'bg-accent';
          const isToday = key === todayKeyStr;
          const isSelected = key === selected;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setSelected(key)}
              className={`aspect-square rounded-xl text-xs font-semibold tabular-nums flex flex-col items-center justify-center gap-0.5 transition-colors ${
                isSelected
                  ? 'bg-accent text-white'
                  : isToday
                  ? 'bg-bg-tertiary text-text-primary'
                  : inMonth
                  ? 'text-text-primary hover:bg-bg-tertiary'
                  : 'text-text-secondary opacity-40'
              }`}
            >
              <span>{date.getDate()}</span>
              <span
                className={`h-1.5 w-1.5 rounded-full ${dotColor}`}
                aria-hidden
              />
            </button>
          );
        })}
      </div>
      {selected && (
        <div className="mt-3 p-3 rounded-xl bg-bg-tertiary text-sm">
          {selectedCheckIn ? (
            <div className="space-y-1">
              <div className="font-semibold text-text-primary tracking-apple-tight">
                {selected}
              </div>
              <div className="text-text-secondary">
                Pain {selectedCheckIn.pain}/10 · ROM {selectedCheckIn.rom}° ·{' '}
                {selectedCheckIn.swelling} swelling · {selectedCheckIn.stability}
              </div>
              {selectedCheckIn.notes && (
                <p className="text-text-secondary text-xs">{selectedCheckIn.notes}</p>
              )}
            </div>
          ) : (
            <div className="text-text-secondary">
              No check-in logged for {selected}.
            </div>
          )}
        </div>
      )}
    </Card>
  );
}
