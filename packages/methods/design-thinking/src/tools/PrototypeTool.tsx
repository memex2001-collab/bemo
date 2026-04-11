'use client';

import React, { useState } from 'react';
import type { ToolProps } from '@bemo/core';

interface PrototypeElement {
  id: string;
  type: 'box' | 'text' | 'button' | 'image';
  label: string;
  x: number;
  y: number;
}

const ELEMENT_TYPES = [
  { type: 'box' as const, label: 'Container', icon: '▢' },
  { type: 'text' as const, label: 'Text', icon: 'T' },
  { type: 'button' as const, label: 'Button', icon: '⬚' },
  { type: 'image' as const, label: 'Bild', icon: '🖼' },
];

export function PrototypeTool({ onSave, savedData }: ToolProps) {
  const [elements, setElements] = useState<PrototypeElement[]>(
    (savedData?.elements as PrototypeElement[]) || []
  );
  const [notes, setNotes] = useState<string>(
    (savedData?.notes as string) || ''
  );

  const addElement = (type: PrototypeElement['type'], label: string) => {
    const newEl: PrototypeElement = {
      id: Date.now().toString(),
      type,
      label,
      x: 20 + Math.random() * 200,
      y: 20 + Math.random() * 200,
    };
    const updated = [...elements, newEl];
    setElements(updated);
    onSave({ elements: updated, notes });
  };

  const removeElement = (id: string) => {
    const updated = elements.filter((el) => el.id !== id);
    setElements(updated);
    onSave({ elements: updated, notes });
  };

  const renderElement = (el: PrototypeElement) => {
    const baseClasses = 'absolute border-2 border-dashed border-gray-400 rounded-lg flex items-center justify-center text-xs text-gray-600 bg-white';
    const sizeMap = {
      box: 'w-32 h-24',
      text: 'w-28 h-8',
      button: 'w-24 h-10 bg-gray-100',
      image: 'w-24 h-20 bg-gray-50',
    };
    return (
      <div
        key={el.id}
        className={`${baseClasses} ${sizeMap[el.type]} group cursor-move`}
        style={{ left: el.x, top: el.y }}
      >
        <span>{el.label}</span>
        <button
          onClick={() => removeElement(el.id)}
          className="absolute -top-2 -right-2 w-5 h-5 bg-red-100 text-red-500 rounded-full text-xs opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
        >
          &times;
        </button>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-bold text-gray-900">Lo-Fi Prototyping</h3>
      <p className="text-sm text-gray-500">Erstelle einen schnellen Wireframe deiner Lösung. Platziere UI-Elemente auf der Canvas.</p>

      <div className="flex gap-2 flex-wrap">
        {ELEMENT_TYPES.map((et) => (
          <button
            key={et.type}
            onClick={() => addElement(et.type, et.label)}
            className="px-3 py-1.5 bg-gray-100 rounded-lg text-sm hover:bg-gray-200 transition-colors flex items-center gap-1"
          >
            <span>{et.icon}</span> {et.label}
          </button>
        ))}
      </div>

      <div className="relative w-full h-80 bg-white border-2 border-gray-200 rounded-xl overflow-hidden">
        {elements.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center text-gray-300 text-sm">
            Klicke oben auf ein Element, um es hinzuzufügen
          </div>
        )}
        {elements.map(renderElement)}
      </div>

      <div>
        <label className="text-sm font-medium text-gray-700 block mb-2">Notizen zum Prototyp:</label>
        <textarea
          value={notes}
          onChange={(e) => {
            setNotes(e.target.value);
            onSave({ elements, notes: e.target.value });
          }}
          rows={3}
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400 resize-none"
          placeholder="Beschreibe die Kernidee deines Prototyps..."
        />
      </div>
    </div>
  );
}
