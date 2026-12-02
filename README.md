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
    │   ├── releaseConfig.ts       # ★ Single source of truth for version & stack metadata
    │   ├── siteData.ts            # Papers/BibTeX, benchmarks, news, CLI composer recipes
    │   └── models.ts              # 31+ supported models matrix
    ├── components/                # React UI sections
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

No React or TypeScript edits are required. Contributors without local Node.js can even submit a PR directly from the GitHub web UI.

### Step-by-Step
1. Copy [`src/content/blog/_TEMPLATE.md`](src/content/blog/_TEMPLATE.md) to `src/content/blog/<your-kebab-slug>.md` (remove the leading `_`).
2. Fill in all required YAML frontmatter fields:
   - `slug` (lowercase `a-z`, `0-9`, `-`, globally unique)
   - `title` & `titleZh`
   - `date` (`YYYY-MM-DD`)
   - `author`, `authorRole`, `authorInitials` (plus optional `sourceDoc`)
   - `category` (one of: `Release`, `Quantization`, `Sparse Attention`, `Compiler`, `Distributed`, `Agent-Native`, `Case Study`, `Engineering`)
   - `summary` & `summaryZh`
   - `featured` (`true` pins the post as the Blog hero; keep **at most one** `featured: true` across all posts)
3. Place supporting images under `public/assets/` and reference them as `./assets/<filename>` (not `/assets/`).
   - **Media Size Hygiene**: Keep PNG/JPG diagrams `< 2 MB` and GIFs `< 4 MB`. For HD `.mp4` comparison videos (`> 4 MB`), upload them to **GitHub Releases** on this repository and link the release asset URL to avoid bloating Git history.
4. Use clean Markdown tables, fenced code blocks, and Unicode/code math (avoid raw `$$` LaTeX blocks).
5. Open a Pull Request to `main`. GitHub Actions automatically runs `npm run build` (including `check_content.mjs` + TypeScript check). Once merged, the live site and `rss.xml` refresh automatically within ~1 minute.

---

## 4. How to Update the Website for a New MindIE SD Release (e.g. `3.3.0`)

When a new MindIE SD release lands in [`Ascend/MindIE-SD`](https://gitcode.com/Ascend/MindIE-SD) (referencing `docs/zh/release_note.md`, `docs/zh/features/supported_matrix.md`, and `README.md`), follow this checklist in a single PR:

1. **Bump Single-Source Version Metadata** (`src/data/releaseConfig.ts` + `package.json`):
   - Update `version` (`'3.3.0'`), `shortVersion` (`'3.3'`), `releaseDate`, `cannVersion`, `torchNpuVersion`, and `mindClusterVersion`.
   - Navbar, Footer, Hero badge, Research subtitle, and Composer command comments update automatically.
2. **Sync Model & Hardware Coverage** (`src/data/models.ts`):
   - Add newly adapted models/frameworks/hardware tiers from `supported_matrix.md` and `examples/`. Keep the top 8 flagship models first (displayed before table expansion).
3. **Update Papers, News, Benchmarks & Launch Recipes** (`src/data/siteData.ts`):
   - Prepend the new release milestone to `NEWS_TIMELINE`.
   - Add newly accepted/submitted papers + BibTeX entries to `PAPERS`.
   - Add or refresh verified benchmark rows (`WAN_MULTI_NPU_BENCHMARKS` or new model benchmarks) and `buildComposerRecipe()` commands.
4. **Update Hero KPIs & Bento Highlights (Only When Key Records Change)**:
   - Update the 4 KPI telemetry cards in `src/components/HomePage.tsx` and Bento highlights in `src/components/TechBento.tsx` if the new version introduces headline speedups or flagship subsystems.
5. **Publish the Release Blog Post**:
   - Create `src/content/blog/mindie-sd-3-3-release.md` with `featured: true`, and flip the previous release post (`mindie-sd-3-2-full-stack-ascend.md`) to `featured: false`.
6. **Verify & Merge**:
   - Run `npm run build` locally (or inspect the PR CI run) and verify both Dark/Light themes, EN/中文 copy, and Mobile width (`390px`).
   - Merge to `main` → GitHub Actions deploys automatically.

> **AI Agent Shortcut**: This repository includes [`SKILL.md`](SKILL.md) and [`AGENTS.md`](AGENTS.md) at the root. Point any coding agent at this repo along with the upstream `release_note.md` to execute the full release update checklist automatically.

---

## 5. CI/CD, Official Org Transfer & Custom Domain

### Automated GitHub Actions Pipeline (`.github/workflows/deploy.yml`)
- **On Pull Requests**: Runs `npm ci && npm run build` (`check_content.mjs` + `tsc` + `vite build` + `generate_feeds.mjs`) as a merge gate.
- **On Push to `main` (or manual `workflow_dispatch`)**: Builds and deploys `dist/` directly to GitHub Pages via official `actions/deploy-pages@v4`.

### Transferring to an Official GitHub Organization
The build uses relative asset paths (`base: './'`) and Hash routing (`#/blog/...`), so transferring this repo (e.g. to `Ascend/mindie-sd-site` or `mindie-sd/mindie-sd.github.io`) requires **no UI code changes**:
1. Transfer or push this repository to the target organization.
2. In **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.
3. Update `siteUrl` in `src/data/releaseConfig.ts` (for canonical RSS/sitemap URLs).
4. Optional **Custom Domain** (e.g. `mindiesd.ai`): add `public/CNAME`, point DNS `CNAME` to `<org>.github.io`, and enable **Enforce HTTPS**.
5. Optional **Mainland China Acceleration**: connect the same GitHub repository to Cloudflare Pages (build command `npm run build`, output directory `dist`) as a parallel mirror.

---

## 6. Content Compliance & Redlines

- Only publish **publicly released** facts, benchmark numbers, model names, and papers from `Ascend/MindIE-SD` or public arXiv preprints.
- Never commit internal/unreleased chip codenames, private server IPs/credentials, or unverified exploratory benchmark runs.
- Keep copy pragmatic and technically grounded—avoid exaggerated marketing slogans.
- Licensed under **Mulan PSL v2** (consistent with MindIE SD).
