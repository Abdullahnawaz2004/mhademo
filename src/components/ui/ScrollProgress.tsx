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

export const ScrollProgress = memo(() => {
  const { scrollYProgress } = useScroll();
  return (
    <div className="fixed top-0 left-0 w-full h-[3px] z-[10002] bg-white/5">
      <motion.div
        className="h-full bg-amber-fire shadow-[0_0_8px_rgba(255,106,0,0.6)] origin-left"
        style={{ scaleX: scrollYProgress }}
      />
    </div>
  );
});

