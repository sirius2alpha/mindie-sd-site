import React, { useState } from 'react';
import { ArrowUpRight, Check, ChevronRight, Copy, Terminal } from 'lucide-react';
import { Lang, REPO_LINKS } from '../data/siteData';
import { BlogPost } from '../utils/blogLoader';
import { usePypiVersion } from '../utils/usePypiVersion';
import { BenchmarksSection } from './BenchmarksSection';
import { FlashGenPromo } from './FlashGenPromo';
import { ModelsMatrix } from './ModelsMatrix';
import { ResearchSection } from './ResearchSection';
import { ShowcaseWindow } from './ShowcaseWindow';
import { StackComposer } from './StackComposer';
import { TechBento } from './TechBento';
import { CountUp, Reveal, ScrollScaleStage, SurfaceCard } from './TechEffects';

interface HomePageProps {
  posts: BlogPost[];
  lang: Lang;
  onNavigate: (hash: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ posts, lang, onNavigate }) => {
  const [pipCopied, setPipCopied] = useState(false);
  const pypiVersion = usePypiVersion();

  const handleCopyPip = async () => {
    try {
      await navigator.clipboard.writeText('pip install mindiesd');
      setPipCopied(true);
      setTimeout(() => setPipCopied(false), 1600);
    } catch {
      setPipCopied(false);
    }
  };

  const spotlightPosts = posts.slice(0, 3);

  return (
    <main>
      {/* ====================================================================
          CHAPTER 01 / HERO -> BIG KPI NUMBERS FIRST -> MINIMAX-H3 × FLASHGEN WINDOW
         ==================================================================== */}
      <section id="home" className="msd-hero">
        <div className="msd-wrap">
          <div className="msd-hero-header">
            <a
              className="msd-hero-badge"
              href={REPO_LINKS.pypi}
              target="_blank"
              rel="noreferrer"
              title={lang === 'en' ? 'View latest release on PyPI' : '前往 PyPI 查看最新版本'}
            >
              <span className="msd-hero-badge-dot" />
              <span>PYPI LATEST · MINDIE SD v{pypiVersion}</span>
              <ArrowUpRight size={12} />
            </a>

            <h1 className="msd-h1 msd-h1-metal">
              {lang === 'en' ? (
                <>
                  MindIE SD
                  <br />
                  <span className="msd-muted">Diffusion Inference on Ascend</span>
                </>
              ) : (
                <>
                  MindIE SD
                  <br />
                  <span className="msd-muted">昇腾多模态扩散模型推理套件</span>
                </>
              )}
            </h1>

            <p className="msd-subhead">
              {lang === 'en'
                ? 'An open-source multimodal diffusion inference engine for Huawei Ascend NPUs — uniting low-bit quantization, sparse attention, graph compilation, and multi-NPU parallelism across mainstream serving frameworks.'
                : '面向华为昇腾 NPU 的开源多模态推理加速套件，提供极低比特量化、稀疏注意力、图编译与多卡并行等全栈能力，支持无缝接入主流扩散与视频生成框架。'}
            </p>

            <div className="msd-hero-actions">
              <button
                type="button"
                className="msd-btn msd-btn-primary"
                onClick={() => onNavigate('#/#playground')}
              >
                {lang === 'en' ? 'Quick Start' : '快速开始'}
              </button>

              <button
                type="button"
                className="msd-link-action"
                onClick={() => onNavigate('#/blog')}
              >
                <span>{lang === 'en' ? 'Engineering Blog' : '技术博客'}</span>
                <ChevronRight size={17} />
              </button>

              <button
                type="button"
                className="msd-install-pill"
                style={{ marginTop: 0 }}
                onClick={handleCopyPip}
                title="Copy install command"
              >
                <Terminal size={12} />
                <span>pip install mindiesd</span>
                {pipCopied ? <Check size={12} /> : <Copy size={12} />}
              </button>
            </div>
          </div>

          {/* BIG NUMBERS FIRST (Immediately Above the Fold) */}
          <div className="msd-metric-row msd-metric-row-top">
            {/* Card 1: Wan2.1 8-NPU Hero Speedup */}
            <div className="msd-metric-card is-hero">
              <div>
                <div className="msd-metric-tag" style={{ color: 'var(--accent-text)' }}>
                  WAN2.1 · 8× ATLAS A2
                </div>
                <div className="msd-metric-num is-accent">
                  <CountUp to={11.26} decimals={2} suffix="×" />
                </div>
                <div className="msd-metric-label">
                  {lang === 'en' ? 'End-to-end video speedup' : 'Wan2.1 八卡端到端加速'}
                </div>
              </div>
              <div className="msd-metric-foot">
                <div className="msd-mono" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--fg-muted)' }}>
                  <span>860.2s → 76.4s</span>
                  <span style={{ color: 'var(--accent-text)', fontWeight: 600 }}>-91.1%</span>
                </div>
                <div className="msd-mini-gauge">
                  <div className="msd-mini-gauge-fill" style={{ width: '91.1%' }} />
                </div>
              </div>
            </div>

            {/* Card 2: MiniMax-H3 on 4x Ascend 950 */}
            <div className="msd-metric-card">
              <div>
                <div className="msd-metric-tag">MINIMAX-H3 · 4× ASCEND 950</div>
                <div className="msd-metric-num">
                  <CountUp to={1.95} decimals={2} suffix="×" />
                </div>
                <div className="msd-metric-label">
                  {lang === 'en' ? '15s T2VA (MXFP8 + EQBSA)' : '15s 音视频加速（MXFP8+EQBSA）'}
                </div>
              </div>
              <div className="msd-metric-foot">
                <div className="msd-mono" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--fg-muted)' }}>
                  <span>1489s → 762s</span>
                  <span>33B Omni</span>
                </div>
              </div>
            </div>

            {/* Card 3: RainFusion 80% Sparsity */}
            <div className="msd-metric-card">
              <div>
                <div className="msd-metric-tag">RAINFUSION 2.0 / RF_V3</div>
                <div className="msd-metric-num">
                  <CountUp to={80} suffix="%" />
                </div>
                <div className="msd-metric-label">
                  {lang === 'en' ? 'Block-sparse attention skip' : '近无损块稀疏计算跳过率'}
                </div>
              </div>
              <div className="msd-metric-foot">
                <div className="msd-mono" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--fg-muted)' }}>
                  <span>1.5–1.8× E2E</span>
                  <span>First-frame sink</span>
                </div>
                <div className="msd-mini-blocks" aria-hidden="true">
                  {Array.from({ length: 10 }, (_, i) => (
                    <span key={i} className={i < 2 ? 'is-on' : ''} />
                  ))}
                </div>
              </div>
            </div>

            {/* Card 4: Low-Bit Quantized Attention */}
            <div className="msd-metric-card">
              <div>
                <div className="msd-metric-tag">ROTATEATTENTION · ECCV 2026</div>
                <div className="msd-metric-num">
                  <CountUp to={2.2} decimals={1} suffix="×" />
                </div>
                <div className="msd-metric-label">
                  {lang === 'en' ? 'INT4 3D-RoPE FA kernel' : 'INT4 注意力算子加速'}
                </div>
              </div>
              <div className="msd-metric-foot">
                <div className="msd-mono" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--fg-muted)' }}>
                  <span>1.68× E2E</span>
                  <span>MXFP4 Qmax=7.25</span>
                </div>
              </div>
            </div>
          </div>

          {/* Pure Full-Width Video Comparison Showcase Window */}
          <ScrollScaleStage>
            <ShowcaseWindow lang={lang} />
          </ScrollScaleStage>

          {/* Standalone Sister Open-Source Repository Spotlight: Ascend/FlashGen */}
          <Reveal delay={60}>
            <FlashGenPromo lang={lang} />
          </Reveal>
        </div>
      </section>

      {/* ====================================================================
          CHAPTER 02 / SCULPTED BENTO ARCHITECTURE
         ==================================================================== */}
      <TechBento lang={lang} onNavigate={onNavigate} />

      {/* ====================================================================
          CHAPTER 03 / END-TO-END BENCHMARKS (MiniMax-H3 + Wan2.1)
         ==================================================================== */}
      <BenchmarksSection lang={lang} />

      {/* ====================================================================
          CHAPTER 04 / QUICK CONFIGURATION STUDIO
         ==================================================================== */}
      <StackComposer lang={lang} />

      {/* ====================================================================
          CHAPTER 05 / MODELS & ECOSYSTEM
         ==================================================================== */}
      <ModelsMatrix lang={lang} />

      {/* ====================================================================
          CHAPTER 06 / ENGINEERING BLOG
         ==================================================================== */}
      <section id="latest-blog" className="msd-chapter msd-chapter-band">
        <div className="msd-wrap">
          <Reveal>
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem',
              }}
            >
              <div>
                <div className="msd-eyebrow">
                  {lang === 'en' ? 'Engineering Blog' : '工程技术博客'}
                </div>
                <h2 className="msd-h2">
                  {lang === 'en' ? 'Engineering Blog' : '技术博客'}
                </h2>
                <p className="msd-section-sub">
                  {lang === 'en'
                    ? 'Deep dives into kernels, quantization, graph compilation, and multi-NPU scaling'
                    : '算子优化、低比特量化、图编译与多卡并行工程实测记录'}
                </p>
              </div>

              <button
                type="button"
                className="msd-link-action"
                onClick={() => onNavigate('#/blog')}
              >
                <span>{lang === 'en' ? `All ${posts.length} posts` : `浏览全部 ${posts.length} 篇`}</span>
                <ChevronRight size={17} />
              </button>
            </div>
          </Reveal>

          <div className="msd-newsroom-grid">
            {spotlightPosts.map((post, idx) => (
              <Reveal key={post.slug} delay={idx * 70}>
                <SurfaceCard
                  clickable
                  style={{ height: '100%' }}
                  onClick={() => onNavigate(`#/blog/${post.slug}`)}
                >
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '0.5rem',
                        marginBottom: '0.85rem',
                      }}
                    >
                      <span className="msd-bento-kicker" style={{ color: 'var(--accent-text)' }}>
                        {post.category}
                      </span>
                      <span className="msd-mono" style={{ fontSize: '0.72rem', color: 'var(--fg-muted)' }}>
                        {post.date}
                      </span>
                    </div>

                    <h3 className="msd-h3" style={{ fontSize: '1.15rem', lineHeight: 1.32, marginBottom: '0.6rem' }}>
                      {lang === 'en' ? post.title : post.titleZh}
                    </h3>

                    <p className="msd-clamp-2" style={{ margin: 0, fontSize: '0.88rem', color: 'var(--fg-muted)', lineHeight: 1.58 }}>
                      {lang === 'en' ? post.summary : post.summaryZh}
                    </p>
                  </div>

                  <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--hairline)' }}>
                    <div className="msd-author-row">
                      <span className="msd-author-avatar" aria-hidden="true">
                        {post.authorInitials}
                      </span>
                      <div className="msd-author-meta">
                        <span className="msd-author-name">{post.author}</span>
                        <span className="msd-author-role">{post.authorRole}</span>
                      </div>
                    </div>
                  </div>
                </SurfaceCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          CHAPTER 07 / PUBLICATIONS & BIBTEX
         ==================================================================== */}
      <ResearchSection lang={lang} onNavigate={onNavigate} />
    </main>
  );
};
