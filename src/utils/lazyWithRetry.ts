import { lazy, type ComponentType, type LazyExoticComponent } from 'react';

const RELOAD_WINDOW_MS = 15_000;

function isChunkLoadError(error: unknown): boolean {
  if (!(error instanceof Error)) return false;
  const msg = error.message.toLowerCase();
  return (
    msg.includes('failed to fetch dynamically imported module') ||
    msg.includes('importing a module script failed') ||
    msg.includes('error loading dynamically imported module') ||
    msg.includes('loading chunk') ||
    msg.includes('loading css chunk') ||
    msg.includes('outdated optimize dep')
  );
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

export function lazyWithRetry<T extends ComponentType<any>>(
  importer: () => Promise<{ default: T }>,
  chunkKey: string
): LazyExoticComponent<T> {
  return lazy(async () => {
    const retryDelays = [250, 600];
    let lastError: unknown;

    for (let attempt = 0; attempt <= retryDelays.length; attempt += 1) {
      try {
        const mod = await importer();
        try {
          window.sessionStorage.removeItem(`chunk-retry:${chunkKey}`);
        } catch {
          // Ignore storage access restrictions
        }
        return mod;
      } catch (err) {
        lastError = err;
        if (!isChunkLoadError(err) || attempt === retryDelays.length) {
          break;
        }
        await delay(retryDelays[attempt]);
      }
    }

    if (typeof window !== 'undefined' && isChunkLoadError(lastError)) {
      const storageKey = `chunk-retry:${chunkKey}`;
      let shouldReload = true;
      try {
        const lastReloadRaw = window.sessionStorage.getItem(storageKey);
        const lastReloadAt = lastReloadRaw ? Number(lastReloadRaw) : 0;
        if (lastReloadAt && Date.now() - lastReloadAt < RELOAD_WINDOW_MS) {
          shouldReload = false;
        } else {
          window.sessionStorage.setItem(storageKey, String(Date.now()));
        }
      } catch {
        shouldReload = false;
      }

      if (shouldReload) {
        window.location.reload();
        // Keep Suspense fallback visible while the browser navigates/reloads
        return new Promise<{ default: T }>(() => {});
      }
    }

    throw lastError;
  });
}
