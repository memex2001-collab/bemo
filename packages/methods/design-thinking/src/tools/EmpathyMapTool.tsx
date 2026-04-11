'use client';

import React, { useState } from 'react';
import type { ToolProps } from '@bemo/core';

const QUADRANTS = [
  { key: 'says', label: 'Sagt', icon: '💬', color: 'bg-blue-50 border-blue-200' },
  { key: 'thinks', label: 'Denkt', icon: '💭', color: 'bg-purple-50 border-purple-200' },
  { key: 'does', label: 'Tut', icon: '🏃', color: 'bg-green-50 border-green-200' },
  { key: 'feels', label: 'Fühlt', icon: '❤️', color: 'bg-red-50 border-red-200' },
] as const;

type QuadrantKey = typeof QUADRANTS[number]['key'];

export function EmpathyMapTool({ onSave, savedData }: ToolProps) {
  const [notes, setNotes] = useState<Record<QuadrantKey, string[]>>(
    (savedData?.notes as Record<QuadrantKey, string[]>) || {
      says: [], thinks: [], does: [], feels: [],
    }
  );
  const [inputs, setInputs] = useState<Record<QuadrantKey, string>>({
    says: '', thinks: '', does: '', feels: '',
  });

  const addNote = (quadrant: QuadrantKey) => {
    const text = inputs[quadrant].trim();
    if (!text) return;
    const updated = { ...notes, [quadrant]: [...notes[quadrant], text] };
    setNotes(updated);
    setInputs({ ...inputs, [quadrant]: '' });
    onSave({ notes: updated });
  };

  const removeNote = (quadrant: QuadrantKey, index: number) => {
    const updated = { ...notes, [quadrant]: notes[quadrant].filter((_, i) => i !== index) };
    setNotes(updated);
    onSave({ notes: updated });
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-bold text-gray-900">Empathy Map</h3>
      <p className="text-sm text-gray-500">Versetze dich in die Lage deiner Zielgruppe. Was sagt, denkt, tut und fühlt sie?</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {QUADRANTS.map((q) => (
          <div key={q.key} className={`rounded-xl border-2 p-4 ${q.color}`}>
            <h4 className="font-semibold text-gray-800 mb-2">{q.icon} {q.label}</h4>
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={inputs[q.key]}
                onChange={(e) => setInputs({ ...inputs, [q.key]: e.target.value })}
                onKeyDown={(e) => e.key === 'Enter' && addNote(q.key)}
                placeholder={`Was ${q.label.toLowerCase()} die Person?`}
                className="flex-1 px-3 py-1.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400"
              />
              <button
                onClick={() => addNote(q.key)}
                className="px-3 py-1.5 bg-white rounded-lg border border-gray-300 text-sm hover:bg-gray-50"
              >
                +
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {notes[q.key].map((note, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-white rounded-lg text-sm shadow-sm border border-gray-100"
                >
                  {note}
                  <button onClick={() => removeNote(q.key, i)} className="text-gray-400 hover:text-red-500 ml-1">&times;</button>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
