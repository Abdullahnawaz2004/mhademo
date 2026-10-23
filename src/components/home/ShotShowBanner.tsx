import React from 'react';
import { SlideIn } from '../ui/SectionReveal';

export const ShotShowBanner = () => {
  return (
    <section id="shot-show" className="bg-forge-black py-4 md:py-8 relative overflow-hidden border-b border-white/5">
      {/* Subtle Background Grid Accent */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#fff_1px,transparent_1px)] [background-size:32px_32px]" />
      </div>

      <div className="w-full px-0 sm:px-4 md:px-8 max-w-[1920px] mx-auto relative z-10">
        <SlideIn from="bottom">
          <div className="relative group">
            {/* Ambient Lighting Glow Behind Image */}
            <div className="absolute -inset-1 bg-gradient-to-r from-amber-fire/20 via-orange-500/10 to-amber-fire/20 rounded-none sm:rounded-2xl blur-xl opacity-30 group-hover:opacity-70 transition-opacity duration-700 pointer-events-none" />

            {/* Banner Container */}
            <div className="relative overflow-hidden border-y sm:border sm:rounded-2xl border-white/10 group-hover:border-amber-fire/40 transition-colors duration-500 bg-steel-dark/30 shadow-[0_15px_40px_rgba(0,0,0,0.6)]">
              <img
                src="/shotshowbanner.webp"
                alt="MHA Tactical Exhibition at SHOT Show 2027 Las Vegas - Booth #60608"
                width={1600}
                height={533}
                loading="lazy"
                decoding="async"
                className="w-full h-auto object-cover transform-gpu transition-transform duration-700 ease-out group-hover:scale-[1.005]"
              />

            </div>
          </div>
        </SlideIn>
      </div>
    </section>
  );
};
