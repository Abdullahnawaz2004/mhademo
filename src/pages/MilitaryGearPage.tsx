import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Shield, CheckCircle2, Factory, Crosshair, Award, FileCheck,
  ChevronRight, ArrowRight, Layers, Cpu, ShieldCheck, Box,
  Zap, Globe, HelpCircle, HardHat, Radio, Compass
} from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { SlideIn, RelatedGearHub } from '../components/ui';

export const MilitaryGearPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useSEO({
    title: 'Military Gear Manufacturer | Defense Textiles | MHA Industry',
    description: 'Expert military gear manufacturer. Our defense equipment textile manufacturing services deliver mil-spec reliability for large-scale military contracts.',
    keywords: 'military gear manufacturer, military equipment manufacturer, defense equipment textile manufacturing',
    canonical: 'https://www.mhaindustry.com/military-gear-manufacturer',
    ogImage: '/military-vest.webp',

    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Military Gear & Defense Equipment Manufacturing",
        "serviceType": "Contract Military & Defense Equipment Manufacturing",
        "image": "https://www.mhaindustry.com/military-vest.webp",
        "provider": {
          "@type": "Organization",
          "name": "MHA Industry",
          "url": "https://www.mhaindustry.com"
        },
        "areaServed": ["Worldwide", "USA"],
        "description": "MIL-SPEC tactical gear, body armor, field equipment, and load-bearing manufacturing for military and defense contractors.",
        "url": "https://www.mhaindustry.com/military-gear"
      },
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Military Gear Manufacturer & Defense Tactical Equipment Supplier USA | MHA Industry",
        "url": "https://www.mhaindustry.com/military-gear",
        "image": "https://www.mhaindustry.com/military-vest.webp",
        "primaryImageOfPage": {
          "@type": "ImageObject",
          "url": "https://www.mhaindustry.com/military-vest.webp",
          "caption": "Military Gear & Defense Tactical Equipment Manufacturing"
        }
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mhaindustry.com" },
          { "@type": "ListItem", "position": 2, "name": "Military Gear", "item": "https://www.mhaindustry.com/military-gear" }
        ]
      }
    ],
  });

  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const productCategories = [
    {
      title: 'Plate Carriers & Modular Vests',
      badge: 'MIL-STD-810H',
      desc: 'Combat-tested quick-release plate carriers, low-profile tactical rigs, and integrated load-bearing vest architectures equipped with laser-cut MOLLE systems.',
      specs: '500D/1000D CORDURA® · NIR Coated · Cummerbund ROC Buckles',
      link: '/plate-carrier-manufacturer',
      linkText: 'Explore Plate Carriers',
      img: '/hero-1.webp'
    },
    {
      title: 'Combat Uniforms & Protective Apparel',
      badge: 'Berry / DEF-STAN Ready',
      desc: 'Flame-resistant (FR) combat shirts, ACU/BDU tactical field trousers, reinforced articulation knee pads, and NIR signature reduction camouflage uniforms.',
      specs: 'NYCO 50/50 Ripstop · Teflon™ DWR · MultiCam® Patterns',
      link: '/military-apparel',
      linkText: 'Uniform OEM Specs',
      img: '/military-uniform.webp'
    },
    {
      title: 'Field Packs & 72-Hour Assault Rucksacks',
      badge: 'Heavy Load Certified',
      desc: 'Mission-critical assault packs, 3-day sustainment rucksacks, and CASEVAC extraction bags with internal aluminum frame support and sealed hydration routing.',
      specs: '1000D Ballistic Nylon · Mil-Spec Webbing · YKK® Reverse Sliders',
      link: '/military-backpacks-assault-packs',
      linkText: 'Assault Pack Lineup',
      img: '/backpack.webp'
    },
    {
      title: 'Military Pouches & Load Carriage Soft Goods',
      badge: 'NATO Stock Grade',
      desc: 'As a military pouch manufacturer and military soft goods manufacturer, we engineer rapid-deployment IFAKs, multi-caliber magazine shingles, radio carriers, and military MOLLE pouch manufacturer systems with reinforced drainage grommets.',
      specs: 'Laser-Cut Hypalon · Military Nylon Gear Manufacturer Standards · Mil-Spec VT-295E Stitching',
      link: '/ifak-medical-pouches',
      linkText: 'Trauma & MOLLE Pouches',
      img: '/c-55.webp'
    }
  ];

  const complianceStandards = [
    {
      title: 'CORDURA® TrueLock™ & 500D/1000D',
      desc: 'Ultra-durable, abrasion-resistant fabric with zero color-bleed and water-repellent DWR finishes tailored to desert, woodland, and arctic environments.',
      icon: <Layers className="w-6 h-6 text-amber-fire" />
    },
    {
      title: 'NIR Signature Management',
      desc: 'Near-Infrared (NIR) spectral reflectance technology preventing spectral detection under Night Vision Devices (NVDs) across 700–1200nm wavelengths.',
      icon: <Crosshair className="w-6 h-6 text-amber-fire" />
    },
    {
      title: 'Mil-Spec VT-295E Bonded Stitching',
      desc: 'Heavyweight bonded nylon thread with 8-10 stitches per inch (SPI) and computerized multi-pass bar-tacking on all structural stress vectors.',
      icon: <Zap className="w-6 h-6 text-amber-fire" />
    },
    {
      title: 'MIL-SPEC Quality & Environmental Rigor',
      desc: 'Rigid quality assurance protocols validating salt spray resistance, tensile pull strength, environmental shock, and extreme thermal tolerance.',
      icon: <ShieldCheck className="w-6 h-6 text-amber-fire" />
    }
  ];

  const processSteps = [
    {
      step: '01',
      title: 'Defense RFP Analysis & Tech Pack Review',
      desc: 'Our defense engineering team dissects government solicitations, technical drawings, dimensional tolerances, and mandatory MIL-SPEC / STANAG clauses.'
    },
    {
      step: '02',
      title: 'Material Sourcing & Certified NIR Fabrics',
      desc: 'Direct mill procurement of Berry-compliant or international export-grade Cordura®, Kevlar®, Mil-Spec webbing, YKK zippers, and ITW Nexus hardware.'
    },
    {
      step: '03',
      title: 'Rapid Prototyping & Live Ballistic Testing',
      desc: 'Pre-production sample manufacture within 7–14 days, followed by internal lab tensile testing, mock-up fittings, and third-party ballistic range verification.'
    },
    {
      step: '04',
      title: 'Automated Cutting & Precision Mass Production',
      desc: 'CNC ultrasonic cutting tables, automated pattern stitchers, and cellular assembly lines delivering repeatable millimetric accuracy across 50,000+ monthly units.'
    },
    {
      step: '05',
      title: 'Final QC Inspection, Mil-Standard Packaging & Export',
      desc: '100% individual piece QA check, lot traceability indexing, barcoded defense labeling, and air/sea freight logistics directly to USA and allied bases.'
    }
  ];

  const specsTableData = [
    { feature: 'Core Construction Fabrics', spec: 'Mil-Spec 500D / 1000D CORDURA®, NYCO 50/50 Ripstop, 330D Light Fabric, Hypalon' },
    { feature: 'Optical Defense Properties', spec: 'Near-Infrared (NIR) Reflectance Compliant, Anti-UV Treatment, Low-Sheen Matte Hardware' },
    { feature: 'Hardware & Fasteners', spec: 'ITW Nexus®, Duraflex® Military Buckles, YKK® Tactical Zippers, 2M ROC Hardware' },
    { feature: 'Stitching & Reinforcement', spec: 'Mil-Spec VT-295E Bonded Nylon, Computerized Bar-Tacking (8-10 SPI), Box-X Stitching' },
    { feature: 'Armor Plate Compatibility', spec: 'Standard SAPI / ESAPI Cut (8x10, 10x12, 11x14), Swimmers Cut, Side Plate 6x6 & 6x8' },
    { feature: 'Production Capacity', spec: '50,000+ Units / Month across 3 Integrated Direct-Factory Facilities' },
    { feature: 'Minimum Order Quantity (MOQ)', spec: 'Flexible Pilot Batches from 50 Units; Full Container Scalability for Contracts' },
    { feature: 'Export Compliance & Logistical Scope', spec: 'USA Defense Distributors, DLA / MOD Contractors, Global NATO & Allied Procurement' }
  ];

  const faqs = [
    {
      q: 'Can MHA Industry manufacture to exact U.S. MIL-SPEC and NATO specifications?',
      a: 'Yes. We strictly adhere to MIL-SPEC standards including MIL-STD-810H environmental engineering, MIL-DTL-44436 camouflage requirements, and Berry Amendment or international defense procurement standards. We provide material mill test reports (MTRs) and Certificate of Conformance (CoC) documentation with every batch.'
    },
    {
      q: 'What camouflage patterns are available for defense and armed forces contracts?',
      a: 'We produce in licensed MultiCam®, Woodland M81, Desert MARPAT, MultiCam Black, Ranger Green, Coyote Brown 498, Tactical Black, and custom national digital or pixelated camouflage patterns with specialized dye formulations that maintain NIR signature compliance.'
    },
    {
      q: 'How does your direct factory model compare to US-based defense trading companies?',
      a: 'Unlike trading brokers, MHA Industry operates direct manufacturing facilities in Sialkot, Pakistan with dedicated liaison offices for US and European clients. You eliminate third-party markup, gain real-time factory floor oversight, and secure transparent lead times for bulk production.'
    },
    {
      q: 'What is your rapid prototyping turnaround time for military gear tenders?',
      a: 'Depending on material availability, our dedicated R&D lab produces functional prototypes and physical master samples within 7 to 14 business days, allowing procurement officers and defense contractors to validate field ergonomics prior to full mass run approval.'
    },
    {
      q: 'Do you offer private label and OEM services for commercial defense brands?',
      a: 'Yes. Our private label program allows tactical gear brands, defense equipment suppliers, and law enforcement distributors to deploy custom rubber patches, woven labels, laser-engraved hardware, and retail packaging under strict non-disclosure agreements (NDAs).'
    },
    {
      q: 'Are you an OEM ODM military gear manufacturer for sewn products and load carriage?',
      a: 'Yes. Operating as a premier defense gear manufacturer and OEM ODM military gear manufacturer, we act as a dedicated military sewn products manufacturer, military load carriage manufacturer, and military textile equipment manufacturer. We supply military gear for distributors and government procurement contracts worldwide.'
    }
  ];

  return (
    <div className="bg-forge-black min-h-screen pt-20">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 z-0">
          <img
            src="/military-uniform.webp"
            className="w-full h-full object-cover opacity-20 grayscale scale-105 animate-pulse-slow"
            alt="Contract Military Gear Manufacturer & Defense Tactical Equipment Supplier"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-forge-black via-forge-black/60 to-forge-black" />
          <div className="absolute inset-0 bg-[radial-gradient(#ff6a0008_1px,transparent_1px)] [background-size:24px_24px]" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center pt-8 pb-16">
          <SlideIn from="bottom">
            <h1 className="text-4xl sm:text-6xl md:text-8xl font-display leading-[0.92] mb-8 uppercase tracking-tighter max-w-6xl mx-auto">
              CONTRACT MILITARY GEAR MANUFACTURER &amp; <span className="text-amber-fire drop-shadow-[0_0_40px_rgba(255,106,0,0.4)]">DEFENSE EQUIPMENT SUPPLIER.</span>
            </h1>

            <p className="font-sans text-white-pure text-sm md:text-lg tracking-wide max-w-4xl mx-auto leading-relaxed mb-10">
              Direct-factory military gear manufacturer delivering MIL-SPEC combat uniforms, ballistic plate carriers, assault packs, and tactical load-bearing systems for defense contractors, governments, and USA distributors. Learn more about our <Link to="/blog/military-uniforms-oem-tactical-gear" className="text-amber-fire hover:underline font-medium">military uniforms OEM capabilities</Link> and our <Link to="/blog/tactical-molle-pouches-manufacturing-guide" className="text-amber-fire hover:underline font-medium">tactical MOLLE pouches manufacturing guide</Link>.
            </p>

            <div className="flex flex-wrap justify-center gap-3 md:gap-6 mb-12 font-mono text-xs md:text-sm text-amber-fire/90 tracking-widest uppercase">
              <Link to="/plate-carrier-manufacturer" className="hover:text-white transition-colors">PLATE CARRIER MANUFACTURER</Link>
              <span className="text-white/20">|</span>
              <Link to="/tactical-gear-manufacturer-usa" className="hover:text-white transition-colors">MILITARY GEAR WHOLESALE USA</Link>
              <span className="text-white/20">|</span>
              <Link to="/bulk-tactical-gear-orders" className="hover:text-white transition-colors">BULK DEFENSE SUPPLIER</Link>
              <span className="text-white/20">|</span>
              <Link to="/oem" className="hover:text-white transition-colors">MILITARY OEM PARTNER</Link>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
              <Link to="/quote" className="btn-industrial px-10 py-5 w-full sm:w-auto text-sm">
                <span>REQUEST DEFENSE CONTRACT QUOTE</span>
              </Link>
              <Link to="/capabilities" className="btn-outline px-10 py-5 w-full sm:w-auto text-sm">
                EXPLORE FACTORY CAPABILITIES
              </Link>
            </div>

            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto text-left">
              {[
                { title: '30+ YEARS', subtitle: 'Defense Industrial Legacy' },
                { title: '50,000+ UNITS', subtitle: 'Monthly Factory Output' },
                { title: 'MIL-STD-810H', subtitle: 'Tested & Documented' },
                { title: 'ZERO BROKER MARKUP', subtitle: 'Direct Sialkot Hub Pricing' }
              ].map((metric, i) => (
                <div key={i} className="p-4 border border-white/5 bg-forge-black/80 backdrop-blur-sm">
                  <div className="font-display text-2xl text-amber-fire">{metric.title}</div>
                  <div className="font-mono text-[9px] text-white/40 uppercase tracking-widest mt-1">{metric.subtitle}</div>
                </div>
              ))}
            </div>
          </SlideIn>
        </div>
      </section>

      {/* 2. MIL-SPEC MANUFACTURING STANDARDS & CAPABILITIES */}
      <section className="py-28 relative border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <SlideIn from="bottom">
            <div className="text-center mb-16">
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-amber-fire mb-3 block">
                COMBAT-PROVEN RIGOR
              </span>
              <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tight text-white-pure mb-6">
                MIL-SPEC MANUFACTURING STANDARDS &amp; <span className="text-amber-fire">CAPABILITIES.</span>
              </h2>
              <p className="font-sans text-steel-gray text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
                Modern defense forces and law enforcement special units operate in uncompromising theaters. We engineer tactical equipment with precise structural geometry, NIR camouflage suppression, and certified ballistic-carrier endurance. For more details on selecting the right equipment, consult our <Link to="/blog/essential-tactical-gear-buyers-guide" className="text-amber-fire hover:underline font-medium">essential tactical gear buyer's guide</Link>.
              </p>
            </div>
          </SlideIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {complianceStandards.map((item, idx) => (
              <SlideIn key={idx} from="bottom" delay={idx * 0.1}>
                <div className="p-8 border border-white/5 bg-steel-dark/20 hover:border-amber-fire/30 transition-all duration-300 h-full flex flex-col justify-between group">
                  <div>
                    <div className="p-3 bg-forge-black border border-white/10 w-fit mb-6 group-hover:border-amber-fire/40 transition-colors">
                      {item.icon}
                    </div>
                    <h3 className="font-display text-xl uppercase tracking-tight text-white-pure mb-3">
                      {item.title}
                    </h3>
                    <p className="font-mono text-[11px] text-steel-gray uppercase tracking-wider leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <div className="mt-8 pt-4 border-t border-white/5 flex items-center gap-2 text-amber-fire font-mono text-[10px] tracking-widest">
                    <span>AUDITED SPECIFICATION</span>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                </div>
              </SlideIn>
            ))}
          </div>
        </div>
      </section>

      {/* 3. DEFENSE PROCUREMENT & CUSTOM BULK ORDER SOLUTIONS */}
      <section className="py-28 bg-steel-dark/10 border-b border-white/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <SlideIn from="left">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.3em] text-amber-fire mb-3 block">
                  B2B PROCUREMENT ARCHITECTURE
                </span>
                <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tight text-white-pure mb-6">
                  DEFENSE PROCUREMENT &amp; <span className="text-amber-fire">CUSTOM BULK ORDER SOLUTIONS.</span>
                </h2>
                <p className="font-sans text-steel-gray text-base leading-relaxed mb-6">
                  Government contractors and international defense agencies cannot afford supply disruptions, unauthorized sub-contracting, or fabric substitutions. MHA Industry serves as your dedicated prime-tier manufacturing partner with complete production traceability.
                </p>
                <div className="space-y-4 mb-8">
                  {[
                    'Direct Defense RFP Tender Participation & Tech Spec Compliance',
                    'Flexible Scaled Procurement (Pilot Batches of 50 Pcs to 100,000 Pcs Multi-Year Orders)',
                    'Integrated Rapid Prototyping Laboratory with 7–14 Day Dispatch',
                    'Encrypted IP & NDA Protection for Proprietary Soldier Systems',
                    'Full Technical Export Dossiers, Certificates of Origin, and Customs Clearance Support'
                  ].map((bullet, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-amber-fire rounded-full mt-2 flex-shrink-0" />
                      <span className="font-mono text-xs text-white/80 uppercase tracking-wider leading-relaxed">
                        {bullet}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-4">
                  <Link to="/bulk-tactical-gear-orders" className="btn-industrial px-8 py-3 text-xs">
                    <span>EXPLORE BULK CONTRACT TERMS</span>
                  </Link>
                  <Link to="/law-enforcement-gear-manufacturer" className="btn-outline px-8 py-3 text-xs">
                    LAW ENFORCEMENT SYSTEMS
                  </Link>
                </div>
              </div>
            </SlideIn>

            <SlideIn from="right" delay={0.2}>
              <div className="relative border border-amber-fire/20 bg-forge-black p-8 md:p-12 overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 p-6 opacity-10 pointer-events-none">
                  <Factory size={160} />
                </div>
                <h3 className="text-2xl md:text-3xl font-display text-white-pure mb-6 uppercase tracking-tight">
                  THE DIRECT FACTORY <span className="text-amber-fire">ADVANTAGE</span>
                </h3>
                <p className="font-mono text-xs text-steel-gray leading-relaxed uppercase tracking-wider mb-8">
                  Most military gear catalog companies in North America and Europe are brokers who outsource to untraceable third-party shops. We own the production lines.
                </p>

                <div className="space-y-4 font-mono text-xs">
                  <div className="flex justify-between items-center py-3 border-b border-white/10">
                    <span className="text-white/60">PRICING DISCIPLINE</span>
                    <span className="text-amber-fire font-bold">25-35% LOWER (DIRECT EX-FACTORY)</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-white/10">
                    <span className="text-white/60">MATERIAL INTEGRITY</span>
                    <span className="text-white-pure font-bold">100% CERTIFIED MIL-SPEC CORDS</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-white/10">
                    <span className="text-white/60">COMMUNICATION</span>
                    <span className="text-white-pure font-bold">DIRECT WITH SENIOR R&amp;D ENGINEERS</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-white/10">
                    <span className="text-white/60">DELIVERY SPEED</span>
                    <span className="text-amber-fire font-bold">ON-SCHEDULE GLOBAL SEA/AIR FREIGHT</span>
                  </div>
                </div>
              </div>
            </SlideIn>
          </div>
        </div>
      </section>

      {/* 4. PRODUCT CATEGORIES */}
      <section className="py-28 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <SlideIn from="bottom">
            <div className="text-center mb-16">
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-amber-fire mb-3 block">
                COMPREHENSIVE DEFENSE ARSENAL
              </span>
              <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tight text-white-pure mb-6">
                DEFENSE PRODUCT CATEGORIES &amp; <span className="text-amber-fire">TACTICAL SYSTEMS.</span>
              </h2>
              <p className="font-sans text-steel-gray text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
                From ballistic plate carriers and laser-cut loadout rigs to NYCO combat uniforms and heavy assault rucksacks, our factory covers every mission-critical soldier category. We also produce specialized systems such as the <Link to="/product/mha-fusion-woodland-digital-combat-carrier" className="text-amber-fire hover:underline font-medium">MHA Fusion Woodland Digital Combat Carrier</Link>.
              </p>
            </div>
          </SlideIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {productCategories.map((prod, i) => (
              <SlideIn key={i} from="bottom" delay={i * 0.08}>
                <div className="border border-white/5 bg-forge-black hover:border-amber-fire/30 transition-all duration-500 overflow-hidden flex flex-col h-full group">
                  <div className="relative aspect-[16/10] overflow-hidden bg-steel-dark/30">
                    <img
                      src={prod.img}
                      alt={prod.title}
                      className="w-full h-full object-cover grayscale opacity-45 group-hover:opacity-75 group-hover:scale-105 transition-all duration-700"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="font-mono text-[9px] uppercase tracking-widest px-2.5 py-1 bg-forge-black/90 border border-amber-fire/40 text-amber-fire font-bold">
                        {prod.badge}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-display text-xl uppercase tracking-tight text-white-pure mb-3 group-hover:text-amber-fire transition-colors">
                        {prod.title}
                      </h3>
                      <p className="font-sans text-steel-gray text-xs leading-relaxed mb-6">
                        {prod.desc}
                      </p>
                      <div className="p-3 bg-white/[0.02] border border-white/5 mb-6">
                        <span className="font-mono text-[10px] text-white/50 uppercase tracking-widest block mb-1">FACTORY SPECS:</span>
                        <span className="font-mono text-xs text-white/80 uppercase font-semibold">{prod.specs}</span>
                      </div>
                    </div>

                    <Link
                      to={prod.link}
                      className="inline-flex items-center gap-2 font-mono text-xs text-amber-fire uppercase tracking-widest hover:text-white transition-colors group-hover:translate-x-1 transition-transform"
                    >
                      <span>{prod.linkText}</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </SlideIn>
            ))}
          </div>
        </div>
      </section>

      {/* 5. STEP-BY-STEP QUALITY ASSURANCE & DEFENSE COMPLIANCE PROCESS */}
      <section className="py-28 bg-steel-dark/20 border-b border-white/5 relative">
        <div className="max-w-7xl mx-auto px-6">
          <SlideIn from="bottom">
            <div className="text-center mb-20">
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-amber-fire mb-3 block">
                FACTORY PROTOCOL
              </span>
              <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tight text-white-pure mb-6">
                5-STEP QUALITY ASSURANCE &amp; <span className="text-amber-fire">MIL-SPEC COMPLIANCE PROCESS.</span>
              </h2>
              <p className="font-sans text-steel-gray text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
                Zero tolerance for field failures. Every military production lot executes under a synchronized 5-tier defense-grade quality pipeline.
              </p>
            </div>
          </SlideIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {processSteps.map((step, idx) => (
              <SlideIn key={idx} from="bottom" delay={idx * 0.1}>
                <div className="p-8 border border-white/5 bg-forge-black/70 hover:border-amber-fire/30 transition-all duration-300 h-full flex flex-col justify-between relative group">
                  <div>
                    <div className="font-display text-4xl text-amber-fire/30 mb-6 group-hover:text-amber-fire transition-colors">
                      {step.step}
                    </div>
                    <h3 className="font-display text-lg uppercase tracking-tight text-white-pure mb-4">
                      {step.title}
                    </h3>
                    <p className="font-mono text-[10px] text-white/50 uppercase tracking-widest leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                  <div className="mt-8 pt-4 border-t border-white/5 flex items-center gap-2 text-amber-fire font-mono text-[9px] tracking-widest">
                    <span>STAGE {step.step} GATE</span>
                  </div>
                </div>
              </SlideIn>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TECHNICAL SPECS & CAPABILITIES TABLE */}
      <section className="py-28 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <SlideIn from="bottom">
            <div className="text-center mb-16">
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-amber-fire mb-3 block">
                TECHNICAL DATA SHEETS
              </span>
              <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tight text-white-pure mb-6">
                DEFENSE MANUFACTURING <span className="text-amber-fire">SPECIFICATIONS &amp; CAPACITIES.</span>
              </h2>
              <p className="font-sans text-steel-gray text-base max-w-2xl mx-auto leading-relaxed">
                Direct metrics verifying manufacturing capacity, ballistic tolerances, and material engineering standards for procurement officers.
              </p>
            </div>
          </SlideIn>

          <div className="border border-white/10 overflow-hidden bg-forge-black">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-steel-dark/50 border-b border-white/10">
                    <th className="p-5 font-mono text-xs uppercase tracking-widest text-amber-fire font-bold w-1/3">
                      PROCUREMENT CRITERIA
                    </th>
                    <th className="p-5 font-mono text-xs uppercase tracking-widest text-white-pure font-bold">
                      MHA INDUSTRY MANUFACTURING CAPABILITY &amp; TOLERANCE
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-mono text-xs">
                  {specsTableData.map((row, i) => (
                    <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                      <td className="p-5 text-white/70 uppercase tracking-wider font-semibold border-r border-white/5">
                        {row.feature}
                      </td>
                      <td className="p-5 text-white-pure uppercase tracking-wider">
                        {row.spec}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 7. GLOBAL DEFENSE SUPPLY CHAIN & SIALKOT FACTORY HUB */}
      <section className="py-28 bg-steel-dark/10 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <SlideIn from="left">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.3em] text-amber-fire mb-3 block">
                  GEOPOLITICAL LOGISTICS EXCELLENCE
                </span>
                <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tight text-white-pure mb-6">
                  GLOBAL DEFENSE SUPPLY CHAIN &amp; <span className="text-amber-fire">DIRECT FACTORY PRODUCTION.</span>
                </h2>
                <p className="font-sans text-steel-gray text-base leading-relaxed mb-6">
                  Operating out of Sialkot, Pakistan — the historic global heartland of leather, surgical, and military tactical equipment fabrication — MHA Industry offers unmatched labor craftsmanship coupled with state-of-the-art CNC automation.
                </p>
                <p className="font-sans text-steel-gray text-base leading-relaxed mb-8">
                  With direct container freight lanes to the Port of Karachi and expedited air connections, we supply defense distributors across the United States, United Kingdom, European Union, and Middle Eastern defense alliances with predictable lead times.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link to="/tactical-gear-exporter" className="btn-industrial px-8 py-3 text-xs">
                    <span>GLOBAL EXPORT DOCUMENTATION</span>
                  </Link>
                  <Link to="/contact" className="btn-outline px-8 py-3 text-xs">
                    CONTACT DEFENSE DESK
                  </Link>
                </div>
              </div>
            </SlideIn>

            <SlideIn from="right" delay={0.2}>
              <div className="p-8 border border-white/10 bg-forge-black space-y-6">
                <div className="flex items-center gap-4 border-b border-white/5 pb-4">
                  <Globe className="w-8 h-8 text-amber-fire" />
                  <div>
                    <h3 className="font-display text-lg text-white-pure uppercase">EXPORT DESTINATIONS</h3>
                    <p className="font-mono text-xs text-steel-gray">USA, CANADA, UK, GERMANY, UAE, SAUDI ARABIA</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 border-b border-white/5 pb-4">
                  <Radio className="w-8 h-8 text-amber-fire" />
                  <div>
                    <h3 className="font-display text-lg text-white-pure uppercase">SECURE COMMUNICATION</h3>
                    <p className="font-mono text-xs text-steel-gray">ENCRYPTED TECH PACK INGESTION &amp; NDA PROTOCOLS</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Box className="w-8 h-8 text-amber-fire" />
                  <div>
                    <h3 className="font-display text-lg text-white-pure uppercase">DEFENSE WAREHOUSE PACKAGING</h3>
                    <p className="font-mono text-xs text-steel-gray">MIL-STD LABELS, BARCODES, PALLETIZED FREIGHT</p>
                  </div>
                </div>
              </div>
            </SlideIn>
          </div>
        </div>
      </section>

      {/* 8. FREQUENTLY ASKED QUESTIONS */}
      <section className="py-28 border-b border-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <SlideIn from="bottom">
            <div className="text-center mb-16">
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-amber-fire mb-3 block">
                PROCUREMENT CLARIFICATIONS
              </span>
              <h2 className="text-4xl md:text-5xl font-display uppercase tracking-tight text-white-pure mb-4">
                FREQUENTLY ASKED <span className="text-amber-fire">QUESTIONS.</span>
              </h2>
              <p className="font-sans text-steel-gray text-base">
                Everything defense contractors, wholesale importers, and brand procurement directors ask about our manufacturing process.
              </p>
            </div>
          </SlideIn>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <SlideIn key={i} from="bottom" delay={i * 0.05}>
                <div className="border border-white/5 bg-steel-dark/10 p-6 md:p-8 hover:border-amber-fire/20 transition-all">
                  <h3 className="font-mono text-sm md:text-base text-white-pure uppercase tracking-wider mb-3 flex items-start gap-3">
                    <span className="text-amber-fire font-bold">Q{i + 1}.</span>
                    <span>{faq.q}</span>
                  </h3>
                  <p className="font-sans text-steel-gray text-sm leading-relaxed pl-7">
                    {faq.a}
                  </p>
                </div>
              </SlideIn>
            ))}
          </div>
        </div>
      </section>

      {/* Cross-Category Gear Hub */}
      <RelatedGearHub currentPath="/military-gear-manufacturer" category="defense" />

      {/* 9. CALL TO ACTION */}
      <section className="py-36 relative overflow-hidden text-center">
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(255,106,0,0.12)_0%,transparent_70%)]" />
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <SlideIn from="bottom">
            <span className="font-mono text-xs uppercase tracking-[0.35em] text-amber-fire mb-6 block font-bold">
              DIRECT FACTORY PRODUCTION INITIATIVE
            </span>
            <h2 className="text-4xl sm:text-6xl md:text-8xl font-display mb-8 uppercase tracking-tighter leading-[0.92] text-white-pure">
              REQUEST A DEFENSE CONTRACT &amp; <span className="text-amber-fire">BULK ORDER QUOTE.</span>
            </h2>
            <p className="font-sans text-lg md:text-2xl text-steel-gray font-light mb-12 uppercase tracking-widest max-w-3xl mx-auto opacity-80">
              Submit your RFPs, technical drawings, or target specifications. Our defense engineering desk will prepare a line-item quotation within 24 hours.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link to="/quote" className="btn-industrial px-12 py-5 w-full sm:w-auto text-sm">
                <span>SUBMIT MILITARY RFQ / TECH PACK</span>
              </Link>
              <Link to="/contact" className="btn-outline px-12 py-5 w-full sm:w-auto text-sm">
                DIRECT DEFENSE DESK INQUIRY
              </Link>
            </div>
            <div className="mt-16 pt-8 border-t border-white/5 font-mono text-xs text-white/30 tracking-widest uppercase">
              Direct Defense Communication Channel: info@mhaindustry.com · Verified Factory Exporter
            </div>
          </SlideIn>
        </div>
      </section>
    </div>
  );
};
