import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BlogArticle, BlogIndex, ReturnOrigin } from './components/BlogPages';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { Navbar } from './components/Navbar';
import { Lang } from './data/siteData';
import { getAllBlogPosts, getBlogPostBySlug } from './utils/blogLoader';

const HOME_SECTIONS: { id: string; en: string; zh: string }[] = [
  { id: 'home', en: 'Overview', zh: '首页' },
  { id: 'stack', en: 'Core Acceleration Stack', zh: '核心加速能力' },
  { id: 'benchmarks', en: 'Benchmarks', zh: '端到端性能实测' },
  { id: 'playground', en: 'Deployment Config', zh: '模型部署配置' },
  { id: 'models', en: 'Model Matrix', zh: '模型支持矩阵' },
  { id: 'latest-blog', en: 'Engineering Blog', zh: '技术博客板块' },
  { id: 'research', en: 'Papers & Reports', zh: '论文与技术报告' },
];

function detectActiveHomeSection(): { id: string | null; en: string; zh: string } {
  const vh = window.innerHeight || 900;
  let best: { id: string | null; en: string; zh: string } = { id: null, en: 'Overview', zh: '首页' };
  let bestOverlap = 0;

  for (const sec of HOME_SECTIONS) {
    const el = document.getElementById(sec.id);
    if (!el) continue;
    const rect = el.getBoundingClientRect();
    const overlap = Math.max(0, Math.min(rect.bottom, vh) - Math.max(rect.top, 64));
    if (overlap > bestOverlap) {
      bestOverlap = overlap;
      best = sec;
    }
  }
  return best;
}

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
  const [returnOrigin, setReturnOrigin] = useState<ReturnOrigin | null>(null);
  const [articleEntry, setArticleEntry] = useState<'home' | 'blog' | 'direct'>('direct');

  const prevPathRef = useRef<string>(routeState.path);
  const homeOriginRef = useRef<ReturnOrigin | null>(null);
  const pendingRestoreRef = useRef<ReturnOrigin | null>(null);
  const explicitNavRef = useRef<boolean>(false);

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
      const wasBlog = prevPathRef.current.startsWith('/blog');

      // Browser native Back button from a blog page back to homepage restores exact scroll position
      if (wasBlog && next.path === '/' && !explicitNavRef.current && homeOriginRef.current) {
        pendingRestoreRef.current = homeOriginRef.current;
      }

      explicitNavRef.current = false;
      prevPathRef.current = next.path;
      setRouteState(next);
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Perform scroll restoration or anchor scroll AFTER the target view has mounted
  useEffect(() => {
    if (routeState.path === '/' && pendingRestoreRef.current) {
      const target = pendingRestoreRef.current;
      pendingRestoreRef.current = null;
      const restoreNow = () => {
        const html = document.documentElement;
        const prevBehavior = html.style.scrollBehavior;
        html.style.scrollBehavior = 'auto';
        window.scrollTo(0, target.scrollY);
        html.style.scrollBehavior = prevBehavior;
        window.dispatchEvent(new Event('mindiesd:reveal-check'));
      };
      requestAnimationFrame(() => {
        restoreNow();
        requestAnimationFrame(restoreNow);
      });
      return;
    }

    if (routeState.anchor) {
      requestAnimationFrame(() => {
        const el = document.getElementById(routeState.anchor!);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          setTimeout(() => window.dispatchEvent(new Event('mindiesd:reveal-check')), 250);
        }
      });
    } else if (!routeState.path.startsWith('/blog/')) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      requestAnimationFrame(() => window.dispatchEvent(new Event('mindiesd:reveal-check')));
    }
  }, [routeState]);

  const handleNavigate = useCallback((hash: string) => {
    const currentPath = prevPathRef.current;

    // Leaving homepage -> remember exact scroll position & section for effortless return
    if (currentPath === '/' && hash.startsWith('#/blog')) {
      const sec = detectActiveHomeSection();
      const origin: ReturnOrigin = {
        scrollY: window.scrollY,
        sectionId: sec.id,
        labelEn: sec.en,
        labelZh: sec.zh,
      };
      homeOriginRef.current = origin;
      setReturnOrigin(origin);
      setArticleEntry('home');
    } else if (currentPath === '/blog' && hash.startsWith('#/blog/')) {
      setArticleEntry('blog');
    }

    // Explicit click on Logo / Overview / Navbar section anchor should not restore stale scroll
    if (hash === '#/' || hash.startsWith('#/#')) {
      explicitNavRef.current = true;
      pendingRestoreRef.current = null;
    }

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

  const handleReturnHome = useCallback(() => {
    if (homeOriginRef.current) {
      pendingRestoreRef.current = homeOriginRef.current;
      explicitNavRef.current = false;
    } else {
      explicitNavRef.current = true;
    }
    window.location.hash = '#/';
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
        <BlogArticle
          post={activePost}
          allPosts={posts}
          lang={lang}
          onNavigate={handleNavigate}
          returnOrigin={returnOrigin}
          entrySource={articleEntry}
          onReturnHome={handleReturnHome}
        />
      ) : isBlogIndex ? (
        <BlogIndex
          posts={posts}
          lang={lang}
          onNavigate={handleNavigate}
          returnOrigin={returnOrigin}
          onReturnHome={handleReturnHome}
        />
      ) : (
        <HomePage posts={posts} lang={lang} onNavigate={handleNavigate} />
      )}

      <Footer lang={lang} onNavigate={handleNavigate} />
    </div>
  );
};

export default App;
