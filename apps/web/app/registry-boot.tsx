'use client';

import { useEffect } from 'react';
import { methodRegistry } from '@bemo/core';
import { designThinkingManifest } from '@bemo/method-design-thinking';

/**
 * Registers all available creativity method modules.
 * This is where new methods can be added - just import and register.
 */
let registered = false;

export function MethodRegistryBoot() {
  useEffect(() => {
    if (registered) return;
    methodRegistry.registerMethod(designThinkingManifest);
    // Future methods to register:
    // methodRegistry.registerMethod(scamperManifest);
    // methodRegistry.registerMethod(brainwritingManifest);
    registered = true;
  }, []);
  return null;
}

// Also register on module load (SSR) so getAllMethods() works immediately.
if (!registered) {
  methodRegistry.registerMethod(designThinkingManifest);
  registered = true;
}
