import React, { useMemo, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import {
  buildComposerRecipe,
  COMPOSER_HARDWARE,
  COMPOSER_MODELS,
  COMPOSER_PROFILES,
  Lang,
  t,
} from '../data/siteData';
import { usePypiVersion } from '../utils/usePypiVersion';
import { Reveal } from './TechEffects';

interface StackComposerProps {
  lang: Lang;
}

const LAYER_LABELS: Record<string, string> = {
  framework: 'vLLM-Omni / LightX2V',
  compile: 'Breakable ACLGraph',
  quant: 'MXFP4 / FP8 Quant',
  sparse: 'RainFusion Sparse',
  cache: 'DiTCache / AttnCache',
  parallel: 'USP Overlap',
  kernels: 'AscendC Kernels',
  hardware: 'Ascend NPU',
};

export const StackComposer: React.FC<StackComposerProps> = ({ lang }) => {
  const [modelId, setModelId] = useState('minimax-h3');
  const [hwId, setHwId] = useState('950');
  const [profileId, setProfileId] = useState('lossless');
  const [copied, setCopied] = useState(false);
  const pypiVersion = usePypiVersion();

  const recipe = useMemo(
    () => buildComposerRecipe(modelId, hwId, profileId, pypiVersion),
    [modelId, hwId, profileId, pypiVersion]
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(recipe.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="playground" className="msd-chapter">
      <div className="msd-wrap">
        <Reveal>
          <div style={{ maxWidth: '680px', marginBottom: '2.25rem' }}>
            <div className="msd-eyebrow">
              {lang === 'en' ? 'Quick Start' : '快速部署'}
            </div>
            <h2 className="msd-h2">
              {lang === 'en' ? 'Deployment & API Configurator' : '模型部署与 API 配置'}
            </h2>
            <p className="msd-section-sub">
              {lang === 'en'
                ? 'Runnable launch scripts & Python APIs by model, Ascend hardware, and precision tier'
                : '按模型、昇腾机型与精度档位生成可直接运行的启动命令与代码'}
            </p>
          </div>
        </Reveal>

        <Reveal delay={60}>
          {/* Clean Apple Segmented Selector Bar */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '0.85rem',
              marginBottom: '1.25rem',
            }}
          >
            <div className="msd-segmented">
              {COMPOSER_MODELS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  className={`msd-seg-pill ${modelId === m.id ? 'is-active' : ''}`}
                  onClick={() => setModelId(m.id)}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div className="msd-segmented">
              {COMPOSER_HARDWARE.map((h) => (
                <button
                  key={h.id}
                  type="button"
                  className={`msd-seg-pill ${hwId === h.id ? 'is-active' : ''}`}
                  onClick={() => setHwId(h.id)}
                >
                  {h.label.split(' (')[0]}
                </button>
              ))}
            </div>

            <div className="msd-segmented">
              {COMPOSER_PROFILES.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={`msd-seg-pill ${profileId === p.id ? 'is-active' : ''}`}
                  onClick={() => setProfileId(p.id)}
                >
                  {t(p.label, lang)}
                </button>
              ))}
            </div>
          </div>

          {/* Single Unified Studio Code Window */}
          <div className="msd-code-window">
            <div className="msd-code-header">
              <div style={{ display: 'inline-flex', alignItems: 'center', minWidth: 0, flex: 1, overflow: 'hidden' }}>
                <span className="msd-window-dots" aria-hidden="true" style={{ flexShrink: 0 }}>
                  <span />
                  <span />
                  <span />
                </span>
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {recipe.filename}
                </span>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  flexShrink: 0,
                  border: '1px solid rgba(255,255,255,0.14)',
                  background: 'rgba(255,255,255,0.06)',
                  color: '#f5f5f7',
                  borderRadius: '999px',
                  padding: '0.25rem 0.72rem',
                  fontSize: '0.73rem',
                  cursor: 'pointer',
                }}
              >
                {copied ? <Check size={13} /> : <Copy size={13} />}
                <span>{copied ? (lang === 'en' ? 'Copied' : '已复制') : lang === 'en' ? 'Copy' : '复制'}</span>
              </button>
            </div>

            <pre className="msd-code-pre">{recipe.code}</pre>
          </div>

          {/* Minimal Footer Caption + Active Modules */}
          <div
            style={{
              marginTop: '1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.75rem',
            }}
          >
            <span style={{ fontSize: '0.84rem', color: 'var(--fg-muted)' }}>
              {t(recipe.summary, lang)}
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.38rem' }}>
              {recipe.activeLayers.map((id) => (
                <span key={id} className="msd-chip">
                  {LAYER_LABELS[id] || id}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
