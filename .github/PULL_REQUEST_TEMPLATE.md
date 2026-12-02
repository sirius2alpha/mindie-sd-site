## Change Type

- [ ] New technical blog post / paper digest (`src/content/blog/*.md`)
- [ ] MindIE SD version release update (`src/data/releaseConfig.ts`, models, news, release blog)
- [ ] Model matrix / benchmark / launch recipe update (`src/data/models.ts`, `src/data/siteData.ts`)
- [ ] UI / styling / CI improvement

## Pre-Merge Checklist

- [ ] Ran `npm run build` locally with zero errors (`check_content.mjs` + `tsc` + `vite build` + feeds)
- [ ] All metrics, APIs, and hardware names come from publicly released `Ascend/MindIE-SD` docs or public papers
- [ ] New images under `public/assets/` are compressed (`< 2 MB` recommended; large videos hosted via GitHub Releases)
- [ ] At most one blog post has `featured: true`
- [ ] Verified both Dark/Light themes and EN/中文 UI if components were modified
