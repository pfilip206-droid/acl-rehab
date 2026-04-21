import { Card, SectionHeader } from '../shared/Card';
import { CircularProgress } from '../shared/CircularProgress';
import { useApp } from '@/context/AppContext';

export function ComplianceBar() {
  const { aggregates } = useApp();
  const { weeklyCompliance: wc, streak } = aggregates;
  const color = wc.percent >= 80 ? 'green' : wc.percent >= 50 ? 'blue' : 'amber';
  return (
    <Card>
      <SectionHeader
        title="This week"
        subtitle={`${wc.activeDays}/7 days active • ${streak}d streak`}
      />
      <div className="flex items-center justify-center py-2">
        <CircularProgress
          value={wc.percent}
          size={96}
          color={color}
          label={`${wc.completed} / ${wc.planned} sessions`}
        />
      </div>
    </Card>
  );
}
