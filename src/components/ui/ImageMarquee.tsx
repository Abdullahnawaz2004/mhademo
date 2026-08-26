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

const GALLERY_IMAGES = [
  { src: '/backpack.webp', name: 'APEX TACTICAL BACKPACK', sku: 'MHA-BP-01', type: 'Load Bearing' },
  { src: '/military-uniform.webp', name: 'G3 COMBAT UNIFORM', sku: 'MHA-CU-22', type: 'Protection' },
  { src: '/police.webp', name: 'V3 STRIKE CARRIER', sku: 'MHA-VC-05', type: 'Ballistic' },
  { src: '/headwear.webp', name: 'CORE OPERATOR CAP', sku: 'MHA-HW-09', type: 'Apparel' },
  { src: '/6.webp', name: 'UTILITY POUCH SYSTEM', sku: 'MHA-UP-14', type: 'Modular' },
];

export const ImageMarquee = memo(() => {
  const images = GALLERY_IMAGES;

  const [index, setIndex] = useState(0);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [images.length]);

  // Throttle mousemove to one update per animation frame for buttery smoothness
  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!containerRef.current) return;
    if (rafRef.current) return; // already scheduled
    rafRef.current = requestAnimationFrame(() => {
      if (!containerRef.current) { rafRef.current = null; return; }
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      mouseX.set((x - 0.5) * 40);
      mouseY.set((y - 0.5) * 40);
      setCoords({ x: Math.floor(x * 1000), y: Math.floor(y * 1000) });
      rafRef.current = null;
    });
  }, [mouseX, mouseY]);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="bg-forge-black py-20 relative z-20 overflow-hidden border-y border-white/5 h-[600px] md:h-[850px] flex items-center justify-center cursor-crosshair group/gallery"
    >
      {/* Dynamic Background Atmosphere with Parallax */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.12 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            style={{
              backgroundImage: `url(${images[index].src})`,
              x: mouseX,
              y: mouseY,
            }}
            className="absolute inset-0 bg-cover bg-center grayscale blur-3xl scale-125"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-forge-black via-transparent to-forge-black" />
        <motion.div
          style={{ x: mouseX, y: mouseY }}
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,106,0,0.08)_0%,transparent_70%)]"
        />
      </div>

      {/* Technical HUD Overlays */}
      <div className="absolute top-10 left-10 z-20 pointer-events-none">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 bg-amber-fire animate-pulse" />
            <span className="font-mono text-[9px] tracking-[0.4em] text-white/40 uppercase">Tracking System Active</span>
          </div>
          <div className="font-mono text-[9px] text-amber-fire/60 tracking-widest uppercase">
            X:{coords.x} Y:{coords.y}
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 right-10 z-20 pointer-events-none text-right">
        <div className="font-mono text-[8px] text-white/20 uppercase tracking-[0.5em] mb-2">Internal Diagnostics</div>
        <div className="flex gap-1 justify-end">
          {[1, 2, 3, 4].map(i => (
            <motion.div
              key={i}
              animate={{ height: [4, 12, 4] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
              className="w-[1px] bg-amber-fire/40"
            />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10 flex flex-col items-center">
        <div className="relative w-full max-w-4xl h-[450px] md:h-[650px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95, rotateY: 15 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              exit={{ opacity: 0, scale: 1.05, rotateY: -15 }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 flex flex-col items-center justify-center"
            >
              <div className="relative group">
                {/* HUD Corners with dynamic glow */}
                <div className="absolute -top-12 -left-12 w-24 h-24 border-t-2 border-l-2 border-amber-fire/20 group-hover:border-amber-fire transition-all duration-700" />
                <div className="absolute -bottom-12 -right-12 w-24 h-24 border-b-2 border-r-2 border-amber-fire/20 group-hover:border-amber-fire transition-all duration-700" />

                {/* Scanning Line Effect */}
                <motion.div
                  animate={{ top: ["0%", "100%", "0%"] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  className="absolute left-0 w-full h-[1px] bg-amber-fire/40 blur-[2px] z-20 pointer-events-none"
                />

                <motion.img
                  src={images[index].src}
                  alt={`${images[index].name} (${images[index].type}) - MHA Industry OEM Tactical Gear Manufacturer`}
                  style={{ x: useMotionValue(0), y: useMotionValue(0), rotateX: useMotionValue(0), rotateY: useMotionValue(0) }}
                  whileHover={{ scale: 1.05 }}
                  className="h-[400px] md:h-[600px] w-auto object-contain drop-shadow-[0_0_80px_rgba(255,106,0,0.25)] transform-gpu relative z-10"
                />
              </div>

              {/* Product Info HUD refined */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 1 }}
                className="mt-16 text-center"
              >
                <div className="flex items-center justify-center gap-6 mb-4">
                  <div className="h-[1px] w-12 bg-white/5" />
                  <span className="font-mono text-[11px] tracking-[0.6em] text-amber-fire uppercase font-bold">{images[index].sku}</span>
                  <div className="h-[1px] w-12 bg-white/5" />
                </div>
                <h3 className="text-4xl md:text-6xl font-display uppercase tracking-tighter text-white-pure leading-none">
                  {images[index].name.split(' ').map((w, i) => (
                    <span key={i} className={i === 1 ? "text-amber-fire" : ""}>{w} </span>
                  ))}
                </h3>
                <p className="mt-4 font-mono text-[9px] tracking-[0.4em] text-steel-gray uppercase">Classification: {images[index].type}</p>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Technical Pagination */}
        <div className="flex gap-6 mt-16">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`View product slide ${i + 1}: ${images[i]?.name || 'Tactical Product'}`}
              className="group relative flex flex-col items-center"
            >
              <div className={`h-[2px] transition-all duration-700 ${index === i ? 'w-20 bg-amber-fire' : 'w-8 bg-white/10 group-hover:bg-amber-fire/40'}`} />
              <span className={`mt-2 font-mono text-[8px] transition-opacity duration-500 ${index === i ? 'opacity-100 text-amber-fire' : 'opacity-0'}`}>
                0{i + 1}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
});

