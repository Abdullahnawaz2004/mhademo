import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Zap, Target, CheckCircle2, ChevronRight, Layers, Crosshair } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { SlideIn, RelatedGearHub, GloveKeywordsDirectory } from '../components/ui';
import {
  tacticalGlovesKeywords,
  tacticalGlovesWholesaleKeywords,
  tacticalGlovesFeaturesKeywords,
  tacticalGlovesIndustryKeywords,
  tacticalGlovesInternationalKeywords,
  tacticalGlovesProcurementKeywords
} from '../seo/keywordGroups';
import { LeadCaptureModal } from '../components/LeadCaptureModal';

export const TacticalGlovesPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [showModal, setShowModal] = useState(false);
  const handleModalSubmit = (_data: { name: string; email: string }) => {
    setShowModal(false);
  };

  useSEO({
    title: 'Tactical Gloves Manufacturer | OEM, Wholesale & B2B Supply | MHA Industry',
    description: 'Premier tactical gloves manufacturer offering OEM, private-label, and bulk production for tactical units, law enforcement, and special-operations forces worldwide. Factory direct from Sialkot, Pakistan.',
    keywords: [
      ...tacticalGlovesKeywords,
      ...tacticalGlovesWholesaleKeywords,
      ...tacticalGlovesFeaturesKeywords,
      ...tacticalGlovesIndustryKeywords,
      ...tacticalGlovesInternationalKeywords,
      ...tacticalGlovesProcurementKeywords
    ].join(', '),
    canonical: 'https://www.mhaindustry.com/tactical-gloves-manufacturer',
    ogImage: '/c-555.webp',
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Tactical Gloves Manufacturer | Custom Tactical Handwear Supplier | MHA Industry",
        "description": "MHA Industry provides factory-direct tactical gloves manufacturing, including cut-resistant duty handwear, hard knuckle combat gloves, breathable shooting gloves, and OEM private-label production.",
        "provider": {
          "@type": "Organization",
          "name": "MHA Industry Tactical Gear Manufacturer",
          "url": "https://www.mhaindustry.com"
        },
        "areaServed": "Worldwide",
        "url": "https://www.mhaindustry.com/tactical-gloves-manufacturer"
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mhaindustry.com" },
          { "@type": "ListItem", "position": 2, "name": "Tactical Gloves", "item": "https://www.mhaindustry.com/tactical-gloves-manufacturer" }
        ]
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Can you produce tactical gloves to custom specs?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. Provide tech packs, physical samples, or detailed design drawings and we will produce exact custom specifications, fit profiles, and material configurations."
            }
          },
          {
            "@type": "Question",
            "name": "What materials are available for tactical gloves?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We offer Kevlar-woven fabrics, Nomex flame-retardant textiles, EN388 cut-resistant synthetic linings, goatskin/cowhide leather, Clarino synthetic suede, and TPR impact protectors."
            }
          },
          {
            "@type": "Question",
            "name": "What is the MOQ for tactical gloves wholesale?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Our minimum order starts at 50 to 100 pairs per style depending on customization, with scalable volume pricing for bulk distributor orders."
            }
          }
        ]
      }
    ]
  });

  const products = [
    {
      name: 'Tactical Duty Gloves',
      desc: 'Cut-resistant synthetic palm with reinforced impact points for everyday tactical duty, security patrols, and field operations.',
      img: '/c-555.webp',
      link: '/quote'
    },
    {
      name: 'Hard Knuckle Tactical Gloves',
      desc: 'Molded thermoplastic (TPR) knuckle shield with goat-leather palm grip for breaching, impact deflection, and assault missions.',
      img: '/c-888.webp',
      link: '/quote'
    },
    {
      name: 'High-Dexterity Shooting Gloves',
      desc: 'Ultra-sensitive 0.5mm synthetic leather palm with touchscreen-capable trigger finger and breathable 4-way stretch back.',
      img: '/hero-1.webp',
      link: '/quote'
    },
    {
      name: 'Fingerless Combat & Half-Finger Gloves',
      desc: 'High-mobility half-finger tactical gloves engineered for fine motor weapon manipulation, rope handling, and hot-weather patrols.',
      img: '/pp-1.webp',
      link: '/quote'
    },
    {
      name: 'Winter & Cold Weather Combat Gloves',
      desc: 'Thinsulate™ insulated tactical handwear with windproof fleece membrane and non-slip grip for alpine and winter operations.',
      img: '/banner-2.webp',
      link: '/quote'
    },
    {
      name: 'Waterproof & Flame-Resistant Tactical Gloves',
      desc: 'Breathable waterproof inner lining combined with flame-retardant aramid shell for maritime boarding and hazardous duty.',
      img: '/c-55.webp',
      link: '/quote'
    },
    {
      name: 'Tactical Search & Rescue Handwear',
      desc: 'High-visibility accent panels, synthetic leather palm protection, and puncture resistance for emergency response personnel.',
      img: '/pp-1.webp',
      link: '/quote'
    },
    {
      name: 'Custom OEM Tactical Handwear',
      desc: 'Tailored private-label production with custom rubber logos, colorways (Multicam, Black, Coyote, OD), and branded retail packaging.',
      img: '/banner-1.webp',
      link: '/oem'
    }
  ];

  const faqs = [
    {
      q: 'Can you produce tactical gloves to custom specs?',
      a: 'Yes. Provide tech packs, physical samples, or detailed design drawings and our master patternmakers will produce prototypes matching your exact technical requirements.'
    },
    {
      q: 'What materials are available for tactical gloves?',
      a: 'We work with Kevlar-woven fabrics, Nomex, cut-resistant EN388 level 3–5 synthetics, full-grain goat leather, Clarino synthetic suede, neoprene wrist cuffs, and TPR armor.'
    },
    {
      q: 'Do you offer private-label branding and custom TPR logos?',
      a: 'Yes. We specialize in custom injection-molded rubber (TPR) logos, embossed leather logos, high-definition woven labels, and silicone grip printing.'
    },
    {
      q: 'What is the MOQ for tactical gloves?',
      a: 'Our standard minimum order quantity starts at 50 pairs per style for custom production, with volume-tiered discounts on larger wholesale contracts.'
    },
    {
      q: 'What is your sample and bulk production lead time?',
      a: 'Prototypes and samples are delivered in 7–12 days. Production orders of 100–500 pairs take 3–4 weeks, while larger orders of 1,000+ pairs take 4–6 weeks.'
    }
  ];

  return (
    <div className="bg-forge-black min-h-screen text-white">
      {showModal && (
        <LeadCaptureModal isOpen={showModal} onClose={() => setShowModal(false)} onSubmit={handleModalSubmit} />
      )}

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 z-0">
          <img
            src="/c-555.webp"
            className="w-full h-full object-cover opacity-20 grayscale scale-105"
            alt="Tactical Gloves Manufacturer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-forge-black/85 via-forge-black/60 to-forge-black" />
        </div>
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-fire to-transparent opacity-60" />

        <div className="max-w-5xl mx-auto px-6 relative z-10 text-center pt-24">
          <SlideIn from="bottom">
            <span className="inline-block px-4 py-1.5 mb-6 text-xs font-mono uppercase tracking-widest bg-amber-fire/10 text-amber-fire border border-amber-fire/20 rounded-full">
              Factory Direct Tactical Handwear Supplier
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display leading-[0.9] mb-8 uppercase tracking-tighter">
              TACTICAL GLOVES<br />
              <span className="text-amber-fire drop-shadow-[0_0_50px_rgba(255,106,0,0.5)]">MANUFACTURER.</span>
            </h1>
            <p className="font-sans text-steel-gray text-lg md:text-xl font-light max-w-3xl mx-auto leading-relaxed mb-6">
              MHA Industry is a premier <strong className="text-white-pure">tactical gloves manufacturer</strong> and <strong className="text-white-pure">wholesale tactical gloves supplier</strong> delivering duty, custom, and OEM gloves for tactical units, law enforcement, and special-operations forces worldwide. Also view our <Link to="/military-gloves-manufacturer" className="text-amber-fire hover:underline">military gloves</Link>, <Link to="/police-gloves-manufacturer" className="text-amber-fire hover:underline">police gloves</Link>, <Link to="/pilot-gloves-manufacturer" className="text-amber-fire hover:underline">pilot gloves</Link>, and <Link to="/dress-gloves-manufacturer" className="text-amber-fire hover:underline">dress &amp; ceremonial gloves</Link> collections.
            </p>
            <p className="font-mono text-white/40 text-xs uppercase tracking-widest max-w-2xl mx-auto mb-12">
              Cut Resistant · Hard Knuckle Protection · Touchscreen Compatible · Factory Direct Wholesale
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
              <Link to="/quote" className="btn-industrial px-10 py-4 w-full sm:w-auto">
                <span>GET GLOVES QUOTE</span>
              </Link>
              <Link to="/oem" className="btn-outline px-10 py-4 w-full sm:w-auto">
                OEM &amp; PRIVATE LABEL
              </Link>
            </div>

            {/* Metrics */}
            <div className="mt-16 flex flex-wrap justify-center gap-6">
              {[
                { label: '50 PAIRS', sub: 'Low MOQ Starting' },
                { label: '50K+', sub: 'Monthly Pairs' },
                { label: 'EN388', sub: 'Compliant Standards' },
                { label: '30+ YEARS', sub: 'Factory Experience' }
              ].map((s, i) => (
                <div key={i} className="flex flex-col items-center border border-white/10 px-8 py-4 bg-white/[0.02]">
                  <span className="font-display text-3xl text-amber-fire">{s.label}</span>
                  <span className="font-mono text-[9px] text-white/40 uppercase tracking-widest mt-1">{s.sub}</span>
                </div>
              ))}
            </div>
          </SlideIn>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-28 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <SlideIn from="bottom">
            <div className="text-center mb-16">
              <span className="font-mono text-xs uppercase tracking-widest text-amber-fire mb-3 block">
                Field-Proven Designs
              </span>
              <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tight mb-4">
                TACTICAL GLOVES WE <span className="text-amber-fire">MANUFACTURE.</span>
              </h2>
              <p className="font-sans text-steel-gray text-base max-w-2xl mx-auto">
                Engineered for maximum grip friction, weapon manipulation dexterity, and high-abrasion resistance in hostile operating conditions.
              </p>
            </div>
          </SlideIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((p, i) => (
              <SlideIn key={i} from="bottom" delay={i * 0.07}>
                <div className="flex flex-col h-full border border-white/5 bg-steel-dark/10 group hover:border-amber-fire/40 transition-all duration-300">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={p.img}
                      alt={p.name}
                      className="w-full h-full object-cover grayscale opacity-40 group-hover:opacity-70 group-hover:scale-105 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forge-black via-forge-black/40 to-transparent" />
                  </div>
                  <div className="p-6 flex flex-col flex-1 justify-between">
                    <div>
                      <h3 className="font-display text-xl text-white-pure uppercase tracking-tight mb-2 group-hover:text-amber-fire transition-colors">
                        {p.name}
                      </h3>
                      <p className="font-sans text-steel-gray text-sm leading-relaxed mb-6 font-light">
                        {p.desc}
                      </p>
                    </div>
                    <Link
                      to={p.link}
                      className="inline-flex items-center gap-2 font-mono text-xs text-amber-fire uppercase tracking-wider hover:text-white transition-colors"
                    >
                      <span>Get Pricing</span>
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </SlideIn>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Engineering & Performance Benchmarks */}
      <section className="py-28 bg-steel-dark/10 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <SlideIn from="bottom">
            <div className="text-center mb-16">
              <span className="font-mono text-xs uppercase tracking-widest text-amber-fire mb-3 block">
                Combat Ergonomics &amp; Ballistic Protection
              </span>
              <h2 className="text-4xl md:text-5xl font-display uppercase tracking-tight mb-4">
                TACTICAL PERFORMANCE <span className="text-amber-fire">BENCHMARKS.</span>
              </h2>
              <p className="font-sans text-steel-gray text-base max-w-2xl mx-auto">
                Engineered for tactical shooting athletes, military operators, and private security forces requiring rugged impact deflection without sacrificing rapid trigger response.
              </p>
            </div>
          </SlideIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Shield,
                title: 'EN 13594 Molded Knuckle Armor',
                desc: 'Anatomically segmented Thermoplastic Rubber (TPR) and molded carbon fiber knuckles absorb kinetic impact from breeching debris, door frames, and weapon recoil.'
              },
              {
                icon: Target,
                title: 'High-Friction Clarino® Palms',
                desc: 'Micro-textured synthetic suede palm panels provide positive non-slip traction on rifle handguards, pistol grips, and ropes in both dry and torrential conditions.'
              },
              {
                icon: Zap,
                title: 'SmartTouch Capacitive Touchscreen',
                desc: 'Embedded conductive threads in the thumb and index finger allow full operational control of tactical tablets, smart watches, and optical rangefinders.'
              },
              {
                icon: Crosshair,
                title: 'Trigger Finger Dexterity Design',
                desc: 'Isolated flex joints and stitch-free fingertip folds eliminate seam bunching inside the trigger guard, ensuring natural trigger pull tactile reset feel.'
              },
              {
                icon: Layers,
                title: 'Breathable 4-Way Stretch Spandex',
                desc: 'Laminated moisture-wicking stretch back-of-hand fabric accelerates heat dissipation and prevents sweat pooling during prolonged tactical movements.'
              },
              {
                icon: CheckCircle2,
                title: 'EVA Recoil Cushioning Pads',
                desc: 'Ergonomic 3mm EVA foam inserts across the lower palm cushion weapon recoil shock and reduce hand fatigue during long range training sessions.'
              }
            ].map((item, i) => (
              <SlideIn key={i} from="bottom" delay={i * 0.08}>
                <div className="p-8 border border-white/5 bg-forge-black/60 hover:border-amber-fire/30 transition-all h-full flex flex-col gap-4">
                  <div className="w-12 h-12 border border-amber-fire/20 flex items-center justify-center text-amber-fire">
                    <item.icon size={22} />
                  </div>
                  <h3 className="font-display text-xl text-white-pure uppercase tracking-tight">{item.title}</h3>
                  <p className="font-sans text-steel-gray text-sm font-light leading-relaxed">{item.desc}</p>
                </div>
              </SlideIn>
            ))}
          </div>
        </div>
      </section>

      {/* Custom OEM & Bulk Wholesale Manufacturing */}
      <section className="py-28 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <SlideIn from="left">
              <span className="font-mono text-xs uppercase tracking-widest text-amber-fire mb-3 block">
                OEM Production &amp; Brand Private Labeling
              </span>
              <h2 className="text-4xl md:text-5xl font-display uppercase tracking-tight mb-6">
                CUSTOM OEM &amp; BULK <span className="text-amber-fire">TACTICAL HANDWEAR.</span>
              </h2>
              <p className="font-sans text-steel-gray leading-relaxed mb-6 font-light">
                MHA Industry partners with defense brands, tactical apparel companies, and government contractors to produce turnkey private-label handwear. Pair your glove orders with our <Link to="/plate-carrier-manufacturer" className="text-amber-fire hover:underline">plate carrier systems</Link>, <Link to="/tactical-vest-manufacturer" className="text-amber-fire hover:underline">tactical load vests</Link>, and <Link to="/tactical-gear-wholesale" className="text-amber-fire hover:underline">wholesale tactical gear</Link> for unified production runs.
              </p>
              <div className="space-y-3 mb-8">
                {[
                  'Custom Tooling for Proprietary Knuckle Moldings & Rubber Pull-Tabs',
                  'Sublimated Camouflage Chassis in MultiCam®, Coyote Brown, Ranger Green & Black',
                  'Silicone Micro-Grip Printing on Palms with Brand Logo Integration',
                  'Low MOQ Starting at Just 50 Pairs for Specialty Tactical Brands',
                  'Full Export Logistics Support with Door-to-Door Air and Ocean Freight'
                ].map((spec, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle2 size={16} className="text-amber-fire flex-shrink-0" />
                    <span className="font-sans text-steel-gray text-sm">{spec}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-4">
                <Link to="/oem" className="btn-industrial px-8 py-3">
                  <span>CUSTOM OEM CAPABILITIES</span>
                </Link>
                <Link to="/tactical-gear-wholesale" className="btn-outline px-8 py-3">
                  WHOLESALE PRICING GUIDE
                </Link>
              </div>
            </SlideIn>

            <SlideIn from="right" delay={0.15}>
              <div className="border border-white/10 p-8 bg-steel-dark/20 relative">
                <div className="absolute top-0 right-0 w-24 h-24 bg-amber-fire/5 -z-0 pointer-events-none" />
                <h3 className="font-display text-2xl uppercase tracking-tight mb-6 text-white-pure">
                  TACTICAL GLOVE BUILD SPECS
                </h3>
                <div className="space-y-4">
                  {[
                    { label: 'Chassis Material', value: '4-way elasticized poly-spandex blend with breathable mesh finger fourchettes' },
                    { label: 'Palm Substrate', value: '0.6mm synthetic Clarino® suede with abrasion-resistant double-stitched reinforcements' },
                    { label: 'Impact Absorption', value: 'Direct-injected sonic-welded TPR knuckle guards tested to EN 13594 Level 1/2' },
                    { label: 'Closure Mechanism', value: 'Low-profile thermal-molded TPR wrist strap with bonded nylon micro-hook closure' }
                  ].map((spec, i) => (
                    <div key={i} className="p-4 border border-white/5 bg-forge-black/80">
                      <span className="font-mono text-[10px] text-amber-fire uppercase tracking-widest block mb-1">{spec.label}</span>
                      <p className="font-sans text-steel-gray text-xs leading-relaxed">{spec.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </SlideIn>
          </div>
        </div>
      </section>

      {/* Tactical Handwear Sourcing Taxonomy & Procurement Directory */}
      <GloveKeywordsDirectory
        title="Tactical Gloves Sourcing Directory & B2B Procurement Index"
        subtitle="Global Defense, Security & Commercial Handwear Taxonomy"
        description="Review MHA Industry's comprehensive manufacturing, OEM, private label, wholesale distribution, and international export capabilities across the complete tactical gloves landscape."
        categories={[
          {
            heading: "OEM & Custom Brand Manufacturing",
            description: "Custom design, private-label branding, prototype development, and low MOQ contract manufacturing for international gear brands.",
            keywords: tacticalGlovesKeywords,
          },
          {
            heading: "Wholesale & Volume Distribution Supply",
            description: "Factory-direct container orders, wholesale catalog pricing, and distribution supply for retail chains, equipment dealers, and outdoor stores.",
            keywords: tacticalGlovesWholesaleKeywords,
          },
          {
            heading: "Impact, Thermal & Protective Features",
            description: "Engineered hard-knuckle protection, molded TPR, cut-resistant Kevlar, fire-retardant Nomex, touchscreen compatibility, and weatherproofing.",
            keywords: tacticalGlovesFeaturesKeywords,
          },
          {
            heading: "Industry & Institutional Supply",
            description: "Direct supply agreements for military contractors, police equipment dealers, security forces, and government procurement programs.",
            keywords: tacticalGlovesIndustryKeywords,
          },
          {
            heading: "Global Export & Distribution Territories",
            description: "Compliant handwear export direct from our Sialkot manufacturing plant to the USA, UK, Canada, Australia, Germany, and Europe.",
            keywords: tacticalGlovesInternationalKeywords,
          },
          {
            heading: "B2B Procurement & Contract Sourcing",
            description: "Comprehensive B2B contract solutions including sample development, ISO/EN testing, custom packaging, and multi-year supply.",
            keywords: tacticalGlovesProcurementKeywords,
          },
        ]}
      />

      {/* Cross-Category Gear Hub */}
      <RelatedGearHub currentPath="/tactical-gloves-manufacturer" category="gloves" />

      {/* FAQ Section */}
      <section className="py-28 bg-steel-dark/20 border-b border-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <SlideIn from="bottom">
            <div className="text-center mb-16">
              <span className="font-mono text-xs uppercase tracking-widest text-amber-fire mb-3 block">
                Technical Inquiries
              </span>
              <h2 className="text-4xl md:text-5xl font-display uppercase tracking-tight mb-4">
                FREQUENTLY ASKED <span className="text-amber-fire">QUESTIONS.</span>
              </h2>
            </div>
          </SlideIn>
          <div className="space-y-4">
            {faqs.map((f, i) => (
              <SlideIn key={i} from="bottom" delay={i * 0.07}>
                <div className="border border-white/5 bg-steel-dark/10 p-8 hover:border-amber-fire/20 transition-all">
                  <h3 className="font-mono text-sm text-white-pure uppercase tracking-wider mb-3 flex items-start gap-3">
                    <span className="text-amber-fire flex-shrink-0">Q{i + 1}.</span>
                    <span>{f.q}</span>
                  </h3>
                  <p className="font-sans text-steel-gray text-sm leading-relaxed pl-7 font-light">{f.a}</p>
                </div>
              </SlideIn>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-forge-black via-amber-fire/5 to-forge-black" />
        <div className="max-w-3xl mx-auto px-6 relative z-10 text-center">
          <SlideIn from="bottom">
            <h2 className="text-4xl md:text-5xl font-display uppercase tracking-tight mb-6">
              SOURCE TACTICAL GLOVES <span className="text-amber-fire">DIRECT FROM FACTORY.</span>
            </h2>
            <p className="font-sans text-steel-gray text-lg font-light mb-10">
              Request a factory-direct quote for tactical duty, custom logo, or OEM private-label gloves. Turnaround within 24 hours.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
              <Link to="/quote" className="btn-industrial px-10 py-4 w-full sm:w-auto">
                <span>REQUEST A QUOTE</span>
              </Link>
              <Link to="/contact" className="btn-outline px-10 py-4 w-full sm:w-auto">
                CONTACT US
              </Link>
            </div>
          </SlideIn>
        </div>
      </section>
    </div>
  );
};
