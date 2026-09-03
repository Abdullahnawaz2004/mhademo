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

export const RevolvingStrip = ({ items, onSelect, activeIndex, setActiveIndex, titlePrefix = "", isPaused = false }: any) => {
  const [cardWidth, setCardWidth] = useState(360);
  const GAP = 24;
  const x = useMotionValue(0);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) setCardWidth(window.innerWidth - 40);
      else if (window.innerWidth < 1024) setCardWidth(340);
      else setCardWidth(360);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const SLOT = cardWidth + GAP;

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveIndex((current: number) => (current + 1) % items.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [items.length, isPaused, setActiveIndex]);

  useEffect(() => {
    // Asynchronously preload all featured product images in background memory cache
    items.forEach((item: any) => {
      if (item.img) {
        const img = new Image();
        img.src = item.img;
      }
    });
  }, [items]);

  const handleDragEnd = (event: any, info: any) => {
    const threshold = 50;
    if (info.offset.x < -threshold) {
      setActiveIndex((prev: number) => Math.min(prev + 1, items.length - 1));
    } else if (info.offset.x > threshold) {
      setActiveIndex((prev: number) => Math.max(prev - 1, 0));
    }
  };

  return (
    <div className="relative overflow-hidden py-6 md:py-12 select-none touch-pan-y">
      <div className="hidden md:block absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-forge-black to-transparent z-10 pointer-events-none" />
      <div className="hidden md:block absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-forge-black to-transparent z-10 pointer-events-none" />

      <motion.div
        className="flex cursor-grab active:cursor-grabbing transform-gpu"
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        onDragEnd={handleDragEnd}
        animate={{ x: `calc(50% - ${activeIndex * SLOT + cardWidth / 2}px)` }}
        transition={{
          type: "spring",
          stiffness: 150,
          damping: 25,
          mass: 0.8,
          restDelta: 0.001
        }}
        style={{ gap: GAP }}
      >
        {items.map((item: any, i: number) => {
          const isActive = i === activeIndex;
          const isNear = Math.abs(i - activeIndex) === 1;

          return (
            <motion.div
              key={item.name + i}
              onClick={() => setActiveIndex(i)}
              whileHover={isActive ? {
                y: -18,
                scale: 1.04,
              } : {}}
              animate={{
                scale: isActive ? 1.02 : 0.9,
                opacity: isActive ? 1 : 0.4,
                y: isActive ? (window.innerWidth < 640 ? -5 : -10) : 0,
              }}
              transition={{
                type: "spring",
                stiffness: 150,
                damping: 20
              }}
              className="flex-shrink-0 relative group"
              style={{ width: cardWidth }}
            >
              {/* Card Container */}
              <div className={`relative z-10 bg-steel-dark flex flex-col h-[500px] sm:h-[580px] overflow-hidden border transition-all duration-500 rounded-sm transform-gpu ${isActive ? 'border-amber-fire shadow-[0_0_20px_rgba(255,106,0,0.15)] hover:shadow-[0_0_35px_rgba(255,106,0,0.3)] hover:border-amber-fire/80' : 'border-white/5'
                }`}>
                <div className="relative h-[340px] sm:h-[420px] bg-white overflow-hidden pointer-events-none">
                  {/* Backdrop Glow for Active Product & Hover State */}
                  <div className={`absolute inset-0 bg-[radial-gradient(circle,rgba(255,115,0,0.15)_0%,transparent_70%)] transition-opacity duration-700 ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-40'}`} />

                  <motion.img
                    src={item.img}
                    alt={item.name}
                    loading={isActive || isNear ? "eager" : "lazy"}
                    fetchPriority={isActive ? "high" : "auto"}
                    decoding="async"
                    animate={{
                      scale: isActive ? (item.baseScale || 1) * 1.05 : (item.baseScale || 1),
                      opacity: isActive ? 1 : 0.9,
                      y: item.yOffset || 0
                    }}
                    whileHover={isActive ? {
                      scale: (item.baseScale || 1) * 1.2,
                      y: (item.yOffset || 0) - 20,
                    } : {}}
                    transition={{
                      type: "spring",
                      stiffness: 220,
                      damping: 15
                    }}
                    className="w-full h-full object-contain p-2 relative z-10"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-steel-dark via-transparent to-transparent z-20" />

                  {isActive && (
                    <motion.div
                      layoutId="activeGlow"
                      className="absolute bottom-0 left-0 w-full h-[2px] bg-amber-fire shadow-[0_0_8px_rgba(255,106,0,0.5)] z-30"
                    />
                  )}
                </div>

                <div className="flex flex-col flex-1 p-4 sm:p-5 justify-between">
                  <div>
                    <h3 className="font-display text-sm sm:text-base leading-tight mb-1 sm:mb-2 uppercase text-white-pure line-clamp-1">
                      {item.name}
                    </h3>
                    <p className="font-sans text-steel-gray text-[10px] sm:text-xs leading-relaxed mb-2 line-clamp-2">
                      {item.desc}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-white/5">
                    <div className="flex flex-col">
                      <span className="font-mono text-[8px] text-amber-fire/40 uppercase tracking-widest">Specifications</span>
                      <span className="font-mono text-[9px] text-steel-gray uppercase">{item.material || 'Tactical Grade'}</span>
                    </div>
                    {onSelect ? (
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          onSelect(item);
                          setActiveIndex(i);
                        }}
                        className={`group/btn flex items-center gap-2 font-mono text-[8px] sm:text-[9px] uppercase tracking-widest px-4 py-2 border transition-all duration-300 ${isActive
                          ? 'bg-amber-fire text-forge-black border-amber-fire font-bold hover:shadow-[0_0_15px_rgba(255,106,0,0.2)]'
                          : 'border-white/10 text-steel-gray hover:text-white-pure hover:border-amber-fire/50'
                          }`}
                      >
                        {typeof titlePrefix === 'function' ? titlePrefix(item) : (titlePrefix || 'ENQUIRY')}
                        <ChevronRight size={10} className="group-hover/btn:translate-x-1 transition-transform" />
                      </button>
                    ) : (
                      <Link
                        to={item.id ? `/products#${item.id}` : `/products`}
                        className={`group/btn flex items-center gap-2 font-mono text-[8px] sm:text-[9px] uppercase tracking-widest px-4 py-2 border transition-all duration-300 ${isActive
                          ? 'bg-amber-fire text-forge-black border-amber-fire font-bold hover:shadow-[0_0_15px_rgba(255,106,0,0.2)]'
                          : 'border-white/10 text-steel-gray hover:text-white-pure hover:border-amber-fire/50'
                          }`}
                      >
                        {typeof titlePrefix === 'function' ? titlePrefix(item) : (titlePrefix || 'ENQUIRY')}
                        <ChevronRight size={10} className="group-hover/btn:translate-x-1 transition-transform" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>


            </motion.div>
          );
        })}
      </motion.div>

      <div className="flex items-center justify-center gap-3 mt-12">
        {items.map((_: any, i: number) => (
          <button
            key={i}
            onClick={() => setActiveIndex(i)}
            aria-label={`Go to slide ${i + 1}: ${items[i]?.name || 'Featured Item'}`}
            className={`transition-all duration-500 rounded-full ${i === activeIndex ? 'w-10 h-1.5 bg-amber-fire shadow-[0_0_10px_rgba(255,106,0,0.5)]' : 'w-1.5 h-1.5 bg-steel-gray/30 hover:bg-steel-gray/50'
              }`}
          />
        ))}
      </div>
    </div>
  );
};

