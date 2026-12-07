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
          <div className="msd-section-head">
            <div>
              <h2 className="msd-h2">
                {lang === 'en' ? 'Generate runnable Ascend configs' : '生成昇腾部署与 API 配置'}
              </h2>
              <p className="msd-section-sub">
                {lang === 'en'
                  ? 'Select a model, Ascend platform, and precision tier to copy ready-to-run serving commands or Python API snippets.'
                  : '按模型、昇腾硬件平台与精度档位即时生成可直接运行的服务化脚本与 Python API 代码。'}
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={50}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '0.85rem',
              marginBottom: '1.25rem',
            }}
          >
            <div className="msd-segmented" role="group" aria-label={lang === 'en' ? 'Model' : '模型'}>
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

            <div className="msd-segmented" role="group" aria-label={lang === 'en' ? 'Hardware' : '硬件'}>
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

            <div className="msd-segmented" role="group" aria-label={lang === 'en' ? 'Precision tier' : '优化档位'}>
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

          <div className="msd-code-window">
            <div className="msd-code-header">
              <span
                style={{
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  minWidth: 0,
                  flex: 1,
                }}
              >
                {recipe.filename}
              </span>

              <button type="button" className="msd-code-copy" onClick={handleCopy}>
                {copied ? <Check size={14} /> : <Copy size={14} />}
                <span>
                  {copied ? (lang === 'en' ? 'Copied' : '已复制') : lang === 'en' ? 'Copy' : '复制'}
                </span>
              </button>
            </div>

            <pre className="msd-code-pre">{recipe.code}</pre>
          </div>

          <div className="msd-composer-footer">
            <p className="msd-body-copy">{t(recipe.summary, lang)}</p>
            <div className="msd-meta-line">
              <span style={{ color: 'var(--fg-strong)', fontWeight: 600 }}>
                {lang === 'en' ? 'Active modules: ' : '启用模块：'}
              </span>
              <span>{recipe.activeLayers.map((id) => LAYER_LABELS[id] || id).join(' · ')}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
