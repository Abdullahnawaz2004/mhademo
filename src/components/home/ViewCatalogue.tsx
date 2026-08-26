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
import { SlideIn, Counter } from '../../components/ui';


export const ViewCatalogue = () => {
  return (
    <section className="relative bg-forge-black overflow-hidden py-16 md:py-24 border-t border-amber-fire/10">

      {/* Tactical grid background */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff05_1px,transparent_1px)] [background-size:30px_30px] pointer-events-none" />

      {/* Diagonal amber accent bar */}
      <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-amber-fire to-transparent opacity-60" />

      {/* Corner markers */}
      <div className="absolute top-8 left-8 w-10 h-10 border-t-2 border-l-2 border-amber-fire/40" />
      <div className="absolute top-8 right-8 w-10 h-10 border-t-2 border-r-2 border-amber-fire/40" />
      <div className="absolute bottom-8 left-8 w-10 h-10 border-b-2 border-l-2 border-amber-fire/40" />
      <div className="absolute bottom-8 right-8 w-10 h-10 border-b-2 border-r-2 border-amber-fire/40" />

      {/* Subtle radial glow behind CTA */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_60%,rgba(255,106,0,0.07),transparent)] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">

        {/* Label */}
        <SlideIn from="bottom">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-[1px] w-16 bg-amber-fire/40" />
            <span className="font-mono text-[10px] tracking-[0.4em] text-amber-fire uppercase">Full Product Range</span>
            <div className="h-[1px] w-16 bg-amber-fire/40" />
          </div>

          {/* Heading */}
          <h2 className="text-5xl sm:text-6xl md:text-8xl font-display uppercase tracking-tighter mb-8 leading-none">
            OUR <span className="text-amber-fire animate-glow">CATALOGUE</span>
          </h2>

          {/* Description */}
          <p className="font-sans text-steel-gray/70 text-lg md:text-xl font-light leading-relaxed max-w-3xl mx-auto mb-6 uppercase tracking-wide">
            Browse our complete range of tactical, military, and law-enforcement grade equipment.
            Every product is manufactured to your exact specifications — from material to branding.
          </p>
          <p className="font-mono text-amber-fire/50 text-xs tracking-[0.3em] uppercase mb-16">
            Custom OEM · Private Label · Full Specification Control
          </p>

          {/* Stats row */}
          <div className="flex flex-wrap justify-center gap-12 mb-16 border-y border-white/5 py-10">
            {[
              { val: '200+', label: 'SKUs Available' },
              { val: '50+', label: 'Material Options' },
              { val: '100%', label: 'Custom Branding' },
              { val: '7-21', label: 'Days Lead Time', isRange: true },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display text-4xl text-amber-fire mb-1">
                  {stat.isRange ? (
                    <>
                      <Counter value="7" duration={1.5} />
                      <span className="mx-1 opacity-50">–</span>
                      <Counter value="21" duration={2} />
                    </>
                  ) : (
                    <Counter value={stat.val} />
                  )}
                </div>
                <div className="font-mono text-[10px] text-steel-gray/60 uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link
              to="/contact"
              className="group relative inline-flex items-center gap-4 bg-amber-fire text-forge-black font-mono text-sm uppercase tracking-[0.2em] px-14 py-5 font-bold hover:shadow-[0_0_60px_rgba(255,106,0,0.6)] transition-all duration-300 overflow-hidden"
            >
              {/* Shimmer sweep */}
              <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              <Mail size={18} />
              REQUEST CATALOGUE
            </Link>
            <a
              href="#contact"
              className="inline-flex items-center gap-3 border border-amber-fire/30 text-amber-fire font-mono text-sm uppercase tracking-[0.2em] px-10 py-5 hover:bg-amber-fire/10 hover:border-amber-fire transition-all duration-300"
            >
              <Mail size={16} />
              REQUEST PHYSICAL COPY
            </a>
          </div>

          {/* Fine print */}
          <p className="font-mono text-[10px] text-steel-gray/30 uppercase tracking-widest mt-10">
            PDF · Updated Quarterly · Available Upon Request
          </p>
        </SlideIn>
      </div>
    </section>
  );
};

