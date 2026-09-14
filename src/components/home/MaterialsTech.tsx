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
import { SlideIn } from '../../components/ui';


export const MaterialsTech = () => {
  const [index, setIndex] = useState(0);
  const materialLogos = [
    { id: 1, img: '/e-1.webp', label: 'EXHIBITIONS & TRADE SHOWS' },
    { id: 2, img: '/e-2.webp', label: 'EXHIBITIONS & TRADE SHOWS' },
    { id: 3, img: '/e-3.webp', label: 'EXHIBITIONS & TRADE SHOWS' },
    { id: 4, img: '/e-4.webp', label: 'EXHIBITIONS & TRADE SHOWS' },
    { id: 5, img: '/e-5.webp', label: 'EXHIBITIONS & TRADE SHOWS' },
    { id: 6, img: '/e-6.webp', label: 'EXHIBITIONS & TRADE SHOWS' },
    { id: 7, img: '/e-7.webp', label: 'EXHIBITIONS & TRADE SHOWS' },
    { id: 8, img: '/e-8.webp', label: 'EXHIBITIONS & TRADE SHOWS' },
    { id: 9, img: '/e-9.webp', label: 'EXHIBITIONS & TRADE SHOWS' },
    { id: 10, img: '/e-10.webp', label: 'EXHIBITIONS & TRADE SHOWS' },
  ].map((m, i) => ({ ...m, animationType: i % 4 }));

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % materialLogos.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [materialLogos.length]);

  const getAnimation = (type: number) => {
    switch (type) {
      case 0: return { initial: { opacity: 0, scale: 0.5 }, animate: { opacity: 1, scale: 1.1 }, exit: { opacity: 0, scale: 1.3 } };
      case 1: return { initial: { opacity: 0, y: -60 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: 60 } };
      case 2: return { initial: { opacity: 0, x: 100 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -100 } };
      case 3: return { initial: { opacity: 0, scale: 1.05, filter: "brightness(1.5)" }, animate: { opacity: 1, scale: 1, filter: "brightness(1)" }, exit: { opacity: 0, scale: 0.95 } };
      default: return { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } };
    }
  };

  return (
    <section className="bg-forge-black pt-20 pb-10 relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <SlideIn from="bottom">
            <h2 className="text-4xl md:text-7xl uppercase tracking-tighter">CUSTOM MANUFACTURING <span className="text-amber-fire animate-glow">PROCESS.</span></h2>
          </SlideIn>
        </div>

        <div className="relative h-[200px] md:h-[250px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {(() => {
              const currentLogo = materialLogos[index] || materialLogos[0] || { img: '', label: '', animationType: 0 };
              return (
                <motion.div
                  key={index}
                  {...getAnimation(currentLogo.animationType)}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute flex flex-col items-center"
                >
                  <img
                    src={currentLogo.img}
                    alt={currentLogo.label}
                    loading="lazy"
                    decoding="async"
                    className="h-20 md:h-28 w-auto object-contain filter drop-shadow-[0_0_20px_rgba(255,115,0,0.2)]"
                  />
                </motion.div>
              );
            })()}
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-4 mt-12">
          {materialLogos.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Go to material tech slide ${i + 1}`}
              className={`h-[2px] transition-all duration-500 ${index === i ? 'w-12 bg-amber-fire' : 'w-4 bg-white/10'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

