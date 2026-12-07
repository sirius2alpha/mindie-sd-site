import React, { useState } from 'react';
import { MINIMAX_H3_BENCHMARKS } from '../data/showcaseConfig';
import { Lang } from '../data/siteData';
import { Reveal } from './TechEffects';

interface BenchmarksSectionProps {
  lang: Lang;
}

export const BenchmarksSection: React.FC<BenchmarksSectionProps> = ({ lang }) => {
  const [filter, setFilter] = useState<'all' | '5s' | '15s'>('all');

  const rows = MINIMAX_H3_BENCHMARKS.filter((row) => {
    if (filter === '5s') return row.duration.startsWith('5s');
    if (filter === '15s') return row.duration.startsWith('15s');
    return true;
  });

  return (
    <section id="benchmarks" className="msd-chapter msd-chapter-band">
      <div className="msd-wrap">
        <Reveal>
          <div className="msd-section-head">
            <div>
              <h2 className="msd-h2">
                {lang === 'en' ? 'Verified MiniMax-H3 performance' : 'MiniMax-H3 端到端性能实测'}
              </h2>
              <p className="msd-section-sub">
                {lang === 'en'
                  ? '33B omnidirectional audio-video generation (1344×768, 49 DiT steps) measured across Atlas 800I A3, Atlas 800I A2, and Ascend 950.'
                  : 'MiniMax-H3（33B，1344×768，49 步 DiT）在 Atlas 800I A3、Atlas 800I A2 与 Ascend 950 平台上的端到端实测数据。'}
              </p>
            </div>

            <div
              className="msd-segmented"
              role="tablist"
              aria-label={lang === 'en' ? 'Filter benchmarks by video duration' : '按视频时长筛选实测数据'}
            >
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'all'}
                className={`msd-seg-pill ${filter === 'all' ? 'is-active' : ''}`}
                onClick={() => setFilter('all')}
              >
                {lang === 'en' ? 'All specs' : '全部规格'}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filter === '5s'}
                className={`msd-seg-pill ${filter === '5s' ? 'is-active' : ''}`}
                onClick={() => setFilter('5s')}
              >
                {lang === 'en' ? '5s (124 frames)' : '5s（124 帧）'}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filter === '15s'}
                className={`msd-seg-pill ${filter === '15s' ? 'is-active' : ''}`}
                onClick={() => setFilter('15s')}
              >
                {lang === 'en' ? '15s (362 frames)' : '15s（362 帧）'}
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={50}>
          <div className="msd-table-wrap">
            <table className="msd-table msd-table-compact">
              <thead>
                <tr>
                  <th>{lang === 'en' ? 'Ascend platform' : '昇腾机型'}</th>
                  <th>{lang === 'en' ? 'Task' : '任务类型'}</th>
                  <th>{lang === 'en' ? 'Duration' : '时长与帧数'}</th>
                  <th>{lang === 'en' ? 'Lossless E2E' : '无损 E2E'}</th>
                  <th>{lang === 'en' ? 'Optimized E2E' : '有损优化 E2E'}</th>
                  <th>{lang === 'en' ? 'Gain' : '加速比'}</th>
                  <th>{lang === 'en' ? 'DiT step / Peak mem' : 'DiT 单步 / 峰值显存'}</th>
                  <th>{lang === 'en' ? 'Active stack' : '启用优化栈'}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={`${row.hardware}-${row.task}-${row.duration}`}>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      <div style={{ fontWeight: 600, color: 'var(--fg-strong)' }}>{row.hardware}</div>
                      <div style={{ color: 'var(--fg-muted)' }}>{row.cards}</div>
                    </td>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      <div style={{ color: 'var(--fg-strong)', fontWeight: 600 }}>
                        {row.task.split(' · ')[0]}
                      </div>
                      <div style={{ color: 'var(--fg-muted)' }}>
                        {row.task.split(' · ')[1] || '1344×768'}
                      </div>
                    </td>
                    <td style={{ fontWeight: 600, color: 'var(--fg-strong)', whiteSpace: 'nowrap' }}>
                      {row.duration}
                    </td>
                    <td style={{ color: 'var(--fg-muted)', whiteSpace: 'nowrap' }}>
                      {row.losslessSec.toFixed(1)}s
                    </td>
                    <td style={{ fontWeight: 700, color: 'var(--fg-strong)', whiteSpace: 'nowrap' }}>
                      {row.lossySec.toFixed(1)}s
                    </td>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      <span
                        className={`msd-speedup-cell ${row.speedup >= 1.75 ? 'is-top' : ''}`}
                      >
                        {row.speedup.toFixed(2)}×
                      </span>
                    </td>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      {row.ditStepLossy} · {row.peakMemGb}
                    </td>
                    <td style={{ color: 'var(--fg-muted)' }}>{row.configNote}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="msd-meta-line" style={{ marginTop: '0.9rem' }}>
            {lang === 'en'
              ? 'Source: MindIE SD examples/minimax-h3/infer.md (vLLM-Omni 0.28.0, 49 DiT steps, 1344×768).'
              : '数据来源：MindIE SD examples/minimax-h3/infer.md（vLLM-Omni 0.28.0，49 步 DiT，1344×768）。'}
          </p>
        </Reveal>
      </div>
    </section>
  );
};
