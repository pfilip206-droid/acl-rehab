import { Banner } from '../shared/Banner';
import { useApp } from '@/context/AppContext';
import { SMART_NUDGE_THRESHOLDS } from '@/constants';

export function SmartNudges() {
  const { aggregates } = useApp();
  const {
    hasCheckInToday,
    proteinBehind,
    todayLoad,
    acwrValue,
    todayMacros,
    adjustedTargets,
  } = aggregates;

  const nudges: { tone: 'info' | 'warning' | 'danger'; title: string; msg: string }[] = [];

  if (!hasCheckInToday) {
    nudges.push({
      tone: 'info',
      title: 'Daily check-in',
      msg: "You haven't logged today's rehab check-in yet.",
    });
  }

  if (proteinBehind) {
    const gap = Math.max(
      0,
      Math.round(adjustedTargets.targets.protein - todayMacros.protein),
    );
    nudges.push({
      tone: 'warning',
      title: 'Protein behind target',
      msg: `${gap}g to go — add a high-protein snack.`,
    });
  }

  if (todayLoad > SMART_NUDGE_THRESHOLDS.highLoadDaily) {
    nudges.push({
      tone: 'warning',
      title: 'High load today',
      msg: 'Prioritise sleep and recovery tonight.',
    });
  }

  if (acwrValue !== null && acwrValue > SMART_NUDGE_THRESHOLDS.acwrWarning) {
    nudges.push({
      tone: 'danger',
      title: 'Acute load spike',
      msg: `ACWR ${acwrValue.toFixed(2)} — consider easing off.`,
    });
  }

  const shown = nudges.slice(0, 2);
  if (shown.length === 0) return null;

  return (
    <div className="space-y-2">
      {shown.map((n, i) => (
        <Banner key={i} tone={n.tone} title={n.title}>
          {n.msg}
        </Banner>
      ))}
    </div>
  );
}
