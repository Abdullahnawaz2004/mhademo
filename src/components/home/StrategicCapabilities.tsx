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


export const StrategicCapabilities = () => {
  const capabilities = [
    {
      title: "Advanced Material Engineering",
      subtitle: "High-performance technical fabrics for extreme operational environments.",
      icon: <Shield size={32} />,
      link: "/process",
      highlights: [
        "Ballistic-grade nylon & ripstop fabrics",
        "Waterproof & weather-resistant coatings",
        "Flame-retardant material solutions",
        "High abrasion resistance textiles"
      ],
      color: "border-amber-fire/10 hover:border-amber-fire/40 shadow-amber-fire/5"
    },
    {
      title: "Precision Manufacturing Systems",
      subtitle: "Modern in-house production ensuring strict quality and dimensional accuracy.",
      icon: <Factory size={32} />,
      link: "/capabilities",
      highlights: [
        "laser cutting technology",
        "Reinforced tactical stitching systems",
        "Automated pattern development",
        "MOLLE integration accuracy"
      ],
      color: "border-amber-fire/10 hover:border-amber-fire/40 shadow-amber-fire/5"
    },
    {
      title: "Tactical Design Innovation",
      subtitle: "Designing with real operational feedback for field-ready reliability.",
      icon: <Target size={32} />,
      link: "/tactical-gear-manufacturer",
      highlights: [
        "Ergonomic load distribution",
        "Modular tactical systems",
        "Rapid-access medical designs",
        "Field-tested prototypes"
      ],
      color: "border-amber-fire/10 hover:border-amber-fire/40 shadow-amber-fire/5"
    },
    {
      title: "Quality Control & Field Testing",
      subtitle: "Every product tested under strict conditions for critical mission reliability.",
      icon: <Search size={32} />,
      link: "/about",
      highlights: [
        "Load & stress testing",
        "Environmental simulation",
        "Water & abrasion testing",
        "Multi-stage inspection system"
      ],
      color: "border-amber-fire/10 hover:border-amber-fire/40 shadow-amber-fire/5"
    },
    {
      title: "Private Label Solutions",
      subtitle: "Complete customization solutions for global brands and distributors.",
      icon: <Tag size={32} />,
      link: "/oem",
      highlights: [
        "Custom logo & branding",
        "Fabric & color customization",
        "Product modification options",
        "Bulk production scalability"
      ],
      color: "border-amber-fire/10 hover:border-amber-fire/40 shadow-amber-fire/5"
    },
    {
      title: "Research & Development (R&D)",
      subtitle: "Continuous innovation ensuring we stay ahead in tactical development.",
      icon: <FlaskConical size={32} />,
      link: "/tactical-gear-manufacturer-usa",
      highlights: [
        "Field research collaboration",
        "Prototype development",
        "Product lifecycle improvement",
        "Lightweight material innovation"
      ],
      color: "border-amber-fire/10 hover:border-amber-fire/40 shadow-amber-fire/5"
    }
  ];

  return (
    <section className="bg-forge-black py-32 relative overflow-hidden border-b border-white/5">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] [background-size:40px_40px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-24">
          <SlideIn from="bottom">
            <h2 className="text-4xl md:text-7xl mb-8 uppercase font-display tracking-tight">SPECIALIZED <span className="text-amber-fire">PRODUCTIONS.</span></h2>
            <p className="font-sans text-steel-gray text-lg md:text-xl font-light uppercase tracking-[0.2em] max-w-3xl mx-auto opacity-70">
              Built with precision. Tested in the field. Trusted globally.
            </p>
          </SlideIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {capabilities.map((cap, i) => (
            <SlideIn key={i} from="bottom" delay={i * 0.1}>
              <div className={`group relative p-10 border bg-steel-dark/40 backdrop-blur-sm transition-all duration-700 h-full flex flex-col hover:shadow-2xl ${cap.color}`}>
                <div className="absolute top-0 right-0 p-4 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity font-display text-8xl pointer-events-none select-none">
                  {`0${i + 1}`}
                </div>

                <div className="text-amber-fire mb-8 relative z-10 group-hover:scale-110 transition-transform duration-500">
                  <div className="p-4 border border-amber-fire/10 inline-block">
                    {cap.icon}
                  </div>
                </div>

                <h3 className="text-2xl mb-4 text-white-pure font-medium tracking-wider group-hover:text-amber-fire transition-colors relative z-10">
                  {cap.title}
                </h3>

                <p className="font-sans text-xs text-white mb-8 font-normal leading-relaxed uppercase tracking-wider relative z-10">
                  {cap.subtitle}
                </p>

                <div className="mt-auto space-y-4 relative z-10">
                  <div className="h-[1px] w-12 bg-amber-fire/40 mb-6" />
                  <div className="grid grid-cols-1 gap-y-3">
                    {cap.highlights.map((point, j) => (
                      <div key={j} className="flex items-start gap-3 group/item">
                        <div className="w-1.5 h-1.5 bg-amber-fire/30 mt-1.5 group-hover/item:bg-amber-fire transition-colors" />
                        <span className="font-mono text-[9px] text-white/70 uppercase tracking-widest leading-relaxed group-hover/item:text-white transition-colors">
                          {point}
                        </span>
                      </div>
                    ))}
                  </div>
                  {cap.link && (
                    <div className="mt-6 pt-6 border-t border-white/5">
                      <Link 
                        to={cap.link}
                        className="inline-flex items-center gap-2 font-mono text-[9px] text-amber-fire uppercase tracking-widest hover:text-white transition-colors group/link"
                      >
                        EXPLORE CAPABILITY <ArrowRight size={12} className="group-hover/link:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </SlideIn>
          ))}
        </div>
      </div>
    </section>
  );
};

