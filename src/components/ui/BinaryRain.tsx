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

export const BinaryStream = ({ left, delay, duration }: { left: number, delay: number, duration: number, key?: any }) => {
  const [stream, setStream] = useState<string[]>([]);

  useEffect(() => {
    const chars = ["0", "1", "[", "]", "X", "Y"];
    setStream(Array.from({ length: 12 }, () => chars[Math.floor(Math.random() * chars.length)]));
    const interval = setInterval(() => {
      setStream(prev => [chars[Math.floor(Math.random() * chars.length)], ...prev.slice(0, 11)]);
    }, 150);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      className="absolute top-0 flex flex-col font-mono text-[9px] text-amber-fire font-bold leading-none tracking-widest opacity-20"
      style={{ left: `${left}%` }}
      initial={{ y: "-100%" }}
      animate={{ y: "110%" }}
      transition={{
        duration,
        repeat: Infinity,
        delay,
        ease: "linear"
      }}
    >
      {stream.map((char, index) => (
        <span
          key={index}
          style={{ opacity: 1 - index * 0.08 }}
        >
          {char}
        </span>
      ))}
    </motion.div>
  );
};

export const BinaryRain = () => {
  const columns = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => ({
      id: i,
      left: 8 + i * 8,
      delay: Math.random() * 2,
      duration: Math.random() * 2 + 2.5,
    }));
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
      {columns.map((col) => (
        <BinaryStream key={col.id} left={col.left} delay={col.delay} duration={col.duration} />
      ))}
    </div>
  );
};

