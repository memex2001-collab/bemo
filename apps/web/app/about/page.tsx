export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto prose prose-gray">
      <h1 className="text-3xl font-bold text-gray-900 mb-4">Über bemo</h1>
      <p className="text-gray-600 leading-relaxed">
        <strong>bemo</strong> ist ein modulares App-Ökosystem für Kreativitätsmethoden.
        Jede Methode lebt als eigenständiges Modul, das sowohl Wissen vermittelt als auch
        als interaktives Werkzeug zur Anwendung dient.
      </p>

      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-2">Konzept</h2>
      <p className="text-gray-600 leading-relaxed">
        Die Balance zwischen <em>Wissensvermittlung</em> und <em>aktiver Führung</em> ist zentral:
        In jeder Phase einer Methode kannst du zwischen <strong>Lernen</strong> (Theorie, Beispiele)
        und <strong>Anwenden</strong> (interaktives Werkzeug) umschalten.
      </p>

      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-2">Architektur</h2>
      <ul className="text-gray-600 space-y-1 list-disc pl-6">
        <li><code>packages/core</code> – Typen, Registry, gemeinsame UI-Komponenten</li>
        <li><code>packages/state</code> – Fortschritts- und Session-Verwaltung (Zustand)</li>
        <li><code>packages/methods/*</code> – Pro Methode ein Plugin-Modul</li>
        <li><code>apps/web</code> – Next.js-Frontend für den Methodenkatalog</li>
      </ul>

      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-2">Neue Methode hinzufügen</h2>
      <p className="text-gray-600 leading-relaxed">
        Jedes Methoden-Paket exportiert ein <code>MethodManifest</code>. Zum Registrieren genügt ein
        <code>methodRegistry.registerMethod(manifest)</code> in <code>apps/web/app/registry-boot.tsx</code>.
      </p>
    </div>
  );
}
