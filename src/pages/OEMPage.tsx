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


export const OEMPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  useSEO({
    title: 'Tactical Gear OEM Manufacturer & Private Label Custom Manufacturing USA | MHA Industry',
    description: 'Premier tactical gear OEM manufacturer, private label tactical gear provider, and custom tactical gear manufacturer for tactical gear manufacturer USA clients, commercial brands, defense contractors, and law enforcement distributors.',
    keywords: 'tactical gear manufacturer, tactical gear OEM manufacturer, private label tactical gear, custom tactical gear manufacturer, tactical gear manufacturer USA, tactical gear supplier USA, tactical equipment supplier, custom tactical backpack manufacturer, tactical vest manufacturer, MOLLE pouch manufacturer, military uniform manufacturer, police gear manufacturer, tactical gear wholesale USA',
    canonical: 'https://www.mhaindustry.com/oem',
    ogImage: '/oem-private-label.webp',
  
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Tactical Gear OEM Manufacturer & Private Label Custom Manufacturing USA | MHA Industry",
        "description": "Premier tactical gear OEM manufacturer, private label tactical gear provider, and custom tactical gear manufacturer for tactical gear manufacturer USA clients, commercial brands, defense contractors, and law enforcement distributors.",
        "provider": {
          "@type": "Organization",
          "name": "MHA Industry Tactical Gear Manufacturer",
          "url": "https://www.mhaindustry.com"
        },
        "areaServed": "Worldwide",
        "url": "https://www.mhaindustry.com/oem"
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mhaindustry.com" },
          { "@type": "ListItem", "position": 2, "name": "OEM", "item": "https://www.mhaindustry.com/oem" }
        ]
      }
    ],
  });


  return (
    <div className="bg-forge-black min-h-screen pt-20">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 z-0">
          <img src="/hero-4.webp" className="w-full h-full object-cover opacity-20 grayscale scale-110 animate-pulse-slow" alt="Tactical Gear OEM Manufacturer" />
          <div className="absolute inset-0 bg-gradient-to-b from-forge-black via-transparent to-forge-black" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <SlideIn from="bottom">
            <h1 className="text-5xl md:text-8xl font-display leading-[0.9] mb-8 uppercase tracking-tighter max-w-5xl mx-auto">
              PREMIER TACTICAL GEAR <span className="text-amber-fire drop-shadow-[0_0_40px_rgba(255,106,0,0.4)]">OEM &amp; PRIVATE LABEL.</span>
            </h1>
            <p className="font-sans text-white-pure text-sm md:text-lg tracking-wide max-w-3xl mx-auto leading-relaxed mb-12">
              Direct-factory tactical gear OEM manufacturer and private label custom manufacturing partner serving USA defense contractors, commercial brands, and law enforcement distributors. Discover how to <Link to="/blog/choose-right-oem-tactical-gear-manufacturer" className="text-amber-fire hover:underline font-medium">choose the right OEM tactical gear manufacturer</Link> and understand the difference in <Link to="/blog/private-label-vs-oem-tactical-gear" className="text-amber-fire hover:underline font-medium">private label vs OEM tactical gear</Link>.
            </p>
            <div className="flex flex-wrap justify-center gap-4 md:gap-6 mb-12 font-mono text-xs md:text-sm text-amber-fire/90 tracking-widest uppercase">
              <Link to="/tactical-gear-manufacturer" className="hover:text-amber-400 transition-colors">TACTICAL GEAR MANUFACTURER</Link>
              <span className="text-white/20">|</span>
              <span>OEM MANUFACTURING</span>
              <span className="text-white/20">|</span>
              <span>PRIVATE LABEL GEAR</span>
              <span className="text-white/20">|</span>
              <Link to="/tactical-gear-manufacturer-usa" className="hover:text-amber-400 transition-colors">CUSTOM MANUFACTURING USA</Link>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link to="/quote" className="btn-industrial px-10 py-4 w-full sm:w-auto">
                <span>GET OEM QUOTE</span>
              </Link>
              <Link to="/contact" className="btn-outline px-10 py-4 w-full sm:w-auto">
                START PRIVATE LABEL PROJECT
              </Link>
            </div>

            <div className="mt-16 flex flex-wrap justify-center gap-8 text-white/40">
              {[
                "30+ Years OEM Manufacturing Legacy",
                "Direct Factory Facility & Full IP Protection",
                "USA & Global Export Logistics Ready",
                "Rapid 7-14 Day Prototyping & Sampling"
              ].map((trust, i) => (
                <div key={i} className="flex items-center gap-2">
                  <Shield size={14} className="text-amber-fire/60" />
                  <span className="font-mono text-[9px] uppercase tracking-widest">{trust}</span>
                </div>
              ))}
            </div>
          </SlideIn>
        </div>
      </section>

      {/* 2. PROBLEM / SOLUTION SECTION */}
      <section className="py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <SlideIn from="left">
              <div className="p-12 border border-red-500/10 bg-red-500/5 backdrop-blur-sm h-full">
                <h2 className="text-4xl font-display mb-8 uppercase text-white-pure">WHY MOST TACTICAL <br /><span className="text-red-500">BRANDS STRUGGLE.</span></h2>
                <p className="text-steel-gray/60 mb-10 text-sm uppercase tracking-widest leading-relaxed">
                  Many brands fail because they rely on trading companies or inconsistent suppliers with no direct oversight.
                </p>
                <div className="space-y-6">
                  {[
                    "Poor stitching quality & weak construction",
                    "No real factory control or transparency",
                    "Delayed shipments & broken timelines",
                    "Limited customization options",
                    "No R&D or prototyping support"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 group">
                      <div className="w-2 h-2 bg-red-500/40 rounded-full" />
                      <span className="font-mono text-[10px] text-white/40 uppercase tracking-widest group-hover:text-white/60 transition-colors">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </SlideIn>

            <SlideIn from="right">
              <div className="p-12 border border-amber-fire/20 bg-amber-fire/5 backdrop-blur-sm h-full">
                <h2 className="text-4xl font-display mb-8 uppercase text-white-pure">DIRECT FACTORY <br /><span className="text-amber-fire">SOLUTIONS.</span></h2>
                <p className="text-steel-gray/60 mb-10 text-sm uppercase tracking-widest leading-relaxed">
                  At MHA Tactical, you work directly with the manufacturer. No middlemen, full transparency, total control.
                </p>
                <div className="space-y-6">
                  {[
                    "Controlled in-house production lines",
                    "Consistent global quality standards",
                    "Full OEM customization freedom",
                    "Fast sampling & R&D development",
                    "Direct factory floor communication"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 group">
                      <div className="w-2 h-2 bg-amber-fire rounded-full animate-pulse" />
                      <span className="font-mono text-[10px] text-white/80 uppercase tracking-widest">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </SlideIn>
          </div>
        </div>
      </section>

      {/* 3. OEM CAPABILITIES */}
      <section className="bg-steel-dark/20 py-32 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 text-center mb-20">
          <SlideIn from="bottom">
            <h2 className="text-5xl md:text-7xl mb-8 uppercase font-display tracking-tight">COMPLETE PRIVATE <span className="text-amber-fire">LABEL SOLUTIONS.</span></h2>
            <p className="font-sans text-steel-gray text-lg md:text-xl font-light uppercase tracking-widest max-w-2xl mx-auto opacity-70">
              We turn your idea into a fully branded tactical product line.
            </p>
          </SlideIn>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {[
            { title: "BRANDING", desc: "Custom logo printing & high-density embroidery", icon: <Tag size={24} /> },
            { title: "FABRICS", desc: "Premium fabric & color selection from global mills", icon: <Layers size={24} /> },
            { title: "MODIFICATION", desc: "Product structural & functional modifications", icon: <Settings size={24} /> },
            { title: "PACKAGING", desc: "Custom packaging & specialized branding design", icon: <Box size={24} /> },
            { title: "RETAIL-READY", desc: "Barcode & retail labeling for global markets", icon: <X size={24} /> }
          ].map((cap, i) => (
            <SlideIn key={i} from="bottom" delay={i * 0.1}>
              <div className="p-8 border border-white/5 bg-forge-black group hover:border-amber-fire/30 transition-all duration-500 h-full flex flex-col text-center">
                <div className="text-amber-fire/60 mb-6 group-hover:text-amber-fire transition-colors flex justify-center">
                  {cap.icon}
                </div>
                <h3 className="text-lg mb-3 text-white-pure tracking-tight">{cap.title}</h3>
                <p className="font-mono text-[9px] text-white/30 uppercase tracking-[0.2em] leading-relaxed group-hover:text-white/60 transition-colors">
                  {cap.desc}
                </p>
              </div>
            </SlideIn>
          ))}
        </div>
      </section>

      {/* 4. PRODUCT CATEGORIES */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <SlideIn from="left">
              <div>
                <h2 className="text-5xl md:text-7xl mb-8 uppercase font-display leading-tight">YOUR BRAND CAN <span className="text-white-pure">INCLUDE:</span></h2>
                <div className="space-y-4">
                  {[
                    "Custom Logo Printing",
                    "Embroidered Logos & Patches",
                    "Rubber/PVC Patches",
                    "Private Label Branding",
                    "OEM & ODM Manufacturing"
                  ].map((cat, i) => (
                    <div key={i} className="flex items-center gap-6 p-4 border border-white/5 bg-steel-dark/30 hover:border-amber-fire/20 transition-all">
                      <div className="font-mono text-xs text-amber-fire/40">0{i + 1}</div>
                      <span className="font-mono text-xs text-steel-gray uppercase tracking-widest">{cat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </SlideIn>
            <SlideIn from="right" delay={0.2}>
              <div className="relative aspect-square border border-white/10 overflow-hidden">
                <img src="/oem-private-label.webp" className="w-full h-full object-cover opacity-60 hover:opacity-80 transition-opacity" alt="Tactical Gear OEM & Private Label Custom Manufacturing" />
                <div className="absolute inset-0 bg-gradient-to-t from-forge-black via-transparent to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-64 h-64 border border-amber-fire/10 rounded-full animate-ping" />
                </div>
              </div>
            </SlideIn>
          </div>
        </div>
      </section>

      {/* 5. MANUFACTURING STRENGTH */}
      <section className="bg-blueprint-blue/10 py-32 border-y border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#ff730003_1px,transparent_1px)] [background-size:20px_20px]" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <SlideIn from="bottom">
              <h2 className="text-4xl md:text-6xl mb-6 uppercase font-display">FACTORY-LEVEL CONTROL. <br /><span className="text-amber-fire">GLOBAL EXPORT STANDARD.</span></h2>
            </SlideIn>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              "Fully in-house production facility",
              "Precision cutting & stitching systems",
              "MOLLE system integration expertise",
              "Reinforced stress-tested manufacturing",
              "Multi-stage quality inspection",
              "Custom R&D development labs"
            ].map((strength, i) => (
              <SlideIn key={i} from="bottom" delay={i * 0.1}>
                <div className="flex items-center gap-4 p-6 border border-white/5 bg-forge-black group hover:border-amber-fire/20 transition-all">
                  <div className="w-1.5 h-1.5 bg-amber-fire rotate-45" />
                  <span className="font-mono text-[10px] text-white/60 uppercase tracking-widest group-hover:text-white-pure transition-colors">{strength}</span>
                </div>
              </SlideIn>
            ))}
          </div>
        </div>
      </section>

      {/* 6. OEM PROCESS */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-24">
            <SlideIn from="bottom">
              <h2 className="text-5xl md:text-7xl uppercase font-display">HOW WE <span className="text-amber-fire">WORK WITH YOU.</span></h2>
            </SlideIn>
          </div>

          <div className="relative">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 relative z-10">
              {[
                { step: "Step 1", title: "Inquiry", desc: "Send your product idea or reference sample" },
                { step: "Step 2", title: "Development", desc: "Our R&D team creates prototype & samples" },
                { step: "Step 3", title: "Approval", desc: "You review, request changes if needed" },
                { step: "Step 4", title: "Production", desc: "Mass production under strict QC" },
                { step: "Step 5", title: "Delivery", desc: "Export-ready packaging & shipping worldwide" }
              ].map((proc, i) => (
                <SlideIn key={i} from="bottom" delay={i * 0.1}>
                  <div className="flex flex-col items-center text-center group">
                    <div className="w-16 h-16 border border-white/10 bg-forge-black flex items-center justify-center font-display text-2xl text-amber-fire/40 group-hover:text-amber-fire group-hover:border-amber-fire/30 transition-all mb-8 relative">
                      {i + 1}
                      <div className="absolute -inset-2 border border-amber-fire/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <span className="font-mono text-[10px] text-amber-fire tracking-[0.3em] mb-3 uppercase">{proc.step}</span>
                    <h4 className="text-xl text-white-pure mb-4 uppercase tracking-tight">{proc.title}</h4>
                    <p className="font-mono text-[9px] text-white/30 uppercase tracking-widest leading-relaxed">
                      {proc.desc}
                    </p>
                  </div>
                </SlideIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. WHY GLOBAL BRANDS CHOOSE US */}
      <section className="bg-steel-dark/30 py-40 border-y border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-20">
            <SlideIn from="left">
              <div>
                <h2 className="text-5xl md:text-7xl mb-8 uppercase font-display leading-tight">YOUR RELIABLE <span className="text-white-pure">MANUFACTURING PARTNER.</span></h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {[
                    "Direct factory pricing",
                    "Consistent production quality",
                    "Flexible MOQ options",
                    "Strong OEM development support",
                    "Export experience (USA/Europe)",
                    "Fast communication & sampling"
                  ].map((why, i) => (
                    <div key={i} className="p-8 border border-white/5 bg-forge-black/40 hover:border-amber-fire/20 transition-all">
                      <span className="font-mono text-[10px] text-white/60 uppercase tracking-widest">{why}</span>
                    </div>
                  ))}
                </div>
              </div>
            </SlideIn>
            <SlideIn from="right" delay={0.2}>
              <div className="relative p-16 pb-20 border border-amber-fire/10 bg-amber-fire/5 backdrop-blur-sm overflow-hidden h-full flex flex-col justify-between">
                <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                  <Globe size={200} />
                </div>
                <div>
                  <h3 className="text-3xl md:text-4xl font-display text-white-pure mb-8 uppercase tracking-tight">TRUSTED BY <br /><span className="text-amber-fire">INTERNATIONAL BUYERS.</span></h3>
                  <p className="text-steel-gray/60 mb-10 text-sm uppercase tracking-widest leading-relaxed">
                    We actively work with Tactical brands, EMS suppliers, Government contractors, and Law enforcement distributors worldwide.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                    {[
                      "ISO-compliant manufacturing processes",
                      "Global shipping & logistics support",
                      "NDA & IP protection guaranteed",
                      "Multi-language communication team",
                      "Regulatory compliance (CE/ANSI/NIJ)",
                      "Dedicated account managers for each client"
                    ].map((item, i) => (
                      <div key={i} className="flex items-start gap-3 group">
                        <ChevronRight size={14} className="text-amber-fire mt-0.5 flex-shrink-0 group-hover:translate-x-1 transition-transform" />
                        <span className="font-mono text-[10px] text-white/50 uppercase tracking-widest leading-relaxed group-hover:text-white/70 transition-colors">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex gap-12 opacity-40">
                  <div className="h-1 w-24 bg-amber-fire" />
                  <div className="h-1 w-12 bg-white/20" />
                  <div className="h-1 w-6 bg-white/10" />
                </div>
              </div>
            </SlideIn>
          </div>
        </div>
      </section>

      {/* 9. CALL TO ACTION */}
      <section className="py-40 relative overflow-hidden text-center">
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(255,115,0,0.1)_0%,transparent_70%)]" />
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <SlideIn from="bottom">
            <h2 className="text-5xl md:text-8xl font-display mb-8 uppercase tracking-tighter leading-[0.9]">
              START YOUR <span className="text-amber-fire">TACTICAL BRAND TODAY.</span>
            </h2>
            <p className="font-sans text-xl md:text-2xl text-steel-gray font-light mb-16 uppercase tracking-widest opacity-70">
              If you are planning to launch or expand your tactical product line — we are your manufacturing partner.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
              <Link to="/quote" className="btn-industrial px-12 py-5 w-full sm:w-auto">
                <span>REQUEST OEM QUOTE</span>
              </Link>
              <Link to="/contact" className="btn-outline px-12 py-5 w-full sm:w-auto">
                SEND PRODUCT IDEA
              </Link>
            </div>
            <div className="mt-20 pt-12 border-t border-white/5">
              <span className="font-mono text-xs text-white/20 tracking-widest uppercase">Direct Channel: mhatactical@gmail.com</span>
            </div>
          </SlideIn>
        </div>
      </section>
    </div>
  );
};




// ─── TACTICAL GEAR MANUFACTURING GUIDE BLOG POST ───────────────────────────────
