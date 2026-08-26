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


export const Exhibitions = () => {
  const [index, setIndex] = useState(0);
  const exhibitionLogos = [
    {
      id: 1,
      img: '/21.webp',
      label: '',
      animationType: 0
    },
    {
      id: 2,
      img: '/22.webp',
      label: '',
      animationType: 1
    },
    {
      id: 3,
      img: '/23.webp',
      label: '',
      animationType: 2
    },
    {
      id: 4,
      img: '/24.webp',
      label: '',
      animationType: 3
    },
    {
      id: 5,
      img: '/25.webp',
      label: '',
      animationType: 0
    }
  ];

  useEffect(() => {
    if (exhibitionLogos.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % exhibitionLogos.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [exhibitionLogos.length]);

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
    <section className="bg-forge-black pt-10 pb-20 relative overflow-hidden border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <SlideIn from="bottom">
            <h2 className="text-4xl md:text-7xl uppercase tracking-tighter">Upcoming exhibitions & <span className="text-amber-fire animate-glow">TRADE SHOWS.</span></h2>
          </SlideIn>
        </div>

        <div className="relative h-[200px] md:h-[250px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {(() => {
              const current = exhibitionLogos[index] || exhibitionLogos[0];
              return (
                <motion.div
                  key={index}
                  {...getAnimation(current.animationType)}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute flex items-center justify-center w-[240px] h-[120px] md:w-[320px] md:h-[160px]"
                >
                  <img
                    src={current.img}
                    alt="Exhibition Logo"
                    loading="lazy"
                    decoding="async"
                    className="max-h-full max-w-full object-contain"
                  />
                </motion.div>
              );
            })()}
          </AnimatePresence>
        </div>

        {/* Technical Indicators */}
        {exhibitionLogos.length > 1 && (
          <div className="flex justify-center gap-4 mt-12">
            {exhibitionLogos.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Go to exhibition logo slide ${i + 1}`}
                className={`h-1 transition-all duration-700 ${i === index ? 'w-12 bg-amber-fire' : 'w-4 bg-white/20'}`}
              />
            ))}
          </div>
        )}
      </div>

    </section>
  );
};

