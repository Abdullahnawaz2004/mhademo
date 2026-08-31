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

const TRUST_TICKER_ITEMS = [
  "TACTICAL GEAR MANUFACTURER USA",
  "YOUR TENDER & CONTRACT MANUFACTURER",
  "24/7 OPERATIONAL SUPPORT",
  "TACTICAL GEAR OEM MANUFACTURER",
  "MILITARY GEAR MANUFACTURER",
  "TACTICAL EQUIPMENT SUPPLIER",
  "PRIVATE LABEL TACTICAL GEAR",
  "CUSTOM TACTICAL GEAR MANUFACTURER",
  "TACTICAL BAGS AND BACKPACK MANUFACTURER",
  "TACTICAL VEST AND MOLLE POUCH MANUFACTURER",
  "LAW ENFORCEMENT AND POLICE GEAR MANUFACTURER"
];

export const TrustTicker = memo(() => {
  return (
    <div className="flex h-full items-center overflow-hidden">
      <div className="flex whitespace-nowrap animate-marquee-fast">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex gap-12 items-center px-6">
            {TRUST_TICKER_ITEMS.map((item, idx) => (
              <span key={idx} className="text-[10px] font-mono font-bold tracking-[0.2em] text-forge-black uppercase flex items-center gap-4">
                <Shield size={10} /> {item}
              </span>
            ))}
          </div>
        ))}
      </div>
      <style>{`
        @keyframes marquee-fast {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee-fast {
          animation: marquee-fast 40s linear infinite;
          will-change: transform;
        }
      `}</style>
    </div>
  );
});

