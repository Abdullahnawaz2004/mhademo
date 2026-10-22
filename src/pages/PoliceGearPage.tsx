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
import { policeGearKeywords } from '../seo/keywordGroups';


export const PoliceGearPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  useSEO({
    title: 'Police Gear Manufacturer | Custom Police Equipment Supplier | MHA Industry',
    description: 'Specialized police gear manufacturer supplying duty vests, patrol equipment, SWAT carriers, uniforms, and tactical accessories for law enforcement agencies and distributors.',
    keywords: policeGearKeywords.join(', '),
    canonical: 'https://www.mhaindustry.com/police-gear-manufacturer',
    ogImage: '/c-888.webp',
  
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Police Gear Manufacturer | Custom Police Equipment Supplier | MHA Industry",
        "description": "MHA Industry is a specialized police gear manufacturer producing duty vests, patrol bags, SWAT equipment, police uniforms, and law enforcement accessories for police departments, gear suppliers, and police equipment distributors worldwide.",
        "provider": {
          "@type": "Organization",
          "name": "MHA Industry Tactical Gear Manufacturer",
          "url": "https://www.mhaindustry.com"
        },
        "areaServed": "Worldwide",
        "url": "https://www.mhaindustry.com/police-gear-manufacturer"
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mhaindustry.com" },
          { "@type": "ListItem", "position": 2, "name": "PoliceGear", "item": "https://www.mhaindustry.com/police-gear-manufacturer" }
        ]
      }
    ],
  });

  const products = [
    { name: 'Police Duty Vests', desc: 'Molle-compatible police patrol vests, external carrier systems, and modular duty rigs engineered for comfort during extended patrol shifts.', img: '/c-888.webp', link: '/plate-carrier-manufacturer' },
    { name: 'SWAT Tactical Vests', desc: 'Heavy-duty SWAT plate carriers, entry vests, and team kit carriers built for high-risk operations and dynamic entry scenarios.', img: '/hero-1.webp', link: '/security-swat-equipment' },
    { name: 'Police Uniform Sets', desc: 'Class A, Class B, and tactical BDU uniform sets manufactured in polyester-cotton ripstop, available in navy, black, tan, and custom colors.', img: '/military-uniform.webp', link: '/military-apparel' },
    { name: 'Patrol & Duty Bags', desc: 'Police patrol bags, gear bags, evidence carry bags, and equipment duffels with reinforced handles and secure compartment systems.', img: '/backpack.webp', link: '/tactical-bag' },
    { name: 'Police Pouches & Duty Gear', desc: 'As a police duty pouch manufacturer and law enforcement pouch manufacturer, we produce tactical police gear manufacturer grade magazine, radio, and handcuff pouches.', img: '/headwear.webp', link: '/tactical-pouch-manufacturer' },
    { name: 'Police Medical Gear', desc: 'Patrol first-aid pouches, tourniquet carriers, and police trauma kits for field medical response during law enforcement operations.', img: '/c-55.webp', link: '/ifak-medical-pouches' },
  ];

  const faqs = [
    { q: 'Can you manufacture police gear to department specifications?', a: 'Yes. We produce to client-provided specifications, tech packs, or sample reference pieces. All design elements, colors, badge placements, and materials are customizable.' },
    { q: 'Do you supply police gear wholesale?', a: 'Yes. We supply police gear to wholesalers, distributors, and police equipment companies at factory-direct pricing. Wholesale orders start at 50 pieces per SKU.' },
    { q: 'Are you a police gear OEM manufacturer and tactical equipment supplier?', a: 'Yes. We operate as a custom law enforcement gear manufacturer, police gear OEM manufacturer, and police tactical equipment supplier, manufacturing SWAT pouch systems and duty gear for agencies and distributors.' },
    { q: 'Can you add custom police insignia, badges, and patches?', a: 'Absolutely. We offer embroidered badges, woven patches, PVC logo panels, and screen-printed insignia. All branding is done in-house at our Sialkot production facility.' },
    { q: 'What is your lead time for police gear orders?', a: 'Sampling takes 7–14 days. Production of 50–500 units takes 3–4 weeks. Full bulk production of 1,000+ units typically takes 4–8 weeks depending on complexity.' },
  ];

  return (
    <div className="bg-forge-black min-h-screen">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 z-0">
          <img src="/c-888.webp" className="w-full h-full object-cover opacity-15 grayscale scale-105" alt="Police Gear Manufacturer" />
          <div className="absolute inset-0 bg-gradient-to-b from-forge-black/80 via-forge-black/50 to-forge-black" />
        </div>
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-fire to-transparent opacity-60" />
        <div className="max-w-6xl mx-auto px-6 relative z-10 text-center pt-24">
          <SlideIn from="bottom">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display leading-[0.9] mb-8 uppercase tracking-tighter">
              POLICE GEAR<br /><span className="text-amber-fire drop-shadow-[0_0_50px_rgba(255,106,0,0.5)]">MANUFACTURER.</span>
            </h1>
            <p className="font-sans text-steel-gray text-lg md:text-xl font-light max-w-3xl mx-auto leading-relaxed mb-4">
              MHA Industry is a <strong className="text-white-pure">specialized police gear manufacturer</strong> producing duty vests, SWAT equipment, police uniforms, patrol bags, <Link to="/product/mha-full-body-riot-control-suit" className="text-amber-fire hover:underline">police riot gear</Link>, and law enforcement accessories — direct factory supply for police departments, gear distributors, and equipment suppliers worldwide.
            </p>
            <p className="font-mono text-white/40 text-xs uppercase tracking-widest max-w-2xl mx-auto mb-14">
              Duty Vests · SWAT Equipment · Police Uniforms · Patrol Bags · Custom Insignia
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
              <Link to="/quote" className="btn-industrial px-10 py-4 w-full sm:w-auto"><span>GET POLICE GEAR QUOTE</span></Link>
              <Link to="/oem" className="btn-outline px-10 py-4 w-full sm:w-auto">OEM & PRIVATE LABEL</Link>
            </div>
            <div className="mt-16 flex flex-wrap justify-center gap-6">
              {[{ label: '50 PCS', sub: 'Min. Order Qty' }, { label: '50K+', sub: 'Units / Month' }, { label: '100%', sub: 'Custom Branding' }, { label: '30+', sub: 'Years Experience' }].map((s, i) => (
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
          <SlideIn from="bottom"><div className="text-center mb-16"><h2 className="text-4xl md:text-6xl font-display uppercase tracking-tight mb-4">POLICE EQUIPMENT WE <span className="text-amber-fire">MANUFACTURE.</span></h2></div></SlideIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {products.map((p, i) => (
              <SlideIn key={i} from="bottom" delay={i * 0.07}>
                {p.link ? (
                  <Link to={p.link} className="block relative aspect-[4/3] overflow-hidden border border-white/5 group hover:border-amber-fire/50 transition-all duration-500">
                    <img src={p.img} alt={p.name} className="w-full h-full object-cover grayscale opacity-35 group-hover:opacity-60 group-hover:scale-105 transition-all duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-forge-black via-forge-black/50 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="font-display text-lg text-amber-fire uppercase tracking-tight mb-1 group-hover:text-white transition-colors">{p.name} <ArrowRight size={14} className="inline-block ml-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" /></h3>
                      <p className="font-sans text-steel-gray text-xs leading-relaxed">{p.desc}</p>
                    </div>
                  </Link>
                ) : (
                  <div className="relative aspect-[4/3] overflow-hidden border border-white/5 group hover:border-amber-fire/30 transition-all duration-500">
                    <img src={p.img} alt={p.name} className="w-full h-full object-cover grayscale opacity-35 group-hover:opacity-55 group-hover:scale-105 transition-all duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-forge-black via-forge-black/50 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="font-display text-lg text-white-pure uppercase tracking-tight mb-1">{p.name}</h3>
                      <p className="font-sans text-steel-gray text-xs leading-relaxed">{p.desc}</p>
                    </div>
                  </div>
                )}
              </SlideIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28 bg-steel-dark/20 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <SlideIn from="left">
              <h2 className="text-4xl md:text-5xl font-display uppercase tracking-tight mb-6">TRUSTED POLICE GEAR <span className="text-amber-fire">MANUFACTURER & SUPPLIER.</span></h2>
              <p className="font-sans text-steel-gray leading-relaxed mb-6">Police departments, law enforcement gear distributors, and equipment wholesalers across the USA, Europe, and the Middle East rely on MHA Industry for consistent, high-quality police gear manufactured at factory-direct pricing with complete brand customization. Learn more about our capabilities in our <Link to="/blog/tactical-vest-police-gear-manufacturing" className="text-amber-fire hover:underline font-medium">tactical vest &amp; police gear manufacturing</Link> overview, or explore our <Link to="/blog/load-bearing-vest-guide-tactical-users" className="text-amber-fire hover:underline font-medium">load bearing vest guide for tactical users</Link> on duty belt weight offloading and spinal ergonomics.</p>
              <Link to="/oem" className="btn-outline px-8 py-3 inline-block">PRIVATE LABEL OPTIONS</Link>
            </SlideIn>
            <SlideIn from="right" delay={0.15}>
              <div className="space-y-4">
                {['Custom department insignia, badge embroidery & patches', 'Full-color police uniform sets in all standard colors', 'MOLLE-compatible modular duty rig systems', 'Reinforced duty belt compatibility & attachment points', 'Anti-static & moisture-wicking fabric options', 'Reflective striping & hi-vis material applications', 'Custom color matching to department standards', 'Factory-direct wholesale pricing from 50 pcs'].map((item, i) => (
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
      <RelatedGearHub currentPath="/police-gear-manufacturer" category="police" />

      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-forge-black via-amber-fire/5 to-forge-black" />
        <div className="max-w-3xl mx-auto px-6 relative z-10 text-center">
          <SlideIn from="bottom">
            <h2 className="text-4xl md:text-5xl font-display uppercase tracking-tight mb-6">SOURCE POLICE GEAR <span className="text-amber-fire">DIRECT FROM FACTORY.</span></h2>
            <p className="font-sans text-steel-gray text-lg font-light mb-10">Get a factory-direct quote for police duty gear, SWAT equipment, uniforms, or custom accessories. We respond within 24 hours.</p>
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

// ─── LAW ENFORCEMENT GEAR MANUFACTURER LANDING PAGE ───────────────────────────
