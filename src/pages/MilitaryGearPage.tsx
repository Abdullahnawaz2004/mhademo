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


export const MilitaryGearPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  useSEO({
    title: 'Military Gear Manufacturer | Custom Military Equipment Supplier | MHA Industry',
    description: 'MHA Industry is a direct military gear manufacturer based in Sialkot, Pakistan. We produce military uniforms, tactical vests, plate carriers, assault backpacks, MOLLE pouches, and military medical gear for defense contractors, militaries, and global military equipment suppliers.',
    keywords: 'military gear manufacturer, military equipment manufacturer, military gear supplier, military uniform manufacturer, military tactical gear manufacturer, custom military gear, military vest manufacturer, military backpack manufacturer, military pouch manufacturer, military OEM manufacturer, military gear wholesale, military equipment supplier, defense gear manufacturer, ballistic gear manufacturer, military gear exporter',
    canonical: 'https://www.mhaindustry.com/military-gear-manufacturer',
    ogImage: '/hero-1.webp',
  
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Military Gear Manufacturer | Custom Military Equipment Supplier | MHA Industry",
        "description": "MHA Industry is a direct military gear manufacturer based in Sialkot, Pakistan. We produce military uniforms, tactical vests, plate carriers, assault backpacks, MOLLE pouches, and military medical gear for defense contractors, militaries, and global military equipment suppliers.",
        "provider": {
          "@type": "Organization",
          "name": "MHA Industry Tactical Gear Manufacturer",
          "url": "https://www.mhaindustry.com"
        },
        "areaServed": "Worldwide",
        "url": "https://www.mhaindustry.com/military-gear-manufacturer"
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mhaindustry.com" },
          { "@type": "ListItem", "position": 2, "name": "MilitaryGear", "item": "https://www.mhaindustry.com/military-gear-manufacturer" }
        ]
      }
    ],
  });

  const products = [
    { name: 'Military Combat Uniforms', desc: 'BDU/ACU-style combat uniforms in NYCO Ripstop, MultiCam, OD Green, Coyote, and custom camouflage patterns. MIL-SPEC construction throughout.', img: '/military-uniform.webp' },
    { name: 'Tactical Vests & Plate Carriers', desc: 'Plate carrier systems, chest rigs, and load-bearing vests built for military field operations with MOLLE grid integration and quick-release mechanisms.', img: '/hero-1.webp' },
    { name: 'Military Assault Backpacks', desc: '72-hour assault packs, FILBE-style systems, hydration-compatible rucksacks, and modular load-bearing backpacks for military logistics.', img: '/backpack.webp' },
    { name: 'MOLLE Pouches & Accessories', desc: 'Full spectrum of MOLLE-compatible pouches: magazine pouches, admin pouches, utility pouches, dump pouches, and IFAK trauma pouches.', img: '/headwear.webp' },
    { name: 'Military Medical Gear', desc: 'Tactical trauma kits, CASEVAC bags, field medic vests, and combat first aid pouches designed for military medical corps and field medics.', img: '/c-55.webp' },
    { name: 'Military Accessories', desc: 'Headwear, balaclavas, gloves, knee pads, elbow pads, and mission-specific accessories manufactured to military operational standards.', img: '/c-888.webp' },
  ];

  const faqs = [
    { q: 'Can you manufacture military gear to MIL-SPEC standards?', a: 'Yes. We manufacture using MIL-SPEC-compliant materials including 500D/1000D Cordura® nylon, YKK zippers, bar-tack reinforced stitching, and metal hardware meeting military durability standards.' },
    { q: 'What is your production capacity for military orders?', a: 'Our facility produces 50,000+ units per month across all military gear categories. We handle both small pilot runs (50 pcs MOQ) and large-scale military contract production.' },
    { q: 'Do you offer OEM military gear manufacturing?', a: 'Yes. We offer full OEM and private-label military gear manufacturing. Clients provide specs, tech packs, or reference samples, and we produce under their brand or directly to spec.' },
    { q: 'What camouflage patterns can you produce?', a: 'We work with MultiCam, OD Green, Coyote Brown, Woodland, ACU Digital, Flecktarn, and fully custom printed or woven camouflage patterns depending on fabric and quantity.' },
  ];

  return (
    <div className="bg-forge-black min-h-screen">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 z-0">
          <img src="/military-uniform.webp" className="w-full h-full object-cover opacity-15 grayscale scale-105" alt="Military Gear Manufacturer" />
          <div className="absolute inset-0 bg-gradient-to-b from-forge-black/80 via-forge-black/50 to-forge-black" />
        </div>
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-fire to-transparent opacity-60" />
        <div className="max-w-6xl mx-auto px-6 relative z-10 text-center pt-24">
          <SlideIn from="bottom">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display leading-[0.9] mb-8 uppercase tracking-tighter">
              MILITARY GEAR<br /><span className="text-amber-fire drop-shadow-[0_0_50px_rgba(255,106,0,0.5)]">MANUFACTURER.</span>
            </h1>
            <p className="font-sans text-steel-gray text-lg md:text-xl font-light max-w-3xl mx-auto leading-relaxed mb-4">
              MHA Industry is a <strong className="text-white-pure">direct military gear manufacturer</strong> based in Sialkot, Pakistan — producing military uniforms, tactical vests, assault backpacks, MOLLE systems, and military medical gear for defense contractors, armed forces, and global military equipment suppliers.
            </p>
            <p className="font-mono text-white/40 text-xs uppercase tracking-widest max-w-2xl mx-auto mb-14">
              OEM Manufacturing · Military Uniforms · Tactical Vests · MOLLE Systems · Defense Equipment
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
              <Link to="/quote" className="btn-industrial px-10 py-4 w-full sm:w-auto"><span>GET MILITARY GEAR QUOTE</span></Link>
              <Link to="/capabilities" className="btn-outline px-10 py-4 w-full sm:w-auto">VIEW CAPABILITIES</Link>
            </div>
            <div className="mt-16 flex flex-wrap justify-center gap-6">
              {[{ label: '50 PCS', sub: 'Min. Order Qty' }, { label: '50K+', sub: 'Units / Month' }, { label: '30+', sub: 'Years Experience' }, { label: 'MIL-SPEC', sub: 'Compliant Materials' }].map((s, i) => (
                <div key={i} className="flex flex-col items-center border border-white/10 px-8 py-4 bg-white/[0.02]">
                  <span className="font-display text-3xl text-amber-fire">{s.label}</span>
                  <span className="font-mono text-[9px] text-white/40 uppercase tracking-widest mt-1">{s.sub}</span>
                </div>
              ))}
            </div>
          </SlideIn>
        </div>
      </section>

      <section className="py-28 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <SlideIn from="bottom">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tight mb-4">MILITARY GEAR WE <span className="text-amber-fire">MANUFACTURE.</span></h2>
              <p className="font-sans text-steel-gray text-lg font-light max-w-2xl mx-auto">Full-spectrum military equipment production — from uniforms to mission-critical load-bearing systems.</p>
            </div>
          </SlideIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {products.map((p, i) => (
              <SlideIn key={i} from="bottom" delay={i * 0.07}>
                <div className="relative aspect-[4/3] overflow-hidden border border-white/5 group hover:border-amber-fire/30 transition-all duration-500">
                  <img src={p.img} alt={p.name} className="w-full h-full object-cover grayscale opacity-35 group-hover:opacity-55 group-hover:scale-105 transition-all duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-forge-black via-forge-black/50 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="font-display text-lg text-white-pure uppercase tracking-tight mb-1">{p.name}</h3>
                    <p className="font-sans text-steel-gray text-xs leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              </SlideIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28 bg-steel-dark/20 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <SlideIn from="left">
              <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tight mb-6">WHY CHOOSE MHA AS YOUR <span className="text-amber-fire">MILITARY GEAR MANUFACTURER.</span></h2>
              <p className="font-sans text-steel-gray leading-relaxed mb-6">With 30+ years of manufacturing experience in Sialkot — the global hub of military equipment production — MHA Industry delivers military-grade quality, factory-direct pricing, and complete production transparency for defense contractors and government procurement teams worldwide.</p>
              <Link to="/oem" className="btn-outline px-8 py-3 inline-block">OEM & PRIVATE LABEL</Link>
            </SlideIn>
            <SlideIn from="right" delay={0.15}>
              <div className="space-y-4">
                {['MIL-SPEC compliant 500D/1000D Cordura® nylon production', 'YKK & military-grade zipper systems throughout', 'Bar-tack reinforced stress-point stitching', 'MOLLE system integration expertise', 'Custom camouflage printing & pattern weaving', 'Seven-stage in-house quality control process', 'Full export documentation for defense procurement', 'Low MOQ from 50 pieces — scale to 50,000+ units/month'].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 border border-white/5 bg-forge-black group hover:border-amber-fire/20 transition-all">
                    <ChevronRight size={14} className="text-amber-fire flex-shrink-0" />
                    <span className="font-mono text-[10px] text-white/70 uppercase tracking-wider">{item}</span>
                  </div>
                ))}
              </div>
            </SlideIn>
          </div>
        </div>
      </section>

      <section className="py-28 border-b border-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <SlideIn from="bottom"><div className="text-center mb-16"><h2 className="text-4xl md:text-5xl font-display uppercase tracking-tight mb-4">FREQUENTLY ASKED <span className="text-amber-fire">QUESTIONS.</span></h2></div></SlideIn>
          <div className="space-y-4">
            {faqs.map((f, i) => (
              <SlideIn key={i} from="bottom" delay={i * 0.07}>
                <div className="border border-white/5 bg-steel-dark/10 p-8 hover:border-amber-fire/20 transition-all">
                  <h3 className="font-mono text-sm text-white-pure uppercase tracking-wider mb-3 flex items-start gap-3"><span className="text-amber-fire flex-shrink-0">Q{i+1}.</span><span>{f.q}</span></h3>
                  <p className="font-sans text-steel-gray text-sm leading-relaxed pl-7">{f.a}</p>
                </div>
              </SlideIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-forge-black via-amber-fire/5 to-forge-black" />
        <div className="max-w-3xl mx-auto px-6 relative z-10 text-center">
          <SlideIn from="bottom">
            <h2 className="text-4xl md:text-5xl font-display uppercase tracking-tight mb-6">READY TO SOURCE <span className="text-amber-fire">MILITARY GEAR?</span></h2>
            <p className="font-sans text-steel-gray text-lg font-light mb-10">Send your specs, reference samples, or tech packs. Our team responds within 24 hours with a factory-direct quote and production assessment.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
              <Link to="/quote" className="btn-industrial px-10 py-4 w-full sm:w-auto"><span>REQUEST A QUOTE</span></Link>
              <Link to="/contact" className="btn-outline px-10 py-4 w-full sm:w-auto">CONTACT US</Link>
            </div>
          </SlideIn>
        </div>
      </section>
    </div>
  );
};

// ─── POLICE GEAR MANUFACTURER LANDING PAGE ────────────────────────────────────
