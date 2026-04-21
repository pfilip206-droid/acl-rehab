import { useMemo, useState } from 'react';
import { Card, SectionHeader } from '../shared/Card';
import { Banner } from '../shared/Banner';
import { Button } from '../shared/Button';
import { Field, Select, TextArea } from '../shared/Field';
import { useApp } from '@/context/AppContext';
import type { RehabCheckIn, StabilityFeeling, SwellingLevel } from '@/types';
import { todayKey } from '@/utils/date';
import { SMART_NUDGE_THRESHOLDS } from '@/constants';

export function DailyCheckIn() {
  const { rehab, setRehab } = useApp();
  const todays = useMemo(
    () => rehab.checkIns.find((c) => c.date === todayKey()),
    [rehab.checkIns],
  );
  const [pain, setPain] = useState<number>(todays?.pain ?? 2);
  const [swelling, setSwelling] = useState<SwellingLevel>(todays?.swelling ?? 'none');
  const [rom, setRom] = useState<number>(todays?.rom ?? 120);
  const [stability, setStability] = useState<StabilityFeeling>(
    todays?.stability ?? 'ok',
  );
  const [notes, setNotes] = useState<string>(todays?.notes ?? '');
  const [saved, setSaved] = useState(false);

  const save = () => {
    const entry: RehabCheckIn = {
      id: todays?.id ?? crypto.randomUUID(),
      date: todayKey(),
      timestamp: Date.now(),
      pain,
      swelling,
      rom,
      stability,
      notes: notes.trim() || undefined,
    };
    setRehab((prev) => {
      const without = prev.checkIns.filter((c) => c.date !== entry.date);
      return { checkIns: [...without, entry] };
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };

  const warning = pain >= SMART_NUDGE_THRESHOLDS.highPainLevel;

  return (
    <Card>
      <SectionHeader
        title="Daily check-in"
        subtitle={todays ? 'Already logged today — update if needed' : 'Log how the knee feels today'}
      />
      {warning && (
        <div className="mb-3">
          <Banner tone="danger" title="High pain level">
            Consider contacting your physio before today's session.
          </Banner>
        </div>
      )}
      <div className="space-y-4">
        <Field label={`Pain (${pain}/10)`}>
          <input
            type="range"
            min={0}
            max={10}
            step={1}
            value={pain}
            onChange={(e) => setPain(Number(e.target.value))}
            aria-label="Pain level"
            className="w-full"
          />
        </Field>
        <Field label="Swelling">
          <Select
            value={swelling}
            onChange={(e) => setSwelling(e.target.value as SwellingLevel)}
          >
            <option value="none">None</option>
            <option value="mild">Mild</option>
            <option value="moderate">Moderate</option>
            <option value="significant">Significant</option>
          </Select>
        </Field>
        <Field label={`Range of motion — flexion (${rom}°)`}>
          <input
            type="range"
            min={0}
            max={140}
            step={1}
            value={rom}
            onChange={(e) => setRom(Number(e.target.value))}
            aria-label="Range of motion"
            className="w-full"
          />
        </Field>
        <Field label="Stability">
          <Select
            value={stability}
            onChange={(e) => setStability(e.target.value as StabilityFeeling)}
          >
            <option value="unstable">Unstable</option>
            <option value="ok">OK</option>
            <option value="confident">Confident</option>
          </Select>
        </Field>
        <Field label="Notes">
          <TextArea
            rows={3}
            placeholder="Optional notes about today's feel"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </Field>
        <div className="flex items-center gap-3">
          <Button onClick={save}>
            {todays ? 'Update check-in' : 'Save check-in'}
          </Button>
          {saved && (
            <span className="text-xs text-green-600 font-medium">Saved</span>
          )}
        </div>
      </div>
    </Card>
  );
}
