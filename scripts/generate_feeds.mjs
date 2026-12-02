#!/usr/bin/env node
/**
 * Post-build generator for dist/rss.xml and dist/sitemap.xml.
 * Runs automatically at the end of `npm run build`.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const BLOG_DIR = path.join(ROOT, 'src', 'content', 'blog');
const DIST_DIR = path.join(ROOT, 'dist');
const RELEASE_CFG = path.join(ROOT, 'src', 'data', 'releaseConfig.ts');

function getSiteUrl() {
  if (process.env.SITE_URL) {
    return process.env.SITE_URL.replace(/\/?$/, '/');
  }
  const src = fs.readFileSync(RELEASE_CFG, 'utf8');
  const m = src.match(/siteUrl:\s*['"]([^'"]+)['"]/);
  return (m ? m[1] : 'https://sirius2alpha.github.io/mindie-sd-site/').replace(/\/?$/, '/');
}

function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function readPosts() {
  if (!fs.existsSync(BLOG_DIR)) return [];
  const files = fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith('.md') && !f.startsWith('_'));
  const posts = [];
  for (const file of files) {
    const raw = fs.readFileSync(path.join(BLOG_DIR, file), 'utf8');
    const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!match) continue;
    const meta = {};
    for (const line of match[1].split(/\r?\n/)) {
      const idx = line.indexOf(':');
      if (idx === -1) continue;
      const key = line.slice(0, idx).trim();
      const val = line.slice(idx + 1).trim().replace(/^["']|["']$/g, '');
      meta[key] = val;
    }
    posts.push({
      slug: meta.slug || file.replace(/\.md$/, ''),
      title: meta.title || file,
      date: meta.date || '2026-10-15',
      author: meta.author || 'MindIE SD Team',
      category: meta.category || 'Engineering',
      summary: meta.summary || '',
    });
  }
  return posts.sort((a, b) => b.date.localeCompare(a.date));
}

if (!fs.existsSync(DIST_DIR)) {
  console.error('dist/ not found. Run vite build first.');
  process.exit(1);
}

const siteUrl = getSiteUrl();
const posts = readPosts();
const buildDate = new Date().toUTCString();

const rssItems = posts
  .map((p) => {
    const url = `${siteUrl}#/blog/${p.slug}`;
    const pubDate = new Date(`${p.date}T00:00:00Z`).toUTCString();
    return `    <item>
      <title>${escapeXml(p.title)}</title>
      <link>${escapeXml(url)}</link>
      <guid isPermaLink="true">${escapeXml(url)}</guid>
      <pubDate>${pubDate}</pubDate>
      <category>${escapeXml(p.category)}</category>
      <author>${escapeXml(p.author)}</author>
      <description>${escapeXml(p.summary)}</description>
    </item>`;
  })
  .join('\n');

const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>MindIE SD Engineering Blog</title>
    <link>${escapeXml(siteUrl)}</link>
    <atom:link href="${escapeXml(siteUrl)}rss.xml" rel="self" type="application/rss+xml" />
    <description>Technical deep dives on Ascend NPU kernels, quantization, sparse attention, graph compilation, and distributed video inference.</description>
    <language>en-us</language>
    <lastBuildDate>${buildDate}</lastBuildDate>
${rssItems}
  </channel>
</rss>
`;

const today = new Date().toISOString().slice(0, 10);
const sitemapUrls = [
  `  <url><loc>${escapeXml(siteUrl)}</loc><lastmod>${today}</lastmod><priority>1.0</priority></url>`,
  `  <url><loc>${escapeXml(siteUrl)}#/blog</loc><lastmod>${today}</lastmod><priority>0.9</priority></url>`,
  ...posts.map(
    (p) =>
      `  <url><loc>${escapeXml(`${siteUrl}#/blog/${p.slug}`)}</loc><lastmod>${p.date}</lastmod><priority>0.8</priority></url>`
  ),
].join('\n');

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls}
</urlset>
`;

fs.writeFileSync(path.join(DIST_DIR, 'rss.xml'), rssXml, 'utf8');
fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
console.log(`✅ Generated dist/rss.xml (${posts.length} posts) and dist/sitemap.xml.`);
