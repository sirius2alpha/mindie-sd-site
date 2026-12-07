import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Calendar, ChevronRight, Clock, Search } from 'lucide-react';
import { Lang, REPO_LINKS } from '../data/siteData';
import { BlogPost } from '../utils/blogLoader';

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
    <main className="msd-page-top">
      <div className="msd-wrap">
        <div style={{ marginBottom: '1.5rem' }}>
          <button
            type="button"
            className="msd-text-link"
            style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
            onClick={() => (onReturnHome ? onReturnHome() : onNavigate('#/'))}
          >
            <ArrowLeft size={15} />
            <span>
              {returnOrigin && returnOrigin.scrollY > 120
                ? lang === 'en'
                  ? `Back to ${returnOrigin.labelEn}`
                  : `返回「${returnOrigin.labelZh}」`
                : lang === 'en'
                  ? 'Back to home'
                  : '返回首页'}
            </span>
          </button>
        </div>

        <div className="msd-section-head">
          <div>
            <h1 className="msd-h1" style={{ fontSize: 'var(--text-heading)' }}>
              {lang === 'en' ? 'Engineering blog' : 'MindIE SD 技术博客'}
            </h1>
            <p className="msd-section-sub">
              {lang === 'en'
                ? 'Deep dives into low-bit quantization, block sparsity, ACLGraph compilation, and multi-NPU scaling.'
                : '涵盖低比特量化、块稀疏注意力、图编译与多卡并行的工程实践记录。'}
            </p>
          </div>
        </div>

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
          <div className="msd-segmented">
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

          <label className="msd-search-box" style={{ minWidth: '230px' }}>
            <Search size={15} color="var(--fg-muted)" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={lang === 'en' ? 'Search articles or authors...' : '搜索文章或作者...'}
            />
          </label>
        </div>

        {featured && (
          <article
            className="msd-blog-featured"
            onClick={() => onNavigate(`#/blog/${featured.slug}`)}
          >
            <div
              style={{
                padding: '2.25rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1.5rem',
              }}
            >
              <div>
                <div className="msd-meta-line" style={{ marginBottom: '0.85rem' }}>
                  <span style={{ color: 'var(--accent-text)', fontWeight: 600 }}>
                    {lang === 'en' ? 'Featured' : '精选'} · {featured.category}
                  </span>
                  {' · '}
                  <span>{featured.date}</span>
                  {' · '}
                  <span>{featured.readTime}</span>
                </div>

                <h2 className="msd-h2" style={{ marginBottom: '0.85rem' }}>
                  {lang === 'en' ? featured.title : featured.titleZh}
                </h2>
                <p className="msd-body-copy">
                  {lang === 'en' ? featured.summary : featured.summaryZh}
                </p>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '1rem',
                  paddingTop: '1rem',
                  borderTop: '1px solid var(--hairline)',
                }}
              >
                <div className="msd-author-row">
                  <span className="msd-author-avatar" aria-hidden="true">
                    {featured.authorInitials}
                  </span>
                  <div className="msd-author-meta">
                    <span className="msd-author-name">{featured.author}</span>
                    <span className="msd-author-role">{featured.authorRole}</span>
                  </div>
                </div>

                <span className="msd-link-action">
                  <span>{lang === 'en' ? 'Read story' : '阅读全文'}</span>
                  <ChevronRight size={15} />
                </span>
              </div>
            </div>

            {featured.coverImage && (
              <div
                style={{
                  background: 'var(--bg-band)',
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
                    borderRadius: '12px',
                    background: '#ffffff',
                    padding: '0.65rem',
                  }}
                />
              </div>
            )}
          </article>
        )}

        {rest.length > 0 && (
          <div className="msd-blog-list">
            {rest.map((post) => (
              <article
                key={post.slug}
                className="msd-blog-row"
                onClick={() => onNavigate(`#/blog/${post.slug}`)}
              >
                <div className="msd-meta-line">
                  <div style={{ color: 'var(--accent-text)', fontWeight: 600 }}>
                    {post.category}
                  </div>
                  <div style={{ marginTop: '0.2rem' }}>{post.date}</div>
                </div>

                <div>
                  <h3 className="msd-h3" style={{ marginBottom: '0.45rem' }}>
                    {lang === 'en' ? post.title : post.titleZh}
                  </h3>
                  <p className="msd-body-copy">
                    {lang === 'en' ? post.summary : post.summaryZh}
                  </p>
                  <div className="msd-meta-line" style={{ marginTop: '0.65rem' }}>
                    {post.author} · {post.readTime}
                  </div>
                </div>

                <span className="msd-link-action" style={{ paddingTop: '0.1rem' }}>
                  <span>{lang === 'en' ? 'Read' : '阅读'}</span>
                  <ChevronRight size={15} />
                </span>
              </article>
            ))}
          </div>
        )}

        {filtered.length === 0 && (
          <div style={{ padding: '3rem 0', textAlign: 'center' }}>
            <p className="msd-body-copy" style={{ margin: '0 auto' }}>
              {lang === 'en' ? 'No articles match your filter.' : '未找到匹配的文章。'}
            </p>
          </div>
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
        ? 'Back to home'
        : '返回首页';

  const handleBackHome = () => {
    if (onReturnHome) {
      onReturnHome();
    } else {
      onNavigate('#/');
    }
  };

  return (
    <main className="msd-page-top">
      <div className="msd-wrap">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.65rem 1.15rem',
            marginBottom: '2rem',
          }}
        >
          {entrySource === 'blog' ? (
            <>
              <button
                type="button"
                className="msd-link-action"
                onClick={() => onNavigate('#/blog')}
              >
                <ArrowLeft size={15} />
                <span>{lang === 'en' ? 'All engineering posts' : '返回全部技术博客'}</span>
              </button>
              <span style={{ color: 'var(--fg-dim)' }}>/</span>
              <button
                type="button"
                className="msd-text-link"
                style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
                onClick={handleBackHome}
              >
                <span>{homeReturnLabel}</span>
              </button>
            </>
          ) : (
            <>
              <button type="button" className="msd-link-action" onClick={handleBackHome}>
                <ArrowLeft size={15} />
                <span>{homeReturnLabel}</span>
              </button>
              <span style={{ color: 'var(--fg-dim)' }}>/</span>
              <button
                type="button"
                className="msd-text-link"
                style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
                onClick={() => onNavigate('#/blog')}
              >
                <span>{lang === 'en' ? 'All engineering posts' : '全部技术博客'}</span>
              </button>
            </>
          )}
        </div>

        <header
          style={{
            maxWidth: '780px',
            paddingBottom: '2.25rem',
            marginBottom: '2.75rem',
            borderBottom: '1px solid var(--hairline)',
          }}
        >
          <h1 className="msd-h2" style={{ marginBottom: '0.9rem' }}>
            {lang === 'en' ? post.title : post.titleZh}
          </h1>

          <p className="msd-body-copy" style={{ marginBottom: '1.65rem' }}>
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
              <span className="msd-author-avatar" aria-hidden="true">
                {post.authorInitials}
              </span>
              <div className="msd-author-meta">
                <span className="msd-author-name">{post.author}</span>
                <span className="msd-author-role">
                  {post.category} · {post.authorRole}
                  {post.sourceDoc ? ` · ${post.sourceDoc}` : ''}
                </span>
              </div>
            </div>

            <div className="msd-meta-line" style={{ display: 'flex', alignItems: 'center', gap: '1.1rem' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <Calendar size={14} />
                {post.date}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <Clock size={14} />
                {post.readTime}
              </span>
            </div>
          </div>
        </header>

        <div className="msd-article-layout">
          <aside className="msd-toc" aria-label={lang === 'en' ? 'Table of contents' : '目录'}>
            <div style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--fg-strong)' }}>
              {lang === 'en' ? 'On this page' : '目录'}
            </div>
            <ul className="msd-toc-list">
              {post.toc.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`msd-toc-link ${item.level === 3 ? 'is-sub' : ''} ${
                      activeId === item.id ? 'is-active' : ''
                    }`}
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById(item.id)?.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start',
                      });
                    }}
                  >
                    {item.text}
                  </a>
                </li>
              ))}
            </ul>

            <div
              style={{
                marginTop: '1.75rem',
                paddingTop: '1.25rem',
                borderTop: '1px solid var(--hairline)',
              }}
            >
              <a
                href={REPO_LINKS.gitcode}
                target="_blank"
                rel="noreferrer"
                className="msd-link-action"
              >
                <span>Ascend/MindIE-SD</span>
                <ChevronRight size={14} />
              </a>
            </div>
          </aside>

          <div>
            <article className="msd-prose" dangerouslySetInnerHTML={{ __html: post.html }} />

            <div className="msd-prev-next">
              {prevPost ? (
                <button
                  type="button"
                  className="msd-prev-next-btn"
                  onClick={() => onNavigate(`#/blog/${prevPost.slug}`)}
                >
                  <span className="msd-meta-line">
                    ← {lang === 'en' ? 'Previous' : '上一篇'}
                  </span>
                  <span className="msd-h3">
                    {lang === 'en' ? prevPost.title : prevPost.titleZh}
                  </span>
                </button>
              ) : (
                <div />
              )}

              {nextPost && (
                <button
                  type="button"
                  className="msd-prev-next-btn is-next"
                  onClick={() => onNavigate(`#/blog/${nextPost.slug}`)}
                >
                  <span className="msd-meta-line">
                    {lang === 'en' ? 'Next' : '下一篇'} →
                  </span>
                  <span className="msd-h3">
                    {lang === 'en' ? nextPost.title : nextPost.titleZh}
                  </span>
                </button>
              )}
            </div>

            <div
              style={{
                marginTop: '1.75rem',
                display: 'flex',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '0.65rem 1.15rem',
                maxWidth: '65ch',
              }}
            >
              <button type="button" className="msd-link-action" onClick={handleBackHome}>
                <ArrowLeft size={15} />
                <span>{homeReturnLabel}</span>
              </button>
              <span style={{ color: 'var(--fg-dim)' }}>/</span>
              <button
                type="button"
                className="msd-text-link"
                style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
                onClick={() => onNavigate('#/blog')}
              >
                <span>{lang === 'en' ? 'All engineering posts' : '浏览全部技术博客'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
