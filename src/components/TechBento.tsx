import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Lang } from '../data/siteData';
import { Reveal, SurfaceCard } from './TechEffects';

interface TechBentoProps {
  lang: Lang;
  onNavigate: (hash: string) => void;
}

const SPARSE_GRID = [
  1, 1, 0, 0, 0, 0, 0, 0,
  1, 1, 1, 0, 0, 0, 0, 0,
  1, 0, 1, 1, 0, 0, 0, 0,
  1, 0, 0, 1, 0, 0, 0, 0,
  1, 0, 0, 0, 1, 1, 0, 0,
  1, 0, 0, 0, 0, 1, 0, 0,
  1, 0, 0, 0, 0, 0, 1, 1,
  1, 0, 0, 0, 0, 0, 1, 1,
];

export const TechBento: React.FC<TechBentoProps> = ({ lang, onNavigate }) => {
  return (
    <section id="stack" className="msd-chapter">
      <div className="msd-wrap">
        <Reveal>
          <div style={{ maxWidth: '680px' }}>
            <div className="msd-eyebrow">
              {lang === 'en' ? 'Architecture' : '技术架构'}
            </div>
            <h2 className="msd-h2">
              {lang === 'en' ? (
                <>
                  Core Acceleration Stack{' '}
                  <span className="msd-muted">Kernels, quant, sparsity, and parallelism</span>
                </>
              ) : (
                <>
                  核心加速能力{' '}
                  <span className="msd-muted">算子、量化、稀疏、图编译与多卡并行</span>
                </>
              )}
            </h2>
          </div>
        </Reveal>

        <div className="msd-bento-grid">
          {/* Master Tile (2-col): 11.26x Scaling with Subtle Warm Studio Glow */}
          <Reveal delay={40} className="msd-bento-span-2">
            <SurfaceCard
              clickable
              className="is-featured-glow"
              style={{ height: '100%' }}
              onClick={() => onNavigate('#/blog/scaling-video-dits-8x-ascend-npus')}
            >
              <div className="msd-bento-split">
                <div>
                  <div className="msd-bento-kicker">
                    {lang === 'en' ? 'Distributed Parallelism' : '多卡分布式并行'}
                  </div>
                  <div className="msd-bento-figure is-accent" style={{ marginTop: '0.75rem' }}>
                    11.26×
                  </div>
                  <p className="msd-bento-statement">
                    {lang === 'en' ? (
                      <>
                        860.2s down to 76.4s.{' '}
                        <span className="msd-muted">CFG × Ulysses with dual-stream overlap.</span>
                      </>
                    ) : (
                      <>
                        860.2s 降至 76.4s{' '}
                        <span className="msd-muted">CFG × Ulysses 混合并行与双流掩盖</span>
                      </>
                    )}
                  </p>
                </div>

                <div className="msd-diagram-well">
                  <div className="msd-compare-bars">
                    <div>
                      <div className="msd-bar-item-head">
                        <span>{lang === 'en' ? '1× A2 Baseline' : '单卡 A2 基线'}</span>
                        <span className="msd-mono">860.2s</span>
                      </div>
                      <div className="msd-bar-track">
                        <div className="msd-bar-fill" style={{ width: '100%' }} />
                      </div>
                    </div>
                    <div>
                      <div className="msd-bar-item-head">
                        <span style={{ color: 'var(--fg-strong)', fontWeight: 600 }}>
                          8× A2 MindIE SD
                        </span>
                        <span className="msd-mono" style={{ color: 'var(--accent-text)', fontWeight: 650 }}>
                          76.4s
                        </span>
                      </div>
                      <div className="msd-bar-track">
                        <div className="msd-bar-fill is-accent" style={{ width: '8.9%' }} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="msd-link-action" style={{ fontSize: '0.86rem', padding: 0 }}>
                <span>{lang === 'en' ? 'Read scaling report' : '查看多卡扩展剖析'}</span>
                <ChevronRight size={15} />
              </div>
            </SurfaceCard>
          </Reveal>

          {/* Tile 2 (1-col): MXAttention Qmax = 7.25 */}
          <Reveal delay={80}>
            <SurfaceCard
              clickable
              style={{ height: '100%' }}
              onClick={() => onNavigate('#/blog/mxattention-data-free-mxfp4')}
            >
              <div>
                <div className="msd-bento-kicker">MXAttention · ICLR Sub</div>
                <div className="msd-bento-figure msd-mono" style={{ marginTop: '0.7rem', fontSize: '2.45rem' }}>
                  7.25
                </div>
                <p className="msd-bento-statement" style={{ fontSize: '1.18rem' }}>
                  {lang === 'en' ? (
                    <>
                      Data-free MXFP4.{' '}
                      <span className="msd-muted">≥95% VBench gap closed.</span>
                    </>
                  ) : (
                    <>
                      免校准 MXFP4 量化{' '}
                      <span className="msd-muted">弥合 ≥95% VBench 差距</span>
                    </>
                  )}
                </p>
              </div>

              <div className="msd-diagram-well" aria-hidden="true">
                <div className="msd-quant-spectrum">
                  {[24, 42, 68, 92, 76, 54, 34, 86, 62, 46, 80, 38].map((h, i) => (
                    <div
                      key={i}
                      className={`msd-quant-stem ${h > 82 ? 'is-peak' : ''}`}
                      style={{ height: `${h}%` }}
                    />
                  ))}
                  <div className="msd-quant-rule">
                    <span>Qmax = 7.25</span>
                  </div>
                </div>
              </div>
            </SurfaceCard>
          </Reveal>

          {/* Tile 3 (1-col): RainFusion 80% Sparse */}
          <Reveal delay={110}>
            <SurfaceCard
              clickable
              style={{ height: '100%' }}
              onClick={() => onNavigate('#/blog/rotateattention-rainfusion-video-dits')}
            >
              <div>
                <div className="msd-bento-kicker">RainFusion 2.0 / rf_v3</div>
                <div className="msd-bento-figure" style={{ marginTop: '0.7rem', fontSize: '2.45rem' }}>
                  80%
                </div>
                <p className="msd-bento-statement" style={{ fontSize: '1.18rem' }}>
                  {lang === 'en' ? (
                    <>
                      Block-sparse FA.{' '}
                      <span className="msd-muted">1.5–1.8× lossless speedup.</span>
                    </>
                  ) : (
                    <>
                      空时块稀疏注意力{' '}
                      <span className="msd-muted">1.5–1.8× 近无损加速</span>
                    </>
                  )}
                </p>
              </div>

              <div className="msd-diagram-well" style={{ display: 'flex', justifyContent: 'center' }} aria-hidden="true">
                <div className="msd-sparse-matrix" style={{ width: '100%' }}>
                  {SPARSE_GRID.map((active, i) => (
                    <span
                      key={i}
                      className={`msd-sparse-sq ${
                        i % 8 === 0 ? 'is-sink' : active ? 'is-active' : ''
                      }`}
                    />
                  ))}
                </div>
              </div>
            </SurfaceCard>
          </Reveal>

          {/* Tile 4 (2-col): Compiler + Breakable ACLGraph + 24 Agent Skills */}
          <Reveal delay={140} className="msd-bento-span-2">
            <SurfaceCard
              clickable
              style={{ height: '100%' }}
              onClick={() => onNavigate('#/blog/taming-aclgraph-breakable-graphs')}
            >
              <div>
                <div className="msd-bento-kicker">
                  {lang === 'en' ? 'Compiler, Thermal & Agent Automation' : '图编译、功耗治理与 Agent 闭环'}
                </div>
                <p className="msd-bento-statement" style={{ marginTop: '0.55rem' }}>
                  {lang === 'en' ? (
                    <>
                      Breakable ACLGraph.{' '}
                      <span className="msd-muted">
                        Safe CFG replay, FA_Power_Cap thermal control, and 24 optimization skills.
                      </span>
                    </>
                  ) : (
                    <>
                      Breakable ACLGraph 分段捕获{' '}
                      <span className="msd-muted">
                        安全 CFG 输出克隆、FA_Power_Cap 防降频与 24 项自动优化 Agent Skills
                      </span>
                    </>
                  )}
                </p>
              </div>

              <div className="msd-arch-flow">
                <div className="msd-arch-node">
                  <div className="msd-arch-node-title">Breakable Graph</div>
                  <div className="msd-arch-node-sub">
                    {lang === 'en' ? 'Zero-copy segmented capture' : '零拷贝断点分段捕获'}
                  </div>
                </div>
                <div className="msd-arch-node">
                  <div className="msd-arch-node-title">RotateAttention</div>
                  <div className="msd-arch-node-sub">
                    {lang === 'en' ? '2.2× INT4 kernel · ECCV ’26' : '2.2× INT4 算子 · ECCV ’26'}
                  </div>
                </div>
                <div className="msd-arch-node">
                  <div className="msd-arch-node-title">.agents/ (24 Skills)</div>
                  <div className="msd-arch-node-sub">
                    {lang === 'en' ? 'perf-gate & accuracy-gate' : '同窗 A/B 与三级精度门禁'}
                  </div>
                </div>
              </div>

              <div className="msd-link-action" style={{ fontSize: '0.86rem', padding: 0 }}>
                <span>{lang === 'en' ? 'Read compiler deep dive' : '查看图编译工程实录'}</span>
                <ChevronRight size={15} />
              </div>
            </SurfaceCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
