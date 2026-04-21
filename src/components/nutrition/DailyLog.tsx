import { Card, SectionHeader } from '../shared/Card';
import { EmptyState } from '../shared/EmptyState';
import { TrashIcon } from '../shared/Icons';
import { useApp } from '@/context/AppContext';
import type { FoodLogEntry, MealSection } from '@/types';
import { macrosForEntry } from '@/utils/calculations';
import { todayKey } from '@/utils/date';

const SECTIONS: { id: MealSection; label: string }[] = [
  { id: 'breakfast', label: 'Breakfast' },
  { id: 'lunch', label: 'Lunch' },
  { id: 'dinner', label: 'Dinner' },
  { id: 'snacks', label: 'Snacks' },
];

export function DailyLog() {
  const { nutrition, setNutrition } = useApp();
  const tKey = todayKey();
  const todayEntries = nutrition.log.filter((l) => l.date === tKey);

  const remove = (id: string) => {
    setNutrition((prev) => ({
      ...prev,
      log: prev.log.filter((l) => l.id !== id),
    }));
  };

  const entriesBySection = SECTIONS.map(({ id, label }) => ({
    id,
    label,
    entries: todayEntries.filter((e) => e.meal === id),
  }));

  return (
    <Card>
      <SectionHeader title="Today's log" />
      {todayEntries.length === 0 ? (
        <EmptyState
          title="Nothing logged today"
          description="Use the scan, search, or manual buttons to add food."
        />
      ) : (
        <div className="space-y-4">
          {entriesBySection.map(({ id, label, entries }) => (
            <div key={id}>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
                {label}
              </h4>
              {entries.length === 0 ? (
                <p className="text-xs text-gray-400 pl-1">—</p>
              ) : (
                <ul className="divide-y divide-gray-100">
                  {entries.map((entry) => (
                    <EntryRow
                      key={entry.id}
                      entry={entry}
                      foods={nutrition.foods}
                      onRemove={() => remove(entry.id)}
                    />
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}

function EntryRow({
  entry,
  foods,
  onRemove,
}: {
  entry: FoodLogEntry;
  foods: Parameters<typeof macrosForEntry>[1];
  onRemove: () => void;
}) {
  const food = foods.find((f) => f.id === entry.foodId);
  const m = macrosForEntry(entry, foods);
  return (
    <li className="py-2 flex items-center justify-between gap-2">
      <div className="min-w-0">
        <div className="text-sm font-medium text-gray-900 truncate">
          {food?.name ?? 'Unknown food'}
        </div>
        <div className="text-xs text-gray-500">
          {entry.portionGrams}g · {Math.round(m.calories)} kcal · P{' '}
          {m.protein.toFixed(1)}
        </div>
      </div>
      <button
        type="button"
        aria-label="Remove entry"
        onClick={onRemove}
        className="p-2 rounded-lg hover:bg-gray-100"
      >
        <TrashIcon className="h-4 w-4 stroke-gray-500" />
      </button>
    </li>
  );
}
