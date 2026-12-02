import React, { useState } from 'react';
import { Check, ChevronRight, Copy, Terminal } from 'lucide-react';
import { RELEASE_CONFIG } from '../data/releaseConfig';
import { Lang } from '../data/siteData';
import { BlogPost } from '../utils/blogLoader';
import { BenchmarksSection } from './BenchmarksSection';
import { CompareSlider } from './CompareSlider';
import { ModelsMatrix } from './ModelsMatrix';
import { ResearchSection } from './ResearchSection';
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
          CHAPTER 01 / HERO + PRO BEZEL COMPARE STAGE + GLASS KPI DECK
         ==================================================================== */}
      <section id="home" className="msd-hero">
        <div className="msd-wrap">
          <div className="msd-hero-header">
            <div className="msd-hero-badge">
              <span className="msd-hero-badge-dot" />
              <span>MINDIE SD v{RELEASE_CONFIG.version} · ASCEND NPU</span>
            </div>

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
                ? '17+ AscendC/Triton kernels, data-free MXFP4/INT4 attention, RainFusion 80% block sparsity, Breakable ACLGraph, and USP parallelism — ready for vLLM-Omni, Cache-DiT, and LightX2V.'
                : '面向视频、图像与 3D 生成模型：内置 17+ AscendC/Triton 自研算子、免校准 MXFP4/INT4 量化、RainFusion 块稀疏、Breakable ACLGraph 图编译与 USP 并行，支持 vLLM-Omni、Cache-DiT 与 LightX2V 接入。'}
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
            </div>

            <div>
              <button
                type="button"
                className="msd-install-pill"
                onClick={handleCopyPip}
                title="Copy install command"
              >
                <Terminal size={12} />
                <span>pip install mindiesd</span>
                {pipCopied ? <Check size={12} /> : <Copy size={12} />}
              </button>
            </div>
          </div>

          {/* Scroll-Linked Pro Display Bezel Compare Stage */}
          <ScrollScaleStage>
            <CompareSlider lang={lang} />
          </ScrollScaleStage>

          {/* Sculpted Liquid-Glass Telemetry Deck */}
          <Reveal>
            <div className="msd-metric-row">
              {/* Card 1: Hero Speedup */}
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

              {/* Card 2: RainFusion Sparsity */}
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
                    <span>20% active</span>
                  </div>
                  <div className="msd-mini-blocks" aria-hidden="true">
                    {Array.from({ length: 10 }, (_, i) => (
                      <span key={i} className={i < 2 ? 'is-on' : ''} />
                    ))}
                  </div>
                </div>
              </div>

              {/* Card 3: RotateAttention & MXAttention */}
              <div className="msd-metric-card">
                <div>
                  <div className="msd-metric-tag">ROTATEATTENTION · ECCV ’26</div>
                  <div className="msd-metric-num">
                    <CountUp to={2.2} decimals={1} suffix="×" />
                  </div>
                  <div className="msd-metric-label">
                    {lang === 'en' ? 'INT4 3D-RoPE kernel speedup' : 'INT4 注意力算子级提速'}
                  </div>
                </div>
                <div className="msd-metric-foot">
                  <div className="msd-mono" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--fg-muted)' }}>
                    <span>1.68× E2E</span>
                    <span>Qmax = 7.25 MXFP4</span>
                  </div>
                </div>
              </div>

              {/* Card 4: Model Coverage */}
              <div className="msd-metric-card">
                <div>
                  <div className="msd-metric-tag">ECOSYSTEM COVERAGE</div>
                  <div className="msd-metric-num">
                    <CountUp to={31} suffix="+" />
                  </div>
                  <div className="msd-metric-label">
                    {lang === 'en' ? 'Supported multimodal models' : '已适配主流生成模型'}
                  </div>
                </div>
                <div className="msd-metric-foot">
                  <div className="msd-mono" style={{ fontSize: '0.7rem', color: 'var(--fg-muted)' }}>
                    Video · Image · 3D · Audio
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ====================================================================
          CHAPTER 02 / SCULPTED BENTO ARCHITECTURE
         ==================================================================== */}
      <TechBento lang={lang} onNavigate={onNavigate} />

      {/* ====================================================================
          CHAPTER 03 / END-TO-END BENCHMARKS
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
                  {lang === 'en' ? (
                    <>
                      Engineering Blog{' '}
                      <span className="msd-muted">Kernels, quantization, graphs, and scaling</span>
                    </>
                  ) : (
                    <>
                      技术博客{' '}
                      <span className="msd-muted">算子、量化、图编译与并行实测记录</span>
                    </>
                  )}
                </h2>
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
