import { useMemo, useState } from 'react';
import { Card, SectionHeader } from '../shared/Card';
import { EmptyState } from '../shared/EmptyState';
import { useApp } from '@/context/AppContext';
import {
  SESSION_TYPES,
  SESSION_TYPE_LABELS,
} from '@/constants';
import type { SessionType, TrainingSession } from '@/types';
import { Select } from '../shared/Field';
import { SessionLogForm } from './SessionLogForm';

export function HistoryView() {
  const { training } = useApp();
  const [filter, setFilter] = useState<SessionType | 'all'>('all');
  const [editing, setEditing] = useState<TrainingSession | undefined>();
  const [open, setOpen] = useState(false);

  const sessions = useMemo(() => {
    const list = [...training.sessions].sort(
      (a, b) => b.timestamp - a.timestamp,
    );
    if (filter === 'all') return list;
    return list.filter((s) => s.type === filter);
  }, [training.sessions, filter]);

  return (
    <Card>
      <SectionHeader
        title="History"
        action={
          <Select
            value={filter}
            onChange={(e) => setFilter(e.target.value as SessionType | 'all')}
            className="w-auto"
          >
            <option value="all">All</option>
            {SESSION_TYPES.map((t) => (
              <option key={t} value={t}>
                {SESSION_TYPE_LABELS[t]}
              </option>
            ))}
          </Select>
        }
      />
      {sessions.length === 0 ? (
        <EmptyState
          title="No sessions yet"
          description="Log a session from the weekly plan and it will show up here."
        />
      ) : (
        <ul className="divide-y divide-separator">
          {sessions.map((s) => (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => {
                  setEditing(s);
                  setOpen(true);
                }}
                className="w-full text-left py-3 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-text-primary tracking-apple-tight">
                    {SESSION_TYPE_LABELS[s.type]}
                  </div>
                  <div className="text-xs font-normal text-text-secondary tabular-nums">
                    {s.date} · {s.duration} min · RPE {s.rpe}
                  </div>
                  {s.notes && (
                    <div className="text-xs font-normal text-text-secondary truncate mt-0.5 opacity-70">
                      {s.notes}
                    </div>
                  )}
                </div>
                <span
                  className={`text-[10px] px-2.5 py-1 rounded-full font-semibold tracking-apple-tight ${
                    s.status === 'completed'
                      ? 'bg-accent-light text-accent'
                      : s.status === 'skipped'
                      ? 'bg-bg-tertiary text-text-secondary'
                      : 'bg-bg-tertiary text-accent-orange'
                  }`}
                >
                  {s.status}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
      <SessionLogForm
        open={open}
        onClose={() => setOpen(false)}
        existing={editing}
      />
    </Card>
  );
}
