import React, { useEffect, useState } from 'react';
import { ArrowUpRight, ExternalLink, Menu, Moon, Sun, X } from 'lucide-react';
import { Lang, REPO_LINKS } from '../data/siteData';
import { usePypiVersion } from '../utils/usePypiVersion';

interface NavbarProps {
  route: string;
  lang: Lang;
  theme: 'dark' | 'light';
  blogCount: number;
  onNavigate: (hash: string) => void;
  onToggleLang: () => void;
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  route,
  lang,
  theme,
  blogCount,
  onNavigate,
  onToggleLang,
  onToggleTheme,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pypiVersion = usePypiVersion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [route]);

  const isBlog = route.startsWith('/blog');

  const navItems = [
    { id: 'home', label: lang === 'en' ? 'Overview' : '概览', target: '#/' },
    { id: 'stack', label: lang === 'en' ? 'Architecture' : '架构', target: '#/#stack' },
    { id: 'benchmarks', label: lang === 'en' ? 'Performance' : '性能', target: '#/#benchmarks' },
    { id: 'models', label: lang === 'en' ? 'Models' : '模型', target: '#/#models' },
    { id: 'research', label: lang === 'en' ? 'Research' : '论文', target: '#/#research' },
    { id: 'blog', label: lang === 'en' ? `Blog` : `博客`, target: '#/blog', count: blogCount },
  ];

  const handleLink = (target: string) => {
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <header className={`msd-header ${scrolled || mobileOpen ? 'is-scrolled' : ''}`}>
      <div className="msd-wrap msd-header-inner">
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}>
          <a
            className="msd-brand"
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              handleLink('#/');
            }}
          >
            <svg width="22" height="22" viewBox="0 0 32 32" aria-hidden="true">
              <rect
                x="1"
                y="1"
                width="30"
                height="30"
                rx="8"
                fill={theme === 'dark' ? '#1C1C1F' : '#1D1D1F'}
              />
              <path
                d="M6.4 23.2V8.8H10l4.2 6.7 4.2-6.7H22v14.4h-3.3v-8.4l-4.5 7.1-4.5-7.1v8.4H6.4z"
                fill="#E0242A"
              />
              <rect x="23.4" y="8.6" width="3.2" height="3.2" rx="0.6" fill="#FF453A" />
            </svg>
            <span>MindIE SD</span>
          </a>

          <a
            className="msd-pypi-pill msd-mono"
            href={REPO_LINKS.pypi}
            target="_blank"
            rel="noreferrer"
            title={lang === 'en' ? `Latest release on PyPI (v${pypiVersion})` : `查看 PyPI 最新版本 (v${pypiVersion})`}
          >
            <span>v{pypiVersion}</span>
            <ArrowUpRight size={11} />
          </a>
        </div>

        <nav className="msd-nav" aria-label="Main navigation">
          {navItems.map((item) => {
            const active = item.id === 'blog' ? isBlog : item.id === 'home' && !isBlog;
            return (
              <button
                key={item.id}
                type="button"
                className={`msd-nav-link ${active ? 'is-active' : ''}`}
                onClick={() => handleLink(item.target)}
              >
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="msd-actions">
          <button
            type="button"
            className="msd-icon-btn"
            onClick={onToggleLang}
            title="Switch Language"
          >
            {lang === 'en' ? '中文' : 'EN'}
          </button>

          <button
            type="button"
            className="msd-icon-btn"
            onClick={onToggleTheme}
            aria-label="Toggle color theme"
          >
            {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
          </button>

          <a
            className="msd-icon-btn msd-desktop-only"
            href={lang === 'en' ? REPO_LINKS.docsEn : REPO_LINKS.docsZh}
            target="_blank"
            rel="noreferrer"
          >
            <span>{lang === 'en' ? 'Docs' : '文档'}</span>
            <ExternalLink size={11} />
          </a>

          <button
            type="button"
            className="msd-btn msd-btn-primary msd-btn-sm msd-desktop-only"
            onClick={() => handleLink('#/#playground')}
          >
            {lang === 'en' ? 'Get Started' : '快速开始'}
          </button>

          <button
            type="button"
            className="msd-icon-btn msd-mobile-toggle"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      <div className={`msd-mobile-menu ${mobileOpen ? 'is-open' : ''}`}>
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`msd-nav-link ${item.id === 'blog' && isBlog ? 'is-active' : ''}`}
            style={{ justifyContent: 'space-between', width: '100%' }}
            onClick={() => handleLink(item.target)}
          >
            <span>{item.label}</span>
          </button>
        ))}
        <div style={{ display: 'flex', gap: '0.6rem', marginTop: '0.75rem' }}>
          <button
            type="button"
            className="msd-btn msd-btn-primary msd-btn-sm"
            style={{ flex: 1, height: '38px' }}
            onClick={() => handleLink('#/#playground')}
          >
            {lang === 'en' ? 'Get Started' : '快速开始'}
          </button>
          <a
            className="msd-btn msd-btn-secondary msd-btn-sm"
            style={{ height: '38px' }}
            href={REPO_LINKS.gitcode}
            target="_blank"
            rel="noreferrer"
          >
            GitCode
          </a>
        </div>
      </div>

      {/* Quiet static hairline gradient fade — zero flashing or glare */}
      <div className="msd-header-seam" aria-hidden="true" />
    </header>
  );
};
