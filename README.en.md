English | [简体中文](./README.md)

# MindIE SD Official Website & Engineering Blog

Standalone showcase website and Markdown engineering blog for **MindIE SD** (Mind Inference Engine Stable Diffusion), decoupled from the core Python/AscendC repository ([`Ascend/MindIE-SD`](https://gitcode.com/Ascend/MindIE-SD)).

- **Live Site**: https://sirius2alpha.github.io/mindie-sd-site/
- **Engineering Blog**: https://sirius2alpha.github.io/mindie-sd-site/#/blog
- **RSS Feed**: https://sirius2alpha.github.io/mindie-sd-site/rss.xml
- **API Docs (Sphinx / Read the Docs)**: https://mindie-sd.readthedocs.io/

---

## 1. Repository Layout

```text
.
├── .github/
│   ├── workflows/deploy.yml       # PR validation + auto-deploy to GitHub Pages on main
│   └── PULL_REQUEST_TEMPLATE.md   # Release / Blog PR checklist
├── AGENTS.md                      # AI Agent entry pointer
├── SKILL.md                       # AI Agent SOP for version releases & blog publishing
├── scripts/
│   ├── check_content.mjs          # Frontmatter, slug, broken-link & asset-size gate
│   └── generate_feeds.mjs         # Auto-generates dist/rss.xml & dist/sitemap.xml
├── public/
│   ├── assets/                    # Diagrams & lightweight comparison GIFs (<= 2 MB ideal)
│   ├── 404.html                   # SPA hash-route fallback for GitHub Pages
│   └── .nojekyll                  # Disable GitHub Jekyll filtering
└── src/
    ├── content/blog/
    │   ├── _TEMPLATE.md           # Copy-ready blog template (ignored by bundler)
    │   └── *.md                   # Published blog posts (auto-discovered via Vite glob)
    ├── data/
    │   ├── releaseConfig.ts       # ★ Fallback version & stack metadata (navbar auto-syncs live PyPI)
    │   ├── showcaseConfig.ts      # ★ MiniMax-H3 comparison videos, 33B benchmarks & FlashGen links
    │   ├── siteData.ts            # Papers/BibTeX, news, CLI composer recipes
    │   └── models.ts              # 31+ supported models matrix
    ├── utils/usePypiVersion.ts    # Live PyPI latest version hook linking to pypi.org/project/mindiesd/
    ├── components/                # React UI sections (including standalone FlashGenPromo.tsx)
    └── styles/theme.css           # Design system (Dark/Light, responsive)
```

---

## 2. Local Development & Verification

Requires **Node.js 20+**.

```bash
npm ci
npm run dev       # Local dev server with hot reload
npm run check     # Validate blog frontmatter, slugs, asset links & file sizes
npm run build     # Run check + tsc + vite build + generate rss.xml & sitemap.xml
npm run preview   # Preview built static dist/ locally
```

---

## 3. How to Publish a New Blog Post / Paper Digest

No React or TypeScript edits are required. Contributors without local Node.js can submit a PR directly from the GitHub web UI.

1. Copy [`src/content/blog/_TEMPLATE.md`](src/content/blog/_TEMPLATE.md) to `src/content/blog/<your-kebab-slug>.md` (remove the leading `_`).
2. Fill in all required YAML frontmatter fields (`slug`, `title`, `titleZh`, `date`, `author`, `authorRole`, `authorInitials`, `category`, `summary`, `summaryZh`, `featured`). Keep **at most one** post marked `featured: true`.
3. Place images under `public/assets/` and reference them as `./assets/<filename>`. Keep PNG/JPG `< 2 MB` and GIFs `< 4 MB`. Host large `.mp4` videos via **GitHub Releases** assets rather than committing them to Git.
4. Use standard `##` / `###` headings, fenced code blocks, and Unicode/code math (avoid raw `$$` LaTeX blocks).
5. Open a Pull Request to `main`. GitHub Actions validates `npm run build` automatically; once merged, the live site and `rss.xml` refresh in ~1 minute.

---

## 4. How to Update the Website for a New MindIE SD Release (e.g. `3.3.0`)

Reference upstream [`Ascend/MindIE-SD`](https://gitcode.com/Ascend/MindIE-SD) (`docs/zh/release_note.md`, `docs/zh/features/supported_matrix.md`, `README.md`, `examples/`) and update in a single PR:

1. **Bump Fallback Version Metadata**: Update `src/data/releaseConfig.ts` (`version`, `shortVersion`, `releaseDate`, `cannVersion`, `torchNpuVersion`, `mindClusterVersion`) and `package.json`. The top-left navbar pill, Hero badge, Footer, and CLI snippets automatically live-fetch the latest release from PyPI (`src/utils/usePypiVersion.ts`) and link directly to `https://pypi.org/project/mindiesd/`, falling back to `releaseConfig.ts` offline.
2. **Update Flagship Comparison Video & Benchmarks**: Update `src/data/showcaseConfig.ts` (`SHOWCASE_MEDIA.baselineVideoUrl` / `optimizedVideoUrl` for the split-screen MiniMax-H3 video slider, and `MINIMAX_H3_BENCHMARKS`). The standalone sister-repo card lives in `src/components/FlashGenPromo.tsx`.
2. **Sync Model & Hardware Matrix**: Update `src/data/models.ts` (keep top 8 flagship models first).
3. **Update Papers, News, Benchmarks & Recipes**: Update `NEWS_TIMELINE`, `PAPERS`, benchmark datasets, and `buildComposerRecipe()` in `src/data/siteData.ts`.
4. **Update Hero KPIs & Bento Highlights (When Headline Metrics Change)**: Update `src/components/HomePage.tsx` and `src/components/TechBento.tsx`.
5. **Publish Release Blog Post**: Create `src/content/blog/mindie-sd-3-3-release.md` with `featured: true`, and flip the previous release post to `featured: false`.
6. **Verify & Merge**: Run `npm run build` and check Dark/Light, EN/中文, and Mobile `390px` layout before merging to `main`.

> **AI Agent Shortcut**: See [`SKILL.md`](SKILL.md) and [`AGENTS.md`](AGENTS.md) at the repository root.

---

## 5. CI/CD, Official Org Transfer & Custom Domain

- **PR Gate & Auto-Deploy**: `.github/workflows/deploy.yml` validates every PR and deploys `dist/` to GitHub Pages on push to `main`.
- **Transferring to an Official Org**: Uses relative `base: './'` and Hash routing (`#/blog/...`), so transferring requires zero UI code edits—just set **Settings → Pages → Source: GitHub Actions** and update `siteUrl` in `src/data/releaseConfig.ts`.
- **Custom Domain & China Mirror**: Add `public/CNAME` for a custom domain; optionally mirror the same GitHub repository on Cloudflare Pages (`npm run build` / `dist`).

---

## 6. Compliance & License

- Publish only publicly released facts, metrics, models, and papers from `Ascend/MindIE-SD` or public preprints.
- Licensed under **Mulan PSL v2** ([`LICENSE.md`](LICENSE.md)).
