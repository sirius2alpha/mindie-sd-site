import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Calendar, ChevronRight, Clock, Search } from 'lucide-react';
import { Lang, REPO_LINKS } from '../data/siteData';
import { BlogPost } from '../utils/blogLoader';
import { SurfaceCard } from './TechEffects';

export interface ReturnOrigin {
  scrollY: number;
  sectionId: string | null;
  labelEn: string;
  labelZh: string;
}

interface BlogIndexProps {
  posts: BlogPost[];
  lang: Lang;
  onNavigate: (hash: string) => void;
  returnOrigin?: ReturnOrigin | null;
  onReturnHome?: () => void;
}

export const BlogIndex: React.FC<BlogIndexProps> = ({
  posts,
  lang,
  onNavigate,
  returnOrigin,
  onReturnHome,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [query, setQuery] = useState('');

  const categories = useMemo(() => {
    const set = new Set<string>(['All']);
    posts.forEach((p) => set.add(p.category));
    return Array.from(set);
  }, [posts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.titleZh.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.summaryZh.toLowerCase().includes(q) ||
        p.author.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [posts, selectedCategory, query]);

  const featured = filtered.find((p) => p.featured) || filtered[0];
  const rest = filtered.filter((p) => p.slug !== featured?.slug);

  return (
    <main className="msd-chapter" style={{ paddingTop: '52px' }}>
      <div className="msd-wrap">
        <div style={{ marginBottom: '1.5rem' }}>
          <button
            type="button"
            className="msd-link-action"
            style={{ fontSize: '0.86rem', color: 'var(--fg-muted)', padding: 0 }}
            onClick={() => (onReturnHome ? onReturnHome() : onNavigate('#/'))}
          >
            <ArrowLeft size={14} />
            <span>
              {returnOrigin && returnOrigin.scrollY > 120
                ? lang === 'en'
                  ? `Back to ${returnOrigin.labelEn}`
                  : `返回「${returnOrigin.labelZh}」`
                : lang === 'en'
                  ? 'Back to Home'
                  : '返回首页'}
            </span>
          </button>
        </div>

        <div style={{ maxWidth: '720px', marginBottom: '2.5rem' }}>
          <div className="msd-eyebrow">
            {lang === 'en' ? 'Engineering Blog' : '工程技术博客'}
          </div>
          <h1 className="msd-h1 msd-h1-metal" style={{ fontSize: 'clamp(2.3rem, 5vw, 3.6rem)' }}>
            {lang === 'en' ? 'Engineering Blog' : 'MindIE SD 技术博客'}
          </h1>
          <p className="msd-section-sub" style={{ fontSize: '1.08rem' }}>
            {lang === 'en'
              ? 'Deep dives into quantization, block sparsity, ACLGraph compilation, and multi-NPU scaling.'
              : '涵盖低比特量化、块稀疏注意力、图编译与多卡并行的工程实践记录'}
          </p>
        </div>

        {/* Apple Segmented Category Filter + Pill Search */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.85rem',
            marginBottom: '2.25rem',
          }}
        >
          <div className="msd-segmented" style={{ flexWrap: 'wrap' }}>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`msd-seg-pill ${selectedCategory === cat ? 'is-active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.48rem 0.9rem',
              borderRadius: '999px',
              border: '1px solid var(--hairline)',
              background: 'var(--bg-surface)',
              minWidth: '220px',
            }}
          >
            <Search size={13} color="var(--fg-muted)" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={lang === 'en' ? 'Search articles, authors...' : '搜索文章或作者...'}
              style={{
                border: 'none',
                outline: 'none',
                background: 'transparent',
                color: 'var(--fg-strong)',
                fontSize: '0.82rem',
                width: '100%',
              }}
            />
          </div>
        </div>

        {/* Featured Story */}
        {featured && (
          <article
            className="msd-blog-featured"
            onClick={() => onNavigate(`#/blog/${featured.slug}`)}
            style={{ marginBottom: '1.5rem' }}
          >
            <div style={{ padding: '2.25rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1.5rem' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.85rem' }}>
                  <span className="msd-bento-kicker" style={{ color: 'var(--accent-text)' }}>
                    {lang === 'en' ? 'Featured' : '精选'} · {featured.category}
                  </span>
                  <span className="msd-mono" style={{ fontSize: '0.74rem', color: 'var(--fg-muted)' }}>
                    {featured.date} · {featured.readTime}
                  </span>
                </div>

                <h2 className="msd-h2" style={{ fontSize: 'clamp(1.5rem, 2.6vw, 2.05rem)', marginBottom: '0.8rem' }}>
                  {lang === 'en' ? featured.title : featured.titleZh}
                </h2>
                <p style={{ margin: 0, color: 'var(--fg-muted)', fontSize: '0.96rem', lineHeight: 1.62 }}>
                  {lang === 'en' ? featured.summary : featured.summaryZh}
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--hairline)' }}>
                <div className="msd-author-row">
                  <span className="msd-author-avatar" aria-hidden="true">
                    {featured.authorInitials}
                  </span>
                  <div className="msd-author-meta">
                    <span className="msd-author-name">{featured.author}</span>
                    <span className="msd-author-role">{featured.authorRole}</span>
                  </div>
                </div>

                <span className="msd-link-action" style={{ fontSize: '0.88rem', padding: 0 }}>
                  <span>{lang === 'en' ? 'Read story' : '阅读全文'}</span>
                  <ChevronRight size={15} />
                </span>
              </div>
            </div>

            {featured.coverImage && (
              <div
                style={{
                  background: 'var(--bg-surface-2)',
                  borderLeft: '1px solid var(--hairline)',
                  padding: '2rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <img
                  src={featured.coverImage}
                  alt={featured.title}
                  style={{
                    width: '100%',
                    maxHeight: '260px',
                    objectFit: 'contain',
                    borderRadius: '14px',
                    background: '#ffffff',
                    padding: '0.65rem',
                  }}
                />
              </div>
            )}
          </article>
        )}

        {/* 2-Column Editorial Grid */}
        <div className="msd-blog-grid">
          {rest.map((post) => (
            <SurfaceCard
              key={post.slug}
              clickable
              onClick={() => onNavigate(`#/blog/${post.slug}`)}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.8rem' }}>
                  <span className="msd-bento-kicker" style={{ color: 'var(--accent-text)' }}>
                    {post.category}
                  </span>
                  <span className="msd-mono" style={{ fontSize: '0.74rem', color: 'var(--fg-muted)' }}>
                    {post.date} · {post.readTime}
                  </span>
                </div>

                <h3 className="msd-h3" style={{ fontSize: '1.24rem', lineHeight: 1.3, marginBottom: '0.65rem' }}>
                  {lang === 'en' ? post.title : post.titleZh}
                </h3>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--fg-muted)', lineHeight: 1.6 }}>
                  {lang === 'en' ? post.summary : post.summaryZh}
                </p>
              </div>

              <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--hairline)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
                <div className="msd-author-row">
                  <span className="msd-author-avatar" aria-hidden="true">
                    {post.authorInitials}
                  </span>
                  <div className="msd-author-meta">
                    <span className="msd-author-name">{post.author}</span>
                    <span className="msd-author-role">{post.authorRole}</span>
                  </div>
                </div>
                <ChevronRight size={16} color="var(--fg-muted)" style={{ flexShrink: 0 }} />
              </div>
            </SurfaceCard>
          ))}
        </div>

        {filtered.length === 0 && (
          <SurfaceCard style={{ textAlign: 'center', padding: '3rem' }}>
            <p style={{ color: 'var(--fg-muted)', margin: 0 }}>
              {lang === 'en' ? 'No articles match your filter.' : '未找到匹配的文章。'}
            </p>
          </SurfaceCard>
        )}
      </div>
    </main>
  );
};

