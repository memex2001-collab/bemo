import { ComponentType } from 'react';

/** A single learning unit within a phase */
export interface LearningUnit {
  id: string;
  title: string;
  content: string;
  /** Optional quiz questions for knowledge checks */
  quiz?: QuizQuestion[];
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

/** Interactive tool configuration for a phase */
export interface ToolConfig {
  id: string;
  title: string;
  description: string;
  /** React component rendering the interactive tool */
  component: ComponentType<ToolProps>;
}

export interface ToolProps {
  phaseId: string;
  /** Callback to save tool results */
  onSave: (data: Record<string, unknown>) => void;
  /** Previously saved data for this tool */
  savedData?: Record<string, unknown>;
}

/** A single phase within a creativity method */
export interface MethodPhase {
  id: string;
  title: string;
  description: string;
  icon: string;
  /** Learning content for the "Learn" mode */
  learning: LearningUnit[];
  /** Interactive tool for the "Apply" mode */
  tool: ToolConfig;
  /** Tips shown by the sidebar coach */
  coachTips: string[];
}

/** The main manifest that every method module must export */
export interface MethodManifest {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  color: string;
  /** Method phases in order */
  phases: MethodPhase[];
  /** Estimated duration in minutes */
  estimatedMinutes: number;
  /** Difficulty level */
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  /** Tags for categorization */
  tags: string[];
}
