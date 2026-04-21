import { useState } from 'react';
import { Modal } from '../shared/Modal';
import { Button } from '../shared/Button';
import { Field, Select, TextInput } from '../shared/Field';
import type { FoodItem, MealSection } from '@/types';
import { useApp } from '@/context/AppContext';
import { todayKey } from '@/utils/date';

interface PortionPromptProps {
  open: boolean;
  food: FoodItem | null;
  defaultMeal?: MealSection;
  onClose: () => void;
}

const DEFAULT_MEAL_BY_HOUR = (h: number): MealSection => {
  if (h < 11) return 'breakfast';
  if (h < 15) return 'lunch';
  if (h < 20) return 'dinner';
  return 'snacks';
};

export function PortionPrompt({
  open,
  food,
  defaultMeal,
  onClose,
}: PortionPromptProps) {
  const { setNutrition } = useApp();
  const [grams, setGrams] = useState(100);
  const [meal, setMeal] = useState<MealSection>(
    defaultMeal ?? DEFAULT_MEAL_BY_HOUR(new Date().getHours()),
  );

  if (!food) return null;
  const factor = grams / 100;
  const preview = {
    kcal: food.kcalPer100g * factor,
    protein: food.proteinPer100g * factor,
    carbs: food.carbsPer100g * factor,
    fat: food.fatPer100g * factor,
  };

  const confirm = () => {
    setNutrition((prev) => ({
      ...prev,
      log: [
        ...prev.log,
        {
          id: crypto.randomUUID(),
          foodId: food.id,
          date: todayKey(),
          timestamp: Date.now(),
          meal,
          portionGrams: grams,
        },
      ],
    }));
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Add portion"
      footer={
        <div className="flex items-center justify-end gap-2">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={confirm}>Add</Button>
        </div>
      }
    >
      <div className="space-y-3">
        <div>
          <div className="text-sm font-semibold text-text-primary tracking-apple-tight">
            {food.name}
          </div>
          <div className="text-xs font-normal text-text-secondary tabular-nums">
            Per 100g: {Math.round(food.kcalPer100g)} kcal · P{' '}
            {food.proteinPer100g.toFixed(1)} · C{' '}
            {food.carbsPer100g.toFixed(1)} · F {food.fatPer100g.toFixed(1)}
          </div>
        </div>
        <Field label="Portion (g)">
          <TextInput
            type="number"
            inputMode="numeric"
            min={0}
            value={grams}
            onChange={(e) => setGrams(Number(e.target.value))}
          />
        </Field>
        <Field label="Meal">
          <Select value={meal} onChange={(e) => setMeal(e.target.value as MealSection)}>
            <option value="breakfast">Breakfast</option>
            <option value="lunch">Lunch</option>
            <option value="dinner">Dinner</option>
            <option value="snacks">Snacks</option>
          </Select>
        </Field>
        <div className="rounded-2xl bg-bg-tertiary p-3 text-xs grid grid-cols-4 gap-2 text-center">
          <div>
            <div className="font-extrabold tabular-nums text-text-primary">
              {Math.round(preview.kcal)}
            </div>
            <div className="text-[10px] uppercase tracking-apple-wide font-semibold text-text-secondary mt-0.5">
              kcal
            </div>
          </div>
          <div>
            <div className="font-extrabold tabular-nums text-accent">
              {preview.protein.toFixed(1)}
            </div>
            <div className="text-[10px] uppercase tracking-apple-wide font-semibold text-text-secondary mt-0.5">
              P
            </div>
          </div>
          <div>
            <div className="font-extrabold tabular-nums text-accent-teal">
              {preview.carbs.toFixed(1)}
            </div>
            <div className="text-[10px] uppercase tracking-apple-wide font-semibold text-text-secondary mt-0.5">
              C
            </div>
          </div>
          <div>
            <div className="font-extrabold tabular-nums text-accent-orange">
              {preview.fat.toFixed(1)}
            </div>
            <div className="text-[10px] uppercase tracking-apple-wide font-semibold text-text-secondary mt-0.5">
              F
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}
