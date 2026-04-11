import Link from 'next/link';
import { methodRegistry } from '@bemo/core';
// Ensure manifests are registered at module load time (SSR).
import '@bemo/method-design-thinking';
import { designThinkingManifest } from '@bemo/method-design-thinking';

// Register for SSR (idempotent thanks to registry warn)
if (!methodRegistry.hasMethod(designThinkingManifest.id)) {
  methodRegistry.registerMethod(designThinkingManifest);
}

export default function HomePage() {
  const methods = methodRegistry.getAllMethods();

  return (
    <div className="space-y-10">
      <section className="text-center py-8">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
          Kreativitätsmethoden –{' '}
          <span className="bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
            lernen & anwenden
          </span>
        </h1>
        <p className="text-gray-500 max-w-2xl mx-auto">
          bemo ist ein modulares App-Ökosystem, das dir Kreativitätsmethoden vermittelt
          und gleichzeitig als interaktives Werkzeug zur Anwendung dient.
        </p>
      </section>

      <section>
        <div className="flex items-baseline justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-900">Methoden-Katalog</h2>
          <span className="text-sm text-gray-400">{methods.length} Methoden verfügbar</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {methods.map((method) => (
            <Link
              key={method.id}
              href={`/method/${method.id}`}
              className="group bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-lg hover:border-primary-300 transition-all hover:-translate-y-1"
            >
              <div className={`h-32 bg-gradient-to-br ${method.color} flex items-center justify-center text-5xl`}>
                {method.icon}
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full
                    ${method.difficulty === 'beginner' ? 'bg-green-100 text-green-700' : ''}
                    ${method.difficulty === 'intermediate' ? 'bg-yellow-100 text-yellow-700' : ''}
                    ${method.difficulty === 'advanced' ? 'bg-red-100 text-red-700' : ''}
                  `}>
                    {method.difficulty === 'beginner' && 'Einsteiger'}
                    {method.difficulty === 'intermediate' && 'Fortgeschritten'}
                    {method.difficulty === 'advanced' && 'Experte'}
                  </span>
                  <span className="text-xs text-gray-400">
                    &#8226; {method.estimatedMinutes} Min &#8226; {method.phases.length} Phasen
                  </span>
                </div>
                <h3 className="font-bold text-lg text-gray-900 group-hover:text-primary-600 transition-colors">
                  {method.title}
                </h3>
                <p className="text-sm text-gray-500 mt-1">{method.subtitle}</p>
                <div className="mt-3 flex flex-wrap gap-1">
                  {method.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}

          {/* Coming soon placeholders */}
          {['SCAMPER', '6-3-5 Brainwriting', 'Six Thinking Hats'].map((name) => (
            <div
              key={name}
              className="bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 p-6 flex flex-col items-center justify-center text-center min-h-[260px]"
            >
              <span className="text-3xl mb-2">&#10067;</span>
              <h3 className="font-bold text-gray-500">{name}</h3>
              <p className="text-xs text-gray-400 mt-1">Bald verfügbar</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
