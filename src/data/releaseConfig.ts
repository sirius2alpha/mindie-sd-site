/**
 * Single Source of Truth for MindIE SD website release metadata.
 * Note: Navbar/Hero/Footer also fetch live latest version from PyPI
 * (https://pypi.org/pypi/mindiesd/json) and fall back to `version` here when offline.
 */
export const RELEASE_CONFIG = {
  /** Fallback semantic version (synced with latest PyPI release) */
  version: '3.3.2',
  /** Short major.minor label */
  shortVersion: '3.3.2',
  /** Release date (YYYY-MM-DD) */
  releaseDate: '2026-12-03',
  /** Paired stack versions from docs/zh/release_note.md */
  cannVersion: '9.2.0',
  torchNpuVersion: '26.2.0',
  mindClusterVersion: '26.2.0',
  /** Canonical site URL used for RSS feed & sitemap generation */
  siteUrl: 'https://sirius2alpha.github.io/mindie-sd-site/',
} as const;
