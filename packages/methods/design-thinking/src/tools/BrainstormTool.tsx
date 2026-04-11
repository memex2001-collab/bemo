'use client';

import React, { useState } from 'react';
import type { ToolProps } from '@bemo/core';
import { Timer } from '@bemo/core';

interface Idea {
  id: string;
  text: string;
  votes: number;
}

export function BrainstormTool({ onSave, savedData }: ToolProps) {
  const [ideas, setIdeas] = useState<Idea[]>(
    (savedData?.ideas as Idea[]) || []
  );
  const [input, setInput] = useState('');
  const [timerActive, setTimerActive] = useState(false);

  const addIdea = () => {
    const text = input.trim();
    if (!text) return;
    const newIdea: Idea = { id: Date.now().toString(), text, votes: 0 };
    const updated = [...ideas, newIdea];
    setIdeas(updated);
    setInput('');
    onSave({ ideas: updated });
  };

  const vote = (id: string) => {
    const updated = ideas.map((idea) =>
      idea.id === id ? { ...idea, votes: idea.votes + 1 } : idea
    );
    setIdeas(updated);
    onSave({ ideas: updated });
  };

  const removeIdea = (id: string) => {
    const updated = ideas.filter((idea) => idea.id !== id);
    setIdeas(updated);
    onSave({ ideas: updated });
  };

  const sorted = [...ideas].sort((a, b) => b.votes - a.votes);

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-bold text-gray-900">Brainstorming-Board</h3>
      <p className="text-sm text-gray-500">Starte den Timer und sammle so viele Ideen wie möglich. Bewerte sie anschließend per Voting.</p>

      <div className="flex items-start gap-6 flex-wrap">
        <Timer
          durationSeconds={300}
          onComplete={() => setTimerActive(false)}
          autoStart={false}
        />
        <div className="flex-1 min-w-[280px]">
          <div className="flex gap-2 mb-4">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addIdea()}
              placeholder="Neue Idee eingeben..."
              className="flex-1 px-4 py-2 rounded-xl border-2 border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400"
            />
            <button
              onClick={addIdea}
              className="px-4 py-2 bg-primary-600 text-white rounded-xl text-sm font-medium hover:bg-primary-700 transition-colors"
            >
              Hinzufügen
            </button>
          </div>
        </div>
      </div>

      {sorted.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-gray-700">{sorted.length} Ideen (sortiert nach Votes)</h4>
          {sorted.map((idea) => (
            <div key={idea.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
              <button
                onClick={() => vote(idea.id)}
                className="flex items-center gap-1 px-2 py-1 bg-primary-100 text-primary-700 rounded-lg text-sm font-medium hover:bg-primary-200 transition-colors"
              >
                &#9650; {idea.votes}
              </button>
              <span className="flex-1 text-sm text-gray-800">{idea.text}</span>
              <button
                onClick={() => removeIdea(idea.id)}
                className="text-gray-400 hover:text-red-500 text-sm"
              >
                &times;
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
