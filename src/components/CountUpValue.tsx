import { useEffect, useRef, useState } from 'react';

interface CountUpValueProps {
  target: number;
  startFrom?: number;
  suffix?: string;
  rangeEnd?: number;
  durationMs?: number;
}

export function CountUpValue({
  target,
  startFrom = 0,
  suffix = '',
  rangeEnd,
  durationMs = 1400,
}: CountUpValueProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [displayValue, setDisplayValue] = useState(target);
  const [displayRangeEnd, setDisplayRangeEnd] = useState(rangeEnd);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) {
      setDisplayValue(target);
      setDisplayRangeEnd(rangeEnd);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, rangeEnd]);

  useEffect(() => {
    if (!hasStarted) return;

    let frameId = 0;
    const startTime = performance.now();
    const startEnd =
      rangeEnd !== undefined ? Math.max(0, startFrom + (rangeEnd - target)) : undefined;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      // Smooth cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);

      setDisplayValue(Math.round(startFrom + (target - startFrom) * eased));
      if (rangeEnd !== undefined && startEnd !== undefined) {
        setDisplayRangeEnd(Math.round(startEnd + (rangeEnd - startEnd) * eased));
      }

      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [hasStarted, target, startFrom, rangeEnd, durationMs]);

  return (
    <span ref={ref}>
      {displayRangeEnd !== undefined ? `${displayValue}–${displayRangeEnd}` : `${displayValue}${suffix}`}
    </span>
  );
}
