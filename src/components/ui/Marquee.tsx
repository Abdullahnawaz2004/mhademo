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

const MARQUEE_ITEMS = [
  "TACTICAL GEAR MANUFACTURER",
  "TACTICAL GEAR MANUFACTURER USA",
  "TACTICAL GEAR OEM MANUFACTURER",
  "TACTICAL GEAR SUPPLIER",
  "MILITARY GEAR MANUFACTURER",
  "MILITARY EQUIPMENT MANUFACTURER",
  "TACTICAL EQUIPMENT SUPPLIER",
  "TACTICAL GEAR WHOLESALE",
  "PRIVATE LABEL TACTICAL GEAR",
  "CUSTOM TACTICAL GEAR MANUFACTURER",
  "TACTICAL BAGS MANUFACTURER",
  "TACTICAL VEST MANUFACTURER",
  "MILITARY UNIFORM MANUFACTURER",
  "POLICE GEAR MANUFACTURER",
  "LAW ENFORCEMENT GEAR MANUFACTURER",
  "TACTICAL POUCH MANUFACTURER",
  "TACTICAL BACKPACK MANUFACTURER",
  "MOLLE POUCH MANUFACTURER"
];

export const Marquee = memo(() => {
  return (
    <div className="bg-brand-accent py-1 relative z-20 overflow-hidden">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex gap-12 items-center">
            {MARQUEE_ITEMS.map((item, idx) => (
              <span key={idx} className="marquee-item text-brand-black/90">
                {item} <span className="opacity-30">·</span>
              </span>
            ))}
          </div>
        ))}
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 60s linear infinite;
          will-change: transform;
        }
      `}</style>
    </div>
  );
});



