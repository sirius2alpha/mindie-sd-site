import React from 'react';
import { ArrowUpRight, ExternalLink, GitBranch, Zap } from 'lucide-react';
import { SHOWCASE_MEDIA } from '../data/showcaseConfig';
import { Lang } from '../data/siteData';

interface FlashGenPromoProps {
  lang: Lang;
}

/**
 * Distinct external Sister-Repository spotlight card for Ascend/FlashGen.
 * Visually separated from MindIE SD's own product modules so visitors clearly
 * recognize FlashGen as a standalone Ascend open-source distillation repository.
 */
export const FlashGenPromo: React.FC<FlashGenPromoProps> = ({ lang }) => {
  return (
    <aside className="msd-sister-repo" aria-label="Sister Open-Source Repository: Ascend/FlashGen">
      <div className="msd-sister-left">
        <div className="msd-sister-icon" aria-hidden="true">
          <Zap size={20} strokeWidth={2.2} />
        </div>

        <div style={{ minWidth: 0 }}>
          <div className="msd-sister-meta">
            <span className="msd-sister-badge">
              {lang === 'en' ? 'SISTER REPOSITORY' : '昇腾独立开源仓'}
            </span>
            <a
              href={SHOWCASE_MEDIA.flashgenRepoUrl}
              target="_blank"
              rel="noreferrer"
              className="msd-sister-path msd-mono"
            >
              <GitBranch size={11} />
              <span>gitcode.com/Ascend/FlashGen</span>
            </a>
          </div>

          <h3 className="msd-sister-title">
            {lang === 'en' ? (
              <>
                FlashGen{' '}
                <span className="msd-sister-sub">
                  — Ascend-Native Diffusion Distillation Training Framework
                </span>
              </>
            ) : (
              <>
                FlashGen{' '}
                <span className="msd-sister-sub">
                  — 昇腾独立开源的扩散模型步数蒸馏框架
                </span>
              </>
            )}
          </h3>

          <p className="msd-sister-desc">
            {lang === 'en'
              ? 'Standalone Ascend distillation repo powered by DMD / DMD2: compresses 50-step Wan2.1 & 33B MiniMax-H3 models down to 4 steps across FastVideo, DiffSynth-Studio (ZeRO-3), and LightX2V (FSDP2). Distilled 4-step LoRAs deploy directly on MindIE SD & vLLM-Omni.'
              : '与 MindIE SD（推理侧）互补的独立训练仓库，基于 DMD / DMD2 蒸馏算法将 Wan2.1 与 33B MiniMax-H3 从 50 步压缩至 4 步，支持 FastVideo、DiffSynth-Studio (ZeRO-3) 与 LightX2V (FSDP2) 三大后端；训练出的 4 步 LoRA 可直接接入 MindIE SD / vLLM-Omni 推理。'}
          </p>

          <div className="msd-sister-chips">
            <span className="msd-chip">50 → 4 Steps · DMD / DMD2</span>
            <span className="msd-chip">FastVideo · DiffSynth ZeRO-3 · LightX2V FSDP2</span>
            <span className="msd-chip">MiniMax-H3 &amp; Wan2.1</span>
          </div>
        </div>
      </div>

      <div className="msd-sister-actions">
        <a
          href={SHOWCASE_MEDIA.flashgenRepoUrl}
          target="_blank"
          rel="noreferrer"
          className="msd-sister-cta-primary"
        >
          <span>{lang === 'en' ? 'Explore Ascend/FlashGen' : '前往 FlashGen 仓库'}</span>
          <ArrowUpRight size={15} />
        </a>

        <a
          href={SHOWCASE_MEDIA.flashgenModelScopeUrl}
          target="_blank"
          rel="noreferrer"
          className="msd-sister-cta-secondary"
        >
          <span>{lang === 'en' ? '4-Step LoRA Weights' : 'ModelScope 4 步权重'}</span>
          <ExternalLink size={12} />
        </a>
      </div>
    </aside>
  );
};
