/**
 * Single Source of Truth for MindIE SD website release metadata.
 * When releasing a new MindIE SD version (e.g. 3.3.0), update this file first!
 */
export const RELEASE_CONFIG = {
  /** Full semantic version shown in badges, code comments, and research headers */
  version: '3.2.0',
  /** Short major.minor label shown next to navbar/footer brand wordmark */
  shortVersion: '3.2',
  /** Release date (YYYY-MM-DD) */
  releaseDate: '2026-10-15',
  /** Paired stack versions from docs/zh/release_note.md */
  cannVersion: '9.2.0',
  torchNpuVersion: '26.2.0',
  mindClusterVersion: '26.2.0',
  /** Canonical site URL used for RSS feed & sitemap generation */
  siteUrl: 'https://sirius2alpha.github.io/mindie-sd-site/',
} as const;
