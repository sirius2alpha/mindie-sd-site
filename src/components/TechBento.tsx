import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Lang } from '../data/siteData';
import { Reveal, trackCardSpecular } from './TechEffects';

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
          <div className="msd-section-head">
            <div>
              <h2 className="msd-h2">
                {lang === 'en'
                  ? 'Accelerate every stage of diffusion'
                  : '全栈加速扩散模型推理各阶段'}
              </h2>
              <p className="msd-section-sub">
                {lang === 'en'
                  ? 'Quantization, block sparsity, segmented graph compilation, and multi-NPU overlap built natively for Ascend.'
                  : '面向昇腾架构协同设计低比特量化、空时块稀疏、分段图编译与多卡通信掩盖。'}
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={50}>
          <div className="msd-arch-matrix">
            {/* Panel 1 (7 cols): Distributed Parallelism */}
            <article
              className="msd-arch-panel is-span-7 msd-specular-card"
              onMouseMove={trackCardSpecular}
              onClick={() => onNavigate('#/blog/scaling-video-dits-8x-ascend-npus')}
            >
              <div className="msd-arch-split">
                <div>
                  <h3 className="msd-h3">
                    {lang === 'en'
                      ? 'Scale cleanly across 8 Ascend NPUs'
                      : '八卡近线性扩展与双流通算掩盖'}
                  </h3>
                  <div className="msd-arch-metric" style={{ marginTop: '0.85rem' }}>
                    11.26×
                  </div>
                  <p className="msd-body-copy" style={{ marginTop: '0.6rem' }}>
                    {lang === 'en'
                      ? 'Hybrid CFG and Ulysses sequence parallelism with head-chunked dual-stream overlap cuts Wan2.1 latency from 860.2s to 76.4s.'
                      : 'CFG × Ulysses 混合并行叠加双流通信掩盖，将 Wan2.1 50 步推理耗时从 860.2s 降至 76.4s。'}
                  </p>
                </div>

                <div className="msd-compare-bars" aria-label={lang === 'en' ? 'Latency comparison' : '端到端耗时对比'}>
                  <div>
                    <div className="msd-bar-item-head">
                      <span>{lang === 'en' ? '1× Atlas A2 baseline' : '单卡 A2 基线'}</span>
                      <span>860.2s</span>
                    </div>
                    <div className="msd-bar-track">
                      <div className="msd-bar-fill" style={{ width: '100%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="msd-bar-item-head">
                      <span style={{ color: 'var(--fg-strong)', fontWeight: 600 }}>
                        {lang === 'en' ? '8× Atlas A2 MindIE SD' : '八卡 A2 MindIE SD'}
                      </span>
                      <span style={{ color: 'var(--accent-text)', fontWeight: 700 }}>76.4s</span>
                    </div>
                    <div className="msd-bar-track">
                      <div className="msd-bar-fill is-accent" style={{ width: '8.9%' }} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="msd-link-action">
                <span>{lang === 'en' ? 'Read scaling report' : '查看多卡扩展剖析'}</span>
                <ChevronRight size={15} />
              </div>
            </article>

            {/* Panel 2 (5 cols): Data-free MXFP4 Quantization */}
            <article
              className="msd-arch-panel is-span-5 msd-specular-card"
              onMouseMove={trackCardSpecular}
              onClick={() => onNavigate('#/blog/mxattention-data-free-mxfp4')}
            >
              <div>
                <h3 className="msd-h3">
                  {lang === 'en'
                    ? 'Hold FP16 fidelity with data-free MXFP4'
                    : '免校准 MXFP4 保持 FP16 生成画质'}
                </h3>
                <div className="msd-arch-metric" style={{ marginTop: '0.85rem' }}>
                  Qmax = 7.25
                </div>
                <p className="msd-body-copy" style={{ marginTop: '0.6rem' }}>
                  {lang === 'en'
                    ? 'Closed-form optimal scaling and Pre-Normalization Quantization close at least 95% of the VBench quality gap with zero calibration data.'
                    : '闭式最优缩放与预归一化量化（PNQ）无需校准集即可弥合 95% 以上 VBench 质量差距。'}
                </p>
              </div>

              <div>
                <div className="msd-quant-spectrum" aria-hidden="true">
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
                <div className="msd-link-action" style={{ marginTop: '1.15rem' }}>
                  <span>{lang === 'en' ? 'Read MXAttention note' : '查看 MXAttention 原理解读'}</span>
                  <ChevronRight size={15} />
                </div>
              </div>
            </article>

            {/* Panel 3 (5 cols): RainFusion 80% Sparse Attention */}
            <article
              className="msd-arch-panel is-span-5-left msd-specular-card"
              onMouseMove={trackCardSpecular}
              onClick={() => onNavigate('#/blog/rotateattention-rainfusion-video-dits')}
            >
              <div>
                <h3 className="msd-h3">
                  {lang === 'en'
                    ? 'Skip 80% of video attention blocks cleanly'
                    : '近无损跳过 80% 视频注意力块计算'}
                </h3>
                <div className="msd-arch-metric" style={{ marginTop: '0.85rem' }}>
                  80%
                </div>
                <p className="msd-body-copy" style={{ marginTop: '0.6rem' }}>
                  {lang === 'en'
                    ? 'RainFusion 2.0 and rf_v3 pair 3D spatiotemporal permutation with first-frame sink protection for 1.5 to 1.8× lossless video speedup.'
                    : 'RainFusion 2.0 与 rf_v3 结合三维空时重排与首帧 Sink 保护，实现 1.5–1.8× 近无损视频加速。'}
                </p>
              </div>

              <div>
                <div className="msd-sparse-wrap" aria-hidden="true">
                  <div className="msd-sparse-matrix">
                    {SPARSE_GRID.map((active, i) => (
                      <span
                        key={i}
                        className={`msd-sparse-sq ${
                          i % 8 === 0 ? 'is-sink' : active ? 'is-active' : ''
                        }`}
                      />
                    ))}
                  </div>
                  <div className="msd-sparse-legend">
                    <span className="msd-legend-item">
                      <span className="msd-legend-swatch" style={{ background: 'var(--accent)' }} />
                      <span>{lang === 'en' ? 'First-frame sink' : '首帧 Sink 保护'}</span>
                    </span>
                    <span className="msd-legend-item">
                      <span
                        className="msd-legend-swatch"
                        style={{ background: 'var(--fg-secondary)', opacity: 0.72 }}
                      />
                      <span>{lang === 'en' ? 'Active local tiles' : '有效局部块'}</span>
                    </span>
                    <span className="msd-legend-item">
                      <span
                        className="msd-legend-swatch"
                        style={{ background: 'var(--bg-surface-2)' }}
                      />
                      <span>{lang === 'en' ? 'Skipped (80%)' : '跳过计算（80%）'}</span>
                    </span>
                  </div>
                </div>

                <div className="msd-link-action" style={{ marginTop: '1.25rem' }}>
                  <span>{lang === 'en' ? 'Read sparse & INT4 guide' : '查看稀疏与 INT4 专题'}</span>
                  <ChevronRight size={15} />
                </div>
              </div>
            </article>

            {/* Panel 4 (7 cols): Compiler, Breakable ACLGraph & Agent Skills */}
            <article
              className="msd-arch-panel is-span-7-right msd-specular-card"
              onMouseMove={trackCardSpecular}
              onClick={() => onNavigate('#/blog/taming-aclgraph-breakable-graphs')}
            >
              <div>
                <h3 className="msd-h3">
                  {lang === 'en'
                    ? 'Eliminate host overhead with Breakable ACLGraph'
                    : '分段图捕获、功耗治理与自动化验收闭环'}
                </h3>
                <p className="msd-body-copy" style={{ marginTop: '0.65rem' }}>
                  {lang === 'en'
                    ? 'Compile elementwise chains into AscendC and Triton kernels, split static graphs around dynamic sync points with isolated memory pools, and verify every optimization through 24 repository-native agent skills.'
                    : '自动融合 RMSNorm、RoPE、AdaLN 与 SwiGLU 算子链，以独立内存池实现安全的断点分段捕获，并通过仓内 24 项 Agent Skills 完成端到端性能与精度门禁。'}
                </p>
              </div>

              <div className="msd-compiler-cols">
                <div className="msd-compiler-col">
                  <div className="msd-compiler-title">Breakable ACLGraph</div>
                  <div className="msd-compiler-sub">
                    {lang === 'en'
                      ? 'Isolated graph pools and safe CFG output cloning.'
                      : '跨图内存池隔离与安全 CFG 输出克隆。'}
                  </div>
                </div>
                <div className="msd-compiler-col">
                  <div className="msd-compiler-title">RotateAttention</div>
                  <div className="msd-compiler-sub">
                    {lang === 'en'
                      ? '2.2× INT4 3D-RoPE kernel accepted to ECCV 2026.'
                      : 'ECCV 2026 录用，2.2× INT4 3D-RoPE 算子。'}
                  </div>
                </div>
                <div className="msd-compiler-col">
                  <div className="msd-compiler-title">.agents/ (24 skills)</div>
                  <div className="msd-compiler-sub">
                    {lang === 'en'
                      ? 'Same-window A/B perf-gate and 3-tier accuracy-gate.'
                      : '同窗 A/B 性能门禁与三级精度验收。'}
                  </div>
                </div>
              </div>

              <div className="msd-link-action">
                <span>{lang === 'en' ? 'Read compiler deep dive' : '查看图编译工程实录'}</span>
                <ChevronRight size={15} />
              </div>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
