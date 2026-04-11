'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  methodRegistry,
  Stepper,
  DualModeToggle,
  SidebarCoach,
  type ViewMode,
  type MethodManifest,
} from '@bemo/core';
import { designThinkingManifest } from '@bemo/method-design-thinking';
import { useUserState } from '@bemo/state';

// Ensure registration on client-side navigation.
if (!methodRegistry.hasMethod(designThinkingManifest.id)) {
  methodRegistry.registerMethod(designThinkingManifest);
}

export default function MethodPage() {
  const params = useParams<{ methodId: string }>();
  const router = useRouter();
  const [method, setMethod] = useState<MethodManifest | null>(null);
  const [mode, setMode] = useState<ViewMode>('learn');
  const [currentPhaseIndex, setCurrentPhaseIndex] = useState(0);
  const [currentLearningUnit, setCurrentLearningUnit] = useState(0);

  const startMethod = useUserState((s) => s.startMethod);
  const setCurrentPhase = useUserState((s) => s.setCurrentPhase);
  const completeLearning = useUserState((s) => s.completeLearning);
  const saveToolData = useUserState((s) => s.saveToolData);
  const progress = useUserState((s) =>
    params.methodId ? s.progress[params.methodId] : undefined
  );

  useEffect(() => {
    if (!params.methodId) return;
    const m = methodRegistry.getMethod(params.methodId);
    if (!m) {
      router.replace('/');
      return;
    }
    setMethod(m);
    startMethod(m.id, m.phases.length);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.methodId]);

  if (!method) {
    return <div className="text-center py-20 text-gray-400">Methode wird geladen…</div>;
  }

  const currentPhase = method.phases[currentPhaseIndex];
  const learningUnit = currentPhase.learning[currentLearningUnit];
  const ToolComponent = currentPhase.tool.component;
  const phaseProgress = progress?.phases[currentPhase.id];

  const handlePhaseClick = (index: number) => {
    setCurrentPhaseIndex(index);
    setCurrentLearningUnit(0);
    setCurrentPhase(method.id, index);
  };

  const handleNextLearning = () => {
    if (currentLearningUnit < currentPhase.learning.length - 1) {
      setCurrentLearningUnit(currentLearningUnit + 1);
    } else {
      completeLearning(method.id, currentPhase.id);
      setMode('apply');
    }
  };

  const handleSaveToolData = (data: Record<string, unknown>) => {
    saveToolData(method.id, currentPhase.id, data);
  };

  const handleNextPhase = () => {
    if (currentPhaseIndex < method.phases.length - 1) {
      handlePhaseClick(currentPhaseIndex + 1);
      setMode('learn');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <Link href="/" className="text-sm text-gray-400 hover:text-gray-600">
            &larr; Zurück zum Katalog
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mt-2 flex items-center gap-3">
            <span>{method.icon}</span>
            {method.title}
          </h1>
          <p className="text-gray-500 mt-1">{method.subtitle}</p>
        </div>
        <DualModeToggle mode={mode} onModeChange={setMode} />
      </div>

      {/* Stepper */}
      <div className="bg-white rounded-2xl border border-gray-200 p-4">
        <Stepper
          steps={method.phases.map((p) => ({ id: p.id, title: p.title, icon: p.icon }))}
          currentStep={currentPhaseIndex}
          onStepClick={handlePhaseClick}
        />
      </div>

      {/* Phase header */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <div className="flex items-start gap-4">
          <div className="text-4xl">{currentPhase.icon}</div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-900">
              Phase {currentPhaseIndex + 1}: {currentPhase.title}
            </h2>
            <p className="text-gray-500 mt-1">{currentPhase.description}</p>
          </div>
          {phaseProgress?.learningCompleted && (
            <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full">
              &#10003; Lernen abgeschlossen
            </span>
          )}
        </div>
      </div>

      {/* Content area - learn or apply */}
      {mode === 'learn' ? (
        <div className="bg-white rounded-2xl border border-gray-200 p-8 space-y-6">
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <span>&#128218; Lernen</span>
            <span>&middot;</span>
            <span>
              Einheit {currentLearningUnit + 1} von {currentPhase.learning.length}
            </span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">{learningUnit.title}</h3>
          <p className="text-gray-700 leading-relaxed">{learningUnit.content}</p>

          {learningUnit.quiz && learningUnit.quiz.length > 0 && (
            <Quiz questions={learningUnit.quiz} />
          )}

          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <button
              onClick={() => setCurrentLearningUnit(Math.max(0, currentLearningUnit - 1))}
              disabled={currentLearningUnit === 0}
              className="text-sm text-gray-500 disabled:opacity-30 hover:text-gray-700"
            >
              &larr; Vorherige
            </button>
            <button
              onClick={handleNextLearning}
              className="px-6 py-2 bg-primary-600 text-white rounded-xl text-sm font-medium hover:bg-primary-700 transition-colors"
            >
              {currentLearningUnit < currentPhase.learning.length - 1
                ? 'Weiter →'
                : 'Jetzt anwenden →'}
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-200 p-8 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <span>&#9998; Anwenden</span>
              <span>&middot;</span>
              <span>{currentPhase.tool.title}</span>
            </div>
            <button
              onClick={() => setMode('learn')}
              className="text-xs text-primary-600 hover:underline"
            >
              Zurück zum Lernen
            </button>
          </div>
          <ToolComponent
            phaseId={currentPhase.id}
            onSave={handleSaveToolData}
            savedData={phaseProgress?.toolData}
          />
          {currentPhaseIndex < method.phases.length - 1 && (
            <div className="pt-4 border-t border-gray-100 flex justify-end">
              <button
                onClick={handleNextPhase}
                className="px-6 py-2 bg-primary-600 text-white rounded-xl text-sm font-medium hover:bg-primary-700 transition-colors"
              >
                Nächste Phase &rarr;
              </button>
            </div>
          )}
        </div>
      )}

      <SidebarCoach tips={currentPhase.coachTips} methodTitle={method.title} />
    </div>
  );
}

/** Inline quiz component */
function Quiz({ questions }: { questions: NonNullable<MethodManifest['phases'][0]['learning'][0]['quiz']> }) {
  const [selected, setSelected] = useState<Record<number, number>>({});

  return (
    <div className="space-y-4">
      {questions.map((q, qi) => {
        const chosen = selected[qi];
        const isAnswered = chosen !== undefined;
        return (
          <div key={qi} className="bg-gray-50 rounded-xl p-4 space-y-2">
            <p className="font-medium text-gray-800">{q.question}</p>
            <div className="space-y-1">
              {q.options.map((opt, oi) => {
                const isCorrect = oi === q.correctIndex;
                const isChosen = chosen === oi;
                return (
                  <button
                    key={oi}
                    onClick={() => !isAnswered && setSelected({ ...selected, [qi]: oi })}
                    disabled={isAnswered}
                    className={`block w-full text-left px-4 py-2 rounded-lg text-sm transition-colors
                      ${!isAnswered ? 'bg-white hover:bg-primary-50 border border-gray-200' : ''}
                      ${isAnswered && isCorrect ? 'bg-green-100 border border-green-300 text-green-800' : ''}
                      ${isAnswered && isChosen && !isCorrect ? 'bg-red-100 border border-red-300 text-red-800' : ''}
                      ${isAnswered && !isChosen && !isCorrect ? 'bg-white border border-gray-200 opacity-50' : ''}
                    `}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {isAnswered && (
              <p className="text-xs text-gray-500 italic mt-2">{q.explanation}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}
