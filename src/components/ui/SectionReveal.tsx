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

const PREMIUM_EASE = [0.16, 1, 0.3, 1];

export const SectionReveal = memo(({ children }: { children: React.ReactNode }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, ease: PREMIUM_EASE }}
      className="transform-gpu"
    >
      {children}
    </motion.div>
  );
});

export const SlideIn = ({
  children,
  from = "left",
  delay = 0,
  className = "",
  onLoad = false,
}: {
  children: React.ReactNode;
  from?: "left" | "right" | "top" | "bottom";
  delay?: number;
  className?: string;
  onLoad?: boolean;
  [key: string]: any;
}) => {
  const xOffset = from === "left" ? -60 : from === "right" ? 60 : 0;
  const yOffset = from === "top" ? -40 : from === "bottom" ? 40 : 0;
  const sharedProps = {
    initial: { opacity: 0, x: xOffset, y: yOffset },
    transition: { duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] },
    className: `${className} transform-gpu`,
  };

  if (onLoad) {
    return (
      <motion.div {...sharedProps} animate={{ opacity: 1, x: 0, y: 0 }}>
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      {...sharedProps}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
    >
      {children}
    </motion.div>
  );
};






// Uses motion's built-in scroll tracking — zero JS scroll listeners, GPU smooth
