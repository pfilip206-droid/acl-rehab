import { useState } from 'react';
import { Modal } from '../shared/Modal';
import { Button } from '../shared/Button';
import { Field, Select, TextArea, TextInput } from '../shared/Field';
import { useApp } from '@/context/AppContext';
import {
  SESSION_TYPES,
  SESSION_TYPE_LABELS,
} from '@/constants';
import type {
  ExerciseEntry,
  KneeResponse,
  SessionStatus,
  SessionType,
  TrainingSession,
} from '@/types';
import { todayKey } from '@/utils/date';
import { TrashIcon, PlusIcon } from '../shared/Icons';

interface SessionLogFormProps {
  open: boolean;
  onClose: () => void;
  defaultType?: SessionType;
  defaultDate?: string;
  planned?: boolean;
  existing?: TrainingSession;
}

export function SessionLogForm({
  open,
  onClose,
  defaultType = 'rehab',
  defaultDate,
  planned = false,
  existing,
}: SessionLogFormProps) {
  const { setTraining } = useApp();
  const [date, setDate] = useState(existing?.date ?? defaultDate ?? todayKey());
  const [type, setType] = useState<SessionType>(existing?.type ?? defaultType);
  const [duration, setDuration] = useState(existing?.duration ?? 45);
  const [rpe, setRpe] = useState(existing?.rpe ?? 6);
  const [kneeResponse, setKneeResponse] = useState<KneeResponse>(
    existing?.kneeResponse ?? 'fine',
  );
  const [status, setStatus] = useState<SessionStatus>(
    existing?.status ?? 'completed',
  );
  const [notes, setNotes] = useState(existing?.notes ?? '');
  const [exercises, setExercises] = useState<ExerciseEntry[]>(
    existing?.exercises ?? [],
  );

  const addExercise = () =>
    setExercises((prev) => [...prev, { name: '' }]);

  const updateExercise = (i: number, patch: Partial<ExerciseEntry>) =>
    setExercises((prev) => prev.map((e, idx) => (idx === i ? { ...e, ...patch } : e)));

  const removeExercise = (i: number) =>
    setExercises((prev) => prev.filter((_, idx) => idx !== i));

  const save = () => {
    const session: TrainingSession = {
      id: existing?.id ?? crypto.randomUUID(),
      date,
      timestamp: Date.now(),
      type,
      duration,
      rpe,
      kneeResponse,
      status,
      exercises: exercises.filter((e) => e.name.trim()),
      notes: notes.trim() || undefined,
      plannedFromTemplate: existing?.plannedFromTemplate ?? planned,
    };
    setTraining((prev) => {
      const rest = prev.sessions.filter((s) => s.id !== session.id);
      return { sessions: [...rest, session] };
    });
    onClose();
  };

  const remove = () => {
    if (!existing) return;
    if (!confirm('Delete this session?')) return;
    setTraining((prev) => ({
      sessions: prev.sessions.filter((s) => s.id !== existing.id),
    }));
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={existing ? 'Edit session' : 'Log session'}
      footer={
        <div className="flex items-center justify-between gap-2">
          {existing ? (
            <Button variant="danger" size="sm" onClick={remove}>
              Delete
            </Button>
          ) : (
            <span />
          )}
          <div className="flex gap-2">
            <Button variant="secondary" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={save}>Save</Button>
          </div>
        </div>
      }
    >
      <div className="space-y-3">
        <Field label="Date">
          <TextInput
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </Field>
        <Field label="Type">
          <Select
            value={type}
            onChange={(e) => setType(e.target.value as SessionType)}
          >
            {SESSION_TYPES.map((t) => (
              <option key={t} value={t}>
                {SESSION_TYPE_LABELS[t]}
              </option>
            ))}
          </Select>
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Duration (min)">
            <TextInput
              type="number"
              inputMode="numeric"
              min={0}
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
            />
          </Field>
          <Field label={`RPE (${rpe}/10)`}>
            <input
              type="range"
              min={1}
              max={10}
              value={rpe}
              onChange={(e) => setRpe(Number(e.target.value))}
              aria-label="RPE"
              className="w-full"
            />
          </Field>
        </div>
        <Field label="Knee response">
          <Select
            value={kneeResponse}
            onChange={(e) => setKneeResponse(e.target.value as KneeResponse)}
          >
            <option value="fine">Fine</option>
            <option value="mild">Mild discomfort</option>
            <option value="pain">Pain</option>
          </Select>
        </Field>
        <Field label="Status">
          <Select
            value={status}
            onChange={(e) => setStatus(e.target.value as SessionStatus)}
          >
            <option value="completed">Completed</option>
            <option value="modified">Modified</option>
            <option value="skipped">Skipped</option>
          </Select>
        </Field>
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-normal text-text-secondary">Exercises</span>
            <button
              type="button"
              onClick={addExercise}
              className="inline-flex items-center gap-1 text-xs text-accent font-semibold"
            >
              <PlusIcon className="h-4 w-4 stroke-accent" /> Add
            </button>
          </div>
          <div className="space-y-2">
            {exercises.map((e, i) => (
              <div key={i} className="rounded-2xl border border-separator p-3 space-y-2">
                <div className="flex items-start gap-2">
                  <TextInput
                    placeholder="Exercise name"
                    value={e.name}
                    onChange={(ev) => updateExercise(i, { name: ev.target.value })}
                  />
                  <button
                    type="button"
                    aria-label="Remove exercise"
                    onClick={() => removeExercise(i)}
                    className="p-2 rounded-full hover:bg-bg-secondary shrink-0"
                  >
                    <TrashIcon className="h-4 w-4 stroke-text-secondary" />
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <TextInput
                    placeholder="Sets"
                    type="number"
                    value={e.sets ?? ''}
                    onChange={(ev) =>
                      updateExercise(i, {
                        sets: ev.target.value ? Number(ev.target.value) : undefined,
                      })
                    }
                  />
                  <TextInput
                    placeholder="Reps"
                    type="number"
                    value={e.reps ?? ''}
                    onChange={(ev) =>
                      updateExercise(i, {
                        reps: ev.target.value ? Number(ev.target.value) : undefined,
                      })
                    }
                  />
                  <TextInput
                    placeholder="kg"
                    type="number"
                    value={e.weight ?? ''}
                    onChange={(ev) =>
                      updateExercise(i, {
                        weight: ev.target.value ? Number(ev.target.value) : undefined,
                      })
                    }
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        <Field label="Notes">
          <TextArea
            rows={3}
            placeholder="Optional notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </Field>
      </div>
    </Modal>
  );
}
