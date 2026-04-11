'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface PhaseProgress {
  phaseId: string;
  learningCompleted: boolean;
  toolData: Record<string, unknown>;
  completedAt?: string;
}

export interface MethodProgress {
  methodId: string;
  currentPhaseIndex: number;
  phases: Record<string, PhaseProgress>;
  startedAt: string;
  lastAccessedAt: string;
}

interface UserState {
  /** Progress per method */
  progress: Record<string, MethodProgress>;

  /** Start or resume a method */
  startMethod: (methodId: string, phaseCount: number) => void;

  /** Set active phase index */
  setCurrentPhase: (methodId: string, phaseIndex: number) => void;

  /** Mark phase learning as completed */
  completeLearning: (methodId: string, phaseId: string) => void;

  /** Save tool data for a phase */
  saveToolData: (methodId: string, phaseId: string, data: Record<string, unknown>) => void;

  /** Get progress for a method */
  getMethodProgress: (methodId: string) => MethodProgress | undefined;

  /** Reset progress for a method */
  resetMethod: (methodId: string) => void;
}

export const useUserState = create<UserState>()(
  persist(
    (set, get) => ({
      progress: {},

      startMethod: (methodId, _phaseCount) => {
        const existing = get().progress[methodId];
        if (existing) {
          set((state) => ({
            progress: {
              ...state.progress,
              [methodId]: { ...existing, lastAccessedAt: new Date().toISOString() },
            },
          }));
          return;
        }
        set((state) => ({
          progress: {
            ...state.progress,
            [methodId]: {
              methodId,
              currentPhaseIndex: 0,
              phases: {},
              startedAt: new Date().toISOString(),
              lastAccessedAt: new Date().toISOString(),
            },
          },
        }));
      },

      setCurrentPhase: (methodId, phaseIndex) => {
        set((state) => {
          const method = state.progress[methodId];
          if (!method) return state;
          return {
            progress: {
              ...state.progress,
              [methodId]: {
                ...method,
                currentPhaseIndex: phaseIndex,
                lastAccessedAt: new Date().toISOString(),
              },
            },
          };
        });
      },

      completeLearning: (methodId, phaseId) => {
        set((state) => {
          const method = state.progress[methodId];
          if (!method) return state;
          const phase = method.phases[phaseId] || { phaseId, learningCompleted: false, toolData: {} };
          return {
            progress: {
              ...state.progress,
              [methodId]: {
                ...method,
                phases: {
                  ...method.phases,
                  [phaseId]: { ...phase, learningCompleted: true },
                },
                lastAccessedAt: new Date().toISOString(),
              },
            },
          };
        });
      },

      saveToolData: (methodId, phaseId, data) => {
        set((state) => {
          const method = state.progress[methodId];
          if (!method) return state;
          const phase = method.phases[phaseId] || { phaseId, learningCompleted: false, toolData: {} };
          return {
            progress: {
              ...state.progress,
              [methodId]: {
                ...method,
                phases: {
                  ...method.phases,
                  [phaseId]: {
                    ...phase,
                    toolData: { ...phase.toolData, ...data },
                    completedAt: new Date().toISOString(),
                  },
                },
                lastAccessedAt: new Date().toISOString(),
              },
            },
          };
        });
      },

      getMethodProgress: (methodId) => {
        return get().progress[methodId];
      },

      resetMethod: (methodId) => {
        set((state) => {
          const { [methodId]: _, ...rest } = state.progress;
          return { progress: rest };
        });
      },
    }),
    {
      name: 'bemo-user-state',
    }
  )
);
