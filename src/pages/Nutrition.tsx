import { useEffect, useRef, useState } from 'react';
import { useApp } from '@/context/AppContext';
import { useConfetti } from '@/hooks/useConfetti';
import { MacroSummary } from '../components/nutrition/MacroSummary';
import { DailyLog } from '../components/nutrition/DailyLog';
import { WeeklyAverages } from '../components/nutrition/WeeklyAverages';
import { BarcodeScanner } from '../components/nutrition/BarcodeScanner';
import { ManualEntry } from '../components/nutrition/ManualEntry';
import { FoodSearch } from '../components/nutrition/FoodSearch';
import { PortionPrompt } from '../components/nutrition/PortionPrompt';
import { Button } from '../components/shared/Button';
import { BarcodeIcon, PencilIcon, PlusIcon, SearchIcon } from '../components/shared/Icons';
import type { FoodItem } from '@/types';

export function Nutrition() {
  const [scannerOpen, setScannerOpen] = useState(false);
  const [manualOpen, setManualOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [portionFood, setPortionFood] = useState<FoodItem | null>(null);
  const [manualInitial, setManualInitial] = useState<{ name?: string }>({});

  const { aggregates } = useApp();
  const fireConfetti = useConfetti();
  const proteinTarget = aggregates.adjustedTargets.targets.protein;
  const proteinReached =
    proteinTarget > 0 && aggregates.todayMacros.protein >= proteinTarget;
  const wasReachedRef = useRef(proteinReached);
  useEffect(() => {
    if (proteinReached && !wasReachedRef.current) {
      fireConfetti({ origin: { y: 0.3 } });
    }
    wasReachedRef.current = proteinReached;
  }, [proteinReached, fireConfetti]);

  const promptPortion = (food: FoodItem) => {
    setPortionFood(food);
    setScannerOpen(false);
    setSearchOpen(false);
  };

  return (
    <div className="px-4 pt-5 pb-28 max-w-xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold text-text-primary tracking-apple-tight">
        Nutrition
      </h1>

      <div className="grid grid-cols-3 gap-2">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setScannerOpen(true)}
          className="flex-col h-16"
        >
          <BarcodeIcon className="h-5 w-5 stroke-text-primary" />
          <span className="text-xs font-semibold">Scan</span>
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setSearchOpen(true)}
          className="flex-col h-16"
        >
          <SearchIcon className="h-5 w-5 stroke-text-primary" />
          <span className="text-xs font-semibold">Search</span>
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => {
            setManualInitial({});
            setManualOpen(true);
          }}
          className="flex-col h-16"
        >
          <PencilIcon className="h-5 w-5 stroke-text-primary" />
          <span className="text-xs font-semibold">Manual</span>
        </Button>
      </div>

      <MacroSummary />
      <DailyLog />
      <WeeklyAverages />

      <button
        type="button"
        onClick={() => setSearchOpen(true)}
        aria-label="Quick add"
        className="fixed bottom-24 right-4 h-14 w-14 rounded-full bg-accent text-white flex items-center justify-center hover:brightness-95 active:brightness-90 transition-[filter]"
      >
        <PlusIcon className="h-6 w-6 stroke-white" />
      </button>

      <BarcodeScanner
        open={scannerOpen}
        onClose={() => setScannerOpen(false)}
        onResolved={promptPortion}
      />
      <ManualEntry
        open={manualOpen}
        onClose={() => setManualOpen(false)}
        onCreated={promptPortion}
        initial={manualInitial}
      />
      <FoodSearch
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelect={promptPortion}
        onManualNew={(name) => {
          setManualInitial({ name });
          setSearchOpen(false);
          setManualOpen(true);
        }}
      />
      <PortionPrompt
        open={Boolean(portionFood)}
        food={portionFood}
        onClose={() => setPortionFood(null)}
      />
    </div>
  );
}
