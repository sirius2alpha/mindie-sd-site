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
    sub: 'Multimodal serving',
    url: REPO_LINKS.vllmOmni,
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 5l8 14L20 5" />
        <circle cx="12" cy="5" r="2" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    id: 'flashgen',
    name: 'Ascend / FlashGen',
    sub: 'Distillation repo',
    url: 'https://gitcode.com/Ascend/FlashGen',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
  },
  {
    id: 'cache-dit',
    name: 'Cache-DiT',
    sub: 'Cross-step cache',
    url: REPO_LINKS.cacheDit,
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 3 21 8 12 13 3 8 12 3" />
        <polyline points="3 13 12 18 21 13" />
        <polyline points="3 17.5 12 22 21 17.5" />
      </svg>
    ),
  },
  {
    id: 'lightx2v',
    name: 'LightX2V',
    sub: 'Video generation',
    url: REPO_LINKS.lightx2v,
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 4 14 11 14 10 22 20 10 13 10 13 2" />
      </svg>
    ),
  },
  {
    id: 'diffsynth',
    name: 'DiffSynth-Engine',
    sub: 'Diffusion runtime',
    url: REPO_LINKS.gitcode,
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12c2.5-6 5.5-6 8 0s5.5 6 8 0" />
        <circle cx="20" cy="12" r="1.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    id: 'modelers',
    name: 'Modelers 魔乐',
    sub: '30+ Ascend models',
    url: REPO_LINKS.modelers,
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
      <Check size={15} strokeWidth={2.4} color="var(--fg-strong)" />
    ) : (
      <Minus size={14} color="var(--fg-dim)" />
    );

  return (
    <section id="models" className="msd-chapter" style={{ paddingTop: '24px' }}>
      <div className="msd-wrap">
        <Reveal>
          <div className="msd-eco-block">
            <div className="msd-logo-marquee" aria-label={lang === 'en' ? 'Integrated ecosystem partners' : '已深度集成的推理框架与昇腾生态'}>
              <div className="msd-logo-track">
                {[...PARTNERS, ...PARTNERS].map((p, idx) => (
                  <a
                    key={`${p.id}-${idx}`}
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                    className="msd-logo-item"
                  >
                    <span aria-hidden="true" style={{ display: 'inline-flex', color: 'var(--accent-text)' }}>
                      {p.icon}
                    </span>
                    <span className="msd-logo-name">{p.name}</span>
                    <span className="msd-logo-sub">{p.sub}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={40}>
          <div className="msd-section-head">
            <div>
              <h2 className="msd-h2">
                {lang === 'en'
                  ? 'Run 31+ multimodal models out of the box'
                  : '开箱支持 31+ 主流多模态生成模型'}
              </h2>
              <p className="msd-section-sub">
                {lang === 'en'
                  ? 'Verified video, image, 3D, and audio diffusion pipelines across Atlas 800I A2, A3, and Ascend 950.'
                  : '完整验证主流视频、图像、3D 与音频扩散模型在 Atlas 800I A2、A3 及 Ascend 950 上的能力覆盖。'}
              </p>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
              marginTop: '-1rem',
              marginBottom: '1.5rem',
            }}
          >
            <div className="msd-segmented" role="group" aria-label={lang === 'en' ? 'Model category' : '模型分类'}>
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

            <label className="msd-search-box">
              <Search size={15} color="var(--fg-muted)" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={lang === 'en' ? 'Filter models...' : '搜索模型或框架...'}
              />
            </label>
          </div>
        </Reveal>

        <Reveal delay={70}>
          <div className="msd-table-wrap">
            <table className="msd-table">
              <thead>
                <tr>
                  <th>{lang === 'en' ? 'Model' : '模型'}</th>
                  <th>{lang === 'en' ? 'Framework' : '框架'}</th>
                  <th>{lang === 'en' ? 'Hardware' : '硬件平台'}</th>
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
                          style={{
                            fontWeight: 600,
                            color: 'var(--fg-strong)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.35rem',
                          }}
                        >
                          <span>{m.name}</span>
                          <ExternalLink size={12} color="var(--fg-dim)" />
                        </a>
                      ) : (
                        <span style={{ fontWeight: 600, color: 'var(--fg-strong)' }}>{m.name}</span>
                      )}
                    </td>
                    <td style={{ color: 'var(--fg-muted)' }}>{m.frameworks.join(' · ')}</td>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      {m.hardware.map((h, idx) => (
                        <React.Fragment key={h}>
                          {idx > 0 ? <span style={{ color: 'var(--fg-dim)' }}> · </span> : null}
                          <span
                            style={
                              h === '950'
                                ? { color: 'var(--accent-text)', fontWeight: 700 }
                                : { color: 'var(--fg-secondary)' }
                            }
                          >
                            {h}
                          </span>
                        </React.Fragment>
                      ))}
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
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '1.35rem' }}>
              <button
                type="button"
                className="msd-link-action"
                onClick={() => setExpanded((v) => !v)}
              >
                <span>
                  {expanded
                    ? lang === 'en'
                      ? 'Show fewer'
                      : '收起列表'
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
