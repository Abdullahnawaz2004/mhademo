import React, { useState, useEffect } from 'react';
import { ChevronRight } from 'lucide-react';

export const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const shouldShow = window.scrollY > 500;
          setIsVisible((prev) => (prev !== shouldShow ? shouldShow : prev));
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      onClick={scrollToTop}
      aria-label="Scroll back to top of page"
      className={`fixed bottom-8 right-8 md:bottom-12 md:right-12 z-[100] w-12 h-12 md:w-16 md:h-16 bg-amber-fire text-forge-black flex items-center justify-center group hover:shadow-[0_0_40px_rgba(255,106,0,0.5)] transition-all duration-500 overflow-hidden ${
        isVisible ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto' : 'opacity-0 scale-75 translate-y-4 pointer-events-none'
      }`}
    >
      {/* Scanning line effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/20 to-transparent -translate-y-full group-hover:translate-y-full transition-transform duration-700" />

      <div className="absolute inset-1 border border-forge-black/20" />
      <ChevronRight className="-rotate-90 group-hover:-translate-y-1 transition-transform relative z-10" size={24} strokeWidth={3} />

      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-forge-black/40" />
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-forge-black/40" />
    </button>
  );
};

