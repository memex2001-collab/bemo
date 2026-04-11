'use client';

import React, { useState } from 'react';
import type { ToolProps } from '@bemo/core';

interface FeedbackEntry {
  id: string;
  question: string;
  rating: number;
  comment: string;
}

const DEFAULT_QUESTIONS = [
  'Wie verständlich ist die Lösung?',
  'Wie nützlich ist die Lösung für das Problem?',
  'Wie einfach wäre die Umsetzung?',
  'Wie innovativ ist der Ansatz?',
];

export function FeedbackTool({ onSave, savedData }: ToolProps) {
  const [entries, setEntries] = useState<FeedbackEntry[]>(
    (savedData?.entries as FeedbackEntry[]) ||
    DEFAULT_QUESTIONS.map((q, i) => ({ id: String(i), question: q, rating: 0, comment: '' }))
  );

  const updateEntry = (id: string, field: 'rating' | 'comment', value: number | string) => {
    const updated = entries.map((e) =>
      e.id === id ? { ...e, [field]: value } : e
    );
    setEntries(updated);
    onSave({ entries: updated });
  };

  const avgRating = entries.filter((e) => e.rating > 0).length > 0
    ? (entries.reduce((sum, e) => sum + e.rating, 0) / entries.filter((e) => e.rating > 0).length).toFixed(1)
    : '–';

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-bold text-gray-900">Feedback-Erfassung</h3>
      <p className="text-sm text-gray-500">Sammle strukturiertes Feedback zu deinem Prototyp. Bewerte jede Dimension von 1-5.</p>

      <div className="space-y-4">
        {entries.map((entry) => (
          <div key={entry.id} className="p-4 bg-gray-50 rounded-xl space-y-2">
            <p className="text-sm font-medium text-gray-800">{entry.question}</p>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => updateEntry(entry.id, 'rating', star)}
                  className={`w-8 h-8 rounded-lg text-lg transition-colors
                    ${star <= entry.rating ? 'bg-yellow-400 text-white' : 'bg-gray-200 text-gray-400 hover:bg-gray-300'}
                  `}
                >
                  &#9733;
                </button>
              ))}
            </div>
            <input
              type="text"
              value={entry.comment}
              onChange={(e) => updateEntry(entry.id, 'comment', e.target.value)}
              placeholder="Kommentar (optional)..."
              className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400"
            />
          </div>
        ))}
      </div>

      <div className="p-4 bg-primary-50 rounded-xl">
        <h4 className="text-sm font-semibold text-primary-800">Auswertung</h4>
        <p className="text-2xl font-bold text-primary-600 mt-1">{avgRating} / 5.0</p>
        <p className="text-xs text-primary-500 mt-1">Durchschnittliche Bewertung</p>
      </div>
    </div>
  );
}
