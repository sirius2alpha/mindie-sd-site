import React, { useMemo, useState } from 'react';
import { Check, ChevronDown, ChevronUp, ExternalLink, Minus, Search } from 'lucide-react';
import { ModelCategory, SUPPORTED_MODELS } from '../data/models';
import { Lang, REPO_LINKS } from '../data/siteData';
import { Reveal } from './TechEffects';

interface ModelsMatrixProps {
  lang: Lang;
}

interface PartnerItem {
  id: string;
  name: string;
  sub: string;
  url: string;
  icon: React.ReactNode;
}

const PARTNERS: PartnerItem[] = [
  {
    id: 'vllm-omni',
    name: 'vLLM-Omni',
    sub: 'Multimodal Serving',
    url: REPO_LINKS.vllmOmni,
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 5l8 14L20 5" />
        <circle cx="12" cy="5" r="2" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    id: 'flashgen',
    name: 'Ascend / FlashGen',
    sub: 'Distillation Repo',
    url: 'https://gitcode.com/Ascend/FlashGen',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
  },
  {
    id: 'cache-dit',
    name: 'Cache-DiT',
    sub: 'Cross-Step Cache',
    url: REPO_LINKS.cacheDit,
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 3 21 8 12 13 3 8 12 3" />
        <polyline points="3 13 12 18 21 13" />
        <polyline points="3 17.5 12 22 21 17.5" />
      </svg>
    ),
  },
  {
    id: 'lightx2v',
    name: 'LightX2V',
    sub: 'Video Generation',
    url: REPO_LINKS.lightx2v,
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 4 14 11 14 10 22 20 10 13 10 13 2" />
      </svg>
    ),
  },
  {
    id: 'diffsynth',
    name: 'DiffSynth-Engine',
    sub: 'Diffusion Runtime',
    url: REPO_LINKS.gitcode,
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12c2.5-6 5.5-6 8 0s5.5 6 8 0" />
        <circle cx="20" cy="12" r="1.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    id: 'modelers',
    name: 'Modelers 魔乐',
    sub: '30+ Ascend Models',
    url: REPO_LINKS.modelers,
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2l8.5 5v10L12 22l-8.5-5V7L12 2z" />
        <path d="M12 22V12M12 12l8.5-5M12 12L3.5 7" />
      </svg>
    ),
  },
  {
    id: 'cann',
    name: 'Ascend CANN',
    sub: 'CANN 9.2 · AscendC',
    url: 'https://www.hiascend.com/',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="6" y="6" width="12" height="12" rx="2.5" />
        <path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3" />
      </svg>
    ),
  },
  {
    id: 'torchnpu',
    name: 'PyTorch · TorchNPU',
    sub: 'torch.compile · FX',
    url: 'https://gitcode.com/Ascend/pytorch',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.5 7.5a7.5 7.5 0 1 1-11 0L12 2" />
        <circle cx="15.5" cy="5.5" r="1.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    id: 'msmodelslim',
    name: 'msModelSlim',
    sub: 'PTQ · MXFP4 / INT8',
    url: 'https://gitcode.com/Ascend/msmodelslim',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="7" height="7" rx="1.5" />
        <rect x="14" y="4" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <path d="M14 17.5h7M17.5 14v7" />
      </svg>
    ),
  },
];

