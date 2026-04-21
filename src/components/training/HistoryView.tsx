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
        <ul className="divide-y divide-gray-100">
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
                  <div className="text-sm font-medium text-gray-900">
                    {SESSION_TYPE_LABELS[s.type]}
                  </div>
                  <div className="text-xs text-gray-500">
                    {s.date} · {s.duration} min · RPE {s.rpe}
                  </div>
                  {s.notes && (
                    <div className="text-xs text-gray-400 truncate mt-0.5">
                      {s.notes}
                    </div>
                  )}
                </div>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                    s.status === 'completed'
                      ? 'bg-green-100 text-green-700'
                      : s.status === 'skipped'
                      ? 'bg-gray-100 text-gray-500'
                      : 'bg-amber-100 text-amber-700'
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
