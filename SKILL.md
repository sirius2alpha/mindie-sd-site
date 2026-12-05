---
name: mindie-sd-site-ops
description: Maintain and update the standalone MindIE SD official website and engineering blog (mindie-sd-site). Use whenever updating the website for a new MindIE SD release (e.g., 3.3.0), publishing a new technical blog post or paper digest, updating supported models / benchmarks / launch commands, checking media asset hygiene, or troubleshooting GitHub Pages CI/CD deployment.
---

# MindIE SD Website & Blog Operations Skill

This skill governs all maintenance operations for the standalone **MindIE SD Website & Engineering Blog** repository (`mindie-sd-site`).

## Non-Negotiable Rules

1. **Public Grounding Only**: Every version number, API signature, benchmark latency, hardware spec, and paper citation MUST come from publicly released `Ascend/MindIE-SD` docs (`docs/zh/release_note.md`, `docs/zh/features/*.md`, `README.md`, `examples/`) or public arXiv/conference papers. Never fabricate numbers or leak unreleased internal hardware codenames.
2. **Pragmatic Engineering Tone**: Keep Chinese and English copy concise, concrete, and technical ("务实、所言有物"). No exaggerated ad slogans or decorative gimmicks.
3. **Visual Restraint**: Preserve the Apple HIG / sculpted dark-glass aesthetic—do not reintroduce spinning border beams, spiderweb canvas particles, or noisy flashing scanlines.
4. **Always Pass the Gate**: Run `npm run build` (which runs `scripts/check_content.mjs` → `tsc` → `vite build` → `scripts/generate_feeds.mjs`) and confirm exit code `0` before finishing any edit or opening a PR.
5. **Asset Size Discipline**: Keep local diagrams `< 2 MB` and GIFs `< 4 MB` under `public/assets/`. Never commit raw `.mp4` videos `> 8 MB` into Git—host large videos as GitHub Releases assets and reference the external HTTPS URL.

---

## Workflow A: MindIE SD Version Release Update (e.g., `3.2.0 → 3.3.0`)

**Trigger**: User says "更新到 3.3.0", "同步新版本 release_note 到官网", or provides an updated MindIE-SD `release_note.md` / `supported_matrix.md` / `README.md`.

### Step-by-Step Procedure

1. **Collect Upstream Release Facts** (read minimal files from upstream `MindIE-SD`):
   - `docs/zh/release_note.md` (new version number, paired CANN/TorchNPU/MindCluster versions, new features & public APIs)
   - `docs/zh/features/supported_matrix.md` & `examples/*/infer.md` (newly supported models, frameworks, hardware, runnable CLI flags)
   - `README.md` (`Latest News` & `Paper Citations`)

2. **Update Fallback Release Metadata & Showcase Config**:
   - Edit `src/data/releaseConfig.ts`: bump `version`, `shortVersion`, `releaseDate`, `cannVersion`, `torchNpuVersion`, `mindClusterVersion`. (Navbar / Hero / Footer automatically live-fetch latest PyPI version via `src/utils/usePypiVersion.ts` and link to `https://pypi.org/project/mindiesd/`, falling back to `releaseConfig.ts`.)
   - Edit `src/data/showcaseConfig.ts`: update `SHOWCASE_MEDIA` (`baselineVideoUrl` / `optimizedVideoUrl` for the split-screen MiniMax-H3 video slider) and `MINIMAX_H3_BENCHMARKS` when updated. Keep `src/components/FlashGenPromo.tsx` focused as a distinct external sister-repo card for `Ascend/FlashGen`.
   - Sync `"version"` in `package.json`.

3. **Update Structured Site Data**:
   - `src/data/models.ts`: add new models/frameworks/hardware entries; keep the top 8 flagship models at the top of `SUPPORTED_MODELS`.
   - `src/data/siteData.ts`:
     - Prepend new milestones to `NEWS_TIMELINE`.
     - Add any new papers + exact BibTeX to `PAPERS`.
     - Update `WAN_MULTI_NPU_BENCHMARKS` / `WAN_CACHE_DEMOS` if new benchmark datasets are provided.
     - Update `COMPOSER_MODELS` / `buildComposerRecipe()` if new flagship launch commands are added.

4. **Update Hero KPIs & Architecture Bento (Conditional)**:
   - Inspect `src/components/HomePage.tsx` (4 KPI telemetry cards) and `src/components/TechBento.tsx` (4 Bento tiles).
   - Update ONLY if the new release establishes new headline metrics or replaces a flagship capability.

