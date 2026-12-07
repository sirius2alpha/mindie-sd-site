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
    const onScroll = () => setScrolled(window.scrollY > 16);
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
    {
      id: 'blog',
      label: lang === 'en' ? `Blog (${blogCount})` : `博客 (${blogCount})`,
      target: '#/blog',
    },
  ];

  const handleLink = (target: string) => {
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <header className={`msd-header ${scrolled || mobileOpen ? 'is-scrolled' : ''}`}>
      <div className="msd-wrap msd-header-inner">
        <div className="msd-brand-group">
          <a
            className="msd-brand"
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              handleLink('#/');
            }}
          >
            <svg width="24" height="24" viewBox="0 0 32 32" aria-hidden="true">
              <rect
                x="1"
                y="1"
                width="30"
                height="30"
                rx="7"
                fill={theme === 'dark' ? '#000000' : '#FFFFFF'}
                stroke={theme === 'dark' ? 'rgba(255, 255, 255, 0.18)' : 'rgba(0, 0, 0, 0.12)'}
                strokeWidth="1.2"
              />
              <path
                d="M6.4 23.2V8.8H10l4.2 6.7 4.2-6.7H22v14.4h-3.3v-8.4l-4.5 7.1-4.5-7.1v8.4H6.4z"
                fill={theme === 'dark' ? '#F04449' : '#C91A21'}
              />
              <rect
                x="23.4"
                y="8.6"
                width="3.2"
                height="3.2"
                rx="0.6"
                fill={theme === 'dark' ? '#F04449' : '#C91A21'}
              />
            </svg>
            <span>MindIE SD</span>
          </a>

          <a
            className="msd-pypi-link"
            href={REPO_LINKS.pypi}
            target="_blank"
            rel="noreferrer"
            title={
              lang === 'en'
                ? `View latest MindIE SD release v${pypiVersion} on PyPI`
                : `前往 PyPI 查看 MindIE SD 最新版本 v${pypiVersion}`
            }
          >
            <span>v{pypiVersion}</span>
            <ArrowUpRight size={14} />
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
            title={lang === 'en' ? 'Switch to Chinese' : '切换为英文'}
          >
            {lang === 'en' ? '中文' : 'EN'}
          </button>

          <button
            type="button"
            className="msd-icon-btn"
            onClick={onToggleTheme}
            aria-label={lang === 'en' ? 'Toggle color theme' : '切换明暗主题'}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <a
            className="msd-icon-btn msd-desktop-only"
            href={lang === 'en' ? REPO_LINKS.docsEn : REPO_LINKS.docsZh}
            target="_blank"
            rel="noreferrer"
          >
            <span>{lang === 'en' ? 'Docs' : '文档'}</span>
            <ExternalLink size={13} />
          </a>

          <button
            type="button"
            className="msd-btn msd-btn-primary msd-btn-sm msd-desktop-only"
            onClick={() => handleLink('#/#playground')}
          >
            {lang === 'en' ? 'Get started' : '快速开始'}
          </button>

          <button
            type="button"
            className="msd-icon-btn msd-mobile-toggle"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={lang === 'en' ? 'Toggle menu' : '展开导航菜单'}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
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
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.85rem' }}>
          <button
            type="button"
            className="msd-btn msd-btn-primary msd-btn-sm"
            style={{ flex: 1, height: '40px' }}
            onClick={() => handleLink('#/#playground')}
          >
            {lang === 'en' ? 'Get started' : '快速开始'}
          </button>
          <a
            className="msd-text-link"
            href={REPO_LINKS.gitcode}
            target="_blank"
            rel="noreferrer"
          >
            <span>GitCode</span>
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </header>
  );
};
