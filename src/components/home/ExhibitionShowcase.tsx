import React, { useState, useEffect } from 'react';

export const ExhibitionShowcase = () => {
  const [index, setIndex] = useState(0);
  const images = ["/ex-1.webp", "/ex-2.webp", "/ex-3.webp"];

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <section className="bg-forge-black py-20 relative overflow-hidden border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="aspect-[4/5] md:aspect-[16/10] relative overflow-hidden group border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
          {images.map((imgSrc, i) => (
            <div
              key={i}
              className={`absolute inset-0 w-full h-full transition-all duration-1000 ease-out ${
                i === index ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-105 pointer-events-none z-0'
              }`}
            >
              <img
                src={imgSrc}
                className="w-full h-full object-cover"
                alt="MHA Tactical Defense Exhibition"
                loading="lazy"
                decoding="async"
              />
            </div>
          ))}

          {/* Tactical Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-forge-black/60 via-transparent to-forge-black/40 pointer-events-none" />

          {/* Top Center Showcase Title */}
          <div className="absolute top-0 left-0 right-0 flex justify-center z-20 pointer-events-none pt-6 md:pt-10 px-6">
            <div className="relative">
              {/* Glassmorphism background */}
              <div className="absolute inset-0 bg-forge-black/75 backdrop-blur-md border border-amber-fire/30 rounded-lg shadow-[0_0_50px_rgba(0,0,0,0.8),0_0_30px_rgba(255,115,0,0.15)]" />

              <div className="relative z-10 px-5 py-3 md:px-8 md:py-4 flex flex-col items-center gap-1.5">
                {/* Main Highlighted Headline */}
                <h3 className="font-display text-xl md:text-3xl text-white-pure tracking-widest uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] font-bold">
                  EMS WORLD <span className="text-amber-fire animate-glow">EXPO USA 2025</span>
                </h3>

                {/* Accent separator line */}
                <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-amber-fire to-transparent mt-1 opacity-80" />
              </div>
            </div>
          </div>

          <div className="absolute bottom-6 right-6 flex gap-3">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Go to exhibition slide ${i + 1}`}
                className={`h-1 transition-all duration-700 ${i === index ? 'w-12 bg-amber-fire' : 'w-4 bg-white/20'}`}
              />
            ))}
          </div>

          {/* Corner Accents */}
          <div className="absolute top-0 left-0 w-8 h-8 border-l border-t border-white/20" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-r border-b border-white/20" />
        </div>
      </div>
    </section>
  );
};

