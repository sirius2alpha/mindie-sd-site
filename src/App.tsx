import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { BlogArticle, BlogIndex } from './components/BlogPages';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { Navbar } from './components/Navbar';
import { Lang } from './data/siteData';
import { getAllBlogPosts, getBlogPostBySlug } from './utils/blogLoader';

function parseHash(): { path: string; anchor: string | null } {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  const [pathPart, anchorPart] = raw.split('#');
  const normalized = pathPart.startsWith('/') ? pathPart : `/${pathPart}`;
  return {
    path: normalized || '/',
    anchor: anchorPart || null,
  };
}

export const App: React.FC = () => {
  const posts = useMemo(() => getAllBlogPosts(), []);
  const [routeState, setRouteState] = useState(parseHash);
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem('mindiesd-lang');
    if (saved === 'en' || saved === 'zh') return saved;
    return navigator.language.toLowerCase().startsWith('zh') ? 'zh' : 'en';
  });
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('mindiesd-theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('dark', 'light');
    root.classList.add(theme);
    localStorage.setItem('mindiesd-theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('mindiesd-lang', lang);
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  }, [lang]);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHash();
      setRouteState(next);
      if (next.anchor) {
        setTimeout(() => {
          const el = document.getElementById(next.anchor!);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = useCallback((hash: string) => {
    if (window.location.hash === hash) {
      const next = parseHash();
      if (next.anchor) {
        const el = document.getElementById(next.anchor);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }
    window.location.hash = hash;
  }, []);

  const blogSlugMatch = routeState.path.match(/^\/blog\/([^/]+)\/?$/);
  const activePost = blogSlugMatch ? getBlogPostBySlug(decodeURIComponent(blogSlugMatch[1])) : undefined;
  const isBlogIndex = routeState.path === '/blog' || routeState.path === '/blog/';

  return (
    <div className="msd-shell">
      <Navbar
        route={routeState.path}
        lang={lang}
        theme={theme}
        blogCount={posts.length}
        onNavigate={handleNavigate}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'zh' : 'en'))}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      />

      {activePost ? (
        <BlogArticle post={activePost} allPosts={posts} lang={lang} onNavigate={handleNavigate} />
      ) : isBlogIndex ? (
        <BlogIndex posts={posts} lang={lang} onNavigate={handleNavigate} />
      ) : (
        <HomePage posts={posts} lang={lang} onNavigate={handleNavigate} />
      )}

      <Footer lang={lang} onNavigate={handleNavigate} />
    </div>
  );
};

export default App;
