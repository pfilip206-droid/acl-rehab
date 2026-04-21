import { useCallback, useState } from 'react';
import { Modal } from '../shared/Modal';
import { Button } from '../shared/Button';
import { Banner } from '../shared/Banner';
import { useBarcode } from '@/hooks/useBarcode';
import { fetchFoodByBarcode } from '@/utils/openFoodFacts';
import { useApp } from '@/context/AppContext';
import type { FoodItem } from '@/types';

interface BarcodeScannerProps {
  open: boolean;
  onClose: () => void;
  onResolved: (food: FoodItem) => void;
}

export function BarcodeScanner({ open, onClose, onResolved }: BarcodeScannerProps) {
  const { nutrition, setNutrition } = useApp();
  const [status, setStatus] = useState<'idle' | 'looking' | 'not_found' | 'error'>('idle');
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [lastCode, setLastCode] = useState<string | null>(null);

  const handleDetected = useCallback(
    async (code: string) => {
      if (code === lastCode) return;
      setLastCode(code);
      setStatus('looking');
      setLookupError(null);
      const cached = nutrition.foods.find((f) => f.barcode === code);
      if (cached) {
        onResolved(cached);
        return;
      }
      try {
        const found = await fetchFoodByBarcode(code);
        if (!found) {
          setStatus('not_found');
          return;
        }
        setNutrition((prev) => ({
          ...prev,
          foods: [...prev.foods.filter((f) => f.barcode !== code), found],
        }));
        onResolved(found);
      } catch (err) {
        setStatus('error');
        setLookupError(err instanceof Error ? err.message : 'Lookup failed');
      }
    },
    [lastCode, nutrition.foods, onResolved, setNutrition],
  );

  const { videoRef, active, error, start, stop } = useBarcode({
    onDetected: handleDetected,
  });

  const handleClose = () => {
    stop();
    setStatus('idle');
    setLookupError(null);
    setLastCode(null);
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title="Scan barcode"
      footer={
        <div className="flex items-center justify-end gap-2">
          {!active ? (
            <Button onClick={start}>Start camera</Button>
          ) : (
            <Button variant="secondary" onClick={stop}>
              Stop
            </Button>
          )}
        </div>
      }
    >
      <div className="space-y-3">
        <div className="aspect-video bg-black rounded-2xl overflow-hidden">
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            playsInline
            muted
          />
        </div>
        {error && (
          <Banner tone="danger" title="Camera error">
            {error}
          </Banner>
        )}
        {status === 'looking' && (
          <Banner tone="info">Looking up product…</Banner>
        )}
        {status === 'not_found' && (
          <Banner tone="warning" title="Not in database">
            Use manual entry to save this product.
          </Banner>
        )}
        {status === 'error' && (
          <Banner tone="danger" title="Lookup failed">
            {lookupError ?? 'Try again or use manual entry.'}
          </Banner>
        )}
        <p className="text-xs font-normal text-text-secondary">
          Hold the product's barcode inside the frame. Results are cached so
          re-scans work offline.
        </p>
      </div>
    </Modal>
  );
}
