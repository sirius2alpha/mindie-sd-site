import { useEffect, useState } from 'react';
import { RELEASE_CONFIG } from '../data/releaseConfig';

const CACHE_KEY = 'mindiesd-pypi-latest';
const CACHE_TTL_MS = 15 * 60 * 1000;

interface CachedVersion {
  version: string;
  fetchedAt: number;
}

/**
 * Fetches the live latest `mindiesd` version from PyPI's CORS-enabled JSON API.
 * Falls back immediately to RELEASE_CONFIG.version if offline or blocked.
 */
export function usePypiVersion(): string {
  const [version, setVersion] = useState<string>(() => {
    try {
      const raw = sessionStorage.getItem(CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CachedVersion;
        if (parsed.version && Date.now() - parsed.fetchedAt < CACHE_TTL_MS) {
          return parsed.version;
        }
      }
    } catch {
      // Ignore storage access errors
    }
    return RELEASE_CONFIG.version;
  });

  useEffect(() => {
    let cancelled = false;
    try {
      const raw = sessionStorage.getItem(CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CachedVersion;
        if (parsed.version && Date.now() - parsed.fetchedAt < CACHE_TTL_MS) {
          return;
        }
      }
    } catch {
      // Proceed to fetch
    }

    fetch('https://pypi.org/pypi/mindiesd/json')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        const latest = data?.info?.version;
        if (!cancelled && typeof latest === 'string' && latest.trim()) {
          setVersion(latest.trim());
          try {
            sessionStorage.setItem(
              CACHE_KEY,
              JSON.stringify({ version: latest.trim(), fetchedAt: Date.now() })
            );
          } catch {
            // Ignore quota errors
          }
        }
      })
      .catch(() => {
        // Offline or network blocked: keep RELEASE_CONFIG.version silently
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return version;
}
