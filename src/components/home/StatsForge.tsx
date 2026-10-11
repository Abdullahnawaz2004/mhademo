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
import { SlideIn, Counter } from '../../components/ui';


export const StatsForge = () => {
  const stats = [
    { label: "WORKING SPACE AREA", value: "5,574", suffix: "" },
    { label: "SATISFIED CUSTOMERS", value: "2,000", suffix: " +" },
    { label: "MINIMUM ORDER QUANTITY", value: "50", suffix: " PCS" },
    { label: "LEAD TIME", value: "7-21", suffix: " DAYS" },
  ];

  return (
    <section id="capabilities" className="bg-forge-black relative z-20 border-t border-amber-fire/20 diagonal-cut-bottom py-10 md:py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-12 sm:gap-8">
        {stats.map((stat, i) => (
          <SlideIn key={i} from={i % 2 === 0 ? "left" : "right"} delay={i * 0.1}>
            <div className="text-center group py-4 transition-all duration-500 transform-gpu">
              <div className="font-display text-5xl md:text-6xl lg:text-7xl text-amber-fire mb-3 flex items-center justify-center animate-glow">
                <Counter value={stat.value} />
                <span className="text-3xl ml-1">{stat.suffix}</span>
              </div>
              <span className="font-mono text-[10px] tracking-[0.3em] text-steel-gray uppercase font-medium">{stat.label}</span>
            </div>
          </SlideIn>
        ))}
      </div>
    </section>
  );
};



const _MissionVision = () => {
  const slides = [
    {
      subheader: "OUR VISION",
      title: "LEADERSHIP",
      text: "To be the global benchmark for tactical innovation, providing a complete range of gear that empowers the modern warrior through superior production and reliability.",
      img: "/banner-2.webp"
    },
    {
      subheader: "OUR MISSION",
      title: "PROTECTION",
      text: "To design and manufacture elite-level tactical gear that enhances personal safety and performance, ensuring reliability in every mission-critical scenario.",
      img: "/banner-1.webp"
    }
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="relative min-h-[70vh] lg:min-h-[85vh] bg-brand-black overflow-hidden flex items-center">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0"
        >
          <img
            src={slides[current].img}
            alt={slides[current].title}
            className="w-full h-full object-cover opacity-50"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/60 to-transparent"></div>
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 30 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >


            <h2 className="stencil-text text-4xl sm:text-7xl lg:text-9xl mb-6 sm:mb-8 text-text-primary leading-tight sm:leading-none drop-shadow-2xl">
              {slides[current].title}
            </h2>

            <p className="text-text-primary/90 text-sm sm:text-xl lg:text-2xl leading-relaxed font-medium max-w-xl">
              {slides[current].text}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Aesthetic Slide Indicators */}
      <div className="absolute bottom-12 right-12 z-20 flex gap-6">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Go to metric slide ${i + 1}: ${slides[i]?.title || 'Capability Metric'}`}
            className="group relative flex items-center justify-center p-2"
          >
            <div className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${i === current ? 'bg-brand-accent scale-150' : 'bg-text-primary/20 hover:bg-text-primary/50'}`} />
            {i === current && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute -inset-0.5 border border-brand-accent rounded-full"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </button>
        ))}
      </div>
    </section>
  );
};







