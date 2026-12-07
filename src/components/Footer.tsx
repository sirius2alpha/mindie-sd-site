import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Lang, REPO_LINKS } from '../data/siteData';
import { usePypiVersion } from '../utils/usePypiVersion';

interface FooterProps {
  lang: Lang;
  onNavigate: (hash: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onNavigate }) => {
  const pypiVersion = usePypiVersion();
  return (
    <footer className="msd-footer">
      <div className="msd-wrap">
        <div className="msd-footer-grid">
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.7rem' }}>
              <span className="msd-brand" style={{ cursor: 'default' }}>
                MindIE SD
              </span>
              <a
                href={REPO_LINKS.pypi}
                target="_blank"
                rel="noreferrer"
                className="msd-pypi-link"
              >
                <span>v{pypiVersion}</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
            <p className="msd-meta-line" style={{ margin: '0.85rem 0 0', maxWidth: '34ch' }}>
              {lang === 'en'
                ? 'Full-stack multimodal diffusion inference engine for Huawei Ascend NPUs.'
                : '面向华为昇腾 NPU 的开源多模态扩散模型全栈推理引擎。'}
            </p>
          </div>

          <div className="msd-footer-col">
            <h4>{lang === 'en' ? 'Explore' : '导航'}</h4>
            <ul>
              <li>
                <button type="button" onClick={() => onNavigate('#/')}>
                  {lang === 'en' ? 'Overview' : '概览'}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('#/#stack')}>
                  {lang === 'en' ? 'Architecture' : '架构'}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('#/#benchmarks')}>
                  {lang === 'en' ? 'Performance' : '性能'}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('#/blog')}>
                  {lang === 'en' ? 'Engineering blog' : '技术博客'}
                </button>
              </li>
            </ul>
          </div>

          <div className="msd-footer-col">
            <h4>{lang === 'en' ? 'Research & ecosystem' : '论文与生态'}</h4>
            <ul>
              <li>
                <a href={REPO_LINKS.mxAttentionArxiv} target="_blank" rel="noreferrer">
                  MXAttention
                </a>
              </li>
              <li>
                <a href={REPO_LINKS.rotateAttentionArxiv} target="_blank" rel="noreferrer">
                  RotateAttention
                </a>
              </li>
              <li>
                <a href={REPO_LINKS.rainFusionPdf} target="_blank" rel="noreferrer">
                  RainFusion 2.0
                </a>
              </li>
              <li>
                <a href="https://gitcode.com/Ascend/FlashGen" target="_blank" rel="noreferrer">
                  Ascend/FlashGen
                </a>
              </li>
              <li>
                <a href={REPO_LINKS.vllmOmni} target="_blank" rel="noreferrer">
                  vLLM-Omni
                </a>
              </li>
            </ul>
          </div>

          <div className="msd-footer-col">
            <h4>{lang === 'en' ? 'Community' : '社区'}</h4>
            <ul>
              <li>
                <a href={REPO_LINKS.gitcode} target="_blank" rel="noreferrer">
                  GitCode
                </a>
              </li>
              <li>
                <a
                  href={lang === 'en' ? REPO_LINKS.docsEn : REPO_LINKS.docsZh}
                  target="_blank"
                  rel="noreferrer"
                >
                  Read the Docs
                </a>
              </li>
              <li>
                <a href={REPO_LINKS.pypi} target="_blank" rel="noreferrer">
                  PyPI
                </a>
              </li>
              <li>
                <a href={REPO_LINKS.modelers} target="_blank" rel="noreferrer">
                  Modelers
                </a>
              </li>
              <li>
                <a href={REPO_LINKS.sigMeeting} target="_blank" rel="noreferrer">
                  SIG Meetings
                </a>
              </li>
              <li>
                <a href="./rss.xml" target="_blank" rel="noreferrer">
                  RSS Feed
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="msd-footer-bottom">
          <span>© 2025–2026 MindIE SD Community · Mulan PSL v2</span>
          <span>Mind Inference Engine Stable Diffusion</span>
        </div>
      </div>
    </footer>
  );
};
