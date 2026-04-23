import type { SessionType, SessionStatus } from '@/types';
import { SESSION_TYPE_LABELS } from '@/constants';
import { CheckIcon } from './Icons';
import { ACTIVITY_ILLUSTRATIONS } from './Illustrations';

interface SessionCardProps {
  type: SessionType;
  status?: SessionStatus | 'planned';
  durationLabel?: string;
  onClick?: () => void;
}

const STATUS_STYLES: Record<string, string> = {
  completed: 'bg-bg-secondary',
  skipped: 'bg-bg-secondary opacity-60',
  modified: 'bg-bg-secondary',
  planned: 'bg-bg-secondary',
};

export function SessionCard({
  type,
  status = 'planned',
  durationLabel,
  onClick,
}: SessionCardProps) {
  const Illustration = ACTIVITY_ILLUSTRATIONS[type];
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full flex items-center gap-3 p-3 rounded-2xl border border-separator text-left transition-colors hover:bg-bg-tertiary ${STATUS_STYLES[status]}`}
    >
      <Illustration className="h-11 w-11 shrink-0 rounded-xl" />
      <div className="flex-1 min-w-0">
        <div className="text-sm font-semibold text-text-primary truncate tracking-apple-tight">
          {SESSION_TYPE_LABELS[type]}
        </div>
        <div className="text-xs font-normal text-text-secondary capitalize">
          {durationLabel ?? status}
        </div>
      </div>
      {status === 'completed' && (
        <CheckIcon className="h-5 w-5 stroke-accent" />
      )}
    </button>
  );
}
