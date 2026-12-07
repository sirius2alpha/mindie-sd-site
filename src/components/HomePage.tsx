import React, { useState } from 'react';
import { Check, ChevronRight, Copy, Terminal } from 'lucide-react';
import { Lang } from '../data/siteData';
import { BlogPost } from '../utils/blogLoader';
import { BenchmarksSection } from './BenchmarksSection';
import { FlashGenPromo } from './FlashGenPromo';
import { ModelsMatrix } from './ModelsMatrix';
import { ResearchSection } from './ResearchSection';
import { ShowcaseWindow } from './ShowcaseWindow';
import { StackComposer } from './StackComposer';
import { TechBento } from './TechBento';
import { CountUp, Reveal, trackCardSpecular } from './TechEffects';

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

  const leadPost = posts[0];
  const secondaryPosts = posts.slice(1, 3);

  return (
    <main>
      {/* Chapter 1: Borderless Optical Hero + Full-Width Live MiniMax-H3 Split Compare */}
      <section id="home" className="msd-hero">
        <div className="msd-wrap">
          <div className="msd-hero-header">
            <h1 className="msd-h1">
              <span className="msd-h1-brand">MindIE SD</span>
              <span className="msd-h1-tagline">
                {lang === 'en' ? (
                  'Full-stack diffusion inference on Ascend'
                ) : (
                  <>
                    <span className="msd-nowrap">昇腾全栈</span>
                    <span className="msd-nowrap">多模态</span>
                    <span className="msd-nowrap">扩散推理引擎</span>
                  </>
                )}
              </span>
            </h1>

            <p className="msd-hero-sub">
              {lang === 'en'
                ? 'Accelerate video and image generation with low-bit quantization, block-sparse attention, graph compilation, and multi-NPU parallelism.'
                : '面向华为昇腾 NPU 的开源多模态推理加速套件，融合低比特量化、块稀疏注意力、图编译与多卡并行，原生适配主流视频与图像推理框架。'}
            </p>

            <div className="msd-hero-actions">
              <button
                type="button"
                className="msd-btn msd-btn-primary"
                onClick={() => onNavigate('#/#playground')}
              >
                {lang === 'en' ? 'Quick start' : '快速开始'}
              </button>

              <button
                type="button"
                className="msd-install-cmd"
                onClick={handleCopyPip}
                title={lang === 'en' ? 'Copy pip install command' : '复制安装命令'}
              >
                <Terminal size={15} />
                <span>pip install mindiesd</span>
                {pipCopied ? <Check size={15} /> : <Copy size={15} />}
              </button>
            </div>
          </div>

          <div className="msd-stage-wrap">
            <ShowcaseWindow lang={lang} />
          </div>
        </div>
      </section>

      {/* Chapter 2: Sculpted Key Metrics Cards */}
      <section className="msd-proof-band" aria-label={lang === 'en' ? 'Verified key results' : '核心实测加速指标'}>
        <div className="msd-wrap">
          <div className="msd-metric-row">
            <div className="msd-metric-card is-hero msd-specular-card" onMouseMove={trackCardSpecular}>
              <div>
                <div className="msd-metric-meta is-accent">Wan2.1 · 8× Atlas 800I A2</div>
                <div className="msd-metric-num is-accent">
                  <CountUp to={11.26} decimals={2} suffix="×" />
                </div>
                <div className="msd-metric-label">
                  {lang === 'en' ? 'End-to-end video speedup' : 'Wan2.1 八卡端到端加速'}
                </div>
              </div>
              <div className="msd-metric-foot">
                <div className="msd-metric-foot-row">
                  <span>860.2s → 76.4s</span>
                  <span style={{ color: 'var(--accent-text)', fontWeight: 600 }}>-91.1%</span>
                </div>
                <div className="msd-mini-gauge" aria-hidden="true">
                  <div className="msd-mini-gauge-fill" style={{ width: '91.1%' }} />
                </div>
              </div>
            </div>

            <div className="msd-metric-card msd-specular-card" onMouseMove={trackCardSpecular}>
              <div>
                <div className="msd-metric-meta">MiniMax-H3 · 4× Ascend 950</div>
                <div className="msd-metric-num">
                  <CountUp to={1.95} decimals={2} suffix="×" />
                </div>
                <div className="msd-metric-label">
                  {lang === 'en' ? '15s T2VA (MXFP8 + EQBSA)' : '15s 音视频加速（MXFP8+EQBSA）'}
                </div>
              </div>
              <div className="msd-metric-foot">
                <div className="msd-metric-foot-row">
                  <span>1489s → 762s</span>
                  <span>33B Omni</span>
                </div>
              </div>
            </div>

            <div className="msd-metric-card msd-specular-card" onMouseMove={trackCardSpecular}>
              <div>
                <div className="msd-metric-meta">RainFusion 2.0 / rf_v3</div>
                <div className="msd-metric-num">
                  <CountUp to={80} suffix="%" />
                </div>
                <div className="msd-metric-label">
                  {lang === 'en' ? 'Block-sparse attention skip' : '近无损块稀疏计算跳过率'}
                </div>
              </div>
              <div className="msd-metric-foot">
                <div className="msd-metric-foot-row">
                  <span>1.5–1.8× E2E</span>
                  <span>{lang === 'en' ? 'First-frame sink' : '首帧 Sink 保护'}</span>
                </div>
                <div className="msd-mini-blocks" aria-hidden="true">
                  {Array.from({ length: 10 }, (_, i) => (
                    <span key={i} className={i < 2 ? 'is-on' : ''} />
                  ))}
                </div>
              </div>
            </div>

            <div className="msd-metric-card msd-specular-card" onMouseMove={trackCardSpecular}>
              <div>
                <div className="msd-metric-meta">RotateAttention · ECCV 2026</div>
                <div className="msd-metric-num">
                  <CountUp to={2.2} decimals={1} suffix="×" />
                </div>
                <div className="msd-metric-label">
                  {lang === 'en' ? 'INT4 3D-RoPE FA kernel' : 'INT4 注意力算子加速'}
                </div>
              </div>
              <div className="msd-metric-foot">
                <div className="msd-metric-foot-row">
                  <span>1.68× E2E</span>
                  <span>MXFP4 Qmax=7.25</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 3: Asymmetric Editorial Architecture Matrix */}
      <TechBento lang={lang} onNavigate={onNavigate} />

      {/* Chapter 4: Standalone External Sister Open-Source Repository (Ascend/FlashGen) */}
      <FlashGenPromo lang={lang} />

      {/* Chapter 5: Verified MiniMax-H3 End-to-End Benchmarks */}
      <BenchmarksSection lang={lang} />

      {/* Chapter 6: Interactive Deployment & API Configurator */}
      <StackComposer lang={lang} />

      {/* Chapter 7: Ecosystem Marquee & 31+ Model Matrix */}
      <ModelsMatrix lang={lang} />

      {/* Chapter 8: Asymmetric Editorial Engineering Blog Spotlight */}
      <section id="latest-blog" className="msd-chapter msd-chapter-band">
        <div className="msd-wrap">
          <Reveal>
            <div className="msd-section-head">
              <div>
                <h2 className="msd-h2">
                  {lang === 'en' ? 'Engineering notes from the runtime team' : '技术博客与工程实录'}
                </h2>
                <p className="msd-section-sub">
                  {lang === 'en'
                    ? 'Deep dives into low-bit quantization, sparse kernels, graph compilation, and multi-NPU scaling.'
                    : '记录低比特量化、稀疏算子、图编译与多卡并行的一线工程实践与实测复盘。'}
                </p>
              </div>

              <button
                type="button"
                className="msd-link-action"
                onClick={() => onNavigate('#/blog')}
              >
                <span>{lang === 'en' ? `All ${posts.length} posts` : `浏览全部 ${posts.length} 篇`}</span>
                <ChevronRight size={16} />
              </button>
            </div>
          </Reveal>

          {leadPost && (
            <Reveal delay={50}>
              <div className="msd-editorial-grid">
                <article
                  className="msd-editorial-lead"
                  onClick={() => onNavigate(`#/blog/${leadPost.slug}`)}
                >
                  <div>
                    <div className="msd-meta-line" style={{ marginBottom: '0.85rem' }}>
                      <span style={{ color: 'var(--accent-text)', fontWeight: 600 }}>
                        {leadPost.category}
                      </span>
                      {' · '}
                      <span>{leadPost.date}</span>
                      {' · '}
                      <span>{leadPost.readTime}</span>
                    </div>

                    <h3 className="msd-h2 msd-clamp-2" style={{ marginBottom: '1rem' }}>
                      {lang === 'en' ? leadPost.title : leadPost.titleZh}
                    </h3>

                    <p className="msd-body-copy msd-clamp-3">
                      {lang === 'en' ? leadPost.summary : leadPost.summaryZh}
                    </p>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '1rem',
                      paddingTop: '1.25rem',
                      borderTop: '1px solid var(--hairline)',
                    }}
                  >
                    <div className="msd-author-row">
                      <span className="msd-author-avatar" aria-hidden="true">
                        {leadPost.authorInitials}
                      </span>
                      <div className="msd-author-meta">
                        <span className="msd-author-name">{leadPost.author}</span>
                        <span className="msd-author-role">{leadPost.authorRole}</span>
                      </div>
                    </div>

                    <span className="msd-link-action">
                      <span>{lang === 'en' ? 'Read story' : '阅读全文'}</span>
                      <ChevronRight size={15} />
                    </span>
                  </div>
                </article>

                <div className="msd-editorial-stack">
                  {secondaryPosts.map((post) => (
                    <article
                      key={post.slug}
                      className="msd-editorial-item"
                      onClick={() => onNavigate(`#/blog/${post.slug}`)}
                    >
                      <div>
                        <div className="msd-meta-line" style={{ marginBottom: '0.55rem' }}>
                          <span style={{ color: 'var(--accent-text)', fontWeight: 600 }}>
                            {post.category}
                          </span>
                          {' · '}
                          <span>{post.date}</span>
                        </div>

                        <h3 className="msd-h3 msd-clamp-2" style={{ marginBottom: '0.55rem' }}>
                          {lang === 'en' ? post.title : post.titleZh}
                        </h3>

                        <p className="msd-body-copy msd-clamp-2">
                          {lang === 'en' ? post.summary : post.summaryZh}
                        </p>
                      </div>

                      <div className="msd-author-row">
                        <span className="msd-author-avatar" aria-hidden="true">
                          {post.authorInitials}
                        </span>
                        <div className="msd-author-meta">
                          <span className="msd-author-name">{post.author}</span>
                          <span className="msd-author-role">{post.authorRole}</span>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* Chapter 9: Peer-Reviewed Research Publications List */}
      <ResearchSection lang={lang} onNavigate={onNavigate} />
    </main>
  );
};
