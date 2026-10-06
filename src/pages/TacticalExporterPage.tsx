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


export const TacticalExporterPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  useSEO({
    title: 'Tactical Gear Exporter | Military & Tactical Equipment Export from Pakistan | MHA Industry',
    description: 'MHA Industry is a leading tactical gear exporter based in Sialkot, Pakistan — exporting tactical vests, military uniforms, police gear, MOLLE systems, and EMS equipment to USA, Europe, Middle East, and global markets. Full export documentation, freight coordination, and customs support.',
    keywords: 'tactical gear exporter, tactical equipment exporter, military gear exporter, tactical gear export Pakistan, Sialkot tactical gear exporter, military equipment exporter, police gear exporter, tactical vest exporter, tactical backpack exporter, MOLLE gear exporter, tactical gear export USA, tactical gear supplier exporter, military gear export, law enforcement gear exporter, tactical equipment export',
    canonical: 'https://www.mhaindustry.com/tactical-gear-exporter',
    ogImage: '/hero-1.webp',
  
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Tactical Gear Exporter | Military & Tactical Equipment Export from Pakistan | MHA Industry",
        "description": "MHA Industry is a leading tactical gear exporter based in Sialkot, Pakistan — exporting tactical vests, military uniforms, police gear, MOLLE systems, and EMS equipment to USA, Europe, Middle East, and global markets. Full export documentation, freight coordination, and customs support.",
        "provider": {
          "@type": "Organization",
          "name": "MHA Industry Tactical Gear Manufacturer",
          "url": "https://www.mhaindustry.com"
        },
        "areaServed": "Worldwide",
        "url": "https://www.mhaindustry.com/tactical-gear-exporter"
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mhaindustry.com" },
          { "@type": "ListItem", "position": 2, "name": "TacticalExporter", "item": "https://www.mhaindustry.com/tactical-gear-exporter" }
        ]
      }
    ],
  });

  const markets = [
    { icon: Globe, label: 'United States', desc: 'Supplying US tactical brands, defense contractors, LE distributors, and wholesale importers with factory-direct gear.' },
    { icon: Globe, label: 'European Union', desc: 'Exporting to European police forces, military procurement agencies, and tactical gear distributors across EU nations.' },
    { icon: Globe, label: 'Middle East & GCC', desc: 'Supplying military and police forces, defense contractors, and tactical gear companies across Saudi Arabia, UAE, and GCC states.' },
    { icon: Globe, label: 'Canada & Australia', desc: 'Exporting law enforcement gear, military equipment, and tactical accessories to Canadian and Australian buyers.' },
    { icon: Globe, label: 'Asia-Pacific', desc: 'Serving tactical gear importers, military procurement agencies, and law enforcement distributors across APAC markets.' },
    { icon: Globe, label: 'Africa & Latin America', desc: 'Factory-direct tactical gear export to emerging defense and law enforcement markets across Africa and Latin America.' },
  ];

  const exportDocs = [
    'Commercial Invoice & Packing List', 'Certificate of Origin (GSP & Standard)', 'GSP Form A for preferential duty rates',
    'Bill of Lading / Airway Bill', 'Export Health & Quality Certificates', 'HS Code Classification Assistance',
    'Pre-Shipment Inspection Reports', 'Freight Forwarder Coordination', 'Customs Documentation Support',
  ];

  const faqs = [
    { q: 'Where do you export tactical gear to?', a: 'We export to 30+ countries including USA, UK, Germany, France, UAE, Saudi Arabia, Australia, Canada, and across Asia-Pacific, Africa, and Latin America. We work with major international freight forwarders for all destinations.' },
    { q: 'What is the GSP status of Pakistani tactical gear exports?', a: 'Pakistan has GSP (Generalized System of Preferences) status with the EU, Canada, and several other markets, which may reduce or eliminate import duties for qualifying tactical gear products. We provide GSP Form A certificates where applicable.' },
    { q: 'Do you handle full export documentation?', a: 'Yes. We prepare all standard export documents: commercial invoice, packing list, certificate of origin, GSP Form A, and coordinate with freight forwarders for B/L or AWB. We also assist with HS code classification.' },
    { q: 'What shipping methods do you use for tactical gear export?', a: 'We use sea freight (FCL/LCL containers) for bulk orders and air freight for samples or urgent small shipments. We work with DHL, FedEx, and major freight forwarders to cover all global destinations.' },
  ];

  return (
    <div className="bg-forge-black min-h-screen">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 z-0">
          <img src="/hero-1.webp" className="w-full h-full object-cover opacity-15 grayscale scale-105" alt="Tactical Gear Exporter" />
          <div className="absolute inset-0 bg-gradient-to-b from-forge-black/80 via-forge-black/50 to-forge-black" />
        </div>
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-fire to-transparent opacity-60" />
        <div className="max-w-6xl mx-auto px-6 relative z-10 text-center pt-24">
          <SlideIn from="bottom">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display leading-[0.9] mb-8 uppercase tracking-tighter">
              TACTICAL GEAR<br /><span className="text-amber-fire drop-shadow-[0_0_50px_rgba(255,106,0,0.5)]">EXPORTER.</span>
            </h1>
            <p className="font-sans text-steel-gray text-lg md:text-xl font-light max-w-3xl mx-auto leading-relaxed mb-4">
              MHA Industry is a <strong className="text-white-pure">leading tactical gear exporter</strong> from Sialkot, Pakistan — exporting tactical vests, military uniforms, police gear, assault backpacks, MOLLE systems, and EMS equipment to USA, Europe, Middle East, and global markets with full export documentation and freight support. For more details on US-specific logistics, read about our role as a <Link to="/blog/tactical-gear-exporter-to-the-united-states" className="text-amber-fire hover:underline font-medium">tactical gear exporter to the United States</Link> and <Link to="/blog/how-us-businesses-source-tactical-gear-internationally" className="text-amber-fire hover:underline font-medium">how US businesses source tactical gear internationally</Link>.
            </p>
            <p className="font-mono text-white/40 text-xs uppercase tracking-widest max-w-2xl mx-auto mb-14">
              USA · Europe · Middle East · Asia-Pacific · Global Export Ready
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
              <Link to="/quote" className="btn-industrial px-10 py-4 w-full sm:w-auto"><span>GET EXPORT QUOTE</span></Link>
              <Link to="/contact" className="btn-outline px-10 py-4 w-full sm:w-auto">CONTACT EXPORT TEAM</Link>
            </div>
            <div className="mt-16 flex flex-wrap justify-center gap-6">
              {[{ label: '30+', sub: 'Countries Exported' }, { label: '50K+', sub: 'Units / Month' }, { label: '50 PCS', sub: 'Min. Export Order' }, { label: 'GSP', sub: 'Certificate Ready' }].map((s, i) => (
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
          <SlideIn from="bottom"><div className="text-center mb-16"><h2 className="text-4xl md:text-6xl font-display uppercase tracking-tight mb-4">GLOBAL TACTICAL GEAR <span className="text-amber-fire">EXPORT MARKETS.</span></h2></div></SlideIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {markets.map((m, i) => (
              <SlideIn key={i} from="bottom" delay={i * 0.08}>
                <div className="p-8 border border-white/5 bg-steel-dark/10 group hover:border-amber-fire/25 transition-all h-full flex flex-col gap-4">
                  <div className="w-12 h-12 border border-amber-fire/20 flex items-center justify-center text-amber-fire/60 group-hover:text-amber-fire transition-all"><m.icon size={22} /></div>
                  <h3 className="font-display text-xl text-white-pure uppercase tracking-tight">{m.label}</h3>
                  <p className="font-sans text-steel-gray text-sm font-light leading-relaxed flex-1">{m.desc}</p>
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
              <h2 className="text-4xl md:text-5xl font-display uppercase tracking-tight mb-6">COMPLETE EXPORT <span className="text-amber-fire">DOCUMENTATION & LOGISTICS.</span></h2>
              <p className="font-sans text-steel-gray leading-relaxed mb-6">We handle the full export process — from factory floor to destination port. Our logistics team coordinates with international freight forwarders, prepares all required documentation, and ensures your shipment clears customs without delays.</p>
              <Link to="/contact" className="btn-outline px-8 py-3 inline-block">SPEAK TO EXPORT TEAM</Link>
            </SlideIn>
            <SlideIn from="right" delay={0.15}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {exportDocs.map((doc, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 border border-white/5 bg-forge-black group hover:border-amber-fire/20 transition-all">
                    <ChevronRight size={13} className="text-amber-fire flex-shrink-0" />
                    <span className="font-mono text-[10px] text-white/70 uppercase tracking-wider">{doc}</span>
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
            <h2 className="text-4xl md:text-5xl font-display uppercase tracking-tight mb-6">READY TO IMPORT TACTICAL GEAR <span className="text-amber-fire">FROM PAKISTAN?</span></h2>
            <p className="font-sans text-steel-gray text-lg font-light mb-10">Share your product list and destination country. We'll provide a complete export quote including unit pricing, packaging, freight estimate, and documentation outline.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
              <Link to="/quote" className="btn-industrial px-10 py-4 w-full sm:w-auto"><span>GET EXPORT QUOTE</span></Link>
              <Link to="/contact" className="btn-outline px-10 py-4 w-full sm:w-auto">CONTACT EXPORT TEAM</Link>
            </div>
          </SlideIn>
        </div>
      </section>
    </div>
  );
};

