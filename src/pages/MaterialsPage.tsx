import React, { useState, useEffect, useRef, FormEvent, useCallback, useMemo, memo } from 'react';
import { Link, NavLink, useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence, useInView, animate, useMotionValue, useScroll, useMotionValueEvent } from 'motion/react';
import {
  Shield, MapPin, Mail, Phone, Globe, Menu, X, ChevronRight, ChevronLeft, Settings,
  Truck, Zap, Instagram, Facebook, Twitter, Linkedin, Plus, Search, ArrowRight, Factory,
  Target, Box, Activity, Grid, PenTool, Cpu, FileText, Layers, Tag, FlaskConical,
  Crosshair, HeartPulse, Siren, Backpack
} from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { handleGlobalNavClick } from '../utils/navigation';
import { SlideIn } from '../components/ui';


export const MaterialsPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  useSEO({
    title: 'Manufacturing Process & Materials | Tactical Gear Manufacturer | MHA Industry',
    description: 'MHA Industry uses 1000D CORDURA ballistic nylon, NYCO ripstop, and heavy-duty MOLLE webbing. Precision manufacturing process as a premier military equipment manufacturer and tactical equipment supplier.',
    keywords: 'tactical gear manufacturer, tactical gear manufacturer USA, tactical gear OEM manufacturer, tactical gear supplier, military gear manufacturer, military equipment manufacturer, tactical equipment supplier, tactical gear wholesale, private label tactical gear, custom tactical gear manufacturer, tactical bags manufacturer, tactical vest manufacturer, military uniform manufacturer, police gear manufacturer, law enforcement gear manufacturer, tactical pouch manufacturer, tactical backpack manufacturer, MOLLE pouch manufacturer, Sialkot tactical exporter',
    canonical: 'https://www.mhaindustry.com/process',
    ogImage: '/hero-2.webp',
  
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Manufacturing Process & Materials | Tactical Gear Manufacturer | MHA Industry",
        "description": "MHA Industry uses 1000D CORDURA ballistic nylon, NYCO ripstop, and heavy-duty MOLLE webbing. Precision manufacturing process as a premier military equipment manufacturer and tactical equipment supplier.",
        "provider": {
          "@type": "Organization",
          "name": "MHA Industry Tactical Gear Manufacturer",
          "url": "https://www.mhaindustry.com"
        },
        "areaServed": "Worldwide",
        "url": "https://www.mhaindustry.com/process"
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mhaindustry.com" },
          { "@type": "ListItem", "position": 2, "name": "Materials", "item": "https://www.mhaindustry.com/process" }
        ]
      }
    ],
  });
  return (
    <div className="bg-forge-black min-h-screen pt-20 pb-12 relative">
      {/* Background Hero */}
      <section className="relative overflow-hidden pt-16 pb-24 border-b border-white/5">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img src="/h-3.webp" alt="Background" className="w-full h-full object-cover max-sm:object-right opacity-[0.08] mix-blend-luminosity grayscale" />
          <div className="absolute inset-0 bg-gradient-to-b from-forge-black via-transparent to-forge-black opacity-90" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <SlideIn from="left">
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-display leading-[0.9] uppercase tracking-tighter text-white-pure">
              MATERIALS &amp; <span className="text-amber-fire drop-shadow-[0_0_40px_rgba(255,106,0,0.4)]">PROCESS</span>
            </h1>
          </SlideIn>
          <SlideIn from="right" delay={0.2}>
            <p className="mt-8 max-w-2xl font-sans text-white-pure text-sm md:text-lg tracking-wide leading-relaxed">
              Every product we manufacture undergoes a rigorous multi-stage process — from raw material selection to final deployment-ready packaging. Learn more by reading our <Link to="/blog/tactical-fabric-selection-guide" className="text-amber-fire hover:underline font-medium">tactical fabric selection guide</Link> and our detailed <Link to="/blog/7-stage-qc-process-tactical-gear" className="text-amber-fire hover:underline font-medium">7-stage QC process for tactical gear</Link>.
            </p>
          </SlideIn>
        </div>
      </section>

      {/* PREMIUM MATERIALS */}
      <section className="max-w-7xl mx-auto px-6 py-24 relative z-10 border-b border-white/5">
        <div className="flex items-center gap-6 mb-16">
          <SlideIn from="left">
            <h2 className="text-3xl md:text-4xl font-display uppercase tracking-wider text-white-pure">
              PREMIUM <span className="text-amber-fire">MATERIALS</span>
            </h2>
          </SlideIn>
          <SlideIn from="right" className="flex-grow">
            <div className="h-[1px] w-full bg-white/5" />
          </SlideIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: "CORDURA® 500D/1000D", desc: "Military-grade abrasion resistance and durability." },
            { title: "YKK® ZIPPERS", desc: "The global standard for reliable, high-performance fastening." },
            { title: "DURAFLEX® BUCKLES", desc: "Mission-critical hardware engineered for extreme conditions." },
            { title: "NYLON WEBBING", desc: "High-tensile strength webbing for heavy load-bearing gear." },
            { title: "MOISTURE-WICKING MESH", desc: "Breathable comfort linings for extended operational use." },
            { title: "DWR & FR COATINGS", desc: "Advanced water repellent and flame retardant treatments." },
          ].map((item, i) => (
            <SlideIn key={i} from="bottom" delay={i * 0.1}>
              <div className="p-10 border border-white/5 bg-steel-dark/20 backdrop-blur-sm hover:border-amber-fire/30 transition-all duration-500 h-full group">
                <h4 className="text-xl font-display text-amber-fire mb-4">{item.title}</h4>
                <p className="text-steel-gray text-sm font-light leading-relaxed">{item.desc}</p>
              </div>
            </SlideIn>
          ))}
        </div>
      </section>

      {/* CORE TECHNOLOGIES */}
      <section className="py-24 relative z-10 border-b border-white/5 bg-steel-dark/10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative">
          <SlideIn from="bottom">
            <div className="text-center mb-20">
              <span className="font-mono text-[10px] tracking-[0.4em] text-amber-fire/60 uppercase mb-4 block">ENGINEERING STANDARDS</span>
              <h2 className="text-3xl md:text-4xl font-display uppercase tracking-wider text-white-pure">
                CORE <span className="text-amber-fire">TECHNOLOGIES</span>
              </h2>
            </div>
          </SlideIn>

          {/* Large faint watermark */}
          <div className="absolute top-1/2 right-0 -translate-y-1/2 opacity-[0.03] pointer-events-none flex items-center justify-center -z-10 scale-150">
            <Settings size={400} className="text-amber-fire absolute" />
            <Shield size={150} className="text-amber-fire absolute" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
            {[
              { icon: Target, title: "PRECISION LASER CUTTING", desc: "Ensures clean, cauterized edges and micron-accurate patterns." },
              { icon: Box, title: "3D PROTOTYPING", desc: "Advanced modeling for ergonomic fit and field functionality." },
              { icon: Activity, title: "AUTOMATED BARTACKING", desc: "Reinforced stitching at all critical high-stress points." },
              { icon: Grid, title: "MOLLE INTEGRATION", desc: "Expert modular systems for maximum field versatility." },
            ].map((tech, i) => {
              const Icon = tech.icon;
              return (
                <SlideIn key={i} from="bottom" delay={i * 0.15}>
                  <div className="flex flex-col items-center text-center group h-full">
                    <div className="w-20 h-20 rounded-full border border-amber-fire/30 flex items-center justify-center mb-8 bg-forge-black group-hover:border-amber-fire group-hover:shadow-[0_0_30px_rgba(255,106,0,0.2)] transition-all duration-500 relative">
                      <div className="absolute inset-0 bg-amber-fire/5 rounded-full scale-0 group-hover:scale-100 transition-transform duration-500" />
                      <Icon className="text-amber-fire relative z-10" size={28} />
                    </div>
                    <h4 className="text-lg font-display text-white-pure mb-4 uppercase tracking-widest leading-tight">{tech.title}</h4>
                    <p className="text-steel-gray text-sm font-light leading-relaxed max-w-[250px] mx-auto">{tech.desc}</p>
                  </div>
                </SlideIn>
              )
            })}
          </div>
        </div>
      </section>

      {/* MANUFACTURING WORKFLOW */}
      <section className="bg-[#151816] py-32 relative z-10 overflow-hidden border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <SlideIn from="right">
            <div className="flex flex-col items-center gap-6 mb-32 justify-center">
              <div className="h-[1px] w-24 bg-white/5" />
              <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tighter text-white-pure text-center leading-none">
                MANUFACTURING <span className="text-amber-fire animate-glow">PROTOCOL.</span>
              </h2>
            </div>
          </SlideIn>

          <div className="relative">
            {/* Main Path Connector (Vertical on mobile, zigzag path logical on desktop) */}
            <div className="absolute left-[15px] top-0 bottom-0 w-[1px] bg-white/5 md:left-1/2 md:-translate-x-1/2 z-0" />

            <div className="space-y-24 relative z-10">
              {[
                { num: "01", title: "INQUIRY", desc: "Initial consultation on tactical requirements and operational objectives." },
                { num: "02", title: "ANALYSIS", desc: "Evaluating load-bearing factors, environmental stressors, and material viability." },
                { num: "03", title: "DESIGN", desc: "Technical sketches, visual blueprints, and CAD drafting of prototypes." },
                { num: "04", title: "SELECTION", desc: "Sourcing mission-critical fabrics, high-tensile hardware, and specialized coatings." },
                { num: "05", title: "PATTERNING", desc: "Precision drafting, size grading, and automated marker optimization." },
                { num: "06", title: "PROTOTYPE", desc: "Physical samples engineered for rigorous field testing and ergonomic verification." },
                { num: "07", title: "QC PHASE I", desc: "Initial multi-point inspection of materials, stitch density, and pattern accuracy." },
                { num: "08", title: "ADJUSTMENT", desc: "Refining designs based on physical prototype data and field feedback loops." },
                { num: "09", title: "PACKAGING", desc: "Secure, moisture-controlled packing engineered for international transit." },
                { num: "10", title: "DEPLOYMENT", desc: "Coordinating global shipping through secure logistics and tracking networks." },
                { num: "11", title: "SUPPORT", desc: "Continuous technical feedback and post-deployment operational support." },
              ].map((step, i) => (
                <SlideIn key={i} from={i % 2 === 0 ? "left" : "right"} delay={i * 0.05}>
                  <div className={`flex items-start md:items-center gap-10 group ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                    {/* The Node Dot */}
                    <div className="relative z-20 mt-1.5 md:mt-0">
                      <div className="w-8 h-8 rounded-full border border-white/10 bg-[#202522] flex items-center justify-center group-hover:border-amber-fire/50 transition-all duration-500 shadow-[0_0_20px_rgba(255,106,0,0)] group-hover:shadow-[0_0_20px_rgba(255,106,0,0.2)]">
                        <div className="w-2 h-2 rounded-full bg-white/20 group-hover:bg-amber-fire transition-colors duration-500" />
                      </div>
                      {/* Horizontal Connector Line for Desktop */}
                      <div className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-12 lg:w-20 h-[1px] bg-white/5 group-hover:bg-amber-fire/30 transition-all duration-500 ${i % 2 === 0 ? 'left-8' : 'right-8'}`} />
                    </div>

                    {/* Content Card */}
                    <div className={`flex-1 max-w-md ${i % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                      <div className={`p-8 border border-white/5 bg-[#202522]/80 backdrop-blur-sm group-hover:border-amber-fire/20 transition-all duration-500 relative ${i % 2 === 0 ? 'hover:translate-x-2' : 'hover:-translate-x-2'}`}>
                        {/* Corner Accents */}
                        <div className={`absolute top-0 w-4 h-4 border-t border-white/10 group-hover:border-amber-fire/40 transition-colors ${i % 2 === 0 ? 'left-0 border-l' : 'right-0 border-r'}`} />

                        <div className={`flex items-baseline gap-4 mb-3 ${i % 2 === 0 ? 'justify-start' : 'md:justify-end'}`}>
                          <span className="font-mono text-xs text-amber-fire/40 tracking-widest">{step.num}</span>
                          <h5 className="font-display text-white-pure text-2xl tracking-tighter uppercase">{step.title}</h5>
                        </div>
                        <p className="text-steel-gray text-xs font-light leading-relaxed uppercase tracking-widest opacity-80">
                          {step.desc}
                        </p>
                      </div>
                    </div>

                    {/* Spacer for Staggered Look */}
                    <div className="hidden md:block flex-1" />
                  </div>
                </SlideIn>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

