import { useState } from 'react';
import { Modal } from '../shared/Modal';
import { Button } from '../shared/Button';
import { Field, TextInput } from '../shared/Field';
import type { FoodItem } from '@/types';
import { useApp } from '@/context/AppContext';

interface ManualEntryProps {
  open: boolean;
  onClose: () => void;
  onCreated: (food: FoodItem) => void;
  initial?: { name?: string; barcode?: string };
}

export function ManualEntry({ open, onClose, onCreated, initial }: ManualEntryProps) {
  const { setNutrition } = useApp();
  const [name, setName] = useState(initial?.name ?? '');
  const [kcal, setKcal] = useState(0);
  const [protein, setProtein] = useState(0);
  const [carbs, setCarbs] = useState(0);
  const [fat, setFat] = useState(0);

  const save = () => {
    if (!name.trim()) return;
    const food: FoodItem = {
      id: crypto.randomUUID(),
      name: name.trim(),
      barcode: initial?.barcode,
      kcalPer100g: kcal,
      proteinPer100g: protein,
      carbsPer100g: carbs,
      fatPer100g: fat,
      createdAt: Date.now(),
    };
    setNutrition((prev) => ({ ...prev, foods: [...prev.foods, food] }));
    onCreated(food);
    onClose();
    setName('');
    setKcal(0);
    setProtein(0);
    setCarbs(0);
    setFat(0);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Add new food"
      footer={
        <div className="flex items-center justify-end gap-2">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={save} disabled={!name.trim()}>
            Save food
          </Button>
        </div>
      }
    >
      <p className="text-xs font-normal text-text-secondary mb-3">
        Enter values per 100g. The food is saved for one-tap re-add.
      </p>
      <div className="space-y-3">
        <Field label="Name">
          <TextInput
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Greek yoghurt 10%"
          />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Calories (kcal/100g)">
            <TextInput
              type="number"
              inputMode="numeric"
              value={kcal}
              onChange={(e) => setKcal(Number(e.target.value))}
            />
          </Field>
          <Field label="Protein (g/100g)">
            <TextInput
              type="number"
              inputMode="decimal"
              value={protein}
              onChange={(e) => setProtein(Number(e.target.value))}
            />
          </Field>
          <Field label="Carbs (g/100g)">
            <TextInput
              type="number"
              inputMode="decimal"
              value={carbs}
              onChange={(e) => setCarbs(Number(e.target.value))}
            />
          </Field>
          <Field label="Fat (g/100g)">
            <TextInput
              type="number"
              inputMode="decimal"
              value={fat}
              onChange={(e) => setFat(Number(e.target.value))}
            />
          </Field>
        </div>
      </div>
    </Modal>
  );
}
