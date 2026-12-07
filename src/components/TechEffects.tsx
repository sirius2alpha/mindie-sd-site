import React, { useEffect, useRef, useState } from 'react';

export const trackCardSpecular = (e: React.MouseEvent<HTMLElement>) => {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  el.style.setProperty('--my', `${e.clientY - rect.top}px`);
};

interface SurfaceCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  clickable?: boolean;
}

/**
 * Quiet brushed-aluminum surface card (Apple Pro hardware restraint).
 * Subtle specular light sheen with zero neon glare or rotating border beams.
 */
export const SurfaceCard: React.FC<SurfaceCardProps> = ({
  children,
  className = '',
  clickable = false,
  onMouseMove,
  ...rest
}) => {
  const ref = useRef<HTMLDivElement | null>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      el.style.setProperty('--my', `${e.clientY - rect.top}px`);
    }
    onMouseMove?.(e);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      className={`msd-surface-card ${clickable ? 'is-clickable' : ''} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
};

interface ScrollScaleStageProps {
  children: React.ReactNode;
}

/**
 * Apple product-page scroll-linked stage scale:
 * Smoothly settles from 0.972 -> 1.000 directly tied to scroll position.
 */
export const ScrollScaleStage: React.FC<ScrollScaleStageProps> = ({ children }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(0.985);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setScale(1);
      return;
    }

    let raf = 0;
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const progress = Math.max(0, Math.min(1, (vh - rect.top) / (vh * 0.72)));
      setScale(0.972 + progress * 0.028);
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="msd-stage-wrap"
      style={{ transform: `scale(${scale.toFixed(4)})` }}
    >
      {children}
    </div>
  );
};

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Weighted inertial reveal (no bounce, no blur jitter).
 */
export const Reveal: React.FC<RevealProps> = ({ children, delay = 0, className = '' }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const checkInView = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      // Reveal if in/near viewport OR already scrolled past above viewport
      return rect.top <= vh + 160;
    };

    if (checkInView() || !('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }

    let done = false;
    let io: IntersectionObserver | null = null;

    const cleanup = () => {
      io?.disconnect();
      window.removeEventListener('scroll', onCheck);
      window.removeEventListener('resize', onCheck);
      window.removeEventListener('mindiesd:reveal-check', onCheck);
    };

    const revealNow = () => {
      if (done) return;
      done = true;
      setVisible(true);
      cleanup();
    };

    const onCheck = () => {
      if (checkInView()) revealNow();
    };

    io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) || checkInView()) {
          revealNow();
        }
      },
      { threshold: 0.01, rootMargin: '160px 0px 160px 0px' }
    );

    io.observe(el);
    window.addEventListener('scroll', onCheck, { passive: true });
    window.addEventListener('resize', onCheck, { passive: true });
    window.addEventListener('mindiesd:reveal-check', onCheck);
    return cleanup;
  }, []);

  return (
    <div
      ref={ref}
      className={`msd-reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

interface CountUpProps {
  to: number;
  decimals?: number;
  suffix?: string;
  duration?: number;
}

export const CountUp: React.FC<CountUpProps> = ({
  to,
  decimals = 0,
  suffix = '',
  duration = 900,
}) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [val, setVal] = useState<number>(to);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVal(to);
      return;
    }

    const run = () => {
      if (started.current) return;
      started.current = true;
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        setVal(to * eased);
        if (p < 1) requestAnimationFrame(tick);
        else setVal(to);
      };
      requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          run();
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to, duration]);

  return (
    <span ref={ref} className="msd-tabular">
      {val.toFixed(decimals)}
      {suffix}
    </span>
  );
};