interface BlogArticleProps {
  post: BlogPost;
  allPosts: BlogPost[];
  lang: Lang;
  onNavigate: (hash: string) => void;
  returnOrigin?: ReturnOrigin | null;
  entrySource?: 'home' | 'blog' | 'direct';
  onReturnHome?: () => void;
}

export const BlogArticle: React.FC<BlogArticleProps> = ({
  post,
  allPosts,
  lang,
  onNavigate,
  returnOrigin,
  entrySource = 'direct',
  onReturnHome,
}) => {
  const [activeId, setActiveId] = useState<string>(post.toc[0]?.id || '');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setActiveId(post.toc[0]?.id || '');
  }, [post.slug]);

  useEffect(() => {
    const onScroll = () => {
      const headingEls = post.toc
        .map((item) => document.getElementById(item.id))
        .filter((el): el is HTMLElement => Boolean(el));

      let current = post.toc[0]?.id || '';
      for (const el of headingEls) {
        if (el.getBoundingClientRect().top <= 120) {
          current = el.id;
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [post.toc]);

  const idx = allPosts.findIndex((p) => p.slug === post.slug);
  const prevPost = idx > 0 ? allPosts[idx - 1] : null;
  const nextPost = idx >= 0 && idx < allPosts.length - 1 ? allPosts[idx + 1] : null;

  const homeReturnLabel =
    returnOrigin && returnOrigin.scrollY > 120
      ? lang === 'en'
        ? `Back to ${returnOrigin.labelEn}`
        : `返回「${returnOrigin.labelZh}」`
      : lang === 'en'
        ? 'Back to Home'
        : '返回首页';

  const handleBackHome = () => {
    if (onReturnHome) {
      onReturnHome();
    } else {
      onNavigate('#/');
    }
  };

  return (
    <main className="msd-chapter" style={{ paddingTop: '52px' }}>
      <div className="msd-wrap">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.65rem 1.25rem',
            marginBottom: '2rem',
          }}
        >
          {entrySource === 'blog' ? (
            <>
              <button
                type="button"
                className="msd-link-action"
                style={{ fontSize: '0.88rem', padding: 0 }}
                onClick={() => onNavigate('#/blog')}
              >
                <ArrowLeft size={14} />
                <span>{lang === 'en' ? 'All Engineering Posts' : '返回全部技术博客'}</span>
              </button>
              <span style={{ color: 'var(--fg-dim)', fontSize: '0.8rem' }}>/</span>
              <button
                type="button"
                className="msd-link-action"
                style={{ fontSize: '0.86rem', color: 'var(--fg-muted)', padding: 0 }}
                onClick={handleBackHome}
              >
                <span>{homeReturnLabel}</span>
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className="msd-link-action"
                style={{ fontSize: '0.88rem', padding: 0 }}
                onClick={handleBackHome}
              >
                <ArrowLeft size={14} />
                <span>{homeReturnLabel}</span>
              </button>
              <span style={{ color: 'var(--fg-dim)', fontSize: '0.8rem' }}>/</span>
              <button
                type="button"
                className="msd-link-action"
                style={{ fontSize: '0.86rem', color: 'var(--fg-muted)', padding: 0 }}
                onClick={() => onNavigate('#/blog')}
              >
                <span>{lang === 'en' ? 'All Engineering Posts' : '全部技术博客'}</span>
              </button>
            </>
          )}
        </div>

        {/* Clean Editorial Header */}
        <header style={{ maxWidth: '820px', paddingBottom: '2.5rem', marginBottom: '3rem', borderBottom: '1px solid var(--hairline)' }}>
          <div className="msd-eyebrow">{post.category}</div>
          <h1 className="msd-h1" style={{ fontSize: 'clamp(2rem, 4.2vw, 3.15rem)', lineHeight: 1.1, marginBottom: '1rem' }}>
            {lang === 'en' ? post.title : post.titleZh}
          </h1>
          <p style={{ margin: '0 0 1.75rem', fontSize: '1.1rem', color: 'var(--fg-muted)', lineHeight: 1.58 }}>
            {lang === 'en' ? post.summary : post.summaryZh}
          </p>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
            }}
          >
            <div className="msd-author-row">
              <span
                className="msd-author-avatar"
                style={{ width: '38px', height: '38px', fontSize: '0.78rem' }}
                aria-hidden="true"
              >
                {post.authorInitials}
              </span>
              <div className="msd-author-meta">
                <span className="msd-author-name" style={{ fontSize: '0.92rem' }}>
                  {post.author}
                </span>
                <span className="msd-author-role" style={{ fontSize: '0.76rem' }}>
                  {post.authorRole}
                  {post.sourceDoc ? ` · ${post.sourceDoc}` : ''}
                </span>
              </div>
            </div>

            <div className="msd-mono" style={{ display: 'flex', alignItems: 'center', gap: '1.1rem', fontSize: '0.76rem', color: 'var(--fg-muted)' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <Calendar size={13} />
                {post.date}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <Clock size={13} />
                {post.readTime}
              </span>
            </div>
          </div>
        </header>

        {/* Sticky TOC + Prose */}
        <div className="msd-article-layout">
          <aside className="msd-toc" aria-label="Table of contents">
            <div style={{ fontSize: '0.74rem', fontWeight: 600, color: 'var(--fg-strong)' }}>
              {lang === 'en' ? 'On this page' : '目录'}
            </div>
            <ul className="msd-toc-list">
              {post.toc.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`msd-toc-link ${item.level === 3 ? 'is-sub' : ''} ${activeId === item.id ? 'is-active' : ''}`}
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                  >
                    {item.text}
                  </a>
                </li>
              ))}
            </ul>

            <div style={{ marginTop: '1.75rem', paddingTop: '1.25rem', borderTop: '1px solid var(--hairline)', fontSize: '0.78rem', color: 'var(--fg-muted)' }}>
              <a href={REPO_LINKS.gitcode} target="_blank" rel="noreferrer" style={{ color: 'var(--accent-text)', fontWeight: 550 }}>
                Ascend/MindIE-SD →
              </a>
            </div>
          </aside>

          <div>
            <article className="msd-prose" dangerouslySetInnerHTML={{ __html: post.html }} />

            {/* Prev / Next */}
            <div
              style={{
                marginTop: '3.5rem',
                paddingTop: '1.75rem',
                borderTop: '1px solid var(--hairline)',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '1rem',
                maxWidth: '740px',
              }}
            >
              {prevPost ? (
                <SurfaceCard clickable onClick={() => onNavigate(`#/blog/${prevPost.slug}`)} style={{ padding: '1.35rem', gap: '0.45rem' }}>
                  <div style={{ fontSize: '0.74rem', color: 'var(--fg-muted)' }}>
                    ← {lang === 'en' ? 'Previous' : '上一篇'}
                  </div>
                  <div style={{ fontWeight: 600, color: 'var(--fg-strong)', fontSize: '0.94rem' }}>
                    {lang === 'en' ? prevPost.title : prevPost.titleZh}
                  </div>
                </SurfaceCard>
              ) : (
                <div />
              )}

              {nextPost && (
                <SurfaceCard clickable onClick={() => onNavigate(`#/blog/${nextPost.slug}`)} style={{ padding: '1.35rem', gap: '0.45rem', textAlign: 'right' }}>
                  <div style={{ fontSize: '0.74rem', color: 'var(--fg-muted)' }}>
                    {lang === 'en' ? 'Next' : '下一篇'} →
                  </div>
                  <div style={{ fontWeight: 600, color: 'var(--fg-strong)', fontSize: '0.94rem' }}>
                    {lang === 'en' ? nextPost.title : nextPost.titleZh}
                  </div>
                </SurfaceCard>
              )}
            </div>
            {/* Bottom Return Action */}
            <div
              style={{
                marginTop: '1.75rem',
                display: 'flex',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '0.65rem 1.25rem',
                maxWidth: '740px',
              }}
            >
              <button
                type="button"
                className="msd-link-action"
                style={{ fontSize: '0.86rem', padding: 0 }}
                onClick={handleBackHome}
              >
                <ArrowLeft size={14} />
                <span>{homeReturnLabel}</span>
              </button>
              <span style={{ color: 'var(--fg-dim)', fontSize: '0.8rem' }}>/</span>
              <button
                type="button"
                className="msd-link-action"
                style={{ fontSize: '0.84rem', color: 'var(--fg-muted)', padding: 0 }}
                onClick={() => onNavigate('#/blog')}
              >
                <span>{lang === 'en' ? 'All Engineering Posts' : '浏览全部技术博客'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
