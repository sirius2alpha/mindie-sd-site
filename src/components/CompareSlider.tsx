import React, { useCallback, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { Lang } from '../data/siteData';

interface CompareSliderProps {
  lang: Lang;
  embedded?: boolean;
}

/**
 * Quiet Apple-grade interactive comparison frame.
 * Crisp 1px machined hairline & frosted pill handle — lets the video stay the star.
 */
export const CompareSlider: React.FC<CompareSliderProps> = ({ lang, embedded = false }) => {
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(8, Math.min(92, pct)));
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    updateFromClientX(e.clientX);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const onPointerUp = () => setDragging(false);

  const inner = (
    <>
      <div
        ref={stageRef}
        className="msd-compare-stage"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        role="slider"
        aria-label={lang === 'en' ? 'Drag to compare Baseline vs MindIE SD' : '拖动对比基线与 MindIE SD 加速画质'}
        aria-valuemin={8}
        aria-valuemax={92}
        aria-valuenow={Math.round(pos)}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') setPos((p) => Math.max(8, p - 4));
          if (e.key === 'ArrowRight') setPos((p) => Math.min(92, p + 4));
        }}
      >
        <img
          src="./assets/wan_cache_2_4.gif"
          alt="MindIE SD Accelerated 1.66x"
          className="msd-compare-img"
          draggable={false}
        />

        <div
          className="msd-compare-clip"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          <img
            src="./assets/wan_base.gif"
            alt="Baseline Dense FA 1.00x"
            className="msd-compare-img"
            draggable={false}
          />
        </div>

        <div className="msd-compare-scrim" aria-hidden="true" />

        <div className="msd-stage-badge" style={{ left: '1.1rem' }}>
          <span>Baseline</span>
          <strong>860.2s</strong>
        </div>

        <div className="msd-stage-badge" style={{ right: '1.1rem' }}>
          <span>MindIE SD</span>
          <strong style={{ color: '#ff6961' }}>516.9s · 1.66×</strong>
        </div>

        <div className="msd-compare-divider" style={{ left: `${pos}%` }}>
          <div className="msd-compare-knob">
            <MoveHorizontal size={15} strokeWidth={2} />
          </div>
        </div>
      </div>

      <div className="msd-compare-caption">
        <span>
          {lang === 'en'
            ? 'Wan2.1-T2V-14B · Atlas 800I A2 (64GB) · 832×480 · 50 steps'
            : 'Wan2.1-T2V-14B · Atlas 800I A2（64GB）· 832×480 · 50 步'}
        </span>
        <span className="msd-mono" style={{ fontSize: '0.74rem' }}>
          {lang === 'en' ? 'Drag divider to inspect fidelity' : '左右拖动滑块对比细节'}
        </span>
      </div>
    </>
  );

  if (embedded) return inner;

  return (
    <div className="msd-stage-bezel">
      <div className="msd-stage-frame">{inner}</div>
    </div>
  );
};
