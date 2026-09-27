import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Shield, CheckCircle2, HeartPulse, Crosshair, ArrowRight,
  Layers, ShieldCheck, Box, Zap, Globe, Siren, Activity,
  Briefcase, Stethoscope, Droplets, ChevronRight
} from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { SlideIn } from '../components/ui';

export const EmsParamedicPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useSEO({
    title: 'EMS Medical Bag & Paramedic Gear Manufacturer USA | MHA Industry',
    description: 'EMS medical bag manufacturer & paramedic gear OEM supplier. Custom trauma bag, tactical medical pouch, EMS backpack & bulk first responder equipment USA.',
    keywords: 'EMS medical bag manufacturer, paramedic pouch manufacturer, custom trauma bag supplier, tactical medical pouch manufacturer, MOLLE medical pouch supplier, first responder equipment manufacturer, EMS backpack manufacturer, OEM medical bag factory, first aid kit pouch manufacturer, EMT duty gear manufacturer, bulk trauma pack supplier USA, custom paramedic gear',
    canonical: 'https://www.mhaindustry.com/ems-paramedic-gear',
    ogImage: '/tactical-bag.png',

    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "EMS Medical Bag & Paramedic Gear Manufacturer",
        "serviceType": "EMS & Paramedic Equipment Manufacturing",
        "image": "https://www.mhaindustry.com/tactical-bag.png",
        "provider": {
          "@type": "Organization",
          "name": "MHA Industry",
          "url": "https://www.mhaindustry.com"
        },
        "areaServed": ["Worldwide", "USA"],
        "description": "Direct-factory manufacturer of EMS medical bags, paramedic trauma backpacks, tactical IFAK pouches, and first responder gear for emergency services, government fleets, and defense contractors.",
        "url": "https://www.mhaindustry.com/ems-paramedic-gear"
      },
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "EMS Medical Bag & Paramedic Gear Manufacturer USA | MHA Industry",
        "url": "https://www.mhaindustry.com/ems-paramedic-gear",
        "image": "https://www.mhaindustry.com/tactical-bag.png",
        "primaryImageOfPage": {
          "@type": "ImageObject",
          "url": "https://www.mhaindustry.com/tactical-bag.png",
          "caption": "EMS Medical Bag & Paramedic Gear Manufacturing"
        }
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mhaindustry.com" },
          { "@type": "ListItem", "position": 2, "name": "EMS Paramedic Gear", "item": "https://www.mhaindustry.com/ems-paramedic-gear" }
        ]
      }
    ],
  });

  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const emsCategories = [
    {
      title: 'Paramedic Jump Bags & Trauma Packs',
      badge: 'FIRST-OUT DEPLOYMENT',
      desc: 'Rapid-entry paramedic jump bags with internal modular dividers, color-coded triage organizers, fold-out oxygen tank sleeves, and clear vinyl medication windows.',
      specs: '1000D TPU-Coated Cordura® · Waterproof Base · Oversized Lockable YKK® Sliders',
      link: '/tactical-medical-bags',
      linkText: 'Explore Trauma Bags',
      img: '/ems-trauma-kits.webp'
    },
    {
      title: 'Modular MOLLE IFAKs & Bleeding Control Kits',
      badge: 'RAPID TEAR-AWAY',
      desc: 'Two-piece rip-away Individual First Aid Kits (IFAK) featuring laser-cut medical cross identifiers, one-hand deployment pull cables, and high-tension elastic loops.',
      specs: '500D CORDURA® · Hypalon Shear Slots · Mil-Spec Elastic Webbing',
      link: '/military-gear',
      linkText: 'View Tactical IFAKs',
      img: '/c-55.webp'
    },
    {
      title: 'EMS Flight & Tactical Rescue Backpacks',
      badge: 'AEROMEDICAL / SAR',
      desc: 'High-visibility aeromedical flight rucksacks with ergonomic load-bearing lumbar suspension, integrated hydration channels, and wipe-down biohazard tarpaulin linings.',
      specs: 'Waterproof 840D Ballistic · Ergonomic S-Curve Straps · High-Vis Reflective Piping',
      link: '/military-backpacks-assault-packs',
      linkText: 'Flight Pack Lineup',
      img: '/medical-bagpack.png'
    },
    {
      title: 'Oxygen Cylinder Carriers & Mass Casualty Kits',
      badge: 'MASS CASUALTY (MCI)',
      desc: 'Reinforced D-size and jumbo D-cylinder packs, triage tag pouches, and rolling multi-casualty incident deployment kits with skid-plate bottoms for disaster response teams.',
      specs: 'Impact-Resistant Closed-Cell Foam · Heavy-Duty Hardware · Molle Attachment Grid',
      link: '/bulk-tactical-gear-orders',
      linkText: 'MCI System Specs',
      img: '/military-med-11.webp'
    }
  ];

  const medicalTextileSpecs = [
    {
      title: '1000D/500D CORDURA® & TPU Waterproofing',
      desc: 'High-tenacity nylon with polyurethane back-coating and abrasion resistance exceeding 50,000 double rubs, engineered to repel bloodborne pathogens and chemical disinfectants.',
      icon: <Layers className="w-6 h-6 text-amber-fire" />
    },
    {
      title: 'Bio-Wipe™ Antimicrobial Linings',
      desc: 'Smooth non-porous antimicrobial interior liners designed for bleach and hospital-grade germicide wipe-down without degradation, odor buildup, or mold formation.',
      icon: <Droplets className="w-6 h-6 text-amber-fire" />
    },
    {
      title: 'Reinforced Bar-Tack & Ultrasonic Welding',
      desc: 'Mil-Spec VT-295E bonded nylon thread with computerized multi-point bar-tacking on all carry handles, reinforced seams, and critical load-bearing suspension vectors.',
      icon: <Zap className="w-6 h-6 text-amber-fire" />
    },
    {
      title: 'Reflective Safety & High-Visibility Trim',
      desc: 'ANSI/ISEA 107-compliant retroreflective tape and neon piping ensuring 360-degree roadside nighttime visibility in hostile traffic and emergency scenes.',
      icon: <Siren className="w-6 h-6 text-amber-fire" />
    }
  ];

  const emsProcessSteps = [
    {
      step: '01',
      title: 'Consultation & Medical Protocol Review',
      desc: 'Our technical engineering team analyzes your operational equipment layouts (BLS/ALS protocols, narcotics tracking, airway modules) and CAD blueprints.'
    },
    {
      step: '02',
      title: 'Medical-Grade Material Procurement',
      desc: 'Sourcing certified Berry-compliant or global export-grade Cordura®, non-absorbing closed-cell EVA foam, TPU tarpaulins, and antibacterial fabrics.'
    },
    {
      step: '03',
      title: 'Rapid Prototype Sampling & Field Testing',
      desc: 'Physical master sample delivery in 7–14 days for ergonomic field simulation, paramedic squad evaluation, and vehicle compartment fitting.'
    },
    {
      step: '04',
      title: 'CNC Ultrasonic Precision Production',
      desc: 'Automated pattern cutters, laser-guided stitchers, and clean production lines delivering repeatable millimetric accuracy across large fleet runs.'
    },
    {
      step: '05',
      title: 'Sterility-Ready QA, Barcoding & Global Logistics',
      desc: '100% individual zip, seam-stress, and dimensional inspection followed by lot-coded protective packaging and air/ocean dispatch to global fleet depots.'
    }
  ];

  const emsSpecsTable = [
    { feature: 'Exterior Shell Fabrics', spec: '1000D / 500D CORDURA® Nylon, Heavy-Duty TPU Tarpaulin, Ripstop High-Vis Polyester' },
    { feature: 'Internal Liner & Dividers', spec: 'Bio-Wipe™ Antimicrobial PU Liners, Removable Hook-and-Loop Modular Padded Cells' },
    { feature: 'Biological Fluid Resistance', spec: 'Non-Porous Sealed Bottoms, Bleach-Cleanable, Bloodborne Pathogen Impenetrable' },
    { feature: 'Zippers & Hardware', spec: 'Heavy-Duty YKK® #10/#8 Coil Zippers with Ergonomic Glove-Friendly Pull Loops' },
    { feature: 'Visibility Standards', spec: 'ANSI/ISEA 107 Class 3 Retroreflective Tape, Dayglo Neon Accents, Night Reflective Trim' },
    { feature: 'Monthly Production Output', spec: '45,000+ EMS Bags, Trauma Rucksacks, and IFAK Units Across Direct Factory Lines' },
    { feature: 'Minimum Order Quantity (MOQ)', spec: 'From 50 Units for Pilot Municipal Trials; Full Multi-Fleet Scaling for Government Tenders' },
    { feature: 'Compliance & Export Reach', spec: 'USA Fire/Rescue Departments, NATO Combat Medic Battalions, European EMS Fleets' }
  ];

  const faqs = [
    {
      q: 'Can MHA Industry customize EMS bags to our department’s specific BLS/ALS protocol?',
      a: 'Yes. We engineer bespoke interior layouts tailored to your exact equipment loadouts, including dedicated padded channels for manual defibrillators, portable ventilators, oxygen cylinders, intubation trays, and color-coded pediatric triage pouches.'
    },
    {
      q: 'Are your paramedic bags and trauma kits bleach and biohazard cleanable?',
      a: 'Absolutely. We utilize fluid-impermeable TPU tarpaulins and Bio-Wipe™ antimicrobial inner liners that withstand harsh hospital-grade germicidal cleaners and 10% bleach solutions without peeling, cracking, or degrading seam integrity.'
    },
    {
      q: 'Do you offer private label and OEM branding for medical equipment distributors?',
      a: 'Yes. We manufacture full private-label product lines under client brands, including custom molded PVC badges, high-density embroidery, laser-cut reflective department patches, and retail barcoded packaging under strict NDAs.'
    },
    {
      q: 'What is your turnaround time for custom EMS medical bag prototypes?',
      a: 'Our rapid prototyping facility produces fully operational pre-production samples within 7 to 14 business days, allowing field crews and medical directors to validate gear ergonomics before committing to bulk manufacturing.'
    },
    {
      q: 'Can you manufacture both civilian paramedic bags and military tactical combat casualty care (TCCC) IFAKs?',
      a: 'Yes. We operate dual-capability manufacturing, producing civilian neon/reflective ambulance jump bags as well as low-profile NIR-compliant multicam and coyote brown TCCC trauma kits for military combat medics.'
    }
  ];

  return (
    <div className="bg-forge-black min-h-screen pt-20">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 z-0">
          <img
            src="/ems-trauma-kits.webp"
            className="w-full h-full object-cover opacity-20 grayscale scale-105 animate-pulse-slow"
            alt="EMS Medical Bag Manufacturer & Paramedic Gear OEM Supplier"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-forge-black via-forge-black/60 to-forge-black" />
          <div className="absolute inset-0 bg-[radial-gradient(#ff6a0008_1px,transparent_1px)] [background-size:24px_24px]" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center pt-8 pb-16">
          <SlideIn from="bottom">
            <h1 className="text-4xl sm:text-6xl md:text-8xl font-display leading-[0.92] mb-8 uppercase tracking-tighter max-w-6xl mx-auto">
              EMS MEDICAL BAG MANUFACTURER &amp; <span className="text-amber-fire drop-shadow-[0_0_40px_rgba(255,106,0,0.4)]">PARAMEDIC GEAR OEM SUPPLIER.</span>
            </h1>

            <p className="font-mono text-white-pure font-bold text-sm md:text-lg tracking-widest uppercase max-w-4xl mx-auto leading-relaxed mb-10">
              DIRECT FACTORY MANUFACTURER OF EMS MEDICAL BAGS, PARAMEDIC TRAUMA BACKPACKS, MODULAR IFAK POUCHES &amp; TACTICAL FIRST AID GEAR FOR AMBULANCE FLEETS, EMERGENCY SERVICES &amp; DEFENSE CONTRACTORS WORLDWIDE.
            </p>

            <div className="flex flex-wrap justify-center gap-3 md:gap-6 mb-12 font-mono text-xs md:text-sm text-amber-fire/90 tracking-widest uppercase">
              <Link to="/tactical-medical-bags" className="hover:text-white transition-colors">TACTICAL MEDICAL BAGS</Link>
              <span className="text-white/20">|</span>
              <Link to="/oem" className="hover:text-white transition-colors">OEM MEDICAL BAG FACTORY</Link>
              <span className="text-white/20">|</span>
              <Link to="/military-gear" className="hover:text-white transition-colors">TCCC TRAUMA POUCHES</Link>
              <span className="text-white/20">|</span>
              <Link to="/bulk-tactical-gear-orders" className="hover:text-white transition-colors">BULK EMS ORDERS</Link>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
              <Link to="/quote" className="btn-industrial px-10 py-5 w-full sm:w-auto text-sm">
                <span>REQUEST EMS BULK QUOTE</span>
              </Link>
              <Link to="/contact" className="btn-outline px-10 py-5 w-full sm:w-auto text-sm">
                DISCUSS CUSTOM PARAMEDIC PROJECT
              </Link>
            </div>

            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto text-left">
              {[
                { title: '45,000+ UNITS', subtitle: 'Monthly EMS Production' },
                { title: '100% FLUID RESISTANT', subtitle: 'Bio-Wipe™ Antimicrobial' },
                { title: '7-14 DAYS', subtitle: 'Rapid Prototype Sampling' },
                { title: 'DIRECT FACTORY', subtitle: 'Zero Broker Margin Markup' }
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

      {/* 2. FACTORY-DIRECT EMS MEDICAL BAGS & PARAMEDIC EQUIPMENT */}
      <section className="py-28 relative border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <SlideIn from="bottom">
            <div className="text-center mb-16">
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-amber-fire mb-3 block">
                ENGINEERED FOR LIFE-SAVING SECONDS
              </span>
              <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tight text-white-pure mb-6">
                FACTORY-DIRECT EMS MEDICAL BAGS &amp; <span className="text-amber-fire">PARAMEDIC EQUIPMENT.</span>
              </h2>
              <p className="font-sans text-steel-gray text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
                Emergency medical professionals face extreme operational conditions where gear failure is not an option. We build paramedic bags with intuitive rapid-access layouts, reinforced load bearing, and impervious materials that keep critical supplies organized and clean.
              </p>
            </div>
          </SlideIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {medicalTextileSpecs.map((item, idx) => (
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
                    <span>PARAMEDIC GRADE</span>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                </div>
              </SlideIn>
            ))}
          </div>
        </div>
      </section>

      {/* 3. MODULAR MOLLE MEDICAL POUCHES, IFAKS & TRAUMA PACKS */}
      <section className="py-28 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <SlideIn from="bottom">
            <div className="text-center mb-16">
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-amber-fire mb-3 block">
                FIRST RESPONDER CORE LINEUP
              </span>
              <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tight text-white-pure mb-6">
                MODULAR MOLLE MEDICAL POUCHES, <span className="text-amber-fire">IFAKS &amp; TRAUMA PACKS.</span>
              </h2>
              <p className="font-sans text-steel-gray text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
                From municipal ambulance jump bags to rapid tear-away tactical IFAKs, our manufacturing plant produces purpose-engineered emergency medical platforms.
              </p>
            </div>
          </SlideIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {emsCategories.map((prod, i) => (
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

      {/* 4. MEDICAL TEXTILE STANDARDS & TECHNICAL SPECS TABLE */}
      <section className="py-28 bg-steel-dark/10 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <SlideIn from="bottom">
            <div className="text-center mb-16">
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-amber-fire mb-3 block">
                RIGID FLEET CRITERIA
              </span>
              <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tight text-white-pure mb-6">
                MEDICAL TEXTILE STANDARDS &amp; <span className="text-amber-fire">TECHNICAL SPECIFICATIONS.</span>
              </h2>
              <p className="font-sans text-steel-gray text-base max-w-2xl mx-auto leading-relaxed">
                Full technical disclosure of high-tenacity fabrics, fluid-barrier treatments, and factory testing metrics for emergency procurement directors.
              </p>
            </div>
          </SlideIn>

          <div className="border border-white/10 overflow-hidden bg-forge-black">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-steel-dark/50 border-b border-white/10">
                    <th className="p-5 font-mono text-xs uppercase tracking-widest text-amber-fire font-bold w-1/3">
                      SPECIFICATION PARAMETER
                    </th>
                    <th className="p-5 font-mono text-xs uppercase tracking-widest text-white-pure font-bold">
                      MHA INDUSTRY MEDICAL MANUFACTURING CAPABILITY
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-mono text-xs">
                  {emsSpecsTable.map((row, i) => (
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

      {/* 5. 5-STEP OEM & PRIVATE LABEL PRODUCTION PROCESS */}
      <section className="py-28 bg-steel-dark/20 border-b border-white/5 relative">
        <div className="max-w-7xl mx-auto px-6">
          <SlideIn from="bottom">
            <div className="text-center mb-20">
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-amber-fire mb-3 block">
                PRECISION WORKFLOW
              </span>
              <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tight text-white-pure mb-6">
                5-STEP OEM &amp; PRIVATE LABEL PRODUCTION <span className="text-amber-fire">FOR FIRST RESPONDERS.</span>
              </h2>
              <p className="font-sans text-steel-gray text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
                From initial technical concept to sealed emergency container freight, our 5-gate pipeline delivers on-time, to-spec gear.
              </p>
            </div>
          </SlideIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {emsProcessSteps.map((step, idx) => (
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
                    <span>STAGE {step.step} DISPATCH</span>
                  </div>
                </div>
              </SlideIn>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BUILT FOR HIGH-STRESS EMERGENCY OPERATIONS */}
      <section className="py-28 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <SlideIn from="left">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.3em] text-amber-fire mb-3 block">
                  FIELD-TESTED RESILIENCE
                </span>
                <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tight text-white-pure mb-6">
                  BUILT FOR HIGH-STRESS EMERGENCY &amp; <span className="text-amber-fire">FIRST RESPONDER OPERATIONS.</span>
                </h2>
                <p className="font-sans text-steel-gray text-base leading-relaxed mb-6">
                  When seconds separate life and death, medics require instant tactile feedback and intuitive tool presentation. We reinforce high-stress seams with 8-10 stitches per inch and engineer color-contrasting pull tags for low-light rescue environments.
                </p>
                <div className="space-y-4 mb-8">
                  {[
                    'Full OEM Customization for Municipal Ambulances & Fire Departments',
                    'Direct Ex-Factory Pricing (25-35% Lower than Intermediaries)',
                    'Rapid 7-14 Day Prototyping Laboratory with Dedicated Pattern Makers',
                    'Zero-Tolerance Seam Sealing for Infection Control & Clean Protocols',
                    'Multi-Continent Export Logistics with Complete Air/Sea Freight Clearances'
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
                  <Link to="/oem" className="btn-industrial px-8 py-3 text-xs">
                    <span>OEM PRODUCTION CAPABILITIES</span>
                  </Link>
                  <Link to="/military-gear" className="btn-outline px-8 py-3 text-xs">
                    MILITARY TACTICAL GEAR
                  </Link>
                </div>
              </div>
            </SlideIn>

            <SlideIn from="right" delay={0.2}>
              <div className="p-8 border border-white/10 bg-forge-black space-y-6">
                <div className="flex items-center gap-4 border-b border-white/5 pb-4">
                  <Stethoscope className="w-8 h-8 text-amber-fire" />
                  <div>
                    <h3 className="font-display text-lg text-white-pure uppercase">CLINICAL ACCURACY</h3>
                    <p className="font-mono text-xs text-steel-gray">ORGANIZATIONAL CELLS DESIGNED FOR RAPID TRIAGE &amp; BLS/ALS ACCESS</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 border-b border-white/5 pb-4">
                  <Droplets className="w-8 h-8 text-amber-fire" />
                  <div>
                    <h3 className="font-display text-lg text-white-pure uppercase">FLUID &amp; BLOOD DECONTAMINATION</h3>
                    <p className="font-mono text-xs text-steel-gray">SEALED BIOHAZARD TARPAULIN BASES AND NON-POROUS INTERNAL COATINGS</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Briefcase className="w-8 h-8 text-amber-fire" />
                  <div>
                    <h3 className="font-display text-lg text-white-pure uppercase">GOVERNMENT FLEET COMPLIANCE</h3>
                    <p className="font-mono text-xs text-steel-gray">LOT TRACEABILITY, COCs, AND SECURE OEM CONTRACT SUPPORT</p>
                  </div>
                </div>
              </div>
            </SlideIn>
          </div>
        </div>
      </section>

      {/* 7. FREQUENTLY ASKED QUESTIONS */}
      <section className="py-28 border-b border-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <SlideIn from="bottom">
            <div className="text-center mb-16">
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-amber-fire mb-3 block">
                PROCUREMENT FAQs
              </span>
              <h2 className="text-4xl md:text-5xl font-display uppercase tracking-tight text-white-pure mb-4">
                FREQUENTLY ASKED <span className="text-amber-fire">QUESTIONS.</span>
              </h2>
              <p className="font-sans text-steel-gray text-base">
                Common inquiries from municipal procurement officers, ambulance fleet operators, and private label medical equipment brands.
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

      {/* 8. CALL TO ACTION */}
      <section className="py-36 relative overflow-hidden text-center">
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(255,106,0,0.12)_0%,transparent_70%)]" />
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <SlideIn from="bottom">
            <span className="font-mono text-xs uppercase tracking-[0.35em] text-amber-fire mb-6 block font-bold">
              DIRECT FACTORY EMERGENCY LINE
            </span>
            <h2 className="text-4xl sm:text-6xl md:text-8xl font-display mb-8 uppercase tracking-tighter leading-[0.92] text-white-pure">
              REQUEST A BULK EMS <span className="text-amber-fire">MANUFACTURING QUOTE.</span>
            </h2>
            <p className="font-sans text-lg md:text-2xl text-steel-gray font-light mb-12 uppercase tracking-widest max-w-3xl mx-auto opacity-80">
              Submit your medical bag tech packs, tender specifications, or custom prototype requirements. Our medical engineering team replies within 24 hours.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link to="/quote" className="btn-industrial px-12 py-5 w-full sm:w-auto text-sm">
                <span>SUBMIT EMS RFQ / TECH PACK</span>
              </Link>
              <Link to="/contact" className="btn-outline px-12 py-5 w-full sm:w-auto text-sm">
                CONTACT MEDICAL CONTRACT DESK
              </Link>
            </div>
            <div className="mt-16 pt-8 border-t border-white/5 font-mono text-xs text-white/30 tracking-widest uppercase">
              Direct Inquiries: info@mhaindustry.com · OEM EMS &amp; Paramedic Equipment Manufacturing
            </div>
          </SlideIn>
        </div>
      </section>
    </div>
  );
};
