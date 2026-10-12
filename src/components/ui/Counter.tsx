import React, { useState, useEffect, useRef, useMemo, memo } from 'react';

export const Counter = memo(({ value, duration = 2 }: { value: string, duration?: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [isInView, setIsInView] = useState(false);
  const isRange = useMemo(() => value.includes('-'), [value]);
  const numericValue = useMemo(() => {
    if (isRange) return 0;
    return parseInt(value.replace(/[^0-9]/g, '')) || 0;
  }, [value, isRange]);
  const hasPlus = value.includes('+');
  const hasPercent = value.includes('%');
  const hasComma = value.includes(',');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
        observer.disconnect();
      }
    }, { rootMargin: '-20px' });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView || isRange || numericValue <= 0) return;
    let startTime: number | null = null;
    let animationFrameId: number;
    const durMs = duration * 1000;

    const step = (now: number) => {
      if (!startTime) startTime = now;
      const progress = Math.min((now - startTime) / durMs, 1);
      // ease-out cubic
      const ease = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(ease * numericValue));

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      }
    };

    animationFrameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isInView, numericValue, duration, isRange]);

  const formattedValue = useMemo(() => {
    if (isRange) return value;
    return hasComma ? count.toLocaleString() : count.toString();
  }, [count, hasComma, isRange, value]);

  return (
    <span ref={ref}>
      {formattedValue}
      {!isRange && hasPercent ? '%' : ''}
      {!isRange && hasPlus ? (value.includes(' +') ? ' +' : '+') : ''}
    </span>
  );
});

