import { Card, SectionHeader } from '../shared/Card';
import { ProgressBar } from '../shared/ProgressBar';
import { useApp } from '@/context/AppContext';

export function ComplianceBar() {
  const { aggregates } = useApp();
  const { weeklyCompliance: wc, streak } = aggregates;
  return (
    <Card>
      <SectionHeader
        title="This week"
        subtitle={`${wc.activeDays}/7 days active • ${streak}d streak`}
      />
      <ProgressBar
        label="Planned sessions completed"
        rightLabel={`${wc.completed} / ${wc.planned} (${wc.percent}%)`}
        value={wc.completed}
        max={Math.max(wc.planned, 1)}
        color={wc.percent >= 80 ? 'green' : wc.percent >= 50 ? 'blue' : 'amber'}
      />
    </Card>
  );
}
