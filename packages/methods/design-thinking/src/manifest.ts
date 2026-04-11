import type { MethodManifest } from '@bemo/core';
import { EmpathyMapTool } from './tools/EmpathyMapTool';
import { ProblemStatementTool } from './tools/ProblemStatementTool';
import { BrainstormTool } from './tools/BrainstormTool';
import { PrototypeTool } from './tools/PrototypeTool';
import { FeedbackTool } from './tools/FeedbackTool';

export const designThinkingManifest: MethodManifest = {
  id: 'design-thinking',
  title: 'Design Thinking',
  subtitle: 'Menschzentrierte Problemlösung',
  description:
    'Ein iterativer Ansatz zur Entwicklung innovativer Lösungen, der die Bedürfnisse der Nutzer in den Mittelpunkt stellt. Fünf Phasen führen dich von der Empathie bis zum getesteten Prototyp.',
  icon: '💡',
  color: 'from-blue-500 to-purple-500',
  estimatedMinutes: 90,
  difficulty: 'beginner',
  tags: ['Innovation', 'UX', 'Problemlösung', 'Iterativ'],
  phases: [
    {
      id: 'empathize',
      title: 'Empathize',
      description: 'Verstehe deine Zielgruppe und ihre Bedürfnisse.',
      icon: '❤️',
      learning: [
        {
          id: 'empathize-intro',
          title: 'Was ist Empathie im Design Thinking?',
          content:
            'Empathie bedeutet, sich in die Lage deiner Zielgruppe zu versetzen. Du beobachtest, befragst und tauchst in ihre Welt ein, um ihre expliziten und impliziten Bedürfnisse zu verstehen. Ohne echtes Verständnis riskierst du, Probleme zu lösen, die niemand hat.',
        },
        {
          id: 'empathize-methods',
          title: 'Techniken zum Verständnis',
          content:
            'Nutze Interviews, Beobachtung im Alltag der Zielgruppe und die Empathy Map, um Erkenntnisse zu strukturieren. Frage nicht nur was, sondern warum. Suche nach Widersprüchen zwischen dem, was Menschen sagen und was sie tatsächlich tun.',
          quiz: [
            {
              question: 'Was ist das Hauptziel der Empathize-Phase?',
              options: [
                'Schnell eine Lösung entwickeln',
                'Die Zielgruppe und ihre Bedürfnisse verstehen',
                'Einen Prototyp bauen',
                'Marktdaten sammeln',
              ],
              correctIndex: 1,
              explanation:
                'In der Empathize-Phase geht es darum, echtes Verständnis für die Menschen zu entwickeln, für die du Lösungen entwirfst.',
            },
          ],
        },
      ],
      tool: {
        id: 'empathy-map',
        title: 'Empathy Map',
        description: 'Sammle Einsichten zu deiner Zielgruppe in vier Quadranten.',
        component: EmpathyMapTool,
      },
      coachTips: [
        'Frage immer nach dem Warum, nicht nur dem Was.',
        'Beobachte nonverbale Hinweise – sie verraten oft mehr als Worte.',
        'Suche nach Widersprüchen zwischen Aussagen und Verhalten.',
        'Vermeide Suggestivfragen in Interviews.',
      ],
    },
    {
      id: 'define',
      title: 'Define',
      description: 'Formuliere das Kernproblem klar und prägnant.',
      icon: '🎯',
      learning: [
        {
          id: 'define-intro',
          title: 'Vom Insight zum Problem-Statement',
          content:
            'In dieser Phase bündelst du die gesammelten Erkenntnisse zu einem klaren Problem-Statement. Ein gutes Problem-Statement ist menschenzentriert, spezifisch und lässt Raum für kreative Lösungen. Es dient als Kompass für die weiteren Phasen.',
        },
        {
          id: 'define-how-might-we',
          title: 'How Might We-Fragen',
          content:
            'Transformiere das Problem in "Wie könnten wir…"-Fragen. Diese Formulierung öffnet den Lösungsraum und signalisiert, dass viele Ansätze möglich sind. Sie sollte weder zu eng noch zu weit gefasst sein.',
        },
      ],
      tool: {
        id: 'problem-statement',
        title: 'Problem-Statement-Builder',
        description: 'Formuliere dein Problem-Statement mit Hilfe von Vorlagen.',
        component: ProblemStatementTool,
      },
      coachTips: [
        'Halte das Problem-Statement kurz – idealerweise ein bis zwei Sätze.',
        'Nutze aktive Sprache und konkrete Formulierungen.',
        'Verifiziere, dass dein Statement auf echten Erkenntnissen basiert.',
        'Vermeide Lösungen im Problem-Statement – fokussiere auf das Problem.',
      ],
    },
    {
      id: 'ideate',
      title: 'Ideate',
      description: 'Generiere möglichst viele kreative Lösungsideen.',
      icon: '💭',
      learning: [
        {
          id: 'ideate-intro',
          title: 'Quantität vor Qualität',
          content:
            'In der Ideate-Phase geht es darum, so viele Ideen wie möglich zu generieren. Aufschieben von Kritik, wilde Ideen willkommen heißen, auf Ideen anderer aufbauen – das sind die Grundregeln. Je mehr Ideen, desto größer die Chance auf eine wirklich innovative Lösung.',
        },
        {
          id: 'ideate-techniques',
          title: 'Techniken des Brainstormings',
          content:
            'Setze dir ein Zeitlimit, um Druck und Fokus zu erzeugen. Visualisiere Ideen auf Karten und gruppiere sie später. Nach dem Brainstorming folgt die Konvergenz: Bewerte und priorisiere die vielversprechendsten Ideen durch Voting.',
        },
      ],
      tool: {
        id: 'brainstorm',
        title: 'Brainstorming-Board',
        description: 'Sammle Ideen mit Timer und bewerte sie per Voting.',
        component: BrainstormTool,
      },
      coachTips: [
        'Kritisiere noch nicht – erst sammeln, dann bewerten.',
        'Baue auf den Ideen anderer auf ("Ja, und…").',
        'Je verrückter, desto besser – du kannst später zurückschrauben.',
        'Streng dich an: Die ersten 20 Ideen sind oft naheliegend, die besten kommen danach.',
      ],
    },
    {
      id: 'prototype',
      title: 'Prototype',
      description: 'Setze Ideen in greifbare, testbare Artefakte um.',
      icon: '🛠️',
      learning: [
        {
          id: 'prototype-intro',
          title: 'Lo-Fi vs. Hi-Fi',
          content:
            'Ein Prototyp muss nicht perfekt sein – er soll eine Idee testbar machen. Beginne mit Low-Fidelity-Prototypen (Papier, Wireframes), um schnell Feedback zu bekommen. Investiere erst in Hi-Fi, wenn die Grundidee validiert ist.',
        },
        {
          id: 'prototype-mindset',
          title: 'Die Prototyp-Mentalität',
          content:
            'Baue, um zu lernen – nicht um zu beeindrucken. Jeder Prototyp sollte eine konkrete Annahme testen. Scheue dich nicht, Prototypen wegzuwerfen. Sie sind Lernwerkzeuge, keine Endprodukte.',
        },
      ],
      tool: {
        id: 'prototype-canvas',
        title: 'Lo-Fi Prototyping Canvas',
        description: 'Skizziere einen Wireframe deiner Lösung.',
        component: PrototypeTool,
      },
      coachTips: [
        'Halte Prototypen einfach – Papier reicht oft.',
        'Definiere vorher, welche Annahme der Prototyp testen soll.',
        'Plane ein, den ersten Prototyp wegzuwerfen.',
        'Fokussiere auf die Kernfunktion, nicht auf Ästhetik.',
      ],
    },
    {
      id: 'test',
      title: 'Test',
      description: 'Sammle Feedback und iteriere weiter.',
      icon: '🔍',
      learning: [
        {
          id: 'test-intro',
          title: 'Testen als Lernprozess',
          content:
            'Testen ist keine Endprüfung, sondern ein Lernmoment. Beobachte Nutzer beim Einsatz deines Prototyps und höre aufmerksam zu. Die wertvollsten Erkenntnisse kommen oft aus unerwarteten Reaktionen.',
        },
        {
          id: 'test-iterate',
          title: 'Iterieren statt perfektionieren',
          content:
            'Testen führt fast immer zurück zu einer früheren Phase. Das ist nicht Versagen, sondern Fortschritt. Jede Iteration bringt dich näher an eine Lösung, die wirklich funktioniert. Rechne mit mehreren Durchläufen.',
        },
      ],
      tool: {
        id: 'feedback',
        title: 'Feedback-Erfassung',
        description: 'Sammle strukturiertes Feedback zu deinem Prototyp.',
        component: FeedbackTool,
      },
      coachTips: [
        'Stelle offene Fragen – keine Ja/Nein-Fragen.',
        'Zeige, erkläre nicht. Lass Nutzer ausprobieren.',
        'Suche nicht nach Bestätigung, sondern nach Lernen.',
        'Dokumentiere auch nonverbales Feedback.',
      ],
    },
  ],
};
