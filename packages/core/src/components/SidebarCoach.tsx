'use client';

import React, { useState } from 'react';

interface SidebarCoachProps {
  tips: string[];
  methodTitle: string;
}

export function SidebarCoach({ tips, methodTitle }: SidebarCoachProps) {
  const [isOpen, setIsOpen] = useState(false);

  if (tips.length === 0) return null;

  return (
    <>
      {/* Toggle button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-12 h-12 rounded-full bg-primary-600 text-white shadow-lg hover:bg-primary-700 transition-all flex items-center justify-center text-xl z-50"
        title="Coach-Tipps"
      >
        &#128161;
      </button>

      {/* Sidebar panel */}
      {isOpen && (
        <div className="fixed right-0 top-0 h-full w-80 bg-white shadow-2xl border-l border-gray-200 z-40 overflow-y-auto">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-gray-900">Coach-Tipps</h3>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-gray-600 text-xl"
              >
                &#10005;
              </button>
            </div>
            <p className="text-sm text-gray-500 mb-4">{methodTitle}</p>
            <ul className="space-y-3">
              {tips.map((tip, i) => (
                <li key={i} className="flex gap-3 p-3 bg-primary-50 rounded-xl text-sm text-gray-700">
                  <span className="text-primary-500 mt-0.5 shrink-0">&#10148;</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
