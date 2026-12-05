import React, { useState } from 'react';
import { Check, ChevronRight, Copy, ExternalLink } from 'lucide-react';
import { Lang, PAPERS } from '../data/siteData';
import { usePypiVersion } from '../utils/usePypiVersion';
import { Reveal, SurfaceCard } from './TechEffects';

interface ResearchSectionProps {
  lang: Lang;
  onNavigate: (hash: string) => void;
}

export const ResearchSection: React.FC<ResearchSectionProps> = ({ lang, onNavigate }) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const pypiVersion = usePypiVersion();

  const handleCopyBib = async (id: string, bibtex: string) => {
    try {
      await navigator.clipboard.writeText(bibtex);
      setCopiedId(id);
      setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1600);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <section id="research" className="msd-chapter">
      <div className="msd-wrap">
        <Reveal>
          <div style={{ maxWidth: '680px', marginBottom: '2.5rem' }}>
            <div className="msd-eyebrow">{lang === 'en' ? 'Research' : '学术研究'}</div>
            <h2 className="msd-h2">
              {lang === 'en' ? 'Papers & Technical Reports' : '论文与技术报告'}
            </h2>
            <p className="msd-section-sub">
              {lang === 'en'
                ? `Core algorithms implemented directly in MindIE SD v${pypiVersion}`
                : `对应算子与接口已直接合入 MindIE SD v${pypiVersion}`}
            </p>
          </div>
        </Reveal>

        <div className="msd-newsroom-grid" style={{ marginTop: 0 }}>
          {PAPERS.map((paper, i) => (
            <Reveal key={paper.id} delay={i * 70}>
              <SurfaceCard style={{ height: '100%' }}>
                <div>
                  <div className="msd-bento-kicker" style={{ color: 'var(--accent-text)' }}>
                    {paper.venue}
                  </div>
                  <h3 className="msd-h3" style={{ fontSize: '1.1rem', lineHeight: 1.35, marginTop: '0.6rem' }}>
                    {paper.title}
                  </h3>
                  <div style={{ marginTop: '0.6rem', fontSize: '0.78rem', color: 'var(--fg-muted)', lineHeight: 1.45 }}>
                    {paper.authors}
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '1.15rem' }}>
                    {paper.metrics.slice(0, 3).map((m) => (
                      <span key={m} className="msd-chip">
                        {m}
                      </span>
                    ))}
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '0.75rem',
                      paddingTop: '0.9rem',
                      borderTop: '1px solid var(--hairline)',
                    }}
                  >
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '1rem' }}>
                      <button
                        type="button"
                        className="msd-link-action"
                        style={{ fontSize: '0.84rem', padding: 0 }}
                        onClick={() => onNavigate(`#/blog/${paper.blogSlug}`)}
                      >
                        <span>{lang === 'en' ? 'Read digest' : '技术解读'}</span>
                        <ChevronRight size={14} />
                      </button>
                      {paper.arxivUrl ? (
                        <a
                          href={paper.arxivUrl}
                          target="_blank"
                          rel="noreferrer"
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.28rem',
                            fontSize: '0.82rem',
                            color: 'var(--fg-muted)',
                          }}
                        >
                          <span>arXiv</span>
                          <ExternalLink size={12} />
                        </a>
                      ) : paper.pdfUrl ? (
                        <a
                          href={paper.pdfUrl}
                          target="_blank"
                          rel="noreferrer"
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.28rem',
                            fontSize: '0.82rem',
                            color: 'var(--fg-muted)',
                          }}
                        >
                          <span>PDF</span>
                          <ExternalLink size={12} />
                        </a>
                      ) : null}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopyBib(paper.id, paper.bibtex)}
                      title={lang === 'en' ? 'Copy BibTeX citation' : '复制 BibTeX 引用'}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.3rem',
                        border: 'none',
                        background: 'transparent',
                        color: copiedId === paper.id ? 'var(--accent-text)' : 'var(--fg-dim)',
                        fontSize: '0.76rem',
                        padding: '0.15rem 0.25rem',
                        cursor: 'pointer',
                        transition: 'color 0.2s ease',
                      }}
                    >
                      {copiedId === paper.id ? <Check size={12} /> : <Copy size={12} />}
                      <span className="msd-mono">
                        {copiedId === paper.id ? (lang === 'en' ? 'Copied' : '已复制') : 'BibTeX'}
                      </span>
                    </button>
                  </div>
                </div>
              </SurfaceCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
