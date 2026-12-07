import React from 'react';
import { ArrowUpRight, ExternalLink, GitBranch } from 'lucide-react';
import { SHOWCASE_MEDIA } from '../data/showcaseConfig';
import { Lang } from '../data/siteData';
import { Reveal, trackCardSpecular } from './TechEffects';

interface FlashGenPromoProps {
  lang: Lang;
}

/**
 * Standalone external Sister-Repository band for Ascend/FlashGen.
 * Uses warm amber and titanium accents, visually separate from MindIE SD crimson,
 * so visitors immediately recognize FlashGen as an independent open-source repository.
 */
export const FlashGenPromo: React.FC<FlashGenPromoProps> = ({ lang }) => {
  return (
    <section className="msd-sister-band" aria-label="Sister open-source repository Ascend/FlashGen">
      <div className="msd-wrap">
        <Reveal>
          <aside className="msd-sister-repo msd-specular-card" onMouseMove={trackCardSpecular}>
            <div>
              <a
                href={SHOWCASE_MEDIA.flashgenRepoUrl}
                target="_blank"
                rel="noreferrer"
                className="msd-sister-source"
              >
                <GitBranch size={15} />
                <span>
                  {lang === 'en'
                    ? 'gitcode.com/Ascend/FlashGen · Standalone sister repository'
                    : 'gitcode.com/Ascend/FlashGen · 昇腾独立开源姐妹仓'}
                </span>
              </a>

              <h2 className="msd-h2">
                {lang === 'en'
                  ? 'Distill 50-step video models to 4 steps with FlashGen'
                  : '用独立训练仓 FlashGen 将 50 步生成蒸馏至 4 步'}
              </h2>

              <p className="msd-section-sub">
                {lang === 'en'
                  ? 'FlashGen is a separate Ascend open-source training repository focused on DMD and DMD2 step distillation. Train 4-step LoRAs for Wan2.1 and 33B MiniMax-H3, then deploy them directly in MindIE SD and vLLM-Omni without merging weights.'
                  : 'FlashGen 是与 MindIE SD（推理侧）互补的独立开源蒸馏训练仓，基于 DMD 与 DMD2 算法将 Wan2.1 和 33B MiniMax-H3 压缩至 4 步；产出的 LoRA 权重无需离线合并，可直接挂载至 MindIE SD 与 vLLM-Omni 在线推理。'}
              </p>

              <div className="msd-sister-specs">
                <span>{lang === 'en' ? '50 to 4 steps (DMD / DMD2)' : '50 步压缩至 4 步（DMD / DMD2）'}</span>
                <span>FastVideo · DiffSynth ZeRO-3 · LightX2V FSDP2</span>
                <span>MiniMax-H3 &amp; Wan2.1</span>
              </div>
            </div>

            <div className="msd-sister-actions">
              <a
                href={SHOWCASE_MEDIA.flashgenRepoUrl}
                target="_blank"
                rel="noreferrer"
                className="msd-sister-cta"
              >
                <span>{lang === 'en' ? 'Explore Ascend/FlashGen' : '前往 FlashGen 仓库'}</span>
                <ArrowUpRight size={17} />
              </a>

              <a
                href={SHOWCASE_MEDIA.flashgenModelScopeUrl}
                target="_blank"
                rel="noreferrer"
                className="msd-text-link"
              >
                <span>{lang === 'en' ? 'Download 4-step LoRA weights' : '获取 ModelScope 4 步权重'}</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </aside>
        </Reveal>
      </div>
    </section>
  );
};
