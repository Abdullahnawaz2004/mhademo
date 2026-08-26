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

export const Counter = memo(({ value, duration = 2 }: { value: string, duration?: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  // once:true — no re-animation on scroll back, avoids repeated animate() calls
  const isInView = useInView(ref, { once: true });
  const isRange = useMemo(() => value.includes('-'), [value]);
  const numericValue = useMemo(() => {
    if (isRange) return 0;
    return parseInt(value.replace(/[^0-9]/g, '')) || 0;
  }, [value, isRange]);
  const hasPlus = value.includes('+');
  const hasPercent = value.includes('%');
  const hasComma = value.includes(',');

  useEffect(() => {
    if (isInView && !isRange) {
      const controls = animate(0, numericValue, {
        duration: duration,
        onUpdate: (latest) => setCount(Math.floor(latest)),
      });
      return () => controls.stop();
    }
  }, [isInView, numericValue, duration, isRange]);

  const formattedValue = useMemo(() => {
    if (isRange) return value;
    return hasComma ? count.toLocaleString() : count.toString();
  }, [count, hasComma, isRange, value]);

  return (
    <span ref={ref}>
      {formattedValue}
      {!isRange && hasPercent ? '%' : ''}
      {!isRange && hasPlus ? (value.includes(' +') ? ' +' : '+') : ''}
    </span>
  );
});

