# bemo

Modulares App-Ökosystem für Kreativitätsmethoden (Design Thinking, Brainstorming, SCAMPER, …).

Jede Methode lebt als eigenständiges Plugin-Modul und bietet:

- **Lernen** – Wissensvermittlung durch kompakte Lerneinheiten und Quizzes
- **Anwenden** – Interaktive Werkzeuge zur direkten Anwendung der Methode

## Architektur

```
bemo/
├── apps/
│   └── web/                         # Next.js 14 App Router
├── packages/
│   ├── core/                        # Typen, Registry, gemeinsame UI-Komponenten
│   ├── state/                       # Zustand-basiertes Fortschritts-Management
│   └── methods/
│       └── design-thinking/         # Pilot-Methode
```

## Entwicklung

```bash
npm install
npm run dev
```

Öffne http://localhost:3000.

## Neue Methode hinzufügen

1. Lege ein neues Paket unter `packages/methods/<methode>/` an.
2. Exportiere ein `MethodManifest` mit Phasen, Lerneinheiten und Werkzeugen.
3. Registriere es in `apps/web/app/registry-boot.tsx` via `methodRegistry.registerMethod(manifest)`.

## Core-Konzepte

- **MethodManifest** – standardisiertes Interface für jede Methode
- **Method Registry** – Plugin-Registrierung zur Laufzeit
- **Dual-Mode UI** – Umschaltung zwischen "Lernen" und "Anwenden" pro Phase
- **Sidebar Coach** – kontextuelle Tipps während der Anwendung
