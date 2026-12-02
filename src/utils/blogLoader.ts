import { Marked } from 'marked';
import hljs from 'highlight.js/lib/core';
import python from 'highlight.js/lib/languages/python';
import bash from 'highlight.js/lib/languages/bash';
import json from 'highlight.js/lib/languages/json';
import cpp from 'highlight.js/lib/languages/cpp';
import plaintext from 'highlight.js/lib/languages/plaintext';

hljs.registerLanguage('python', python);
hljs.registerLanguage('py', python);
hljs.registerLanguage('bash', bash);
hljs.registerLanguage('sh', bash);
hljs.registerLanguage('shell', bash);
hljs.registerLanguage('json', json);
hljs.registerLanguage('cpp', cpp);
hljs.registerLanguage('text', plaintext);
hljs.registerLanguage('bibtex', plaintext);

export interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface BlogPost {
  slug: string;
  title: string;
  titleZh: string;
  date: string;
  author: string;
  authorRole: string;
  authorInitials: string;
  sourceDoc?: string;
  category: string;
  tags: string[];
  readTime: string;
  metricBadge: string;
  featured: boolean;
  coverImage?: string;
  summary: string;
  summaryZh: string;
  markdown: string;
  html: string;
  toc: TocItem[];
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'");
}

function slugifyHeading(text: string): string {
  return decodeHtmlEntities(text)
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[^\w\u4e00-\u9fa5\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

function parseFrontmatter(raw: string): { meta: Record<string, string | string[] | boolean>; body: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    return { meta: {}, body: raw };
  }

  const [, fmBlock, body] = match;
  const meta: Record<string, string | string[] | boolean> = {};

  for (const line of fmBlock.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const colonIdx = trimmed.indexOf(':');
    if (colonIdx === -1) continue;

    const key = trimmed.slice(0, colonIdx).trim();
    let val = trimmed.slice(colonIdx + 1).trim();

    if (val.startsWith('[') && val.endsWith(']')) {
      meta[key] = val
        .slice(1, -1)
        .split(',')
        .map((item) => item.trim().replace(/^["']|["']$/g, ''))
        .filter(Boolean);
    } else if (val === 'true' || val === 'false') {
      meta[key] = val === 'true';
    } else {
      meta[key] = val.replace(/^["']|["']$/g, '');
    }
  }

  return { meta, body };
}

function renderMarkdownWithToc(markdown: string): { html: string; toc: TocItem[] } {
  const toc: TocItem[] = [];
  const usedIds = new Set<string>();

  const markedInstance = new Marked({
    gfm: true,
    breaks: false,
    renderer: {
      heading({ tokens, depth }) {
        const rendered = this.parser.parseInline(tokens);
        const plain = decodeHtmlEntities(rendered.replace(/<[^>]+>/g, ''));
        let id = slugifyHeading(plain) || `section-${toc.length + 1}`;
        let counter = 2;
        while (usedIds.has(id)) {
          id = `${id}-${counter++}`;
        }
        usedIds.add(id);

        if (depth === 2 || depth === 3) {
          toc.push({ id, text: plain, level: depth });
        }

        return `<h${depth} id="${id}">${rendered}</h${depth}>\n`;
      },
      code({ text, lang }) {
        const language = lang && hljs.getLanguage(lang) ? lang : 'plaintext';
        const highlighted =
          language !== 'plaintext'
            ? hljs.highlight(text, { language }).value
            : text
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;');
        const label = (lang || 'code').toUpperCase();
        return `<div class="msd-code-window" style="margin:1.4rem 0 1.65rem;"><div class="msd-code-header"><span>${label}</span></div><pre style="margin:0;border:none;border-radius:0;"><code class="hljs language-${language}">${highlighted}</code></pre></div>\n`;
      },
    },
  });

  const html = markedInstance.parse(markdown) as string;
  return { html, toc };
}

const rawModules = import.meta.glob('../content/blog/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

let cachedPosts: BlogPost[] | null = null;

export function getAllBlogPosts(): BlogPost[] {
  if (cachedPosts) return cachedPosts;

  const posts: BlogPost[] = Object.entries(rawModules)
    .filter(([path]) => {
      const filename = path.split('/').pop() || '';
      // Ignore template / draft files prefixed with underscore (e.g., _TEMPLATE.md)
      return !filename.startsWith('_');
    })
    .map(([path, raw]) => {
    const filename = path.split('/').pop() || 'post.md';
    const fallbackSlug = filename.replace(/\.md$/, '');
    const { meta, body } = parseFrontmatter(raw);
    const { html, toc } = renderMarkdownWithToc(body);

    const authorName = (meta.author as string) || 'MindIE SD Team';
    const fallbackInitials = authorName
      .split(/[\s,]+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((s) => s[0]?.toUpperCase() || '')
      .join('');

    return {
      slug: (meta.slug as string) || fallbackSlug,
      title: (meta.title as string) || fallbackSlug,
      titleZh: (meta.titleZh as string) || (meta.title as string) || fallbackSlug,
      date: (meta.date as string) || '2026-10-15',
      author: authorName,
      authorRole: (meta.authorRole as string) || 'MindIE SD Engineering',
      authorInitials: (meta.authorInitials as string) || fallbackInitials || 'MS',
      sourceDoc: (meta.sourceDoc as string) || undefined,
      category: (meta.category as string) || 'Engineering',
      tags: Array.isArray(meta.tags) ? meta.tags : [],
      readTime: (meta.readTime as string) || '8 min read',
      metricBadge: (meta.metricBadge as string) || 'DEEP DIVE',
      featured: Boolean(meta.featured),
      coverImage: (meta.coverImage as string) || undefined,
      summary: (meta.summary as string) || '',
      summaryZh: (meta.summaryZh as string) || (meta.summary as string) || '',
      markdown: body,
      html,
      toc,
    };
  });

  posts.sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    return b.date.localeCompare(a.date);
  });

  cachedPosts = posts;
  return posts;
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return getAllBlogPosts().find((p) => p.slug === slug);
}
