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


export const CoreTechnologies = () => {
  const techs = [
    {
      title: "Precision Laser Cutting",
      desc: "Ensures clean, cauterized edges and micron-accurate patterns.",
      icon: <Target size={32} />
    },
    {
      title: "3D Prototyping",
      desc: "Advanced modeling for ergonomic fit and field functionality.",
      icon: <Box size={32} />
    },
    {
      title: "Automated Bartacking",
      desc: "Reinforced stitching at all critical high-stress points.",
      icon: <Activity size={32} />
    },
    {
      title: "MOLLE Integration",
      desc: "Expert modular systems for maximum field versatility.",
      icon: <Grid size={32} />
    }
  ];

  return (
    <section className="relative overflow-hidden bg-forge-black py-16 md:py-24">
      {/* Subtle Background Elements */}
      <div className="absolute inset-0 z-0 bg-[url('/hero-1.webp')] bg-cover bg-center grayscale opacity-5 mix-blend-luminosity" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-24">
          <SlideIn from="right">
            <h2 className="text-5xl md:text-7xl">TACTICAL GEAR <span className="text-amber-fire animate-glow">MANUFACTURING.</span></h2>
          </SlideIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {techs.map((tech, i) => (
            <SlideIn key={i} from={i % 2 === 0 ? "left" : "right"} delay={i * 0.1}>
              <div className="group bg-steel-dark/30 border border-steel-gray/10 p-10 h-full relative overflow-hidden transition-all duration-500 hover:border-amber-fire/30 industrial-border">
                {/* Icon with glow */}
                <div className="text-amber-fire mb-8 relative z-10 group-hover:scale-110 transition-transform duration-500 transform-gpu">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,115,0,0.15)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  {tech.icon}
                </div>

                <h3 className="text-2xl mb-4 relative z-10 group-hover:text-amber-fire transition-colors">{tech.title}</h3>
                <p className="font-sans text-steel-gray text-sm font-light leading-relaxed relative z-10">
                  {tech.desc}
                </p>

                {/* Decorative corner accent */}
                <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-white/5 transition-all duration-500 group-hover:border-amber-fire/40" />
                <div className="absolute bottom-0 left-0 w-0 h-1 bg-amber-fire transition-all duration-500 group-hover:w-full" />
              </div>
            </SlideIn>
          ))}
        </div>
      </div>
    </section>
  );
};

