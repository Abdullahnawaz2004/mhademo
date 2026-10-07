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
import { SlideIn, MagneticButton } from '../components/ui';
import { StrategicCapabilities } from '../components/home';


export const CapabilitiesPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  useSEO({
    title: 'Tactical Gear Manufacturer, OEM & Private Label Custom Manufacturing | MHA Industry',
    description: 'Premier tactical gear manufacturer offering full OEM, private label tactical gear, and custom manufacturing. Specialized in tactical vests, assault backpacks, MOLLE pouches, and uniform production for tactical gear manufacturer USA partners.',
    keywords: 'tactical gear manufacturer, tactical gear manufacturer USA, tactical gear OEM manufacturer, private label tactical gear, custom tactical gear manufacturer, tactical gear supplier USA, military gear manufacturer, tactical equipment supplier, custom tactical backpack manufacturer, tactical vest manufacturer, MOLLE pouch manufacturer, private label military gear',
    canonical: 'https://www.mhaindustry.com/capabilities',
    ogImage: '/hero-1.webp',
  
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Tactical Gear Manufacturer, OEM & Private Label Custom Manufacturing | MHA Industry",
        "description": "Premier tactical gear manufacturer offering full OEM, private label tactical gear, and custom manufacturing. Specialized in tactical vests, assault backpacks, MOLLE pouches, and uniform production for tactical gear manufacturer USA partners.",
        "provider": {
          "@type": "Organization",
          "name": "MHA Industry Tactical Gear Manufacturer",
          "url": "https://www.mhaindustry.com"
        },
        "areaServed": "Worldwide",
        "url": "https://www.mhaindustry.com/capabilities"
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mhaindustry.com" },
          { "@type": "ListItem", "position": 2, "name": "Capabilities", "item": "https://www.mhaindustry.com/capabilities" }
        ]
      }
    ],
  });

  const coreCompetencies = [
    {
      icon: Factory,
      title: "TACTICAL GEAR OEM MANUFACTURER",
      desc: "High-volume direct factory producing OEM tactical gear, plate carriers, tactical vests, assault backpacks, and MOLLE pouches built to MIL-SPEC requirements.",
      stats: "50,000+ UNITS/MO"
    },
    {
      icon: PenTool,
      title: "CUSTOM TACTICAL MANUFACTURING",
      desc: "Dedicated R&D turning US defense client tech packs, sketches, and physical reference samples into production-ready prototypes within 7-14 days.",
      stats: "20+ NEW DESIGNS/MO"
    },
    {
      icon: Tag,
      title: "PRIVATE LABEL TACTICAL GEAR",
      desc: "Custom private label manufacturing: custom logo embroidery, woven labels, brand tags, and custom packaging tailored to your exact brand requirements.",
      stats: "100% BRAND CUSTOMIZATION"
    },
    {
      icon: Globe,
      title: "USA & GLOBAL DEFENSE LOGISTICS",
      desc: <>Direct export capabilities delivering compliant bulk orders to <Link to="/tactical-gear-manufacturer-usa" className="font-medium hover:opacity-80">tactical gear manufacturer USA</Link> partners, European distributors, and law enforcement agencies.</>,
      stats: "30+ COUNTRIES EXPORTED"
    }
  ];

  const deepDives = [
    {
      title: "Tactical Vests & Armor Carriers",
      desc: <>Precision engineering by a specialized <Link to="/tactical-vest-manufacturer" className="font-medium hover:opacity-80">tactical vest manufacturer</Link> — plate carriers, chest rigs, and ballistic vest covers built for defense contractors.</>,
      img: "/hero-1.webp"
    },
    {
      title: "Tactical Backpacks & Bags",
      desc: <>Heavy-duty 3-day assault packs, load-bearing bags, and paramedic holdalls produced by an experienced <Link to="/tactical-bag" className="font-medium hover:opacity-80">tactical bags manufacturer</Link>.</>,
      img: "/c-55.webp"
    },
    {
      title: "Police & Law Enforcement Gear",
      desc: <>SWAT duty vests, tactical belts, and holsters engineered by a certified <Link to="/police-gear-manufacturer" className="font-medium hover:opacity-80">police gear manufacturer</Link> and <Link to="/law-enforcement-gear-manufacturer" className="font-medium hover:opacity-80">law enforcement gear manufacturer</Link>.</>,
      img: "/c-888.webp"
    },
    {
      title: "MOLLE Pouches & Custom Accessories",
      desc: <>Laser-cut utility pouches, IFAKs, and magazine pouches from a dedicated <Link to="/blog/tactical-molle-pouches-manufacturing-guide" className="font-medium hover:opacity-80">MOLLE pouch manufacturer</Link> and <Link to="/tactical-gear-manufacturer" className="font-medium hover:opacity-80">custom tactical gear manufacturer</Link>.</>,
      img: "/headwear.webp"
    }
  ];

  return (
    <div className="bg-forge-black min-h-screen pt-20 pb-12 relative">
      {/* Background Hero */}
      <section className="relative overflow-hidden pt-16 pb-24 border-b border-white/5">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img src="/hero-1.webp" alt="Capabilities Background" loading="lazy" decoding="async" className="w-full h-full object-cover max-sm:object-right opacity-[0.08] mix-blend-luminosity grayscale" />
          <div className="absolute inset-0 bg-gradient-to-b from-forge-black via-transparent to-forge-black opacity-90" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <SlideIn from="left">
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-display leading-[0.9] uppercase tracking-tighter text-white-pure">
              TACTICAL GEAR <br /><span className="text-amber-fire drop-shadow-[0_0_40px_rgba(255,106,0,0.4)]">OEM &amp; PRIVATE LABEL</span>
            </h1>
            <p className="mt-8 font-mono text-white-pure font-bold text-sm md:text-lg tracking-widest uppercase max-w-3xl leading-relaxed">
              DIRECT FACTORY TACTICAL GEAR MANUFACTURER, OEM PARTNER &amp; PRIVATE LABEL CUSTOM MANUFACTURING HUB SERVING USA DEFENSE BRANDS, LAW ENFORCEMENT &amp; WHOLESALE DISTRIBUTORS WORLDWIDE.
            </p>
          </SlideIn>
        </div>
      </section>

      {/* Core Competencies */}
      <section className="max-w-7xl mx-auto px-6 py-24 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {coreCompetencies.map((comp, i) => (
            <SlideIn key={i} from="bottom" delay={i * 0.1}>
              <div className="p-8 border border-white/10 bg-steel-dark/20 backdrop-blur-md group hover:border-amber-fire/40 transition-all duration-500 h-full flex flex-col justify-between">
                <div>
                  <div className="w-14 h-14 border border-amber-fire/30 flex items-center justify-center mb-8 text-amber-fire group-hover:scale-110 transition-transform duration-500">
                    <comp.icon size={28} />
                  </div>
                  <h3 className="text-xl font-display mb-4 text-white-pure">{comp.title}</h3>
                  <p className="text-steel-gray text-sm font-light leading-relaxed mb-8 uppercase tracking-wider">{comp.desc}</p>
                </div>
                <div className="pt-6 border-t border-white/5">
                  <span className="font-mono text-[10px] text-amber-fire/60 block mb-1">METRIC_0{i + 1}</span>
                  <span className="font-display text-2xl text-amber-fire">{comp.stats}</span>
                </div>
              </div>
            </SlideIn>
          ))}
        </div>
      </section>

      <StrategicCapabilities />

      {/* Detailed Capabilities */}
      <section className="bg-steel-dark/10 py-32 border-y border-white/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <SlideIn from="bottom">
            <h2 className="text-4xl md:text-6xl font-display uppercase tracking-wider text-white-pure text-center mb-24">
              SPECIALIZED <span className="text-amber-fire">PRODUCTION</span>
            </h2>
          </SlideIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
            {deepDives.map((dive, i) => (
              <SlideIn key={i} from="bottom" delay={i * 0.1}>
                <div className="relative group overflow-hidden rounded border border-white/5 bg-forge-black">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img src={dive.img} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 opacity-40 group-hover:opacity-100" alt={dive.title} />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-forge-black via-forge-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 w-full p-8 md:p-12">
                    <h4 className="text-3xl font-display text-white-pure mb-4 uppercase tracking-tight">{dive.title}</h4>
                    <p className="text-steel-gray text-sm font-light leading-relaxed uppercase tracking-widest max-w-lg">
                      {dive.desc}
                    </p>
                  </div>
                </div>
              </SlideIn>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack / Infrastructure */}
      <section className="max-w-7xl mx-auto px-6 py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="flex flex-col">
            <SlideIn from="left">
              <h2 className="text-5xl md:text-7xl mb-12 uppercase leading-tight">PRECISION <br />TERMINOLOGY.</h2>
            </SlideIn>
            <div className="space-y-12">
              {[
                { num: "01", title: "DIGITAL CAD PATTERN DEVELOPMENT", desc: "ENGINEERED FOR PRECISION, CONSISTENCY, AND EFFICIENT MATERIAL OPTIMIZATION." },
                { num: "02", title: "ADVANCED LASER CUTTING", desc: "MICRON-LEVEL CUTTING ACCURACY FOR TECHNICAL FABRICS WITH CLEAN, SEALED EDGES." },
                { num: "03", title: "REINFORCED TACTICAL STITCHING", desc: "HIGH-STRENGTH CONSTRUCTION USING INDUSTRIAL SEWING AND BARTACK REINFORCEMENT FOR MISSION-READY PERFORMANCE." },
                { num: "04", title: "DEM COSTOMIZATION & BRANDING", desc: "PRIVATE LABEL MANUFACTURING WITH CUSTOM EMBROIDERY, WOVEN LABELS, RUBBER PATCHES AND PACKAGING." },
                { num: "05", title: "MULTI-STARE QUALITY ASSURANCE", desc: "STRICT IN-PROCESS AND FINAL INSPECTIONS ENSURE EVERY PRODUCT MEETS DEMANDING MILITARY AND TACTICAL PERFORMANCE STANDARDS." }
              ].map((item, idx) => (
                <SlideIn key={idx} from="left" delay={0.2 + idx * 0.1}>
                  <div className="flex gap-8">
                    <div className="font-display text-4xl text-white/10">{item.num}</div>
                    <div>
                      <h4 className="text-xl font-display text-amber-fire mb-2">{item.title}</h4>
                      <p className="text-steel-gray text-sm uppercase tracking-widest font-light leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </SlideIn>
              ))}
            </div>
          </div>

          <SlideIn from="right">
            <div className="relative aspect-square border border-white/10 p-4">
              <div className="absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-amber-fire" />
              <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 border-amber-fire" />
              <div className="w-full h-full bg-steel-dark/20 flex flex-col items-center justify-center p-12 text-center relative overflow-hidden">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute opacity-5 text-amber-fire"
                >
                  <Settings size={300} />
                </motion.div>
                <Cpu className="text-amber-fire mb-8 relative z-10" size={60} />
                <h4 className="text-2xl font-display mb-4 relative z-10">INDUSTRY 4.0 READY</h4>
                <p className="text-steel-gray text-sm uppercase tracking-widest font-light relative z-10">
                  OUR MANUFACTURING FACILITY IS EQUIPPED WITH THE LATEST SMART PRODUCTION TECHNOLOGIES TO ENSURE FULL TRACEABILITY AND UNMATCHED QUALITY.
                </p>
              </div>
            </div>
          </SlideIn>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-amber-fire py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-12">
          <SlideIn from="left">
            <div className="text-forge-black">
              <h2 className="text-4xl md:text-5xl font-display uppercase tracking-tighter mb-4">LET'S BUILD YOUR BRAND TOGETHER</h2>
              <p className="font-mono text-sm uppercase tracking-[0.2em] font-bold opacity-70 mb-4">LET'S START YOUR MANUFACTURING PROJECT TODAY.</p>
              <p className="font-sans text-sm text-steel-gray">
                <a href="https://www.mhaindustry.com/products" className="text-forge-black font-medium hover:underline">Explore our products catalog</a> to see our full range.
              </p>
            </div>
          </SlideIn>
          <SlideIn from="right">
            <MagneticButton>
              <Link to="/quote" className="bg-forge-black text-amber-fire px-12 py-5 font-display text-xl uppercase tracking-widest hover:shadow-[0_0_40px_rgba(0,0,0,0.3)] transition-all">
                GET STARTED
              </Link>
            </MagneticButton>
          </SlideIn>
        </div>
      </section>
    </div>
  );
};

