import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  MoveHorizontal,
  Pause,
  Play,
  RefreshCw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { SHOWCASE_MEDIA } from '../data/showcaseConfig';
import { Lang } from '../data/siteData';
import { CompareSlider } from './CompareSlider';

interface ShowcaseWindowProps {
  lang: Lang;
}

export const ShowcaseWindow: React.FC<ShowcaseWindowProps> = ({ lang }) => {
  const [windowTab, setWindowTab] = useState<'minimax-h3' | 'wan21'>('minimax-h3');
  const [isPlaying, setIsPlaying] = useState(true);
  const [audioTrack, setAudioTrack] = useState<'mute' | 'left' | 'right'>('mute');
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(10.125);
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

  useEffect(() => {
    const lv = leftVidRef.current;
    const rv = rightVidRef.current;
    if (lv) lv.muted = audioTrack !== 'left';
    if (rv) rv.muted = audioTrack !== 'right';
  }, [audioTrack, windowTab]);

  const togglePlay = () => {
    const lv = leftVidRef.current;
    const rv = rightVidRef.current;
    if (!lv || !rv) return;
    if (lv.paused) {
      rv.currentTime = lv.currentTime;
      Promise.all([lv.play().catch(() => {}), rv.play().catch(() => {})]);
      setIsPlaying(true);
    } else {
      lv.pause();
      rv.pause();
      setIsPlaying(false);
    }
  };

  const syncRestartVideos = () => {
    const lv = leftVidRef.current;
    const rv = rightVidRef.current;
    [lv, rv].forEach((v) => {
      if (v) {
        v.currentTime = 0;
        v.play().catch(() => {});
      }
    });
    setCurrentTime(0);
    setIsPlaying(true);
  };

  const handleScrub = (val: number) => {
    const lv = leftVidRef.current;
    const rv = rightVidRef.current;
    if (lv) lv.currentTime = val;
    if (rv) rv.currentTime = val;
    setCurrentTime(val);
  };

  const handleTimeUpdate = () => {
    const lv = leftVidRef.current;
    const rv = rightVidRef.current;
    if (!lv) return;
    if (rv && Math.abs(lv.currentTime - rv.currentTime) > 0.14) {
      rv.currentTime = lv.currentTime;
    }
    setCurrentTime(lv.currentTime);
    if (lv.duration && Number.isFinite(lv.duration)) {
      setDuration(lv.duration);
    }
  };

  return (
    <div className="msd-stage-bezel">
      <div className="msd-stage-frame">
        {/* Top Window Chrome + Model Switcher */}
        <div className="msd-showcase-bar">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
            <span className="msd-window-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span className="msd-mono" style={{ fontSize: '0.73rem', color: 'var(--fg-secondary)' }}>
              {windowTab === 'minimax-h3'
                ? 'MINIMAX-H3 (33B) · BF16 vs W8A8 MXFP8'
                : 'WAN2.1-T2V-14B · ATTENTIONCACHE'}
            </span>
          </div>

          <div className="msd-segmented" role="tablist" aria-label="Showcase video selector">
            <button
              type="button"
              role="tab"
              aria-selected={windowTab === 'minimax-h3'}
              className={`msd-seg-pill ${windowTab === 'minimax-h3' ? 'is-active' : ''}`}
              onClick={() => setWindowTab('minimax-h3')}
            >
              {lang === 'en' ? 'MiniMax-H3 (33B)' : 'MiniMax-H3 实拍对比'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={windowTab === 'wan21'}
              className={`msd-seg-pill ${windowTab === 'wan21' ? 'is-active' : ''}`}
              onClick={() => setWindowTab('wan21')}
            >
              {lang === 'en' ? 'Wan2.1 (14B)' : 'Wan2.1 实拍对比'}
            </button>
          </div>
        </div>

        {/* TAB 1: Pure MiniMax-H3 Split-Screen Live Video Comparison */}
        {windowTab === 'minimax-h3' && hasH3Videos ? (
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
                  onTimeUpdate={handleTimeUpdate}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                />
              </div>

              <div className="msd-compare-scrim" aria-hidden="true" />

              <div className="msd-stage-badge" style={{ left: '1.1rem' }}>
                <span>{lang === 'en' ? 'BF16 Baseline' : 'BF16 基线'}</span>
                <strong>{lang === 'en' ? '50 Steps' : '50 步'}</strong>
              </div>

              <div className="msd-stage-badge" style={{ right: '1.1rem' }}>
                <span>W8A8 MXFP8</span>
                <strong style={{ color: '#ff6961' }}>{lang === 'en' ? 'Online Quant' : '在线量化'}</strong>
              </div>

              <div className="msd-compare-divider" style={{ left: `${splitPos}%` }}>
                <div className="msd-compare-knob">
                  <MoveHorizontal size={15} strokeWidth={2} />
                </div>
              </div>
            </div>

            {/* Unified Synchronized Transport + Native Stereo Audio Selector */}
            <div className="msd-video-toolbar">
              <div className="msd-video-controls-left">
                <button type="button" className="msd-icon-btn" onClick={togglePlay}>
                  {isPlaying ? <Pause size={12} /> : <Play size={12} />}
                  <span>{isPlaying ? (lang === 'en' ? 'Pause' : '暂停') : lang === 'en' ? 'Play' : '播放'}</span>
                </button>
                <button type="button" className="msd-icon-btn" onClick={syncRestartVideos}>
                  <RefreshCw size={12} />
                  <span>{lang === 'en' ? 'Sync' : '同步重播'}</span>
                </button>
                <input
                  type="range"
                  className="msd-video-scrub"
                  min={0}
                  max={duration}
                  step={0.04}
                  value={Math.min(currentTime, duration)}
                  onChange={(e) => handleScrub(parseFloat(e.target.value))}
                  aria-label="Video timeline"
                />
                <span className="msd-mono msd-video-time">
                  {currentTime.toFixed(1)}s / {duration.toFixed(1)}s
                </span>
              </div>

              <div className="msd-segmented msd-audio-seg" role="group" aria-label="Audio track selector">
                <button
                  type="button"
                  className={`msd-seg-pill ${audioTrack === 'mute' ? 'is-active' : ''}`}
                  onClick={() => setAudioTrack('mute')}
                >
                  <VolumeX size={11} style={{ marginRight: '0.25rem', verticalAlign: '-1px' }} />
                  {lang === 'en' ? 'Mute' : '静音'}
                </button>
                <button
                  type="button"
                  className={`msd-seg-pill ${audioTrack === 'left' ? 'is-active' : ''}`}
                  onClick={() => setAudioTrack('left')}
                >
                  <Volume2 size={11} style={{ marginRight: '0.25rem', verticalAlign: '-1px' }} />
                  {lang === 'en' ? 'BF16 Audio' : 'BF16 原声'}
                </button>
                <button
                  type="button"
                  className={`msd-seg-pill ${audioTrack === 'right' ? 'is-active' : ''}`}
                  onClick={() => setAudioTrack('right')}
                >
                  <Volume2 size={11} style={{ marginRight: '0.25rem', verticalAlign: '-1px' }} />
                  {lang === 'en' ? 'W8A8 Audio' : 'W8A8 原声'}
                </button>
              </div>
            </div>

            <div className="msd-compare-caption">
              <span>{SHOWCASE_MEDIA.caption[lang]}</span>
              <span className="msd-mono" style={{ fontSize: '0.74rem', whiteSpace: 'nowrap' }}>
                {lang === 'en' ? 'Drag divider to inspect fidelity' : '左右拖动滑块对比细节'}
              </span>
            </div>
          </div>
        ) : (
          /* TAB 2: Wan2.1 Interactive Drag-to-Compare Stage */
          <CompareSlider lang={lang} embedded />
        )}
      </div>
    </div>
  );
};
