import React, { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { Lang, t, WAN_CACHE_DEMOS, WAN_MULTI_NPU_BENCHMARKS } from '../data/siteData';
import { Reveal, SurfaceCard } from './TechEffects';

interface BenchmarksSectionProps {
  lang: Lang;
}

const KEY_ROW_IDS = new Set([
  'base-1',
  '2-tp',
  '2-ulysses',
  '4-tp',
  '4-cfg-ulysses',
  '8-tp',
  '8-ulysses',
  '8-cfg-ulysses',
]);

export const BenchmarksSection: React.FC<BenchmarksSectionProps> = ({ lang }) => {
  const [view, setView] = useState<'scaling' | 'fidelity'>('scaling');
  const [showAll, setShowAll] = useState(false);
  const [syncEpoch, setSyncEpoch] = useState(0);

  const visibleRows = showAll
    ? WAN_MULTI_NPU_BENCHMARKS
    : WAN_MULTI_NPU_BENCHMARKS.filter((r) => KEY_ROW_IDS.has(r.id));

  const maxSpeedup = 11.26;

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
                {lang === 'en' ? (
                  <>
                    Wan2.1-T2V-14B Benchmarks{' '}
                    <span className="msd-muted">860.2s → 76.4s on Atlas 800I A2</span>
                  </>
                ) : (
                  <>
                    Wan2.1-T2V-14B 端到端实测{' '}
                    <span className="msd-muted">Atlas 800I A2 · 860.2s 降至 76.4s</span>
                  </>
                )}
              </h2>
            </div>

            <div className="msd-segmented" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={view === 'scaling'}
                className={`msd-seg-pill ${view === 'scaling' ? 'is-active' : ''}`}
                onClick={() => setView('scaling')}
              >
                {lang === 'en' ? 'Multi-NPU Scaling' : '多卡并行扩展'}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={view === 'fidelity'}
                className={`msd-seg-pill ${view === 'fidelity' ? 'is-active' : ''}`}
                onClick={() => setView('fidelity')}
              >
                {lang === 'en' ? 'Visual Fidelity (1× A2)' : '画质保真对比'}
              </button>
            </div>
          </div>
        </Reveal>

        {view === 'scaling' ? (
          <Reveal delay={50}>
            <SurfaceCard style={{ padding: '2rem' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '0.75rem',
                  paddingBottom: '1.25rem',
                  borderBottom: '1px solid var(--hairline)',
                }}
              >
                <span style={{ fontSize: '0.84rem', color: 'var(--fg-muted)' }}>
                  Wan2.1-T2V-14B · Atlas 800I A2 (64GB) · 832×480 · 50 steps
                </span>
                <button
                  type="button"
                  className="msd-icon-btn"
                  onClick={() => setShowAll((v) => !v)}
                >
                  {showAll
                    ? lang === 'en'
                      ? 'Compact view'
                      : '精简视图'
                    : lang === 'en'
                      ? 'All 13 configs'
                      : '展开全部 13 组'}
                </button>
              </div>

              <div className="msd-bench-list">
                {visibleRows.map((row) => {
                  const pct = Math.max(8, (row.speedupVsBase / maxSpeedup) * 100);
                  const isBest = row.highlight === 'best';
                  return (
                    <div key={row.id} className="msd-bench-row">
                      <div
                        style={{
                          fontSize: '0.86rem',
                          fontWeight: isBest ? 650 : 500,
                          color: isBest ? 'var(--fg-strong)' : 'var(--fg-secondary)',
                        }}
                      >
                        {t(row.label, lang)}
                      </div>

                      <div className="msd-bar-track" style={{ height: '12px' }}>
                        <div
                          className={`msd-bar-fill ${isBest ? 'is-accent' : ''}`}
                          style={{
                            width: `${pct.toFixed(1)}%`,
                            opacity: isBest ? 1 : row.highlight === 'highlight' ? 0.72 : 0.42,
                          }}
                        />
                      </div>

                      <div className="msd-mono" style={{ textAlign: 'right', fontSize: '0.84rem' }}>
                        <span style={{ fontWeight: 650, color: isBest ? 'var(--accent-text)' : 'var(--fg-strong)' }}>
                          {row.speedupVsBase.toFixed(2)}×
                        </span>
                        <span style={{ color: 'var(--fg-muted)', marginLeft: '0.5rem', fontSize: '0.76rem' }}>
                          {row.latencySec.toFixed(1)}s
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </SurfaceCard>
          </Reveal>
        ) : (
          <Reveal delay={50}>
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '1.15rem',
                }}
              >
                <span style={{ fontSize: '0.86rem', color: 'var(--fg-muted)' }}>
                  {lang === 'en'
                    ? 'Single-card AttentionCache progression on Wan2.1 (860.2s → 516.9s)'
                    : 'Wan2.1 单卡 AttentionCache 四档画质保真对比（860.2s → 516.9s）'}
                </span>
                <button
                  type="button"
                  className="msd-icon-btn"
                  onClick={() => setSyncEpoch((n) => n + 1)}
                >
                  <RefreshCw size={12} />
                  <span>{lang === 'en' ? 'Sync replay' : '同步重播'}</span>
                </button>
              </div>

              <div className="msd-demo-grid">
                {WAN_CACHE_DEMOS.map((demo) => (
                  <figure
                    key={`${demo.id}-${syncEpoch}`}
                    className={`msd-demo-card ${demo.featured ? 'is-featured' : ''}`}
                  >
                    <div className="msd-demo-media">
                      <img
                        src={`${demo.gif}?sync=${syncEpoch}`}
                        alt={`${demo.tier} — ${demo.latency}`}
                        loading="lazy"
                      />
                    </div>
                    <figcaption className="msd-demo-meta">
                      <div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--fg-muted)' }}>
                          {demo.tier}
                        </div>
                        <div className="msd-mono" style={{ fontWeight: 650, color: 'var(--fg-strong)', marginTop: '0.1rem' }}>
                          {demo.latency}
                        </div>
                      </div>
                      <span
                        className="msd-mono"
                        style={{
                          fontWeight: 700,
                          color: demo.featured ? 'var(--accent-text)' : 'var(--fg-secondary)',
                        }}
                      >
                        {demo.speedup}
                      </span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
};
