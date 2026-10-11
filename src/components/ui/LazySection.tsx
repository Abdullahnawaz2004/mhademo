import React, { useState, useEffect, useRef, memo } from 'react';

interface LazySectionProps {
  children: React.ReactNode;
  minHeight?: string;
  rootMargin?: string;
  className?: string;
  id?: string;
}

export const LazySection = memo(({
  children,
  minHeight = '400px',
  rootMargin = '600px 0px',
  className = '',
  id,
}: LazySectionProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setIsVisible(true);
      return;
    }

    // Safety fallback: mount all after 2.5s idle window so crawler/slow network sees content
    const fallbackTimer = setTimeout(() => {
      setIsVisible(true);
    }, 2500);

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setIsVisible(true);
          clearTimeout(fallbackTimer);
          observer.disconnect();
        }
      },
      { rootMargin }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      clearTimeout(fallbackTimer);
      observer.disconnect();
    };
  }, [rootMargin]);

  return (
    <div
      ref={ref}
      id={id}
      className={className}
      style={{
        minHeight: isVisible ? undefined : minHeight,
        contentVisibility: isVisible ? 'visible' : 'auto',
      }}
    >
      {isVisible ? children : null}
    </div>
  );
});
