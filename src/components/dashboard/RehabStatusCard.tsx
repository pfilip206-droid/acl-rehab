import { Card, SectionHeader } from '../shared/Card';
import { CircularProgress } from '../shared/CircularProgress';
import { PhaseIllustration } from '../shared/Illustrations';
import { useApp } from '@/context/AppContext';
import { TOTAL_REHAB_WEEKS } from '@/constants';

interface RehabStatusCardProps {
  onOpen: () => void;
}

export function RehabStatusCard({ onOpen }: RehabStatusCardProps) {
  const { aggregates } = useApp();
  const { rehabWeek, rehabPhase, hasCheckInToday } = aggregates;
  const percent = (rehabWeek / TOTAL_REHAB_WEEKS) * 100;

  return (
    <Card className="cursor-pointer" onClick={onOpen}>
      <SectionHeader
        title="Rehab progress"
        subtitle={rehabPhase.label}
        action={
          <span className="text-xs font-normal text-text-secondary">
            Week{' '}
            <span className="font-extrabold text-text-primary tabular-nums">
              {rehabWeek}
            </span>{' '}
            / {TOTAL_REHAB_WEEKS}
          </span>
        }
      />
      <div className="flex items-center justify-center gap-4 py-2">
        <PhaseIllustration phaseId={rehabPhase.id} className="h-20 w-20 shrink-0" />
        <CircularProgress
          value={percent}
          size={96}
          color="green"
          label={`Week ${rehabWeek}/${TOTAL_REHAB_WEEKS}`}
        />
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span className="text-xs font-normal text-text-secondary">Today's check-in</span>
        <span
          className={`text-xs font-semibold ${
            hasCheckInToday ? 'text-accent' : 'text-accent-orange'
          }`}
        >
          {hasCheckInToday ? 'Completed' : 'Pending'}
        </span>
      </div>
    </Card>
  );
}
