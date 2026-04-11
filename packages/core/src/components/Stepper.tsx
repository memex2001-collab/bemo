'use client';

import React from 'react';

interface StepperProps {
  steps: { id: string; title: string; icon: string }[];
  currentStep: number;
  onStepClick: (index: number) => void;
}

export function Stepper({ steps, currentStep, onStepClick }: StepperProps) {
  return (
    <nav className="flex items-center gap-2 overflow-x-auto pb-2">
      {steps.map((step, index) => {
        const isActive = index === currentStep;
        const isCompleted = index < currentStep;
        return (
          <button
            key={step.id}
            onClick={() => onStepClick(index)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap
              ${isActive ? 'bg-primary-600 text-white shadow-md' : ''}
              ${isCompleted ? 'bg-primary-100 text-primary-700' : ''}
              ${!isActive && !isCompleted ? 'bg-gray-100 text-gray-500 hover:bg-gray-200' : ''}
            `}
          >
            <span>{step.icon}</span>
            <span>{step.title}</span>
            {isCompleted && <span className="text-primary-600">&#10003;</span>}
          </button>
        );
      })}
    </nav>
  );
}
