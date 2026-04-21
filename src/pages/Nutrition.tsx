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
    <div className="px-4 pt-5 pb-24 max-w-xl mx-auto space-y-4">
      <h1 className="text-xl font-semibold text-gray-900">Nutrition</h1>

      <div className="grid grid-cols-3 gap-2">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setScannerOpen(true)}
          className="flex-col h-16"
        >
          <BarcodeIcon className="h-5 w-5 stroke-gray-700" />
          <span className="text-xs">Scan</span>
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setSearchOpen(true)}
          className="flex-col h-16"
        >
          <SearchIcon className="h-5 w-5 stroke-gray-700" />
          <span className="text-xs">Search</span>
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
          <PencilIcon className="h-5 w-5 stroke-gray-700" />
          <span className="text-xs">Manual</span>
        </Button>
      </div>

      <MacroSummary />
      <DailyLog />
      <WeeklyAverages />

      <button
        type="button"
        onClick={() => setSearchOpen(true)}
        aria-label="Quick add"
        className="fixed bottom-20 right-4 h-12 w-12 rounded-full bg-blue-600 text-white shadow-lg flex items-center justify-center hover:bg-blue-700"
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
