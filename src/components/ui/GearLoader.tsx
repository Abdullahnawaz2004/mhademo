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

export const GearLoader = ({ setIsLoading }: { setIsLoading: (loading: boolean) => void, key?: React.Key }) => {
  const [phase, setPhase] = useState<'closed' | 'opening' | 'done'>('closed');
  const setIsLoadingRef = useRef(setIsLoading);
  setIsLoadingRef.current = setIsLoading;

  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Phase 1: Keep gates closed briefly, then start opening fast
    const t1 = setTimeout(() => {
      setPhase('opening');
    }, 600);

    // Phase 2: Complete the animation and clean up loader
    const t2 = setTimeout(() => {
      setPhase('done');
      setIsLoadingRef.current(false);
      document.body.style.overflow = originalOverflow || "";
    }, 1400);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      document.body.style.overflow = originalOverflow || "";
    };
  }, []);

  if (phase === 'done') return null;

  // Ultra-premium cubic-bezier curve for 60fps buttery smooth transitions
  const SILKY_EASE = [0.16, 1, 0.3, 1];

  return (
    <div className="fixed inset-0 z-[9999] flex pointer-events-none overflow-hidden select-none transform-gpu" style={{ perspective: "1000px" }}>

      {/* ── Left Gate ── */}
      <motion.div
        initial={{ x: "0%" }}
        animate={phase === 'opening' ? { x: "-100%" } : { x: "0%" }}
        transition={{ duration: 1.4, ease: SILKY_EASE }}
        className="absolute top-0 left-0 w-1/2 h-full bg-forge-black pointer-events-auto border-r border-amber-fire/20 overflow-hidden transform-gpu"
        style={{
          boxShadow: 'inset -20px 0 50px rgba(0,0,0,0.9)',
          willChange: 'transform',
          backfaceVisibility: 'hidden'
        }}
      >
        {/* Crisp GPU-accelerated grid background */}
        <div className="absolute inset-0 bg-[radial-gradient(circle,#ffffff06_1px,transparent_1px)] [background-size:24px_24px]" />

        {/* Ambient Warm Atmosphere Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,106,0,0.08)_0%,transparent_60%)] pointer-events-none" />

        {/* Subtle floating sparks (GPU accelerated) */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full bg-amber-fire transform-gpu"
            style={{
              left: `${15 + i * 14}%`,
              bottom: `${10 + (i % 3) * 15}%`,
              boxShadow: '0 0 10px #ff6a00',
              willChange: 'transform, opacity'
            }}
            animate={{
              y: [0, -350],
              x: [0, (i % 2 === 0 ? 12 : -12)],
              opacity: [0, 0.8, 0],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: 3.2 + (i % 3),
              repeat: Infinity,
              delay: i * 0.4,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Seam line glow */}
        <motion.div
          animate={phase === 'opening' ? { opacity: 0 } : { opacity: [0.4, 0.9, 0.4] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 right-0 w-[2px] h-full bg-gradient-to-b from-transparent via-amber-fire to-transparent shadow-[0_0_12px_#ff6a00]"
        />
      </motion.div>

      {/* ── Right Gate ── */}
      <motion.div
        initial={{ x: "0%" }}
        animate={phase === 'opening' ? { x: "100%" } : { x: "0%" }}
        transition={{ duration: 1.4, ease: SILKY_EASE }}
        className="absolute top-0 right-0 w-1/2 h-full bg-forge-black pointer-events-auto border-l border-amber-fire/20 overflow-hidden transform-gpu"
        style={{
          boxShadow: 'inset 20px 0 50px rgba(0,0,0,0.9)',
          willChange: 'transform',
          backfaceVisibility: 'hidden'
        }}
      >
        {/* Crisp GPU-accelerated grid background */}
        <div className="absolute inset-0 bg-[radial-gradient(circle,#ffffff06_1px,transparent_1px)] [background-size:24px_24px]" />

        {/* Ambient Warm Atmosphere Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,106,0,0.08)_0%,transparent_60%)] pointer-events-none" />

        {/* Floating glowing sparks */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full bg-amber-fire transform-gpu"
            style={{
              right: `${15 + i * 14}%`,
              bottom: `${15 + (i % 3) * 12}%`,
              boxShadow: '0 0 10px #ff6a00',
              willChange: 'transform, opacity'
            }}
            animate={{
              y: [0, -350],
              x: [0, (i % 2 === 0 ? -12 : 12)],
              opacity: [0, 0.8, 0],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: 3 + (i % 3) * 0.8,
              repeat: Infinity,
              delay: i * 0.4 + 0.2,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Seam line glow */}
        <motion.div
          animate={phase === 'opening' ? { opacity: 0 } : { opacity: [0.4, 0.9, 0.4] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 left-0 w-[2px] h-full bg-gradient-to-b from-transparent via-amber-fire to-transparent shadow-[0_0_12px_#ff6a00]"
        />
      </motion.div>

      {/* ── Vector High-Res Rotating HUD Ring ── */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={
            phase === 'opening'
              ? { x: "100%", opacity: 0, scale: 0.9 }
              : { opacity: 1, scale: 1, x: "0%" }
          }
          transition={{
            opacity: { duration: 0.6, ease: "easeOut" },
            scale: { duration: 0.6, ease: "easeOut" },
            x: { duration: 1.3, ease: SILKY_EASE },
            default: { duration: 1.3 }
          }}
          className="relative w-[360px] h-[360px] flex items-center justify-center transform-gpu"
          style={{ willChange: 'transform', backfaceVisibility: 'hidden' }}
        >
          {/* SVG Vector Rings for ultra crisp rendering without pixelation */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 360 360" fill="none">
            {/* Outer rotating dashed vector ring */}
            <motion.circle
              cx="180" cy="180" r="175"
              stroke="#ff6a00"
              strokeWidth="1.5"
              strokeDasharray="6 10"
              strokeOpacity="0.4"
              animate={{ rotate: 360 }}
              style={{ transformOrigin: "180px 180px" }}
              transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
            />
            {/* Inner counter-rotating dashed vector ring */}
            <motion.circle
              cx="180" cy="180" r="150"
              stroke="#ffffff"
              strokeWidth="1"
              strokeDasharray="3 12"
              strokeOpacity="0.25"
              animate={{ rotate: -360 }}
              style={{ transformOrigin: "180px 180px" }}
              transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
            />
            {/* Middle double-accent ring */}
            <circle cx="180" cy="180" r="125" stroke="#ff6a00" strokeWidth="1" strokeOpacity="0.2" />
            <circle cx="180" cy="180" r="120" stroke="#ff6a00" strokeWidth="0.5" strokeOpacity="0.15" />
          </svg>
        </motion.div>
      </div>

      {/* ── High-Resolution Crisp Centered Logo ── */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-30">
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 0 }}
          animate={
            phase === 'opening'
              ? { x: "-100%", opacity: 0, scale: 0.9 }
              : { opacity: 1, scale: 1, y: 0 }
          }
          transition={{
            opacity: { duration: 0.6, ease: "easeOut" },
            scale: { duration: 0.6, ease: "easeOut" },
            x: { duration: 1.3, ease: SILKY_EASE },
            default: { duration: 1.3 }
          }}
          className="relative flex flex-col items-center justify-center transform-gpu"
          style={{ willChange: 'transform', backfaceVisibility: 'hidden' }}
        >
          <div className="relative p-6 flex items-center justify-center">
            {/* Pure vector radial background glow (crisp, zero GPU lag) */}
            <div
              className="absolute inset-0 rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(255,106,0,0.28) 0%, rgba(255,106,0,0.05) 50%, transparent 70%)',
                transform: 'scale(1.4)'
              }}
            />
            <img
              src="/logo.webp"
              alt="MHA Tactical"
              decoding="async"
              loading="eager"
              className="w-[280px] h-auto object-contain relative z-10 transform-gpu"
              style={{
                filter: 'drop-shadow(0 0 25px rgba(255,106,0,0.45))',
                willChange: 'transform',
                backfaceVisibility: 'hidden'
              }}
            />
          </div>
        </motion.div>
      </div>

    </div>
  );
};








