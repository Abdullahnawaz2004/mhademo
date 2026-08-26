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
import { SlideIn } from '../../components/ui';


export const ImportantNotice = () => {
  return (
    <section className="bg-forge-black py-24 border-t border-white/5 relative overflow-hidden">
      {/* Decorative tactical background elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.02] pointer-events-none">
        <div className="absolute top-10 left-10 w-20 h-20 border-l border-t border-white" />
        <div className="absolute bottom-10 right-10 w-20 h-20 border-r border-b border-white" />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <SlideIn from="bottom">
          <div className="flex flex-col items-center mb-12">
            <h3 className="text-white-pure font-display text-3xl uppercase tracking-tighter">Manufacturing Notice</h3>
          </div>

          <div className="relative p-12 bg-steel-dark/10 border border-white/5 backdrop-blur-sm">
            {/* Technical markers in corners */}
            <div className="absolute -top-1 -left-1 w-6 h-6 border-t-2 border-l-2 border-amber-fire" />
            <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-2 border-r-2 border-amber-fire" />

            <div className="absolute top-2 right-4 font-mono text-[8px] text-white/20 uppercase tracking-widest">

            </div>

            <p className="font-sans text-white/60 text-sm md:text-base leading-relaxed text-center uppercase tracking-widest font-light">
              MHA Industry operates as a custom manufacturing unit. We do not sell proprietary styles or branded products;
              instead, we manufacture and ship goods strictly according to customer specifications and private branding requirements.
              All images on this website are for reference purposes only, demonstrating the general scope of our craftsmanship.
              We advise all valued customers to ensure that any styles or products requested for production do not infringe upon
              third-party intellectual property rights. MHA Industry shall not be held liable for such infringements and
              reserves the right to discontinue production if any intellectual property conflict arises.
            </p>
          </div>
        </SlideIn>
      </div>
    </section>
  );
};

