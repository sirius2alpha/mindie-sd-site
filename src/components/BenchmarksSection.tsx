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
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1.25rem',
              marginBottom: '2.5rem',
            }}
          >
            <div>
              <div className="msd-eyebrow">
                {lang === 'en' ? 'Performance' : '实测基准'}
              </div>
              <h2 className="msd-h2">
                {lang === 'en' ? 'End-to-End Benchmarks' : '端到端性能实测'}
              </h2>
              <p className="msd-section-sub">
                {lang === 'en'
                  ? 'MiniMax-H3 (33B, 1344×768, 49 DiT steps) across Atlas 800I A3, Atlas 800I A2, and Ascend 950'
                  : 'MiniMax-H3（33B，1344×768，49 步 DiT）在 Atlas 800I A3 / A2 与 Ascend 950 上的实测数据'}
              </p>
            </div>

            <div className="msd-segmented" role="tablist" aria-label="Filter MiniMax-H3 benchmarks by duration">
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'all'}
                className={`msd-seg-pill ${filter === 'all' ? 'is-active' : ''}`}
                onClick={() => setFilter('all')}
              >
                {lang === 'en' ? 'All Specs' : '全部规格'}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filter === '5s'}
                className={`msd-seg-pill ${filter === '5s' ? 'is-active' : ''}`}
                onClick={() => setFilter('5s')}
              >
                {lang === 'en' ? '5s (124 frames)' : '5s 短视频（124 帧）'}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filter === '15s'}
                className={`msd-seg-pill ${filter === '15s' ? 'is-active' : ''}`}
                onClick={() => setFilter('15s')}
              >
                {lang === 'en' ? '15s (362 frames)' : '15s 长视频（362 帧）'}
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={50}>
          <div className="msd-table-wrap">
            <table className="msd-table msd-table-compact">
              <thead>
                <tr>
                  <th style={{ whiteSpace: 'nowrap' }}>{lang === 'en' ? 'Ascend Platform' : '昇腾机型'}</th>
                  <th style={{ whiteSpace: 'nowrap' }}>{lang === 'en' ? 'Task' : '任务类型'}</th>
                  <th style={{ whiteSpace: 'nowrap' }}>{lang === 'en' ? 'Duration / Frames' : '时长与帧数'}</th>
                  <th style={{ whiteSpace: 'nowrap' }}>{lang === 'en' ? 'Lossless E2E' : '无损 E2E'}</th>
                  <th style={{ whiteSpace: 'nowrap' }}>{lang === 'en' ? 'Optimized E2E' : '有损优化 E2E'}</th>
                  <th style={{ whiteSpace: 'nowrap' }}>{lang === 'en' ? 'Gain' : '加速比'}</th>
                  <th style={{ whiteSpace: 'nowrap' }}>{lang === 'en' ? 'DiT Step / Peak Mem' : 'DiT 单步 / 峰值显存'}</th>
                  <th style={{ whiteSpace: 'nowrap' }}>{lang === 'en' ? 'Active Stack' : '启用优化栈'}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={`${row.hardware}-${row.task}-${row.duration}`}>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      <div style={{ fontWeight: 600, color: 'var(--fg-strong)' }}>{row.hardware}</div>
                      <div className="msd-mono" style={{ fontSize: '0.72rem', color: 'var(--fg-muted)' }}>
                        {row.cards}
                      </div>
                    </td>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      <div style={{ color: 'var(--fg-strong)', fontWeight: 550 }}>
                        {row.task.split(' · ')[0]}
                      </div>
                      <div className="msd-mono" style={{ fontSize: '0.72rem', color: 'var(--fg-muted)' }}>
                        {row.task.split(' · ')[1] || '1344×768'}
                      </div>
                    </td>
                    <td className="msd-mono" style={{ fontWeight: 600, color: 'var(--fg-strong)', whiteSpace: 'nowrap' }}>
                      {row.duration}
                    </td>
                    <td className="msd-mono" style={{ color: 'var(--fg-muted)', whiteSpace: 'nowrap' }}>
                      {row.losslessSec.toFixed(1)}s
                    </td>
                    <td className="msd-mono" style={{ fontWeight: 700, color: 'var(--fg-strong)', whiteSpace: 'nowrap' }}>
                      {row.lossySec.toFixed(1)}s
                    </td>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      <span
                        className="msd-chip"
                        style={{
                          background: row.speedup >= 1.75 ? 'var(--accent-tint)' : 'var(--bg-surface-2)',
                          color: row.speedup >= 1.75 ? 'var(--accent-text)' : 'var(--fg-strong)',
                          fontWeight: 700,
                        }}
                      >
                        {row.speedup.toFixed(2)}×
                      </span>
                    </td>
                    <td className="msd-mono" style={{ fontSize: '0.78rem', whiteSpace: 'nowrap' }}>
                      {row.ditStepLossy} · {row.peakMemGb}
                    </td>
                    <td className="msd-mono" style={{ fontSize: '0.73rem', color: 'var(--fg-muted)' }}>
                      {row.configNote}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ marginTop: '0.85rem', fontSize: '0.78rem', color: 'var(--fg-muted)' }}>
            {lang === 'en'
              ? 'Source: MindIE SD examples/minimax-h3/infer.md (vLLM-Omni 0.28.0, 49 DiT steps, 1344×768).'
              : '数据来源：MindIE SD examples/minimax-h3/infer.md（vLLM-Omni 0.28.0，49 步 DiT，1344×768）。'}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
