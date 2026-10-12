import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { handleGlobalNavClick } from '../../utils/navigation';
import { SlideIn } from '../ui/SectionReveal';
import { ScrambleText } from '../ui/ScrambleText';

export const Hero = ({ isPakistan = false }: { isPakistan?: boolean }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [visitedSlides, setVisitedSlides] = useState<number[]>([0]);

  const heroSlides = [
    {
      heading: "WITH MORE THAN TWENTY YEARS OF EXPERTISE",
      highlight: "EXPERTISE",
      subtext: "OEM & private label tactical gear supplier serving USA, Europe, and NATO partners with military-grade equipment from our direct factory.",
      img: "/oem-private-label.webp"
    },
    {
      heading: "PROFESSIONAL DESIGN SERVICES",
      highlight: "DESIGN",
      subtext: "From assault packs to EMS trauma kits — engineered for durability, built for professionals worldwide.",
      img: "/ems-trauma-kits.webp"
    },
    {
      heading: "TAILORED DESIGNS AND SPECIFICATIONS FOR PROFESSIONALS",
      highlight: "TAILORED",
      subtext: "Share your concepts & artwork our skilled desgin team is ready to assist you.",
      img: "/professional-tailored-designs.webp"
    },
    {
      heading: "CAMOUFLAGE PATTERNS AND COLOR OPTIONS",
      highlight: "CAMOUFLAGE",
      subtext: "We provide an extensive selection to meet your requirments. Our expert design team is available to suppor your needs.",
      img: "/camouflage-options.webp"
    },
    {
      heading: "PRIVATE LABEL OEM & ODM MANUFACTURING FOR TACTICAL PROFESSIONALS",
      highlight: "PRIVATE LABEL",
      subtext: "Transform your brand with OEM & ODM manufacturing. From design to delivery, we build your tactical gear to elite standards.",
      img: "/private-label.webp"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  useEffect(() => {
    setVisitedSlides((prev) => (prev.includes(currentSlide) ? prev : [...prev, currentSlide]));

    // Preload next slide during idle time
    const nextIdx = (currentSlide + 1) % heroSlides.length;
    if (typeof window !== 'undefined') {
      const preload = () => {
        setVisitedSlides((prev) => (prev.includes(nextIdx) ? prev : [...prev, nextIdx]));
      };
      if ('requestIdleCallback' in window) {
        (window as any).requestIdleCallback(preload, { timeout: 3500 });
      } else {
        setTimeout(preload, 2500);
      }
    }
  }, [currentSlide, heroSlides.length]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-48 md:pt-24 pb-20 bg-forge-black">
      {/* Background Slideshow — cross-fade with CSS transitions */}
      <div className="absolute inset-0 z-0">
        {heroSlides.map((slide, idx) => {
          const isCurrent = idx === currentSlide;
          const isMounted = visitedSlides.includes(idx);
          return (
            <div
              key={idx}
              className={`absolute inset-0 w-full h-full transform-gpu transition-opacity duration-1000 ease-in-out ${
                isCurrent ? "opacity-100 z-10" : "opacity-0 pointer-events-none z-0"
              }`}
            >
              {isMounted && (
                <img
                  src={slide.img}
                  srcSet={idx === 0 ? "/oem-private-label-mobile.webp 800w, /oem-private-label.webp 1600w" : undefined}
                  sizes="100vw"
                  className="w-full h-full object-cover sm:object-center max-sm:object-right"
                  alt={`${slide.heading} - MHA Industry Tactical Gear Manufacturer`}
                  width={1920}
                  height={1080}
                  loading={idx === 0 ? "eager" : "lazy"}
                  fetchPriority={idx === 0 ? "high" : "auto"}
                  decoding="async"
                />
              )}
            </div>
          );
        })}
        {/* Optimized brightness overlay */}
        <div className="absolute inset-0 bg-forge-black/40 z-10 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-forge-black/70 via-transparent to-forge-black/80 z-10 pointer-events-none" />
      </div>

      <div className="relative z-20 text-left px-6 sm:px-16 max-w-7xl mx-auto w-full overflow-hidden">
        {/* Tactical Grid - Confined to inset-0 to prevent layout shift */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:20px_20px] [mask-image:radial-gradient(ellipse_50%_50%_at_20%_50%,#000_70%,transparent_100%)] pointer-events-none" />

        <div className="mb-8 sm:mb-12 min-h-[260px] sm:min-h-[340px] md:min-h-[320px] flex flex-col justify-end">
          <div key={currentSlide} className="transform-gpu">
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-display leading-[1.1] mb-3 uppercase max-w-5xl">
              {(() => {
                const slide = heroSlides[currentSlide];
                const hw = slide.highlight;
                const idx = slide.heading.indexOf(hw);
                if (idx === -1) return <ScrambleText text={slide.heading} />;
                const before = slide.heading.slice(0, idx);
                const after = slide.heading.slice(idx + hw.length);
                return (
                  <>
                    {before && <ScrambleText text={before} />}
                    <span className="text-amber-fire drop-shadow-[0_0_20px_rgba(255,106,0,0.7)]">
                      <ScrambleText text={hw} />
                    </span>
                    {after && <ScrambleText text={after} />}
                  </>
                );
              })()}
            </h1>
            <p
              style={{
                animation: 'heroWordFadeIn 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.4s both',
              }}
              className="font-mono text-white-pure font-bold text-sm md:text-base tracking-widest uppercase mb-8 max-w-3xl"
            >
              {heroSlides[currentSlide].subtext}
            </p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-12">
          <SlideIn from="left" delay={0.5} onLoad>
            <div className="flex flex-col sm:flex-row items-start justify-start gap-8">
              {isPakistan ? (
                <a href="#contact" onClick={(e) => handleGlobalNavClick(e, '#contact')} className="btn-industrial px-12 py-4 group">
                  <span className="flex items-center gap-3">
                    CONNECT DIRECTLY <ChevronRight size={20} className="group-hover:translate-x-2 transition-transform" />
                  </span>
                </a>
              ) : (
                <>
                  <Link to="/contact" className="btn-industrial px-12 py-4 group">
                    <span className="flex items-center gap-3">
                      REQUEST CATALOGUE <ChevronRight size={20} className="group-hover:translate-x-2 transition-transform" />
                    </span>
                  </Link>
                  <Link to="?quote=open" className="btn-industrial !bg-transparent border border-amber-fire/40 text-amber-fire hover:!bg-amber-fire/10 backdrop-blur-sm transition-all">
                    <span>GET QUOTE</span>
                  </Link>
                </>
              )}
            </div>
          </SlideIn>

          {/* Slider Controls */}
          <div className="flex items-center gap-8 relative z-30">
            <div className="flex gap-1 items-center">
              {heroSlides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentSlide(i)}
                  aria-label={`Go to slide ${i + 1}: ${heroSlides[i]?.highlight || 'Hero Slide'}`}
                  className="py-3 px-1 focus:outline-none flex items-center min-h-[36px] cursor-pointer"
                >
                  <span
                    className={`block h-[2px] transition-all duration-500 rounded-full ${
                      i === currentSlide
                        ? "bg-amber-fire w-12 md:w-20 shadow-[0_0_10px_rgba(255,106,0,0.8)]"
                        : "bg-white/30 w-8 md:w-12 hover:bg-white/60"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

