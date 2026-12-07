import React, { useState } from 'react';
import { Check, ChevronRight, Copy, ExternalLink } from 'lucide-react';
import { Lang, PAPERS } from '../data/siteData';
import { Reveal } from './TechEffects';

interface ResearchSectionProps {
  lang: Lang;
  onNavigate: (hash: string) => void;
}

export const ResearchSection: React.FC<ResearchSectionProps> = ({ lang, onNavigate }) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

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
          <div className="msd-section-head">
            <div>
              <h2 className="msd-h2">
                {lang === 'en' ? 'Peer-reviewed algorithms in production' : '论文与技术报告'}
              </h2>
              <p className="msd-section-sub">
                {lang === 'en'
                  ? 'Every method below ships natively as production Ascend kernels and Python APIs in MindIE SD.'
                  : '相关核心算法均已工程化落地，内置于 MindIE SD 原生算子与统一接口中。'}
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={50}>
          <div className="msd-pub-list">
            {PAPERS.map((paper) => (
              <article key={paper.id} className="msd-pub-row">
                <div className="msd-pub-venue">{paper.venue}</div>

                <div>
                  <h3 className="msd-h3">{paper.title}</h3>
                  <p className="msd-meta-line" style={{ margin: '0.45rem 0 0' }}>
                    {paper.authors}
                  </p>
                  <p className="msd-meta-line" style={{ margin: '0.55rem 0 0', color: 'var(--fg-secondary)' }}>
                    {paper.metrics.join(' · ')}
                  </p>
                </div>

                <div className="msd-pub-actions">
                  <button
                    type="button"
                    className="msd-link-action"
                    onClick={() => onNavigate(`#/blog/${paper.blogSlug}`)}
                  >
                    <span>{lang === 'en' ? 'Read digest' : '技术解读'}</span>
                    <ChevronRight size={15} />
                  </button>

                  {paper.arxivUrl ? (
                    <a
                      href={paper.arxivUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="msd-text-link"
                    >
                      <span>arXiv</span>
                      <ExternalLink size={13} />
                    </a>
                  ) : paper.pdfUrl ? (
                    <a
                      href={paper.pdfUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="msd-text-link"
                    >
                      <span>PDF</span>
                      <ExternalLink size={13} />
                    </a>
                  ) : null}

                  <button
                    type="button"
                    className={`msd-bib-btn ${copiedId === paper.id ? 'is-copied' : ''}`}
                    onClick={() => handleCopyBib(paper.id, paper.bibtex)}
                    title={lang === 'en' ? 'Copy BibTeX citation' : '复制 BibTeX 引用'}
                  >
                    {copiedId === paper.id ? <Check size={14} /> : <Copy size={14} />}
                    <span>
                      {copiedId === paper.id
                        ? lang === 'en'
                          ? 'Copied'
                          : '已复制'
                        : 'BibTeX'}
                    </span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
