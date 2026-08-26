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

export const FlyingDove = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
      className="relative w-32 h-32 flex items-center justify-center"
    >
      {/* Soft background glow */}
      <div className="absolute inset-0 bg-amber-fire/5 blur-2xl rounded-full scale-75 animate-pulse" />

      <svg
        viewBox="0 0 100 100"
        className="w-full h-full text-amber-fire fill-current drop-shadow-[0_0_15px_rgba(255,106,0,0.4)]"
      >
        <motion.g
          animate={{ y: [-2, 2, -2] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Left Wing Flapping */}
          <motion.path
            animate={{
              d: [
                "M 50 50 C 40 30, 20 15, 10 30 C 20 45, 45 50, 50 50", // Up
                "M 50 50 C 35 48, 15 48, 5 50 C 15 52, 45 52, 50 50",   // Flat/Mid
                "M 50 50 C 40 70, 20 85, 10 70 C 20 55, 45 50, 50 50", // Down
                "M 50 50 C 35 48, 15 48, 5 50 C 15 52, 45 52, 50 50",   // Flat/Mid
                "M 50 50 C 40 30, 20 15, 10 30 C 20 45, 45 50, 50 50"  // Up
              ]
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />

          {/* Right Wing Flapping */}
          <motion.path
            animate={{
              d: [
                "M 50 50 C 60 30, 80 15, 90 30 C 80 45, 55 50, 50 50", // Up
                "M 50 50 C 65 48, 85 48, 95 50 C 85 52, 55 52, 50 50",   // Flat/Mid
                "M 50 50 C 60 70, 80 85, 90 70 C 80 55, 55 50, 50 50", // Down
                "M 50 50 C 65 48, 85 48, 95 50 C 85 52, 55 52, 50 50",   // Flat/Mid
                "M 50 50 C 60 30, 80 15, 90 30 C 80 45, 55 50, 50 50"  // Up
              ]
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />

          {/* Body & Head */}
          <path d="M 50 30 C 53 30, 55 35, 52 45 C 53 55, 55 65, 50 75 C 45 65, 47 55, 48 45 C 45 35, 47 30, 50 30" />

          {/* Tail feathers */}
          <path d="M 48 73 L 42 88 L 58 88 L 52 73 Z" />
        </motion.g>
      </svg>
    </motion.div>
  );
};

