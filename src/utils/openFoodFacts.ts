import { OPEN_FOOD_FACTS_BASE } from '@/constants';
import type { FoodItem } from '@/types';

interface OFFProduct {
  product_name?: string;
  brands?: string;
  nutriments?: {
    'energy-kcal_100g'?: number;
    proteins_100g?: number;
    carbohydrates_100g?: number;
    fat_100g?: number;
  };
}

interface OFFResponse {
  status: 0 | 1;
  product?: OFFProduct;
}

export async function fetchFoodByBarcode(
  barcode: string,
): Promise<FoodItem | null> {
  const url = `${OPEN_FOOD_FACTS_BASE}/${encodeURIComponent(barcode)}.json`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Lookup failed (${res.status})`);
  const data = (await res.json()) as OFFResponse;
  if (data.status !== 1 || !data.product) return null;
  const n = data.product.nutriments ?? {};
  const name =
    [data.product.brands, data.product.product_name]
      .filter(Boolean)
      .join(' — ') || `Product ${barcode}`;
  return {
    id: crypto.randomUUID(),
    barcode,
    name,
    kcalPer100g: n['energy-kcal_100g'] ?? 0,
    proteinPer100g: n.proteins_100g ?? 0,
    carbsPer100g: n.carbohydrates_100g ?? 0,
    fatPer100g: n.fat_100g ?? 0,
    createdAt: Date.now(),
  };
}
