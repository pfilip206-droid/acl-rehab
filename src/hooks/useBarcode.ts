import { useCallback, useEffect, useRef, useState } from 'react';
import { BrowserMultiFormatReader } from '@zxing/browser';
import type { Result } from '@zxing/library';

interface UseBarcodeOptions {
  onDetected: (code: string) => void;
}

interface UseBarcodeState {
  active: boolean;
  error: string | null;
  videoRef: React.RefObject<HTMLVideoElement>;
  start: () => Promise<void>;
  stop: () => void;
}

export function useBarcode({ onDetected }: UseBarcodeOptions): UseBarcodeState {
  const videoRef = useRef<HTMLVideoElement>(null);
  const readerRef = useRef<BrowserMultiFormatReader | null>(null);
  const controlsRef = useRef<{ stop: () => void } | null>(null);
  const [active, setActive] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const stop = useCallback(() => {
    controlsRef.current?.stop();
    controlsRef.current = null;
    setActive(false);
  }, []);

  const start = useCallback(async () => {
    setError(null);
    try {
      if (!readerRef.current) {
        readerRef.current = new BrowserMultiFormatReader();
      }
      if (!videoRef.current) return;
      const controls = await readerRef.current.decodeFromVideoDevice(
        undefined,
        videoRef.current,
        (result: Result | undefined) => {
          if (result) {
            const text = result.getText();
            if (text) onDetected(text);
          }
        },
      );
      controlsRef.current = controls;
      setActive(true);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Camera unavailable';
      setError(message);
      setActive(false);
    }
  }, [onDetected]);

  useEffect(() => {
    return () => {
      controlsRef.current?.stop();
      controlsRef.current = null;
    };
  }, []);

  return { active, error, videoRef, start, stop };
}
