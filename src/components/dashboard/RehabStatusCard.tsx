import { Card, SectionHeader } from '../shared/Card';
import { ProgressBar } from '../shared/ProgressBar';
import { useApp } from '@/context/AppContext';
import { TOTAL_REHAB_WEEKS } from '@/constants';

interface RehabStatusCardProps {
  onOpen: () => void;
}

export function RehabStatusCard({ onOpen }: RehabStatusCardProps) {
  const { aggregates } = useApp();
  const { rehabWeek, rehabPhase, hasCheckInToday } = aggregates;

  return (
    <Card className="cursor-pointer" onClick={onOpen}>
      <SectionHeader
        title="Rehab progress"
        subtitle={rehabPhase.label}
        action={
          <span className="text-xs text-gray-500">
            Week <span className="font-semibold text-gray-900">{rehabWeek}</span>{' '}
            / {TOTAL_REHAB_WEEKS}
          </span>
        }
      />
      <ProgressBar
        value={rehabWeek}
        max={TOTAL_REHAB_WEEKS}
        color="blue"
        height="sm"
      />
      <div className="mt-3 flex items-center justify-between">
        <span className="text-xs text-gray-500">Today's check-in</span>
        <span
          className={`text-xs font-medium ${
            hasCheckInToday ? 'text-green-600' : 'text-amber-600'
          }`}
        >
          {hasCheckInToday ? 'Completed' : 'Pending'}
        </span>
      </div>
    </Card>
  );
}
