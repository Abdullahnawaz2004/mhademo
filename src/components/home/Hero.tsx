import React, { useState, useEffect, useRef, FormEvent, useCallback, useMemo, memo } from 'react';
import { Link, NavLink, useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence, useInView, animate, useMotionValue, useScroll, useMotionValueEvent } from 'motion/react';
import {
  Shield, MapPin, Mail, Phone, Globe, Menu, X, ChevronRight, ChevronLeft, Settings,
  Truck, Zap, Instagram, Facebook, Twitter, Linkedin, Plus, Search, ArrowRight, Factory,
  Target, Box, Activity, Grid, PenTool, Cpu, FileText, Layers, Tag, FlaskConical,
  Crosshair, HeartPulse, Siren, Backpack
} from 'lucide-react';
import { useSEO } from '../../hooks/useSEO';
import { handleGlobalNavClick } from '../../utils/navigation';
import { PREMIUM_EASE } from '../../utils/constants';
import { SlideIn, ScrambleText, MagneticButton } from '../../components/ui';

const SLIDE_EASE = PREMIUM_EASE;

export const Hero = ({ isPakistan = false }: { isPakistan?: boolean }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const direction = useRef(1); // 1 = forward (right→left), -1 = backward (left→right)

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
    direction.current = 1;
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };
  const prevSlide = () => {
    direction.current = -1;
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  useEffect(() => {
    // Defer preloading secondary hero images until browser idle / window load
    const preload = () => {
      // Preload next slide only
      const nextIdx = (currentSlide + 1) % heroSlides.length;
      const img = new Image();
      img.src = heroSlides[nextIdx].img;
    };
    if (typeof window !== 'undefined') {
      if ('requestIdleCallback' in window) {
        (window as any).requestIdleCallback(preload);
      } else {
        setTimeout(preload, 1000);
      }
    }
  }, [currentSlide, heroSlides]);

  // Directional slide offsets (px) — positive = from right, negative = from left
  const SLIDE_PX = 100;
  const enterX = direction.current * SLIDE_PX;
  const exitX = direction.current * -SLIDE_PX;

  const getSlideAnimation = (index: number) => {
    switch (index % 4) {
      case 0: return { initial: { scale: 1.1, x: 0, y: 0 }, animate: { scale: 1, x: 0, y: 0 } };
      case 1: return { initial: { scale: 1, x: 50, y: 0 }, animate: { scale: 1, x: 0, y: 0 } };
      case 2: return { initial: { scale: 0.95, x: 0, y: 0 }, animate: { scale: 1, x: 0, y: 0 } };
      case 3: return { initial: { scale: 1.05, x: 0, y: 30 }, animate: { scale: 1, x: 0, y: 0 } };
      default: return { initial: { opacity: 0 }, animate: { opacity: 1 } };
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-48 md:pt-24 pb-20 bg-forge-black">
      {/* Background Slideshow — cross-fade with unique animations per slide */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, ...getSlideAnimation(currentSlide).initial }}
            animate={{ opacity: 1, ...getSlideAnimation(currentSlide).animate }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 1.5, ease: PREMIUM_EASE }}
            className="absolute inset-0 w-full h-full transform-gpu will-change-transform"
          >
            <img
              src={heroSlides[currentSlide].img}
              srcSet={currentSlide === 0 ? "/oem-private-label-mobile.webp 800w, /oem-private-label.webp 1600w" : undefined}
              sizes="100vw"
              className="w-full h-full object-cover sm:object-center max-sm:object-right"
              alt={`${heroSlides[currentSlide].heading} - MHA Industry Tactical Gear Manufacturer`}
              width={1920}
              height={1080}
              loading={currentSlide === 0 ? "eager" : "lazy"}
              fetchPriority={currentSlide === 0 ? "high" : "auto"}
              decoding="async"
            />
          </motion.div>
        </AnimatePresence>
        {/* Optimized brightness overlay */}
        <div className="absolute inset-0 bg-forge-black/40" />
        <div className="absolute inset-0 bg-gradient-to-b from-forge-black/70 via-transparent to-forge-black/80" />
      </div>

      <div className="relative z-20 text-left px-6 sm:px-16 max-w-7xl mx-auto w-full overflow-hidden">
        {/* Tactical Grid - Confined to inset-0 to prevent layout shift */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:20px_20px] [mask-image:radial-gradient(ellipse_50%_50%_at_20%_50%,#000_70%,transparent_100%)] pointer-events-none" />

        <div className="mb-8 sm:mb-12 min-h-[260px] sm:min-h-[340px] md:min-h-[320px] flex flex-col justify-end">

          {/* Text slides in from the enter direction, exits to the opposite */}
          <AnimatePresence mode="wait" custom={direction.current}>
            <motion.div
              key={currentSlide}
              custom={direction.current}
              initial={{ x: enterX, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: exitX, opacity: 0 }}
              transition={{ duration: 0.65, ease: SLIDE_EASE }}
            >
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
              <motion.p
                initial={{ y: 16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="font-mono text-white-pure font-bold text-sm md:text-base tracking-widest uppercase mb-8 max-w-3xl"
              >
                {heroSlides[currentSlide].subtext}
              </motion.p>

            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-12">
          <SlideIn from="left" delay={0.5} onLoad>
            <div className="flex flex-col sm:flex-row items-start justify-start gap-8">
              {isPakistan ? (
                <MagneticButton>
                  <a href="#contact" onClick={(e) => handleGlobalNavClick(e, '#contact')} className="btn-industrial px-12 py-4 group">
                    <span className="flex items-center gap-3">
                      CONNECT DIRECTLY <ChevronRight size={20} className="group-hover:translate-x-2 transition-transform" />
                    </span>
                  </a>
                </MagneticButton>
              ) : (
                <>
                  <MagneticButton>
                    <Link to="/contact" className="btn-industrial px-12 py-4 group">
                      <span className="flex items-center gap-3">
                        REQUEST CATALOGUE <ChevronRight size={20} className="group-hover:translate-x-2 transition-transform" />
                      </span>
                    </Link>
                  </MagneticButton>
                  <MagneticButton>
                    <Link to="?quote=open" className="btn-industrial !bg-transparent border border-amber-fire/40 text-amber-fire hover:!bg-amber-fire/10 backdrop-blur-sm transition-all">
                      <span>GET QUOTE</span>
                    </Link>
                  </MagneticButton>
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

