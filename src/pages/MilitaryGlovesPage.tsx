import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Award, Crosshair, CheckCircle2, ChevronRight, Zap, Flame, Snowflake, Target } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { SlideIn, RelatedGearHub, GloveKeywordsDirectory } from '../components/ui';
import { militaryGlovesKeywords } from '../seo/keywordGroups';
import { LeadCaptureModal } from '../components/LeadCaptureModal';

export const MilitaryGlovesPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [showModal, setShowModal] = useState(false);
  const handleModalSubmit = (_data: { name: string; email: string }) => {
    setShowModal(false);
  };

  useSEO({
    title: 'Military Gloves Manufacturer | Combat & Tactical Gloves OEM Wholesale | MHA Industry',
    description: 'Premier military gloves manufacturer delivering combat-tested, flame-resistant Nomex, hard knuckle, and high-dexterity tactical gloves for armed forces and defense distributors worldwide.',
    keywords: militaryGlovesKeywords.join(', '),
    canonical: 'https://www.mhaindustry.com/military-gloves-manufacturer',
    ogImage: '/c-888.webp',
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Military Gloves Manufacturer | Custom Military Handwear Supplier | MHA Industry",
        "description": "MHA Industry manufactures mission-critical military gloves, including combat assault gloves, flame-retardant flight gloves, cold-weather tactical gloves, and custom OEM private-label defense handwear.",
        "provider": {
          "@type": "Organization",
          "name": "MHA Industry Tactical Gear Manufacturer",
          "url": "https://www.mhaindustry.com"
        },
        "areaServed": "Worldwide",
        "url": "https://www.mhaindustry.com/military-gloves-manufacturer"
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mhaindustry.com" },
          { "@type": "ListItem", "position": 2, "name": "Military Gear", "item": "https://www.mhaindustry.com/military-gear-manufacturer" },
          { "@type": "ListItem", "position": 3, "name": "Military Gloves", "item": "https://www.mhaindustry.com/military-gloves-manufacturer" }
        ]
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What types of military gloves do you manufacture?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We produce combat assault gloves, flame-resistant Nomex flight gloves, carbon fiber and TPR hard knuckle gloves, fast-roping heavy leather gloves, extreme cold-weather insulated gloves, and high-dexterity sniper shooting gloves."
            }
          },
          {
            "@type": "Question",
            "name": "What is the minimum order quantity (MOQ) for military gloves?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Our standard minimum order quantity is 50 pairs per SKU for custom configurations, with scalable capacity exceeding 50,000 pairs monthly for defense tenders and national procurement."
            }
          },
          {
            "@type": "Question",
            "name": "Can you manufacture flame-resistant (FR) Nomex or Kevlar military gloves?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, we utilize certified genuine DuPont Nomex, Kevlar thread, and heat-resistant treated goatskin leather compliant with international military aviation and combat vehicle standards."
            }
          },
          {
            "@type": "Question",
            "name": "Do you provide OEM, private-label branding, and custom camouflage patterns?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. We offer complete OEM and private-label contract manufacturing, including custom rubber molded TPR logos, woven labels, embroidered unit emblems, and Multicam, Woodland, or custom camouflage printing."
            }
          }
        ]
      }
    ]
  });

  const products = [
    {
      name: 'Combat Hard Knuckle Gloves',
      desc: 'Molded carbon fiber and high-impact TPR knuckle armor with reinforced goatskin leather palm and touchscreen index finger.',
      img: '/c-888.webp',
      link: '/quote'
    },
    {
      name: 'Flame-Resistant Pilot & Aviator Gloves',
      desc: 'MIL-DTL-81188 compliant flight gloves engineered with genuine DuPont Nomex and ultra-supple sheepskin palm for cockpit dexterity.',
      img: '/c-55.webp',
      link: '/quote'
    },
    {
      name: 'High-Dexterity Sniper & Shooting Gloves',
      desc: 'Sub-millimeter synthetic suede palm for micro-tactile trigger sensitivity, breathable 4-way stretch back, and secure Velcro cuff.',
      img: '/hero-1.webp',
      link: '/quote'
    },
    {
      name: 'Fast-Rope & Heavy Rappelling Gloves',
      desc: 'Multi-layer cowhide palm reinforcement with heat-dissipating Kevlar stitching designed for heavy-duty helicopter insertion.',
      img: '/c-555.webp',
      link: '/quote'
    },
    {
      name: 'Extreme Cold Weather Military Gloves',
      desc: 'Waterproof-breathable membrane with 3M Thinsulate insulation, fleece lining, and extended gauntlet snow cuff for arctic deployments.',
      img: '/hero-3.webp',
      link: '/quote'
    },
    {
      name: 'Custom OEM Military Handwear',
      desc: 'Custom-tailored handwear built to exact defense ministry tech packs, custom camo fabrics, NIR compliance, and private branding.',
      img: '/banner-1.webp',
      link: '/oem'
    }
  ];

  const features = [
    {
      icon: Flame,
      title: 'Flame & Flash Resistant',
      desc: 'Constructed using genuine DuPont Nomex and fire-treated leathers meeting stringent aviation and armored vehicle crew safety standards.'
    },
    {
      icon: Shield,
      title: 'Ballistic & Impact Shields',
      desc: 'Anatomically molded TPR armor and high-density carbon composite shells protect metacarpals and knuckles from crushing impacts.'
    },
    {
      icon: Crosshair,
      title: 'Precision Tactile Dexterity',
      desc: 'Ergonomic 3D articulated patterning and ultra-thin palm materials maintain bare-hand weapon control, magazine handling, and radio operation.'
    },
    {
      icon: Zap,
      title: 'Touchscreen Conductive',
      desc: 'Conductive synthetic fingertips integrated on thumb and index fingers for seamless interaction with modern battlefield tablets and GPS gear.'
    },
    {
      icon: Snowflake,
      title: 'All-Climate Insulation',
      desc: 'Engineered configurations ranging from ventilated desert mesh to sub-zero waterproof thermal insulation systems.'
    },
    {
      icon: Target,
      title: 'NIR & Camouflage Matching',
      desc: 'Near-Infrared (NIR) compliant coatings and authentic camouflage patterns to minimize detection by night-vision optics.'
    }
  ];

  const faqs = [
    {
      q: 'What types of military gloves do you manufacture?',
      a: 'We manufacture combat assault gloves, flame-resistant Nomex flight gloves, carbon fiber and TPR hard knuckle gloves, fast-roping heavy leather gloves, extreme cold-weather insulated gloves, and high-dexterity sniper shooting gloves.'
    },
    {
      q: 'What is the minimum order quantity (MOQ) for military gloves?',
      a: 'Our minimum order quantity is 50 pairs per SKU for custom configurations, with scalable capacity exceeding 50,000 pairs monthly for defense tenders and national procurement.'
    },
    {
      q: 'Can you produce flame-resistant (FR) Nomex or Kevlar military gloves?',
      a: 'Yes, we utilize certified genuine DuPont Nomex, Kevlar thread, and heat-resistant treated goatskin leather compliant with international military aviation and combat vehicle standards.'
    },
    {
      q: 'Do you offer private-label branding and custom defense packaging?',
      a: 'Yes. We offer complete OEM and private-label contract manufacturing, including custom rubber molded TPR logos, woven labels, embroidered unit emblems, barcode hangtags, and military spec master carton packaging.'
    },
    {
      q: 'What is your typical sample and production turnaround time?',
      a: 'Custom glove prototypes and sample pairs are typically completed within 7 to 12 days. Production for batch orders of 100–1,000 pairs takes 3–4 weeks, while large defense contracts are delivered on staggered shipping schedules.'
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
            src="/c-888.webp"
            className="w-full h-full object-cover opacity-20 grayscale scale-105"
            alt="Military Gloves Manufacturer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-forge-black/85 via-forge-black/60 to-forge-black" />
        </div>
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-fire to-transparent opacity-60" />

        <div className="max-w-5xl mx-auto px-6 relative z-10 text-center pt-24">
          <SlideIn from="bottom">
            <span className="inline-block px-4 py-1.5 mb-6 text-xs font-mono uppercase tracking-widest bg-amber-fire/10 text-amber-fire border border-amber-fire/20 rounded-full">
              Direct Defense &amp; Tactical Handwear Manufacturer
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display leading-[0.9] mb-8 uppercase tracking-tighter">
              MILITARY GLOVES<br />
              <span className="text-amber-fire drop-shadow-[0_0_50px_rgba(255,106,0,0.5)]">MANUFACTURER.</span>
            </h1>
            <p className="font-sans text-steel-gray text-lg md:text-xl font-light max-w-3xl mx-auto leading-relaxed mb-6">
              MHA Industry is a premier <strong className="text-white-pure">military gloves manufacturer</strong> and OEM defense supplier, producing combat assault gloves, flame-resistant Nomex flight gloves, and rugged tactical handwear for defense forces, tactical retailers, and law enforcement distributors globally. Also explore our specialized <Link to="/police-gloves-manufacturer" className="text-amber-fire hover:underline">police gloves</Link>, <Link to="/tactical-gloves-manufacturer" className="text-amber-fire hover:underline">tactical gloves</Link>, <Link to="/pilot-gloves-manufacturer" className="text-amber-fire hover:underline">pilot gloves</Link>, and <Link to="/dress-gloves-manufacturer" className="text-amber-fire hover:underline">dress &amp; ceremonial gloves</Link> lines.
            </p>
            <p className="font-mono text-white/40 text-xs uppercase tracking-widest max-w-2xl mx-auto mb-12">
              Combat Hard Knuckle · Nomex Flight Gloves · High Dexterity · Fast-Rope Tested · NIR Compliant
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
                { label: '50,000+', sub: 'Monthly Capacity' },
                { label: 'MIL-SPEC', sub: 'Tested Durability' },
                { label: '30+ YEARS', sub: 'Handwear Heritage' }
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
                Combat-Tested Form Factors
              </span>
              <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tight mb-4">
                MILITARY GLOVES WE <span className="text-amber-fire">MANUFACTURE.</span>
              </h2>
              <p className="font-sans text-steel-gray text-base max-w-2xl mx-auto">
                Each glove model is engineered for rigorous operational environments, utilizing battle-grade textiles, ergonomic grip geometry, and precision seam construction.
              </p>
            </div>
          </SlideIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
                      <span>Inquire Specifications</span>
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </SlideIn>
            ))}
          </div>
        </div>
      </section>

      {/* Engineering Features Section */}
      <section className="py-28 bg-steel-dark/10 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <SlideIn from="bottom">
            <div className="text-center mb-16">
              <span className="font-mono text-xs uppercase tracking-widest text-amber-fire mb-3 block">
                Military Specification Standards
              </span>
              <h2 className="text-4xl md:text-5xl font-display uppercase tracking-tight mb-4">
                ENGINEERED FOR <span className="text-amber-fire">EXTREME DUTY.</span>
              </h2>
              <p className="font-sans text-steel-gray text-base max-w-2xl mx-auto">
                From high-abrasion roping exercises to extreme thermal protection, our military glove factory adheres to the highest defense build specifications.
              </p>
            </div>
          </SlideIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((item, i) => (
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

      {/* Capabilities & OEM Section */}
      <section className="py-28 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <SlideIn from="left">
              <span className="font-mono text-xs uppercase tracking-widest text-amber-fire mb-3 block">
                Custom Defense Manufacturing
              </span>
              <h2 className="text-4xl md:text-5xl font-display uppercase tracking-tight mb-6">
                OEM &amp; PRIVATE LABEL <span className="text-amber-fire">MILITARY HANDWEAR.</span>
              </h2>
              <p className="font-sans text-steel-gray leading-relaxed mb-6 font-light">
                As a heritage handwear and tactical equipment manufacturer in Sialkot, Pakistan, MHA Industry provides complete turnkey manufacturing services for military procurement agencies, defense contractors, and private brand labels worldwide. Pair your defense glove procurement with our <Link to="/military-gear-manufacturer" className="text-amber-fire hover:underline">military gear systems</Link>, <Link to="/military-tactical-vest" className="text-amber-fire hover:underline">combat tactical vests</Link>, and <Link to="/military-backpacks-assault-packs" className="text-amber-fire hover:underline">assault packs</Link> for unified defense force loadouts.
              </p>
              <div className="space-y-3 mb-8">
                {[
                  'Custom Tech Pack & Pattern Development from Physical Samples',
                  'DuPont Nomex®, Kevlar®, and Premium Goatskin Leather Sourcing',
                  'Custom Injection Molded TPR Knuckle Armor & Silicone Grip Printing',
                  'IR / Near-Infrared Signature Reduction Coatings Available',
                  'Full Custom Packaging, Barcode Labels & Mil-Std Cartons'
                ].map((spec, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle2 size={16} className="text-amber-fire flex-shrink-0" />
                    <span className="font-sans text-steel-gray text-sm">{spec}</span>
                  </div>
                ))}
              </div>
              <div className="flex gap-4">
                <Link to="/oem" className="btn-industrial px-8 py-3">
                  <span>EXPLORE OEM CAPABILITIES</span>
                </Link>
                <Link to="/military-gear-manufacturer" className="btn-outline px-8 py-3">
                  MILITARY GEAR HUB
                </Link>
              </div>
            </SlideIn>

            <SlideIn from="right" delay={0.15}>
              <div className="border border-white/10 p-8 bg-steel-dark/20 relative">
                <div className="absolute top-0 right-0 w-24 h-24 bg-amber-fire/5 -z-0 pointer-events-none" />
                <h3 className="font-display text-2xl uppercase tracking-tight mb-6 text-white-pure">
                  DEFENSE HANDWEAR SPECIFICATIONS
                </h3>
                <div className="space-y-4">
                  {[
                    { label: 'Thermal Resistance', value: 'Flame-retardant genuine DuPont Nomex® fabric certified up to 800°F (427°C)' },
                    { label: 'Seam Construction', value: 'Mil-Spec bonded Kevlar® thread stitching with 8–10 stitches per inch' },
                    { label: 'Impact Absorption', value: 'Anatomical molded TPR and carbon-fiber knuckle shield matrix' },
                    { label: 'Palm Durability', value: 'Grade-A digital texture goatskin and Clarino synthetic suede reinforcement' }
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

      {/* Defense Handwear Sourcing Taxonomy & Procurement Directory */}
      <GloveKeywordsDirectory
        title="Military Handwear Sourcing Directory & Combat Specs Index"
        subtitle="Defense Forces & Tactical Field Handwear Taxonomy"
        description="Comprehensive combat handwear capabilities across Mil-Spec flame protection, armored knuckle assault gloves, field operations gear, and institutional defense supply."
        categories={[
          {
            heading: "Combat & Field Assault Handwear",
            description: "Built for armed forces, special forces, and infantry combat with reinforced palms, high dexterity, and tactical abrasion resistance.",
            keywords: militaryGlovesKeywords.slice(0, 8),
          },
          {
            heading: "Military OEM, Private Label & Bulk Supply",
            description: "Factory-direct contract manufacturing, tender fulfillment, and distributor supply for defense contractors and military supply houses.",
            keywords: militaryGlovesKeywords.slice(8, 15),
          },
          {
            heading: "Specialized Aviation & Mounted Handwear",
            description: "Mil-Spec aviator flight gloves and mounted defense cavalry handwear engineered for high-altitude cockpit and tactical mobility missions.",
            keywords: militaryGlovesKeywords.slice(15, 25),
          },
        ]}
      />

      {/* Cross-Category Gear Hub */}
      <RelatedGearHub currentPath="/military-gloves-manufacturer" category="gloves" />

      {/* FAQ Section */}
      <section className="py-28 bg-steel-dark/20 border-b border-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <SlideIn from="bottom">
            <div className="text-center mb-16">
              <span className="font-mono text-xs uppercase tracking-widest text-amber-fire mb-3 block">
                Procurement &amp; Manufacturing Answers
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
              SOURCE MILITARY GLOVES <span className="text-amber-fire">DIRECT FROM FACTORY.</span>
            </h2>
            <p className="font-sans text-steel-gray text-lg font-light mb-10">
              Request a factory-direct quote for combat assault, pilot Nomex, or custom private-label military gloves. Fast turnaround with detailed quote and sample options within 24 hours.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
              <Link to="/quote" className="btn-industrial px-10 py-4 w-full sm:w-auto">
                <span>REQUEST A QUOTE</span>
              </Link>
              <Link to="/contact" className="btn-outline px-10 py-4 w-full sm:w-auto">
                CONTACT SALES TEAM
              </Link>
            </div>
          </SlideIn>
        </div>
      </section>
    </div>
  );
};