export const ModelsMatrix: React.FC<ModelsMatrixProps> = ({ lang }) => {
  const [category, setCategory] = useState<'all' | ModelCategory>('all');
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SUPPORTED_MODELS.filter((m) => {
      if (category !== 'all' && m.category !== category) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.frameworks.some((f) => f.toLowerCase().includes(q)) ||
        m.hardware.some((h) => h.toLowerCase().includes(q))
      );
    });
  }, [category, query]);

  const displayed = expanded || query.trim() || category !== 'all' ? filtered : filtered.slice(0, 8);

  const renderCheck = (enabled: boolean) =>
    enabled ? (
      <Check size={14} strokeWidth={2.4} color="var(--fg-strong)" />
    ) : (
      <Minus size={13} color="var(--fg-dim)" />
    );

  return (
    <section id="models" className="msd-chapter" style={{ paddingTop: '36px' }}>
      <div className="msd-wrap">
        {/* Infinite Smooth Ecosystem Logo Marquee (Hover to Pause) */}
        <Reveal>
          <div className="msd-eco-block">
            <div className="msd-eco-label">
              {lang === 'en' ? 'INTEGRATED ECOSYSTEM & STACK' : '已深度集成推理框架与昇腾生态'}
            </div>
            <div className="msd-logo-marquee" aria-label="Integrated ecosystem partners">
              <div className="msd-logo-track">
                {[...PARTNERS, ...PARTNERS].map((p, idx) => (
                  <a
                    key={`${p.id}-${idx}`}
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                    className="msd-logo-pill"
                  >
                    <span className="msd-logo-icon" aria-hidden="true">
                      {p.icon}
                    </span>
                    <span className="msd-logo-text">
                      <span className="msd-logo-name">{p.name}</span>
                      <span className="msd-logo-sub">{p.sub}</span>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={40}>
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1.1rem',
              marginBottom: '1.75rem',
            }}
          >
            <div>
              <div className="msd-eyebrow">{lang === 'en' ? 'Model Coverage' : '模型支持'}</div>
              <h2 className="msd-h2">
                {lang === 'en' ? 'Ecosystem & Model Matrix' : '生态集成与模型支持矩阵'}
              </h2>
              <p className="msd-section-sub">
                {lang === 'en'
                  ? '31+ verified multimodal video, image, 3D, and audio diffusion models'
                  : '已验证 31+ 主流视频、图像、3D 与音频扩散模型'}
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.65rem' }}>
              <div className="msd-segmented">
                {[
                  { id: 'all', en: 'All', zh: '全部' },
                  { id: 'video', en: 'Video', zh: '视频' },
                  { id: 'image', en: 'Image', zh: '图像' },
                  { id: 'audio3d', en: '3D / Audio', zh: '3D / 音频' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    className={`msd-seg-pill ${category === tab.id ? 'is-active' : ''}`}
                    onClick={() => setCategory(tab.id as 'all' | ModelCategory)}
                  >
                    {lang === 'en' ? tab.en : tab.zh}
                  </button>
                ))}
              </div>

              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  padding: '0.45rem 0.85rem',
                  borderRadius: '999px',
                  border: '1px solid var(--hairline)',
                  background: 'var(--bg-surface)',
                  minWidth: '180px',
                }}
              >
                <Search size={13} color="var(--fg-muted)" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={lang === 'en' ? 'Filter...' : '搜索模型...'}
                  style={{
                    border: 'none',
                    outline: 'none',
                    background: 'transparent',
                    color: 'var(--fg-strong)',
                    fontSize: '0.82rem',
                    width: '100%',
                  }}
                />
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="msd-table-wrap">
            <table className="msd-table">
              <thead>
                <tr>
                  <th>{lang === 'en' ? 'Model' : '模型'}</th>
                  <th>{lang === 'en' ? 'Framework' : '框架'}</th>
                  <th>{lang === 'en' ? 'Hardware' : '硬件'}</th>
                  <th style={{ textAlign: 'center' }}>Cache</th>
                  <th style={{ textAlign: 'center' }}>Parallel</th>
                  <th style={{ textAlign: 'center' }}>Sparse</th>
                  <th style={{ textAlign: 'center' }}>Quant</th>
                  <th style={{ textAlign: 'center' }}>Fusion</th>
                </tr>
              </thead>
              <tbody>
                {displayed.map((m) => (
                  <tr key={m.name}>
                    <td>
                      {m.url ? (
                        <a
                          href={m.url}
                          target="_blank"
                          rel="noreferrer"
                          style={{ fontWeight: 600, color: 'var(--fg-strong)', display: 'inline-flex', alignItems: 'center', gap: '0.32rem' }}
                        >
                          <span>{m.name}</span>
                          <ExternalLink size={11} color="var(--fg-dim)" />
                        </a>
                      ) : (
                        <span style={{ fontWeight: 600, color: 'var(--fg-strong)' }}>{m.name}</span>
                      )}
                    </td>
                    <td>
                      <span style={{ fontSize: '0.82rem', color: 'var(--fg-muted)' }}>
                        {m.frameworks.join(' · ')}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                        {m.hardware.map((h) => (
                          <span
                            key={h}
                            className="msd-chip"
                            style={
                              h === '950'
                                ? { background: 'var(--accent-tint)', color: 'var(--accent-text)' }
                                : undefined
                            }
                          >
                            {h}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td style={{ textAlign: 'center' }}>{renderCheck(m.cache)}</td>
                    <td style={{ textAlign: 'center' }}>{renderCheck(m.parallel)}</td>
                    <td style={{ textAlign: 'center' }}>{renderCheck(m.sparse)}</td>
                    <td style={{ textAlign: 'center' }}>{renderCheck(m.quant)}</td>
                    <td style={{ textAlign: 'center' }}>{renderCheck(m.fusion)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {!query.trim() && category === 'all' && filtered.length > 8 && (
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '1.25rem' }}>
              <button
                type="button"
                className="msd-link-action"
                style={{ fontSize: '0.88rem' }}
                onClick={() => setExpanded((v) => !v)}
              >
                <span>
                  {expanded
                    ? lang === 'en'
                      ? 'Show fewer'
                      : '收起'
                    : lang === 'en'
                      ? `View all ${filtered.length} model families`
                      : `查看全部 ${filtered.length} 组模型`}
                </span>
                {expanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
              </button>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
};
