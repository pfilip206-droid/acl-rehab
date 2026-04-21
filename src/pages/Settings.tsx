import { useRef, useState } from 'react';
import { Card, SectionHeader } from '../components/shared/Card';
import { Button } from '../components/shared/Button';
import { Field, TextInput } from '../components/shared/Field';
import { Banner } from '../components/shared/Banner';
import { ChevronLeftIcon } from '../components/shared/Icons';
import { useApp } from '@/context/AppContext';
import {
  DAY_KEYS,
  DAY_LABELS,
  SESSION_TYPES,
  SESSION_TYPE_LABELS,
} from '@/constants';
import type { DayKey, ExportBundle, SessionType } from '@/types';

interface SettingsProps {
  onBack: () => void;
}

export function Settings({ onBack }: SettingsProps) {
  const { profile, setProfile, exportAll, importAll, resetAll } = useApp();
  const fileRef = useRef<HTMLInputElement>(null);
  const [importError, setImportError] = useState<string | null>(null);
  const [importOk, setImportOk] = useState(false);

  const downloadExport = () => {
    const bundle = exportAll();
    const blob = new Blob([JSON.stringify(bundle, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `filip-app-export-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const bundle = JSON.parse(String(reader.result)) as ExportBundle;
        importAll(bundle);
        setImportError(null);
        setImportOk(true);
        setTimeout(() => setImportOk(false), 2000);
      } catch (err) {
        setImportError(err instanceof Error ? err.message : 'Invalid JSON');
      }
    };
    reader.readAsText(file);
  };

  const doReset = () => {
    if (!confirm('Reset all data? This cannot be undone.')) return;
    resetAll();
  };

  const toggleTemplateEntry = (day: DayKey, type: SessionType) => {
    setProfile((prev) => {
      const current = prev.weeklyTemplate[day];
      const next = current.includes(type)
        ? current.filter((t) => t !== type)
        : [...current, type];
      return {
        ...prev,
        weeklyTemplate: { ...prev.weeklyTemplate, [day]: next },
      };
    });
  };

  return (
    <div className="px-4 pt-5 pb-24 max-w-xl mx-auto space-y-4">
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label="Back"
          onClick={onBack}
          className="p-1.5 rounded-full hover:bg-bg-tertiary"
        >
          <ChevronLeftIcon className="h-5 w-5 stroke-text-secondary" />
        </button>
        <h1 className="text-2xl font-bold text-text-primary tracking-apple-tight">
          Settings
        </h1>
      </div>

      <Card>
        <SectionHeader title="Profile" />
        <div className="space-y-3">
          <Field label="Name">
            <TextInput
              value={profile.name}
              onChange={(e) =>
                setProfile((p) => ({ ...p, name: e.target.value }))
              }
            />
          </Field>
          <Field
            label="Surgery date"
            hint="Used to calculate current rehab week"
          >
            <TextInput
              type="date"
              value={profile.surgeryDate}
              onChange={(e) =>
                setProfile((p) => ({ ...p, surgeryDate: e.target.value }))
              }
            />
          </Field>
        </div>
      </Card>

      <Card>
        <SectionHeader title="Nutrition targets" />
        <div className="grid grid-cols-2 gap-3">
          <Field label="Calories">
            <TextInput
              type="number"
              value={profile.targets.calories}
              onChange={(e) =>
                setProfile((p) => ({
                  ...p,
                  targets: { ...p.targets, calories: Number(e.target.value) },
                }))
              }
            />
          </Field>
          <Field label="Protein (g)">
            <TextInput
              type="number"
              value={profile.targets.protein}
              onChange={(e) =>
                setProfile((p) => ({
                  ...p,
                  targets: { ...p.targets, protein: Number(e.target.value) },
                }))
              }
            />
          </Field>
          <Field label="Carbs (g)">
            <TextInput
              type="number"
              value={profile.targets.carbs}
              onChange={(e) =>
                setProfile((p) => ({
                  ...p,
                  targets: { ...p.targets, carbs: Number(e.target.value) },
                }))
              }
            />
          </Field>
          <Field label="Fat (g)">
            <TextInput
              type="number"
              value={profile.targets.fat}
              onChange={(e) =>
                setProfile((p) => ({
                  ...p,
                  targets: { ...p.targets, fat: Number(e.target.value) },
                }))
              }
            />
          </Field>
        </div>
      </Card>

      <Card>
        <SectionHeader title="Weekly training template" />
        <div className="space-y-3">
          {DAY_KEYS.map((dk) => (
            <div key={dk}>
              <div className="text-xs font-semibold uppercase tracking-apple-wide text-text-secondary mb-1.5">
                {DAY_LABELS[dk]}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {SESSION_TYPES.map((st) => {
                  const on = profile.weeklyTemplate[dk].includes(st);
                  return (
                    <button
                      key={st}
                      type="button"
                      onClick={() => toggleTemplateEntry(dk, st)}
                      className={`text-[11px] px-2.5 py-1 rounded-full font-semibold tracking-apple-tight transition-colors ${
                        on
                          ? 'bg-accent text-white'
                          : 'bg-bg-tertiary text-text-secondary hover:brightness-95'
                      }`}
                    >
                      {SESSION_TYPE_LABELS[st]}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <SectionHeader title="Data" />
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" onClick={downloadExport}>
            Export JSON
          </Button>
          <Button variant="secondary" onClick={() => fileRef.current?.click()}>
            Import JSON
          </Button>
          <Button variant="danger" onClick={doReset}>
            Reset all
          </Button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleImport(file);
              e.target.value = '';
            }}
          />
        </div>
        {importOk && (
          <div className="mt-3">
            <Banner tone="success">Import complete.</Banner>
          </div>
        )}
        {importError && (
          <div className="mt-3">
            <Banner tone="danger" title="Import failed">
              {importError}
            </Banner>
          </div>
        )}
      </Card>
    </div>
  );
}