5. **Draft & Publish the Release Blog Post**:
   - Copy `src/content/blog/_TEMPLATE.md` to `src/content/blog/mindie-sd-<major>-<minor>-release.md`.
   - Set `featured: true` on the new release post and flip the previous release post to `featured: false`.
   - Structure the post around real public APIs, new kernels, verified benchmarks, and upgrade notes from `release_note.md`.

6. **Verify & Deliver**:
   - Run `npm run build` and inspect stdout for zero errors and zero warnings from `check_content.mjs` and `generate_feeds.mjs`.
   - Visually verify (`npm run preview`) across Desktop Dark/Light, EN/中文, and Mobile `390×844` when UI components changed.

---

## Workflow B: Publishing a New Technical Blog Post or Paper Digest

**Trigger**: User wants to publish a new engineering blog, paper reading note, optimization case study, or convert an existing doc/PDF into a blog post.

### Step-by-Step Procedure

1. **Create Markdown File**:
   - Choose a lowercase kebab-case filename under `src/content/blog/<slug>.md` (never prefix with `_`, which is reserved for templates/drafts).
   - Copy frontmatter schema from `src/content/blog/_TEMPLATE.md`.

2. **Populate Attribution Accurately**:
   - Set `author`, `authorRole`, `authorInitials`, and `sourceDoc`.
   - For paper digests, credit the real paper authors (from the PDF / arXiv) and mark `Paper Digest` in `authorRole`. Never fabricate individual attribution.

3. **Format Body for Clean Rendering**:
   - Use `##` and `###` headings so the Sticky TOC builds cleanly.
   - Use standard fenced code blocks with language tags (`python`, `bash`, `json`, `cpp`, `text`).
   - Use Unicode / inline code math (`Q_max = 7.25`, `O(N²)`, `Pᵢⱼ`) rather than raw `$$` LaTeX blocks.
   - Copy new figures into `public/assets/` and reference via relative `./assets/<file>` (never absolute `/assets/`).

4. **Validate**:
   - Run `npm run build` (`check_content.mjs` verifies frontmatter fields, date format, unique slug, valid category, unbroken `./assets/` links, and file sizes; `generate_feeds.mjs` updates `dist/rss.xml` and `dist/sitemap.xml`).

---

## Workflow C: Publishing, CI/CD & Organization Transfer

- **Normal Publication**: Commit to a feature branch, open a PR to `main` (CI runs `npm ci && npm run build`), merge to `main` → `.github/workflows/deploy.yml` auto-deploys `dist/` to GitHub Pages.
- **Subpath & Custom Domain Compatibility**: Keep `base: './'` in `vite.config.ts`, hash routing (`#/blog/:slug`), `public/404.html`, and `public/.nojekyll` intact so the bundle works under both `https://<user>.github.io/<repo>/` and root/custom domains.
- **Official Org Transfer**: Update `siteUrl` in `src/data/releaseConfig.ts` to match the new domain so `rss.xml` and `sitemap.xml` emit accurate canonical URLs.

---

## Quick File Map

| Task | Files to Edit |
| :--- | :--- |
| Bump version (`3.3.2 → 3.4.0`) | `src/data/releaseConfig.ts`, `package.json` (live PyPI auto-syncs via `src/utils/usePypiVersion.ts`) |
| Replace MiniMax-H3 split-compare MP4 videos | `src/data/showcaseConfig.ts`, `public/assets/minimax_h3_*.mp4`, `src/components/ShowcaseWindow.tsx` |
| Edit sister-repo spotlight (`Ascend/FlashGen`) | `src/components/FlashGenPromo.tsx`, `src/data/showcaseConfig.ts` |
| Add/edit blog post | `src/content/blog/<slug>.md`, `public/assets/*` |
| Add/edit paper & BibTeX | `src/data/siteData.ts` (`PAPERS`) |
| Add/edit supported models | `src/data/models.ts` (`SUPPORTED_MODELS`) |
| Update benchmarks / launch CLI | `src/data/siteData.ts` (`WAN_MULTI_NPU_BENCHMARKS`, `buildComposerRecipe`) |
| Update Hero KPIs / Bento | `src/components/HomePage.tsx`, `src/components/TechBento.tsx` |
| Update ecosystem marquee | `src/components/ModelsMatrix.tsx` (`PARTNERS`) |
| Update CI/Pages deployment | `.github/workflows/deploy.yml` |
