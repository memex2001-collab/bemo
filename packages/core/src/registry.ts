import { MethodManifest } from './types/MethodManifest';

/** Global registry for all creativity methods */
class MethodRegistry {
  private methods: Map<string, MethodManifest> = new Map();

  /** Register a new method */
  registerMethod(manifest: MethodManifest): void {
    if (this.methods.has(manifest.id)) {
      console.warn(`Method "${manifest.id}" is already registered. Overwriting.`);
    }
    this.methods.set(manifest.id, manifest);
  }

  /** Get a method by ID */
  getMethod(id: string): MethodManifest | undefined {
    return this.methods.get(id);
  }

  /** Get all registered methods */
  getAllMethods(): MethodManifest[] {
    return Array.from(this.methods.values());
  }

  /** Check if a method is registered */
  hasMethod(id: string): boolean {
    return this.methods.has(id);
  }

  /** Unregister a method */
  unregisterMethod(id: string): boolean {
    return this.methods.delete(id);
  }
}

/** Singleton registry instance */
export const methodRegistry = new MethodRegistry();
