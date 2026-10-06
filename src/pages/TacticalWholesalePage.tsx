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


export const TacticalWholesalePage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  useSEO({
    title: 'Tactical Gear Wholesale Supplier | Factory-Direct Bulk Tactical Equipment | MHA Industry',
    description: 'MHA Industry is a factory-direct tactical gear wholesale supplier offering bulk tactical vests, backpacks, MOLLE pouches, military uniforms, and law enforcement gear at wholesale pricing. Low MOQ from 50 pcs. Global shipping. OEM and private-label available.',
    keywords: 'tactical gear wholesale, tactical gear wholesale supplier, tactical gear bulk supplier, wholesale tactical equipment, tactical gear bulk manufacturer, tactical gear wholesale USA, wholesale military gear, tactical gear distributor, tactical gear bulk pricing, wholesale police gear, wholesale law enforcement gear, tactical backpack wholesale, tactical vest wholesale, MOLLE pouch wholesale, military uniform wholesale',
    canonical: 'https://www.mhaindustry.com/tactical-gear-wholesale',
    ogImage: '/hero-1.webp',
  
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Tactical Gear Wholesale Supplier | Factory-Direct Bulk Tactical Equipment | MHA Industry",
        "description": "MHA Industry is a factory-direct tactical gear wholesale supplier offering bulk tactical vests, backpacks, MOLLE pouches, military uniforms, and law enforcement gear at wholesale pricing. Low MOQ from 50 pcs. Global shipping. OEM and private-label available.",
        "provider": {
          "@type": "Organization",
          "name": "MHA Industry Tactical Gear Manufacturer",
          "url": "https://www.mhaindustry.com"
        },
        "areaServed": "Worldwide",
        "url": "https://www.mhaindustry.com/tactical-gear-wholesale"
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mhaindustry.com" },
          { "@type": "ListItem", "position": 2, "name": "TacticalWholesale", "item": "https://www.mhaindustry.com/tactical-gear-wholesale" }
        ]
      }
    ],
  });

  const wholesale = [
    { icon: Factory, title: 'Factory-Direct Pricing', desc: 'No trading companies, no middlemen. You buy directly from the manufacturer — our factory in Sialkot is your direct supplier.' },
    { icon: Box, title: 'Bulk Production Ready', desc: '50,000+ units per month production capacity across all tactical gear categories. Ready for full wholesale catalog supply.' },
    { icon: Tag, title: 'Private Label Available', desc: 'Full private-label wholesale supply — your brand on factory-direct products. Custom labels, packaging, and branding.' },
    { icon: Truck, title: 'Global Wholesale Shipping', desc: 'FCL/LCL container shipping to all ports worldwide. Full export documentation, freight coordination, and customs support.' },
    { icon: Target, title: 'Low MOQ — 50 Pieces', desc: 'Wholesale orders start at just 50 pieces per SKU. No massive commitments required to start a wholesale trading relationship.' },
    { icon: Shield, title: 'Consistent Quality at Scale', desc: 'Seven-stage QC ensures the same quality at 100 units and 100,000 units. Pre-shipment inspection reports provided per order.' },
  ];

  const categories = [
    'Tactical Vests & Plate Carriers', 'Assault Backpacks & Rucksacks', 'MOLLE Pouches & Accessories',
    'Military Combat Uniforms', 'Police & LE Duty Gear', 'EMS & Medical Tactical Bags',
    'Tactical Headwear & Accessories', 'Holsters & Duty Belt Systems', 'Tactical Gloves & Protective Gear',
  ];

  const faqs = [
    { q: 'What is your minimum wholesale order quantity?', a: 'Our minimum order is 50 pieces per SKU. For wholesale accounts ordering multiple SKUs, we can discuss blended MOQs. There is no mandatory minimum on total order value.' },
    { q: 'Do you offer wholesale pricing discounts at volume?', a: 'Yes. Pricing tiers improve at 100, 500, 1,000, and 5,000+ units per SKU. Contact us with your volume requirements for a tiered wholesale price list.' },
    { q: 'Can I order a mixed wholesale catalog (multiple products)?', a: 'Absolutely. We supply multi-SKU wholesale orders across all product categories simultaneously. Our production team manages concurrent production lines.' },
    { q: 'Do you offer drop-shipping for wholesale accounts?', a: 'We do not offer individual drop-shipping, but we provide retail-ready packaging and can fulfill to your 3PL or warehouse directly. FCL container deliveries are standard for large wholesale accounts.' },
  ];

  return (
    <div className="bg-forge-black min-h-screen">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 z-0">
          <img src="/hero-1.webp" className="w-full h-full object-cover opacity-15 grayscale scale-105" alt="Tactical Gear Wholesale" />
          <div className="absolute inset-0 bg-gradient-to-b from-forge-black/80 via-forge-black/50 to-forge-black" />
        </div>
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-fire to-transparent opacity-60" />
        <div className="max-w-6xl mx-auto px-6 relative z-10 text-center pt-24">
          <SlideIn from="bottom">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display leading-[0.9] mb-8 uppercase tracking-tighter">
              TACTICAL GEAR<br /><span className="text-amber-fire drop-shadow-[0_0_50px_rgba(255,106,0,0.5)]">WHOLESALE SUPPLIER.</span>
            </h1>
            <p className="font-sans text-steel-gray text-lg md:text-xl font-light max-w-3xl mx-auto leading-relaxed mb-4">
              <Link to="/">MHA Industry</Link> is a <strong className="text-white-pure">factory-direct tactical gear wholesale supplier</strong> — providing bulk tactical vests, backpacks, MOLLE pouches, military uniforms, police gear, and EMS equipment at manufacturer pricing. Low MOQ. Global shipping. Full private-label available. For more insights on sourcing, read our guides on being a <Link to="/blog/tactical-gear-supplier-for-us-distributors" className="text-amber-fire hover:underline font-medium">tactical gear supplier for US distributors</Link> and providing <Link to="/blog/custom-tactical-gear-for-us-companies" className="text-amber-fire hover:underline font-medium">custom tactical gear for US companies</Link>.
            </p>
            <p className="font-mono text-white/40 text-xs uppercase tracking-widest max-w-2xl mx-auto mb-14">
              Factory-Direct · Bulk Pricing · Low MOQ · Global Shipping · Private Label
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
              <Link to="/quote" className="btn-industrial px-10 py-4 w-full sm:w-auto"><span>GET WHOLESALE PRICING</span></Link>
              <Link to="/contact" className="btn-outline px-10 py-4 w-full sm:w-auto">BECOME A WHOLESALE PARTNER</Link>
            </div>
            <div className="mt-16 flex flex-wrap justify-center gap-6">
              {[{ label: '50 PCS', sub: 'Min. Order Qty' }, { label: '50K+', sub: 'Units / Month' }, { label: '30+', sub: 'Countries Shipped' }, { label: '0', sub: 'Middlemen' }].map((s, i) => (
                <div key={i} className="flex flex-col items-center border border-white/10 px-8 py-4 bg-white/[0.02]">
                  <span className="font-display text-3xl text-amber-fire">{s.label}</span>
                  <span className="font-mono text-[9px] text-white/40 uppercase tracking-widest mt-1">{s.sub}</span>
                </div>
              ))}
            </div>
          </SlideIn>
        </div>
      </section>

      <section className="py-28 bg-steel-dark/20 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <SlideIn from="bottom"><div className="text-center mb-16"><h2 className="text-4xl md:text-6xl font-display uppercase tracking-tight mb-4">WHY BUY TACTICAL GEAR <span className="text-amber-fire">WHOLESALE FROM MHA.</span></h2></div></SlideIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {wholesale.map((item, i) => (
              <SlideIn key={i} from="bottom" delay={i * 0.08}>
                <div className="p-8 border border-white/5 bg-forge-black group hover:border-amber-fire/25 transition-all h-full flex flex-col gap-4">
                  <div className="w-12 h-12 border border-amber-fire/20 flex items-center justify-center text-amber-fire/60 group-hover:text-amber-fire transition-all"><item.icon size={22} /></div>
                  <h3 className="font-display text-xl text-white-pure uppercase tracking-tight">{item.title}</h3>
                  <p className="font-sans text-steel-gray text-sm font-light leading-relaxed flex-1">{item.desc}</p>
                </div>
              </SlideIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <SlideIn from="bottom"><div className="text-center mb-16"><h2 className="text-4xl md:text-6xl font-display uppercase tracking-tight mb-4">WHOLESALE TACTICAL GEAR <span className="text-amber-fire">CATEGORIES.</span></h2></div></SlideIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((cat, i) => (
              <SlideIn key={i} from="bottom" delay={i * 0.05}>
                <div className="flex items-center gap-4 p-5 border border-white/5 bg-steel-dark/10 group hover:border-amber-fire/20 transition-all">
                  <div className="font-mono text-xs text-amber-fire/40 flex-shrink-0">0{i+1}</div>
                  <span className="font-mono text-xs text-white/70 uppercase tracking-widest group-hover:text-white transition-colors">{cat}</span>
                </div>
              </SlideIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28 bg-steel-dark/20 border-b border-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <SlideIn from="bottom"><div className="text-center mb-16"><h2 className="text-4xl md:text-5xl font-display uppercase tracking-tight mb-4">FREQUENTLY ASKED <span className="text-amber-fire">QUESTIONS.</span></h2></div></SlideIn>
          <div className="space-y-4">
            {faqs.map((f, i) => (
              <SlideIn key={i} from="bottom" delay={i * 0.07}>
                <div className="border border-white/5 bg-forge-black p-8 hover:border-amber-fire/20 transition-all">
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
            <h2 className="text-4xl md:text-5xl font-display uppercase tracking-tight mb-6">START YOUR TACTICAL GEAR <span className="text-amber-fire">WHOLESALE ACCOUNT.</span></h2>
            <p className="font-sans text-steel-gray text-lg font-light mb-10">Tell us what you need — products, quantities, and destination. We'll send factory-direct wholesale pricing within 24 hours.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
              <Link to="/quote" className="btn-industrial px-10 py-4 w-full sm:w-auto"><span>GET WHOLESALE QUOTE</span></Link>
              <Link to="/contact" className="btn-outline px-10 py-4 w-full sm:w-auto">CONTACT US</Link>
            </div>
          </SlideIn>
        </div>
      </section>
    </div>
  );
};

// ─── TACTICAL GEAR EXPORTER LANDING PAGE ──────────────────────────────────────
