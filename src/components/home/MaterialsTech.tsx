import React from 'react';
import { SlideIn } from '../../components/ui';

const materialLogos = [
  { id: 1, img: '/e-1.webp', alt: 'Material Partner Logo 1' },
  { id: 2, img: '/e-2.webp', alt: 'Material Partner Logo 2' },
  { id: 3, img: '/e-3.webp', alt: 'Material Partner Logo 3' },
  { id: 4, img: '/e-4.webp', alt: 'Material Partner Logo 4' },
  { id: 5, img: '/e-5.webp', alt: 'Material Partner Logo 5' },
  { id: 6, img: '/e-6.webp', alt: 'Material Partner Logo 6' },
  { id: 7, img: '/e-7.webp', alt: 'Material Partner Logo 7' },
  { id: 8, img: '/e-8.webp', alt: 'Material Partner Logo 8' },
  { id: 9, img: '/e-9.webp', alt: 'Material Partner Logo 9' },
  { id: 10, img: '/e-10.webp', alt: 'Material Partner Logo 10' },
];

export const MaterialsTech = () => {
  const marqueeLogos = [...materialLogos, ...materialLogos];

  return (
    <section className="bg-forge-black pt-20 pb-10 relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 relative z-10 mb-12 text-center">
        <SlideIn from="bottom">
          <h2 className="text-4xl md:text-7xl uppercase tracking-tighter">
            MATERIALS &amp; <span className="text-amber-fire text-glow">TECHNOLOGIES.</span>
          </h2>
        </SlideIn>
      </div>

      {/* Full-width orange logo strip */}
      <div className="relative w-full bg-amber-fire py-8 md:py-10 overflow-hidden">
        <div className="flex w-max items-center animate-marquee-fast hover:[animation-play-state:paused]">
          {marqueeLogos.map((logo, idx) => (
            <div
              key={`${logo.id}-${idx}`}
              className="flex items-center justify-center px-10 md:px-16 shrink-0"
            >
              <img
                src={logo.img}
                alt={logo.alt}
                loading="lazy"
                decoding="async"
                className="h-10 md:h-12 w-auto max-w-[160px] object-contain brightness-0 invert opacity-95 hover:opacity-100 transition-opacity duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
