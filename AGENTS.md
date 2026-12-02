# MindIE SD Site Agent Guide

This repository hosts the standalone official website and engineering blog for **MindIE SD**.

Before modifying website content, updating for a new MindIE SD release (e.g., `3.3.0`), publishing a blog post, or changing CI/CD settings, read and follow [`SKILL.md`](./SKILL.md) in the repository root.

## Mandatory Verification Gate

Every change MUST pass:

```bash
npm run build
```

This runs `scripts/check_content.mjs` (frontmatter, slug, broken-link, and asset-size checks) → `tsc` → `vite build` → `scripts/generate_feeds.mjs` (`rss.xml` + `sitemap.xml`).
