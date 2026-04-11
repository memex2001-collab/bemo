'use client';

import React from 'react';

export type ViewMode = 'learn' | 'apply';

interface DualModeToggleProps {
  mode: ViewMode;
  onModeChange: (mode: ViewMode) => void;
}

export function DualModeToggle({ mode, onModeChange }: DualModeToggleProps) {
  return (
    <div className="inline-flex rounded-xl bg-gray-100 p-1">
      <button
        onClick={() => onModeChange('learn')}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all
          ${mode === 'learn' ? 'bg-white text-primary-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'}
        `}
      >
        <span>&#128218;</span>
        Lernen
      </button>
      <button
        onClick={() => onModeChange('apply')}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all
          ${mode === 'apply' ? 'bg-white text-primary-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'}
        `}
      >
        <span>&#9998;</span>
        Anwenden
      </button>
    </div>
  );
}
