import React, { useCallback, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { SHOWCASE_MEDIA } from '../data/showcaseConfig';
import { Lang } from '../data/siteData';

interface ShowcaseWindowProps {
  lang: Lang;
}

export const ShowcaseWindow: React.FC<ShowcaseWindowProps> = ({ lang }) => {
  const [splitPos, setSplitPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const leftVidRef = useRef<HTMLVideoElement | null>(null);
  const rightVidRef = useRef<HTMLVideoElement | null>(null);

  const hasH3Videos = Boolean(SHOWCASE_MEDIA.baselineVideoUrl && SHOWCASE_MEDIA.optimizedVideoUrl);

  const updateSplitFromClientX = useCallback((clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPos(Math.max(6, Math.min(94, pct)));
  }, []);

  const onSplitPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    updateSplitFromClientX(e.clientX);
  };

  const onSplitPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateSplitFromClientX(e.clientX);
  };

  const onSplitPointerUp = () => setDragging(false);

  const handleLoadedData = () => {
    const lv = leftVidRef.current;
    const rv = rightVidRef.current;
    if (rv && lv) {
      rv.currentTime = lv.currentTime;
    }
  };

  const handleTimeUpdate = () => {
    const lv = leftVidRef.current;
    const rv = rightVidRef.current;
    if (!lv || !rv) return;
    if (Math.abs(lv.currentTime - rv.currentTime) > 0.14) {
      rv.currentTime = lv.currentTime;
    }
  };

  if (!hasH3Videos) return null;

  return (
    <div className="msd-stage-bezel">
      <div className="msd-stage-frame">
        <div className="msd-h3-video-stage">
          <div
            ref={stageRef}
            className="msd-compare-stage is-video"
            onPointerDown={onSplitPointerDown}
            onPointerMove={onSplitPointerMove}
            onPointerUp={onSplitPointerUp}
            onPointerCancel={onSplitPointerUp}
            role="slider"
            aria-label={
              lang === 'en'
                ? 'Drag to compare MiniMax-H3 BF16 vs W8A8 MXFP8'
                : '左右拖动对比 MiniMax-H3 BF16 基线与 W8A8 MXFP8 画质'
            }
            aria-valuemin={6}
            aria-valuemax={94}
            aria-valuenow={Math.round(splitPos)}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') setSplitPos((p) => Math.max(6, p - 4));
              if (e.key === 'ArrowRight') setSplitPos((p) => Math.min(94, p + 4));
            }}
          >
            {/* Right / Base layer: W8A8 MXFP8 */}
            <video
              ref={rightVidRef}
              src={SHOWCASE_MEDIA.optimizedVideoUrl}
              poster={SHOWCASE_MEDIA.posterUrl || undefined}
              className="msd-compare-img"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              onLoadedData={handleLoadedData}
            />

            {/* Left / Clipped top layer: BF16 Baseline */}
            <div
              className="msd-compare-clip"
              style={{ clipPath: `inset(0 ${100 - splitPos}% 0 0)` }}
            >
              <video
                ref={leftVidRef}
                src={SHOWCASE_MEDIA.baselineVideoUrl}
                poster={SHOWCASE_MEDIA.posterUrl || undefined}
                className="msd-compare-img"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                onLoadedData={handleLoadedData}
                onTimeUpdate={handleTimeUpdate}
              />
            </div>

            <div className="msd-compare-scrim" aria-hidden="true" />

            <div className="msd-stage-badge" style={{ left: '1.1rem' }}>
              <strong>{lang === 'en' ? 'BF16 Baseline' : 'BF16 基线'}</strong>
            </div>

            <div className="msd-stage-badge" style={{ right: '1.1rem' }}>
              <strong style={{ color: '#ff6961' }}>W8A8 MXFP8</strong>
            </div>

            <div className="msd-compare-divider" style={{ left: `${splitPos}%` }}>
              <div className="msd-compare-knob">
                <MoveHorizontal size={15} strokeWidth={2} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
