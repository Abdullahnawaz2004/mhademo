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


export const USALandingPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  useSEO({
    title: 'Tactical Gear Manufacturer for U.S. Brands & Distributors | MHA Industry',
    description: 'MHA Industry is a Pakistan-based tactical gear manufacturer supplying U.S. brands, distributors, importers, contractors, and organizations with custom tactical equipment, OEM manufacturing, and private-label production. Factory-direct pricing. Low MOQ from 50 pcs.',
    keywords: 'tactical gear manufacturer USA, tactical gear OEM manufacturer, private label tactical gear USA, custom tactical gear manufacturer, tactical gear supplier USA, tactical equipment supplier USA, tactical gear wholesale USA, military gear manufacturer USA, custom tactical vest manufacturer, tactical backpack manufacturer USA, MOLLE pouch manufacturer USA, law enforcement gear manufacturer, police gear manufacturer USA, tactical gear importer USA, tactical gear distributor USA',
    canonical: 'https://www.mhaindustry.com/tactical-gear-manufacturer-usa',
    ogImage: '/hero-1.webp',
  
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Tactical Gear Manufacturer for U.S. Brands & Distributors | MHA Industry",
        "description": "MHA Industry is a Pakistan-based tactical gear manufacturer supplying U.S. brands, distributors, importers, contractors, and organizations with custom tactical equipment, OEM manufacturing, and private-label production. Factory-direct pricing. Low MOQ from 50 pcs.",
        "provider": {
          "@type": "Organization",
          "name": "MHA Industry Tactical Gear Manufacturer",
          "url": "https://www.mhaindustry.com"
        },
        "areaServed": "Worldwide",
        "url": "https://www.mhaindustry.com/tactical-gear-manufacturer-usa"
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mhaindustry.com" },
          { "@type": "ListItem", "position": 2, "name": "USALanding", "item": "https://www.mhaindustry.com/tactical-gear-manufacturer-usa" }
        ]
      }
    ],
  });

  const capabilities = [
    {
      icon: Factory,
      title: 'OEM Manufacturing',
      desc: 'Direct-factory OEM production of tactical vests, plate carriers, assault backpacks, MOLLE systems, uniforms, and law enforcement gear built to your exact specification and MIL-SPEC requirements.',
    },
    {
      icon: Tag,
      title: 'Private Label Branding',
      desc: 'Full private-label service: high-density embroidery, laser-cut logo panels, rubberized PVC patches, custom woven labels, hang tags, and US-format barcode retail packaging under your brand identity.',
    },
    {
      icon: PenTool,
      title: 'Custom Design & R&D',
      desc: 'From tech pack to prototype in 7–14 days. Our in-house R&D team translates sketches, samples, or mood boards into production-ready patterns — with multiple revision rounds before mass production.',
    },
    {
      icon: Box,
      title: 'Bulk Production',
      desc: 'High-volume production capacity of 50,000+ units per month across product categories. Capable of scaling single SKUs or full product-line launches for U.S. wholesale and retail buyers.',
    },
    {
      icon: Shield,
      title: 'Quality Control',
      desc: 'Seven-stage in-house QC: fabric inspection, pre-cutting checks, sewing audits, inline production checks, stress testing, final pre-shipment inspection, and documentary QC reports provided per order.',
    },
    {
      icon: Zap,
      title: 'Sample Development',
      desc: 'Physical samples dispatched globally within 2 weeks. Pre-production samples (PPS) match production materials exactly. We offer up to 2 free rounds of revision before confirming bulk runs.',
    },
    {
      icon: Settings,
      title: 'Product Customization',
      desc: 'Material selection (500D/1000D Cordura®, Nylon, Ripstop), color matching, hardware selection (YKK zippers, ITW Nexus, Duraflex), laser-cut MOLLE webbing, reflective striping, and custom pocket configurations.',
    },
    {
      icon: Layers,
      title: 'Custom Packaging',
      desc: 'Retail-ready packaging options: poly bag inserts, hang-tag printing, custom boxes, barcode labeling, and drop-shipping-compatible packaging. We ensure your products land shelf-ready at U.S. distribution centers.',
    },
    {
      icon: Truck,
      title: 'Export & Shipping',
      desc: 'Export-ready production with complete commercial invoices, packing lists, and certificates of origin. We work with major international freight forwarders for door-to-door FCL/LCL shipments to all U.S. ports.',
    },
    {
      icon: Globe,
      title: 'Communication & Support',
      desc: 'Dedicated account managers providing weekly production updates, real-time photo reports from the factory floor, and fast email/WhatsApp response — your time zone respected, your questions answered.',
    },
    {
      icon: Target,
      title: 'Low MOQ — 50 Pieces',
      desc: 'Minimum order quantity starts at just 50 pieces per SKU — ideal for U.S. small brands launching first runs, test orders before scaling, or niche tactical distributors sourcing specialty items.',
    },
    {
      icon: Cpu,
      title: 'Production Capabilities',
      desc: 'In-house CNC laser cutting, industrial programmable stitching, ultrasonic welding, heat-press and sublimation printing, and pressure-tested seam sealing — all under one roof in Sialkot, Pakistan.',
    },
  ];

  const productCategories = [
    { name: 'Tactical Vests & Plate Carriers', img: '/hero-1.webp' },
    { name: 'Tactical Backpacks & Assault Bags', img: '/backpack.webp' },
    { name: 'MOLLE Pouches & Utility Pouches', img: '/headwear.webp' },
    { name: 'Police & Law Enforcement Gear', img: '/c-888.webp' },
    { name: 'Military Uniforms & BDUs', img: '/military-uniform.webp' },
    { name: 'Medical & EMS Tactical Bags', img: '/c-55.webp' },
  ];

  const faqs = [
    {
      q: 'Is MHA Industry a U.S.-based company?',
      a: 'No. MHA Industry is a direct manufacturer based in Sialkot, Pakistan — the global capital of tactical and military gear manufacturing. We supply U.S. brands, distributors, and importers directly from our production facility, eliminating middlemen and trading companies.',
    },
    {
      q: 'What is your minimum order quantity (MOQ)?',
      a: 'Our MOQ starts at 50 pieces per SKU. For new private-label clients we recommend a sampling order first, followed by a pilot run of 50–200 units before scaling to full production.',
    },
    {
      q: 'Do you manufacture to MIL-SPEC or NIJ standards?',
      a: 'Yes. Our materials and construction methods are aligned with MIL-SPEC requirements. We work with 500D and 1000D Cordura® nylon, YKK and high-spec zippers, and bar-tack stitching patterns that meet the durability standards expected by U.S. defense and law enforcement buyers.',
    },
    {
      q: 'Can you put our brand label on products?',
      a: 'Absolutely. We offer full private-label manufacturing — custom woven labels, embroidered patches, rubber/PVC logos, hang tags, and branded retail packaging. Your brand, our factory.',
    },
    {
      q: 'How long does production take?',
      a: 'Sampling takes 7–14 days. Pilot production (50–500 pcs) takes approximately 3–4 weeks. Full bulk production (1,000+ pcs) is typically 4–8 weeks depending on complexity and quantity.',
    },
    {
      q: 'Do you handle export documentation for U.S. imports?',
      a: 'Yes. We provide complete export documentation: commercial invoice, packing list, certificate of origin, and GSP certificates where applicable. Our logistics team coordinates with U.S. customs brokers and freight forwarders.',
    },
  ];

  return (
    <div className="bg-forge-black min-h-screen">

      {/* ── 1. HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 z-0">
          <img src="/hero-1.webp" className="w-full h-full object-cover opacity-15 grayscale scale-105" alt="Tactical Gear Manufacturer USA" />
          <div className="absolute inset-0 bg-gradient-to-b from-forge-black/80 via-forge-black/40 to-forge-black" />
        </div>

        {/* USA flag accent strip */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-fire to-transparent opacity-60" />

        <div className="max-w-6xl mx-auto px-6 relative z-10 text-center pt-24">
          <SlideIn from="bottom">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display leading-[0.9] mb-8 uppercase tracking-tighter">
              TACTICAL GEAR MANUFACTURER<br />
              <span className="text-amber-fire drop-shadow-[0_0_50px_rgba(255,106,0,0.5)]">FOR U.S. BRANDS.</span>
            </h1>
            <p className="font-sans text-steel-gray text-lg md:text-xl font-light max-w-3xl mx-auto leading-relaxed mb-4">
              <Link to="/">MHA Industry</Link> is a <strong className="text-white-pure">Pakistan-based <Link to="/tactical-gear-manufacturer" className="text-amber-fire hover:underline font-medium">tactical gear manufacturer</Link></strong> supplying U.S. brands, distributors, importers, contractors, and organizations with custom tactical equipment and private-label manufacturing — direct from factory, no middlemen. Read our <Link to="/blog/tactical-gear-manufacturing-for-us-brands" className="text-amber-fire hover:underline font-medium">tactical gear manufacturing for US brands</Link> guide, our overview on <Link to="/blog/tactical-gear-oem-for-american-brands" className="text-amber-fire hover:underline font-medium">OEM for American brands</Link>, and our guide on <Link to="/blog/berry-amendment-compliance" className="text-amber-fire hover:underline font-medium">Berry Amendment compliance limitations</Link>.
            </p>
            <p className="font-mono text-white/40 text-xs uppercase tracking-widest max-w-2xl mx-auto mb-14">
              OEM Manufacturing · Private Label · Custom Designs · Bulk Production · Export Ready
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
              <Link to="/quote" className="btn-industrial px-10 py-4 w-full sm:w-auto">
                <span>GET A FACTORY-DIRECT QUOTE</span>
              </Link>
              <Link to="/oem" className="btn-outline px-10 py-4 w-full sm:w-auto">
                EXPLORE OEM &amp; PRIVATE LABEL
              </Link>
            </div>

            <div className="mt-16 flex flex-wrap justify-center gap-6">
              {[
                { label: '50 PCS', sub: 'Min. Order Qty' },
                { label: '30+', sub: 'Years Manufacturing' },
                { label: '50K+', sub: 'Units / Month' },
                { label: '30+', sub: 'Countries Exported' },
              ].map((stat, i) => (
                <div key={i} className="flex flex-col items-center border border-white/10 px-8 py-4 bg-white/[0.02]">
                  <span className="font-display text-3xl text-amber-fire">{stat.label}</span>
                  <span className="font-mono text-[9px] text-white/40 uppercase tracking-widest mt-1">{stat.sub}</span>
                </div>
              ))}
            </div>
          </SlideIn>
        </div>
      </section>

      {/* ── 2. HONEST POSITIONING STATEMENT ─────────────────────────────────── */}
      <section className="py-24 border-b border-white/5 bg-steel-dark/20">
        <div className="max-w-5xl mx-auto px-6">
          <SlideIn from="bottom">
            <div className="p-12 border border-amber-fire/15 bg-amber-fire/[0.03] backdrop-blur-sm">
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0 w-12 h-12 border border-amber-fire/30 flex items-center justify-center text-amber-fire mt-1">
                  <MapPin size={22} />
                </div>
                <div>
                  <h2 className="text-3xl md:text-4xl font-display uppercase tracking-tight text-white-pure mb-4">
                    PAKISTAN-BASED. <span className="text-amber-fire">U.S.-FOCUSED.</span>
                  </h2>
                  <p className="font-sans text-steel-gray leading-relaxed text-base mb-6">
                    We are honest about where we manufacture. MHA Industry operates a <strong className="text-white/80">direct production facility in Sialkot, Pakistan</strong> — recognized globally as the hub of tactical and military gear manufacturing. Sialkot-produced gear supplies major U.S. retailers, defense contractors, and law enforcement agencies worldwide.
                  </p>
                  <p className="font-sans text-steel-gray leading-relaxed text-base">
                    By sourcing directly from us, U.S. brands and distributors eliminate trading company markups, gain full factory transparency, and access the same manufacturing infrastructure used by global tactical brands — at factory-direct pricing.
                  </p>
                </div>
              </div>
            </div>
          </SlideIn>
        </div>
      </section>

      {/* ── 3. WHO WE SERVE ──────────────────────────────────────────────────── */}
      <section className="py-28 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <SlideIn from="bottom">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tight mb-4">
                WHO WE SERVE <span className="text-amber-fire">IN THE U.S.</span>
              </h2>
              <p className="font-sans text-steel-gray text-lg font-light max-w-2xl mx-auto">
                We work directly with U.S. entities across the tactical gear supply chain.
              </p>
            </div>
          </SlideIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: Target, label: 'Tactical Gear Brands', desc: 'Launching or scaling a tactical gear brand. We manufacture under your label, to your specs, at volume.' },
              { icon: Truck, label: 'Wholesale Distributors', desc: 'High-volume tactical gear wholesale buyers needing consistent factory-direct supply for multi-SKU catalogs.' },
              { icon: Shield, label: 'Defense Contractors', desc: 'U.S. defense and government contractors sourcing compliant tactical vests, pouches, and load-bearing systems.' },
              { icon: Siren, label: 'Law Enforcement Agencies', desc: 'Police departments and law enforcement distributors procuring duty gear, SWAT equipment, and specialized kits.' },
              { icon: HeartPulse, label: 'EMS & Medical Suppliers', desc: 'EMS companies and paramedic equipment distributors needing custom medical bags, trauma kits, and EMS vests.' },
              { icon: Globe, label: 'Importers & Sourcing Agents', desc: 'U.S.-based importers and sourcing agents looking for a reliable, transparent Sialkot-based production partner.' },
            ].map((item, i) => (
              <SlideIn key={i} from="bottom" delay={i * 0.08}>
                <div className="p-8 border border-white/5 bg-steel-dark/10 group hover:border-amber-fire/25 transition-all duration-400 h-full flex flex-col gap-4">
                  <div className="w-12 h-12 border border-amber-fire/20 flex items-center justify-center text-amber-fire/60 group-hover:text-amber-fire group-hover:border-amber-fire/50 transition-all">
                    <item.icon size={22} />
                  </div>
                  <h3 className="font-display text-xl text-white-pure uppercase tracking-tight">{item.label}</h3>
                  <p className="font-sans text-steel-gray text-sm font-light leading-relaxed flex-1">{item.desc}</p>
                </div>
              </SlideIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. CAPABILITIES GRID ─────────────────────────────────────────────── */}
      <section className="py-28 bg-steel-dark/20 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <SlideIn from="bottom">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tight mb-4">
                WHAT WE OFFER <span className="text-amber-fire">U.S. PARTNERS.</span>
              </h2>
              <p className="font-sans text-steel-gray text-lg font-light max-w-2xl mx-auto">
                From OEM manufacturing to private-label branding and export logistics — every capability under one roof.
              </p>
            </div>
          </SlideIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((cap, i) => (
              <SlideIn key={i} from="bottom" delay={i * 0.06}>
                <div className="p-8 border border-white/5 bg-forge-black group hover:border-amber-fire/30 transition-all duration-500 h-full flex flex-col gap-4">
                  <div className="w-12 h-12 border border-amber-fire/20 flex items-center justify-center text-amber-fire/60 group-hover:text-amber-fire group-hover:border-amber-fire/50 transition-all flex-shrink-0">
                    <cap.icon size={20} />
                  </div>
                  <h3 className="font-display text-lg text-white-pure uppercase tracking-tight">{cap.title}</h3>
                  <p className="font-sans text-steel-gray text-sm font-light leading-relaxed flex-1">{cap.desc}</p>
                </div>
              </SlideIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. PRODUCT CATEGORIES ────────────────────────────────────────────── */}
      <section className="py-28 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <SlideIn from="bottom">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tight mb-4">
                PRODUCTS WE MANUFACTURE <span className="text-amber-fire">FOR U.S. CLIENTS.</span>
              </h2>
              <p className="font-sans text-steel-gray text-lg font-light max-w-2xl mx-auto">
                Tactical gear categories available for OEM, private label, and custom manufacturing.
              </p>
            </div>
          </SlideIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {productCategories.map((cat, i) => (
              <SlideIn key={i} from="bottom" delay={i * 0.08}>
                <div className="relative aspect-[4/3] overflow-hidden border border-white/5 group hover:border-amber-fire/30 transition-all duration-500">
                  <img src={cat.img} alt={cat.name} className="w-full h-full object-cover grayscale opacity-40 group-hover:opacity-60 group-hover:scale-105 transition-all duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-forge-black via-forge-black/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="font-display text-xl text-white-pure uppercase tracking-tight">{cat.name}</h3>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="w-4 h-px bg-amber-fire" />
                      <span className="font-mono text-[9px] text-amber-fire/70 uppercase tracking-widest">OEM · Private Label · Custom</span>
                    </div>
                  </div>
                </div>
              </SlideIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. WHY U.S. BRANDS CHOOSE SIALKOT ───────────────────────────────── */}
      <section className="py-28 bg-steel-dark/20 border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#ff730005_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <SlideIn from="left">
              <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tight mb-6">
                WHY SIALKOT IS THE <span className="text-amber-fire">WORLD'S TACTICAL MANUFACTURING HUB.</span>
              </h2>
              <p className="font-sans text-steel-gray leading-relaxed mb-8">
                Sialkot, Pakistan has been the global source of military, tactical, and sporting goods for over 100 years. The city is home to thousands of manufacturers that supply NATO militaries, U.S. government contractors, European police forces, and major global tactical retail brands.
              </p>
              <p className="font-sans text-steel-gray leading-relaxed mb-10">
                MHA Industry leverages Sialkot's world-class manufacturing ecosystem — premium raw material access, skilled craftsmen, and export infrastructure — to deliver quality that meets U.S. market expectations at factory-direct pricing.
              </p>
              <Link to="/about" className="btn-outline px-8 py-3 inline-block">
                ABOUT OUR FACILITY
              </Link>
            </SlideIn>
            <SlideIn from="right" delay={0.15}>
              <div className="space-y-4">
                {[
                  { label: '100+ Year Manufacturing Legacy', detail: 'Sialkot has supplied global militaries and tactical brands since the early 1900s.' },
                  { label: 'Premium Raw Material Access', detail: 'Direct access to Cordura®, YKK zippers, ITW Nexus buckles, and MIL-SPEC hardware.' },
                  { label: 'Skilled Tactical Craftsmen', detail: 'Workforce trained specifically in load-bearing systems, MOLLE integration, and field gear construction.' },
                  { label: 'GSP Export Advantages', detail: 'Pakistan holds favorable trade status with the U.S., potentially reducing import duties for qualified products.' },
                  { label: 'Factory-Direct Pricing', detail: 'No trading company or broker. Your order goes directly to our factory floor — you pay manufacturer pricing.' },
                  { label: 'Full Transparency & Factory Access', detail: 'U.S. clients are welcome for factory visits and third-party inspections at any stage of production.' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4 p-5 border border-white/5 bg-forge-black group hover:border-amber-fire/20 transition-all">
                    <ChevronRight size={16} className="text-amber-fire mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-mono text-xs text-white/80 uppercase tracking-wider block mb-1">{item.label}</span>
                      <span className="font-sans text-steel-gray text-sm">{item.detail}</span>
                    </div>
                  </div>
                ))}
              </div>
            </SlideIn>
          </div>
        </div>
      </section>

      {/* ── 7. FAQ ───────────────────────────────────────────────────────────── */}
      <section className="py-28 border-b border-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <SlideIn from="bottom">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tight mb-4">
                COMMON QUESTIONS FROM <span className="text-amber-fire">U.S. BUYERS.</span>
              </h2>
            </div>
          </SlideIn>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <SlideIn key={i} from="bottom" delay={i * 0.07}>
                <div className="border border-white/5 bg-steel-dark/10 p-8 group hover:border-amber-fire/20 transition-all">
                  <h3 className="font-mono text-sm text-white-pure uppercase tracking-wider mb-4 flex items-start gap-3">
                    <span className="text-amber-fire flex-shrink-0">Q{i + 1}.</span>
                    <span>{faq.q}</span>
                  </h3>
                  <p className="font-sans text-steel-gray text-sm leading-relaxed pl-7">{faq.a}</p>
                </div>
              </SlideIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── 8. CTA ───────────────────────────────────────────────────────────── */}
      <section className="py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-forge-black via-amber-fire/5 to-forge-black" />
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <SlideIn from="bottom">
            <div className="w-px h-16 bg-gradient-to-b from-transparent to-amber-fire mx-auto mb-10" />
            <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tight mb-6">
              READY TO SOURCE TACTICAL GEAR <span className="text-amber-fire">DIRECT FROM THE FACTORY?</span>
            </h2>
            <p className="font-sans text-steel-gray text-lg font-light max-w-2xl mx-auto mb-12">
              Send us your product requirements — specs, quantity, reference photos, or tech packs. Our team in Sialkot will respond within 24 hours with a detailed manufacturing assessment and factory-direct pricing.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
              <Link to="/quote" className="btn-industrial px-12 py-5 w-full sm:w-auto text-base">
                <span>REQUEST A FACTORY QUOTE</span>
              </Link>
              <Link to="/contact" className="btn-outline px-12 py-5 w-full sm:w-auto text-base">
                CONTACT US DIRECTLY
              </Link>
            </div>
            <div className="mt-10 flex items-center justify-center gap-3 text-white/30">
              <MapPin size={13} />
              <span className="font-mono text-[10px] uppercase tracking-widest">MHA Industry · Sialkot, Pakistan · Supplying U.S. Market Since 1990s</span>
            </div>
          </SlideIn>
        </div>
      </section>

    </div>
  );
};
// ─────────────────────────────────────────────────────────────────────────────

// ─── MILITARY GEAR MANUFACTURER LANDING PAGE ──────────────────────────────────
