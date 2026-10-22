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
import { SlideIn, RelatedGearHub } from '../components/ui';
import { lawEnforcementKeywords } from '../seo/keywordGroups';
import { LeadCaptureModal } from '../components/LeadCaptureModal';


export const LawEnforcementGearPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  useSEO({
    title: 'Law Enforcement Gear Manufacturer | OEM & Wholesale Supply | MHA Industry',
    description: 'Premier law enforcement gear manufacturer delivering custom duty vests, patrol gear, tactical uniforms, and agency equipment for defense contractors and police departments.',
    keywords: lawEnforcementKeywords.join(', '),
    canonical: 'https://www.mhaindustry.com/law-enforcement-gear-manufacturer',
    ogImage: '/c-888.webp',
  
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Law Enforcement Gear Manufacturer | Custom LE Equipment Supplier | MHA Industry",
        "description": "MHA Industry manufactures custom law enforcement gear including duty vests, tactical carriers, LE uniforms, patrol bags, holster systems, and MOLLE accessories — supplying law enforcement gear distributors, LE equipment companies, and government procurement agencies worldwide.",
        "provider": {
          "@type": "Organization",
          "name": "MHA Industry Tactical Gear Manufacturer",
          "url": "https://www.mhaindustry.com"
        },
        "areaServed": "Worldwide",
        "url": "https://www.mhaindustry.com/law-enforcement-gear-manufacturer"
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mhaindustry.com" },
          { "@type": "ListItem", "position": 2, "name": "LawEnforcementGear", "item": "https://www.mhaindustry.com/law-enforcement-gear-manufacturer" }
        ]
      }
    ],
  });

  const serves = [
    { icon: Shield, label: 'Federal Law Enforcement', desc: 'FBI, DEA, ATF, CBP, and federal agency equipment contractors sourcing custom tactical LE gear.' },
    { icon: Siren, label: 'Local Police Departments', desc: 'Municipal and county police departments procuring duty gear, uniforms, and field equipment.' },
    { icon: Target, label: 'LE Gear Distributors', desc: 'Law enforcement tactical gear supplier and distributor partner needing factory-direct private label law enforcement gear for multi-agency catalogs.' },
    { icon: Globe, label: 'Government Contractors', desc: 'Prime contractors sourcing police equipment manufacturer and law enforcement gear supplier for distributors specifications.' },
    { icon: Truck, label: 'Corrections Facilities', desc: 'Correctional facility operators sourcing inmate management, duty belts, and tactical police gear manufacturer items.' },
    { icon: Factory, label: 'LE Equipment Brands', desc: 'Operating as a custom law enforcement gear manufacturer and law enforcement gear OEM manufacturer for leading global brands.' },
  ];

  const faqs = [
    { q: 'What types of law enforcement gear do you manufacture?', a: 'We produce duty vests, plate carriers, tactical uniforms, patrol bags, holster systems, MOLLE pouches, SWAT pouch units, corrections gear, duty belts, and specialized field equipment.' },
    { q: 'Can you manufacture to government or agency specifications?', a: 'Yes. As a custom law enforcement gear manufacturer and police equipment manufacturer, we work directly with tech packs, agency standards, and physical samples to meet exact operational criteria.' },
    { q: 'Do you offer private-label law enforcement gear manufacturing?', a: 'Yes. We offer complete private label law enforcement gear and OEM contract manufacturing for LE gear brands, police duty gear manufacturers, and distributors worldwide.' },
    { q: 'What is the minimum order for law enforcement gear?', a: 'Our minimum order is 50 pieces per SKU. We accommodate small department orders as well as large-scale government procurement runs as a high-capacity law enforcement gear OEM manufacturer.' },
  ];

  return (
    <div className="bg-forge-black min-h-screen">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 z-0">
          <img src="/c-888.webp" className="w-full h-full object-cover opacity-15 grayscale scale-105" alt="Law Enforcement Gear Manufacturer" />
          <div className="absolute inset-0 bg-gradient-to-b from-forge-black/80 via-forge-black/50 to-forge-black" />
        </div>
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-fire to-transparent opacity-60" />
        <div className="max-w-6xl mx-auto px-6 relative z-10 text-center pt-24">
          <SlideIn from="bottom">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display leading-[0.9] mb-8 uppercase tracking-tighter">
              LAW ENFORCEMENT<br /><span className="text-amber-fire drop-shadow-[0_0_50px_rgba(255,106,0,0.5)]">GEAR MANUFACTURER.</span>
            </h1>
            <p className="font-sans text-steel-gray text-lg md:text-xl font-light max-w-3xl mx-auto leading-relaxed mb-4">
              MHA Industry is a <strong className="text-white-pure">dedicated law enforcement gear manufacturer</strong> producing custom LE equipment — duty vests, tactical uniforms, patrol bags, MOLLE systems, and <Link to="/product/mha-full-body-riot-control-suit" className="text-amber-fire hover:underline">riot control equipment</Link> — for LE distributors, government contractors, and law enforcement agencies worldwide.
            </p>
            <p className="font-mono text-white/40 text-xs uppercase tracking-widest max-w-2xl mx-auto mb-14">
              Duty Gear · Tactical Carriers · LE Uniforms · Corrections Gear · Agency-Spec Production
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
              <Link to="/quote" className="btn-industrial px-10 py-4 w-full sm:w-auto"><span>GET LE GEAR QUOTE</span></Link>
              <Link to="/oem" className="btn-outline px-10 py-4 w-full sm:w-auto">OEM & PRIVATE LABEL</Link>
            </div>
            <div className="mt-16 flex flex-wrap justify-center gap-6">
              {[{ label: '50 PCS', sub: 'Min. Order Qty' }, { label: '50K+', sub: 'Units / Month' }, { label: '30+', sub: 'Years Experience' }, { label: '100%', sub: 'Agency Compliant' }].map((s, i) => (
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
          <SlideIn from="bottom"><div className="text-center mb-16"><h2 className="text-4xl md:text-6xl font-display uppercase tracking-tight mb-4">WHO WE SUPPLY <span className="text-amber-fire">LAW ENFORCEMENT GEAR TO.</span></h2></div></SlideIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {serves.map((item, i) => (
              <SlideIn key={i} from="bottom" delay={i * 0.08}>
                <div className="p-8 border border-white/5 bg-steel-dark/10 group hover:border-amber-fire/25 transition-all h-full flex flex-col gap-4">
                  <div className="w-12 h-12 border border-amber-fire/20 flex items-center justify-center text-amber-fire/60 group-hover:text-amber-fire transition-all"><item.icon size={22} /></div>
                  <h3 className="font-display text-xl text-white-pure uppercase tracking-tight">{item.label}</h3>
                  <p className="font-sans text-steel-gray text-sm font-light leading-relaxed flex-1">{item.desc}</p>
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
              <h2 className="text-4xl md:text-5xl font-display uppercase tracking-tight mb-6">FULL-SPECTRUM LAW ENFORCEMENT <span className="text-amber-fire">MANUFACTURING CAPABILITIES.</span></h2>
              <p className="font-sans text-steel-gray leading-relaxed mb-6">From agency-spec duty vests to corrections facility gear and federal law enforcement tactical equipment — MHA Industry has the manufacturing infrastructure, material expertise, and QC systems to support LE procurement at any scale. For agency specifications, read our operational guide comparing <Link to="/blog/external-vest-carrier-vs-traditional-tactical-vest" className="text-amber-fire hover:underline font-medium">external vest carriers vs traditional tactical vests</Link>.</p>
              <Link to="/capabilities" className="btn-outline px-8 py-3 inline-block">VIEW CAPABILITIES</Link>
            </SlideIn>
            <SlideIn from="right" delay={0.15}>
              <div className="space-y-4">
                {['Duty vests, chest rigs & external carrier systems', 'LE uniforms — Class A, Class B & tactical BDU', 'Corrections officer uniforms & field gear', 'Federal agent tactical vest & carry systems', 'Custom badge placement & embroidered insignia', 'MOLLE pouch systems & duty belt accessories', 'Agency-compliant color matching (Navy, Black, OD)', 'Full QC documentation & production reports per order'].map((item, i) => (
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

      {/* Cross-Category Gear Hub */}
      <RelatedGearHub currentPath="/law-enforcement-gear-manufacturer" category="police" />

      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-forge-black via-amber-fire/5 to-forge-black" />
        <div className="max-w-3xl mx-auto px-6 relative z-10 text-center">
          <SlideIn from="bottom">
            <h2 className="text-4xl md:text-5xl font-display uppercase tracking-tight mb-6">NEED A LAW ENFORCEMENT <span className="text-amber-fire">GEAR MANUFACTURER?</span></h2>
            <p className="font-sans text-steel-gray text-lg font-light mb-10">Share your requirements and we'll provide a factory-direct quote within 24 hours. From single-department orders to large-scale government contracts.</p>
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

// ─── TACTICAL GEAR WHOLESALE LANDING PAGE ─────────────────────────────────────
