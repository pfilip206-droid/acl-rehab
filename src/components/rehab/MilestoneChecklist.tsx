import { Card, SectionHeader } from '../shared/Card';
import { useApp } from '@/context/AppContext';
import { CheckIcon } from '../shared/Icons';
import { useConfetti } from '@/hooks/useConfetti';

export function MilestoneChecklist() {
  const { profile, setProfile, aggregates } = useApp();
  const phase = aggregates.rehabPhase;
  const phaseMilestones = profile.milestones.filter((m) => m.phase === phase.id);
  const fireConfetti = useConfetti();

  const toggle = (id: string) => {
    const current = profile.milestones.find((m) => m.id === id);
    const wasDone = Boolean(current?.completedAt);
    setProfile((prev) => ({
      ...prev,
      milestones: prev.milestones.map((m) =>
        m.id === id
          ? { ...m, completedAt: m.completedAt ? undefined : Date.now() }
          : m,
      ),
    }));
    if (!wasDone) {
      fireConfetti();
    }
  };

  return (
    <Card>
      <SectionHeader
        title="Phase milestones"
        subtitle={phase.label}
      />
      <ul className="space-y-2">
        {phaseMilestones.map((m) => {
          const done = Boolean(m.completedAt);
          return (
            <li key={m.id}>
              <button
                type="button"
                onClick={() => toggle(m.id)}
                aria-pressed={done}
                className="w-full flex items-center gap-3 text-left px-3 py-2.5 rounded-xl hover:bg-bg-tertiary transition-colors"
              >
                <span
                  className={`h-6 w-6 rounded-full flex items-center justify-center transition-colors ${
                    done
                      ? 'bg-accent'
                      : 'bg-bg-tertiary border border-separator'
                  }`}
                >
                  {done && <CheckIcon className="h-4 w-4 stroke-white" />}
                </span>
                <span
                  className={`text-sm flex-1 tracking-apple-tight ${
                    done
                      ? 'line-through text-text-secondary'
                      : 'text-text-primary'
                  }`}
                >
                  {m.label}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
