'use client';

import React, { useState } from 'react';
import type { ToolProps } from '@bemo/core';

const TEMPLATES = [
  'Wie könnten wir [Nutzergruppe] dabei helfen, [Ziel] zu erreichen, ohne [Hindernis]?',
  '[Nutzergruppe] braucht eine Möglichkeit [Bedürfnis], weil [Erkenntnis].',
  'Wir haben beobachtet, dass [Beobachtung]. Wie können wir [gewünschtes Ergebnis] ermöglichen?',
];

export function ProblemStatementTool({ onSave, savedData }: ToolProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<number>(
    (savedData?.selectedTemplate as number) ?? 0
  );
  const [statement, setStatement] = useState<string>(
    (savedData?.statement as string) || ''
  );
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    onSave({ selectedTemplate, statement });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-bold text-gray-900">Problem-Statement-Builder</h3>
      <p className="text-sm text-gray-500">Formuliere das Problem deiner Zielgruppe klar und prägnant.</p>

      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700">Wähle eine Satzschablone:</label>
        {TEMPLATES.map((tmpl, i) => (
          <button
            key={i}
            onClick={() => { setSelectedTemplate(i); setStatement(tmpl); }}
            className={`block w-full text-left px-4 py-3 rounded-xl border-2 text-sm transition-all
              ${selectedTemplate === i ? 'border-primary-400 bg-primary-50' : 'border-gray-200 hover:border-gray-300'}
            `}
          >
            {tmpl}
          </button>
        ))}
      </div>

      <div>
        <label className="text-sm font-medium text-gray-700 block mb-2">Dein Problem-Statement:</label>
        <textarea
          value={statement}
          onChange={(e) => setStatement(e.target.value)}
          rows={4}
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent resize-none"
          placeholder="Formuliere hier dein Problem-Statement..."
        />
      </div>

      <button
        onClick={handleSave}
        className="px-6 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors"
      >
        {saved ? '✓ Gespeichert' : 'Speichern'}
      </button>
    </div>
  );
}
