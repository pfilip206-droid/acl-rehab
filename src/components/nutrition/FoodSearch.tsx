import { useMemo, useState } from 'react';
import { Modal } from '../shared/Modal';
import { Button } from '../shared/Button';
import { TextInput } from '../shared/Field';
import { SearchIcon } from '../shared/Icons';
import type { FoodItem } from '@/types';
import { useApp } from '@/context/AppContext';
import { EmptyState } from '../shared/EmptyState';

interface FoodSearchProps {
  open: boolean;
  onClose: () => void;
  onSelect: (food: FoodItem) => void;
  onManualNew: (query: string) => void;
}

export function FoodSearch({
  open,
  onClose,
  onSelect,
  onManualNew,
}: FoodSearchProps) {
  const { nutrition } = useApp();
  const [q, setQ] = useState('');

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    const list = [...nutrition.foods].sort((a, b) => b.createdAt - a.createdAt);
    if (!term) return list;
    return list.filter((f) => f.name.toLowerCase().includes(term));
  }, [nutrition.foods, q]);

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Search foods"
    >
      <div className="space-y-3">
        <div className="relative">
          <SearchIcon className="h-4 w-4 stroke-text-secondary absolute top-1/2 -translate-y-1/2 left-3" />
          <TextInput
            className="pl-9"
            placeholder="Search your foods"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            autoFocus
          />
        </div>
        {results.length === 0 ? (
          <EmptyState
            title="No foods yet"
            description="Scan a barcode or create one manually to start your library."
            action={
              <Button size="sm" onClick={() => onManualNew(q)}>
                Add &ldquo;{q || 'new food'}&rdquo; manually
              </Button>
            }
          />
        ) : (
          <ul className="divide-y divide-separator">
            {results.map((f) => (
              <li key={f.id}>
                <button
                  type="button"
                  onClick={() => onSelect(f)}
                  className="w-full text-left py-2.5"
                >
                  <div className="text-sm font-semibold text-text-primary truncate tracking-apple-tight">
                    {f.name}
                  </div>
                  <div className="text-xs font-normal text-text-secondary tabular-nums">
                    {Math.round(f.kcalPer100g)} kcal · P{' '}
                    {f.proteinPer100g.toFixed(1)} · C{' '}
                    {f.carbsPer100g.toFixed(1)} · F {f.fatPer100g.toFixed(1)}
                  </div>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Modal>
  );
}
