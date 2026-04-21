import { Card, SectionHeader } from '../shared/Card';
import { CircularProgress } from '../shared/CircularProgress';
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
          <span className="text-xs text-gray-500">
            Week <span className="font-semibold text-gray-900">{rehabWeek}</span>{' '}
            / {TOTAL_REHAB_WEEKS}
          </span>
        }
      />
      <div className="flex items-center justify-center py-2">
        <CircularProgress
          value={percent}
          size={96}
          color="blue"
          label={`Week ${rehabWeek}/${TOTAL_REHAB_WEEKS}`}
        />
      </div>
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
