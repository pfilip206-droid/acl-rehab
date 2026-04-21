import { HomeIcon, LegIcon, DumbbellIcon, SaladIcon } from './Icons';

export type Tab = 'dashboard' | 'rehab' | 'training' | 'nutrition';

interface BottomNavProps {
  active: Tab;
  onChange: (tab: Tab) => void;
}

const tabs: { id: Tab; label: string; icon: (props: { className?: string }) => JSX.Element }[] = [
  { id: 'dashboard', label: 'Home', icon: HomeIcon },
  { id: 'rehab', label: 'Rehab', icon: LegIcon },
  { id: 'training', label: 'Training', icon: DumbbellIcon },
  { id: 'nutrition', label: 'Nutrition', icon: SaladIcon },
];

export function BottomNav({ active, onChange }: BottomNavProps) {
  return (
    <nav
      aria-label="Primary"
      className="fixed bottom-0 inset-x-0 z-40 border-t border-separator bg-bg-secondary/80 backdrop-blur-xl"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <ul className="mx-auto max-w-xl grid grid-cols-4">
        {tabs.map(({ id, label, icon: Icon }) => {
          const isActive = active === id;
          return (
            <li key={id}>
              <button
                type="button"
                onClick={() => onChange(id)}
                aria-current={isActive ? 'page' : undefined}
                aria-label={label}
                className={`w-full flex flex-col items-center gap-1 py-2.5 text-xs transition-colors ${
                  isActive
                    ? 'text-accent font-semibold'
                    : 'text-text-secondary font-normal'
                }`}
              >
                <Icon
                  className={`h-6 w-6 ${
                    isActive ? 'stroke-accent' : 'stroke-text-secondary'
                  }`}
                />
                <span>{label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
