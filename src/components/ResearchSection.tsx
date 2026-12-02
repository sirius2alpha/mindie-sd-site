import React, { useState } from 'react';
import { Check, ChevronRight, Copy, ExternalLink } from 'lucide-react';
import { RELEASE_CONFIG } from '../data/releaseConfig';
import { Lang, PAPERS } from '../data/siteData';
import { Reveal, SurfaceCard } from './TechEffects';

interface ResearchSectionProps {
  lang: Lang;
  onNavigate: (hash: string) => void;
}

export const ResearchSection: React.FC<ResearchSectionProps> = ({ lang, onNavigate }) => {
  const [bibTab, setBibTab] = useState<string>('mxattention');
  const [copied, setCopied] = useState(false);

  const activeBibtex =
    bibTab === 'all'
      ? PAPERS.map((p) => p.bibtex).join('\n\n')
      : PAPERS.find((p) => p.id === bibTab)?.bibtex || PAPERS[0].bibtex;

  const handleCopyBib = async () => {
    try {
      await navigator.clipboard.writeText(activeBibtex);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="research" className="msd-chapter">
      <div className="msd-wrap">
        <Reveal>
          <div style={{ maxWidth: '680px', marginBottom: '2.5rem' }}>
            <div className="msd-eyebrow">{lang === 'en' ? 'Research' : '学术研究'}</div>
            <h2 className="msd-h2">
              {lang === 'en' ? (
                <>
                  Papers &amp; Technical Reports{' '}
                  <span className="msd-muted">Implemented directly in MindIE SD {RELEASE_CONFIG.version}</span>
                </>
              ) : (
                <>
                  论文与技术报告{' '}
                  <span className="msd-muted">对应算子与接口已合入 MindIE SD {RELEASE_CONFIG.version}</span>
                </>
              )}
            </h2>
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

                  <div style={{ display: 'flex', alignItems: 'center', gap: '1.1rem', paddingTop: '0.9rem', borderTop: '1px solid var(--hairline)' }}>
                    <button
                      type="button"
                      className="msd-link-action"
                      style={{ fontSize: '0.84rem', padding: 0 }}
                      onClick={() => onNavigate(`#/blog/${paper.blogSlug}`)}
                    >
                      <span>{lang === 'en' ? 'Read digest' : '技术解读'}</span>
                      <ChevronRight size={14} />
                    </button>
                    {paper.arxivUrl && (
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
                    )}
                  </div>
                </div>
              </SurfaceCard>
            </Reveal>
          ))}
        </div>

        {/* Quiet Studio BibTeX Box */}
        <Reveal delay={140}>
          <div id="citation" className="msd-code-window" style={{ marginTop: '2rem' }}>
            <div className="msd-code-header" style={{ flexWrap: 'wrap', gap: '0.65rem' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
                <span className="msd-window-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
                <span style={{ color: '#f5f5f7', fontWeight: 600 }}>BibTeX</span>
                {[
                  { id: 'mxattention', label: 'MXAttention' },
                  { id: 'rotateattention', label: 'RotateAttention' },
                  { id: 'rainfusion2', label: 'RainFusion 2.0' },
                  { id: 'all', label: 'All (3)' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setBibTab(tab.id);
                      setCopied(false);
                    }}
                    style={{
                      border: 'none',
                      background: bibTab === tab.id ? 'rgba(255,255,255,0.14)' : 'transparent',
                      color: bibTab === tab.id ? '#ffffff' : '#86868b',
                      borderRadius: '999px',
                      padding: '0.2rem 0.65rem',
                      fontSize: '0.72rem',
                      cursor: 'pointer',
                    }}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleCopyBib}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  border: '1px solid rgba(255,255,255,0.14)',
                  background: 'rgba(255,255,255,0.06)',
                  color: '#f5f5f7',
                  borderRadius: '999px',
                  padding: '0.24rem 0.72rem',
                  fontSize: '0.73rem',
                  cursor: 'pointer',
                }}
              >
                {copied ? <Check size={13} /> : <Copy size={13} />}
                <span>{copied ? (lang === 'en' ? 'Copied' : '已复制') : lang === 'en' ? 'Copy BibTeX' : '复制 BibTeX'}</span>
              </button>
            </div>
            <pre className="msd-code-pre" style={{ maxHeight: '290px', paddingBottom: '1.6rem', overflowY: 'auto' }}>
              {activeBibtex}
            </pre>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
