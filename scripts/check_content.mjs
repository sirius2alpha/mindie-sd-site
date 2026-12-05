#!/usr/bin/env node
/**
 * MindIE SD Site Content & Asset Quality Gate
 * Validates blog Markdown frontmatter, broken local asset links, duplicate slugs,
 * featured post hygiene, and binary asset file sizes before build / PR merge.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const BLOG_DIR = path.join(ROOT, 'src', 'content', 'blog');
const ASSETS_DIR = path.join(ROOT, 'public', 'assets');

const ALLOWED_CATEGORIES = new Set([
  'Release',
  'Quantization',
  'Sparse Attention',
  'Compiler',
  'Distributed',
  'Agent-Native',
  'Case Study',
  'Engineering',
]);

const REQUIRED_FIELDS = [
  'slug',
  'title',
  'titleZh',
  'date',
  'author',
  'authorRole',
  'category',
  'summary',
  'summaryZh',
];

const WARN_ASSET_BYTES = 2.5 * 1024 * 1024; // 2.5 MB
const MAX_ASSET_BYTES = 8 * 1024 * 1024; // 8 MB hard limit for images/GIFs
const MAX_VIDEO_BYTES = 16 * 1024 * 1024; // 16 MB limit for local MP4 preview assets

const errors = [];
const warnings = [];

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return null;
  const [, fmBlock, body] = match;
  const meta = {};
  for (const line of fmBlock.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const idx = trimmed.indexOf(':');
    if (idx === -1) continue;
    const key = trimmed.slice(0, idx).trim();
    const val = trimmed.slice(idx + 1).trim();
    if (val.startsWith('[') && val.endsWith(']')) {
      meta[key] = val
        .slice(1, -1)
        .split(',')
        .map((s) => s.trim().replace(/^["']|["']$/g, ''))
        .filter(Boolean);
    } else if (val === 'true' || val === 'false') {
      meta[key] = val === 'true';
    } else {
      meta[key] = val.replace(/^["']|["']$/g, '');
    }
  }
  return { meta, body };
}

function checkLocalAsset(assetRef, sourceFile) {
  if (!assetRef || /^https?:\/\//i.test(assetRef)) return;
  const cleaned = assetRef.replace(/^\.\//, '').replace(/^\//, '').split('?')[0];
  const fullPath = path.join(ROOT, 'public', cleaned);
  if (!fs.existsSync(fullPath)) {
    errors.push(`[${sourceFile}] Broken local asset reference: "${assetRef}" (expected ${fullPath})`);
  }
}

// 1. Validate blog Markdown files
if (!fs.existsSync(BLOG_DIR)) {
  errors.push(`Missing blog directory: ${BLOG_DIR}`);
} else {
  const files = fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
    .sort();

  const seenSlugs = new Set();
  const featuredPosts = [];

  for (const file of files) {
    const raw = fs.readFileSync(path.join(BLOG_DIR, file), 'utf8');
    const parsed = parseFrontmatter(raw);
    if (!parsed) {
      errors.push(`[${file}] Missing YAML frontmatter block (--- ... ---).`);
      continue;
    }

    const { meta, body } = parsed;

    for (const field of REQUIRED_FIELDS) {
      if (!meta[field] || String(meta[field]).trim() === '') {
        errors.push(`[${file}] Missing required frontmatter field: "${field}".`);
      }
    }

    if (meta.slug) {
      if (!/^[a-z0-9-]+$/.test(meta.slug)) {
        errors.push(`[${file}] Invalid slug "${meta.slug}" (use lowercase kebab-case: a-z, 0-9, -).`);
      }
      if (seenSlugs.has(meta.slug)) {
        errors.push(`[${file}] Duplicate slug "${meta.slug}".`);
      }
      seenSlugs.add(meta.slug);
    }

    if (meta.date && !/^\d{4}-\d{2}-\d{2}$/.test(meta.date)) {
      errors.push(`[${file}] Invalid date "${meta.date}" (expected YYYY-MM-DD).`);
    }

    if (meta.category && !ALLOWED_CATEGORIES.has(meta.category)) {
      errors.push(
        `[${file}] Unknown category "${meta.category}". Allowed: ${Array.from(ALLOWED_CATEGORIES).join(', ')}.`
      );
    }

    if (meta.featured === true) {
      featuredPosts.push(file);
    }

    if (meta.coverImage) {
      checkLocalAsset(meta.coverImage, file);
    }

    // Check inline Markdown image references ![alt](path)
    for (const m of body.matchAll(/!\[[^\]]*\]\(([^)]+)\)/g)) {
      checkLocalAsset(m[1].trim(), file);
    }

    // Warn on raw LaTeX delimiters since blog renders Markdown without KaTeX
    if (/\$\$[\s\S]+?\$\$|\\frac\{|\\begin\{/.test(body)) {
      warnings.push(`[${file}] Detected raw LaTeX tokens ($$ / \\frac / \\begin); use clean Unicode/code math.`);
    }
  }

  if (featuredPosts.length > 1) {
    warnings.push(
      `Multiple posts marked featured: true (${featuredPosts.join(', ')}). Recommend keeping only 1 featured post.`
    );
  }
}

// 2. Check asset sizes in public/assets/
if (fs.existsSync(ASSETS_DIR)) {
  for (const name of fs.readdirSync(ASSETS_DIR)) {
    const full = path.join(ASSETS_DIR, name);
    const stat = fs.statSync(full);
    if (!stat.isFile()) continue;
    const isVideo = /\.(mp4|webm)$/i.test(name);
    const hardLimit = isVideo ? MAX_VIDEO_BYTES : MAX_ASSET_BYTES;
    if (stat.size > hardLimit) {
      errors.push(
        `[assets/${name}] File size ${(stat.size / 1024 / 1024).toFixed(2)} MB exceeds ${(hardLimit / 1024 / 1024).toFixed(0)} MB limit. Host large videos via GitHub Releases.`
      );
    } else if (stat.size > WARN_ASSET_BYTES) {
      warnings.push(
        `[assets/${name}] Large asset (${(stat.size / 1024 / 1024).toFixed(2)} MB). Consider compressing or hosting MP4 via GitHub Releases before pushing.`
      );
    }
  }
}

if (warnings.length > 0) {
  console.warn('\n⚠️  Content warnings:');
  for (const w of warnings) console.warn(`  - ${w}`);
}

if (errors.length > 0) {
  console.error('\n❌ Content check failed:');
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log('✅ Content check passed (blog frontmatter, slugs, asset links & sizes verified).');
