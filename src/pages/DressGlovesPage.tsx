import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Award, CheckCircle2, Sparkles, Feather, Layers, Star } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { SlideIn, RelatedGearHub, GloveKeywordsDirectory } from '../components/ui';
import { dressCeremonialGlovesKeywords, cavalryCapularGlovesKeywords } from '../seo/keywordGroups';
import { LeadCaptureModal } from '../components/LeadCaptureModal';

export const DressGlovesPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [showModal, setShowModal] = useState(false);
  const handleModalSubmit = (_data: { name: string; email: string }) => {
    setShowModal(false);
  };

  useSEO({
    title: 'Dress Gloves Manufacturer | White Parade & Ceremonial Gloves Wholesale | MHA Industry',
    description: 'Premier dress gloves manufacturer and ceremonial gloves supplier. White parade gloves, military dress gloves, cavalry riding gloves, and capular gloves wholesale from Sialkot, Pakistan.',
    keywords: [...dressCeremonialGlovesKeywords, ...cavalryCapularGlovesKeywords].join(', '),
    canonical: 'https://www.mhaindustry.com/dress-gloves-manufacturer',
    ogImage: '/hero-1.webp',
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Dress Gloves Manufacturer | Ceremonial & Uniform Gloves Supplier | MHA Industry",
        "description": "Direct OEM factory manufacturer of white dress gloves, military ceremonial gloves, parade gloves, formal uniform handwear, cavalry gloves, and capular gloves for government tenders and uniform suppliers.",
        "provider": {
          "@type": "Organization",
          "name": "MHA Industry Tactical Gear Manufacturer",
          "url": "https://www.mhaindustry.com"
        },
        "areaServed": "Worldwide",
        "url": "https://www.mhaindustry.com/dress-gloves-manufacturer"
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mhaindustry.com" },
          { "@type": "ListItem", "position": 2, "name": "Dress Gloves", "item": "https://www.mhaindustry.com/dress-gloves-manufacturer" }
        ]
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What fabrics do you offer for white dress and parade gloves?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We manufacture dress gloves using 100% combed cotton, nylon stretch jersey, satin, and ultra-fine kidskin or lambskin leather with ornamental stitched points."
            }
          },
          {
            "@type": "Question",
            "name": "Can you produce custom ceremonial gloves with rubberized palm grip dots?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, we produce parade and honor guard gloves with transparent or white silicone/PVC grip dots on palms and fingers for secure rifle and saber handling."
            }
          },
          {
            "@type": "Question",
            "name": "Do you manufacture cavalry and capular gloves?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. Our heritage workshop manufactures traditional military cavalry riding gloves and capular gloves with reinforced rein grips, gusseted wrists, and brass snap closures."
            }
          },
          {
            "@type": "Question",
            "name": "What are your minimum order quantities for uniform dress gloves?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "MOQ starts at 50 pairs for custom production, with volume pricing tiers up to 50,000+ pairs per month for institutional procurement contracts."
            }
          }
        ]
      }
    ]
  });

  const products = [
    {
      name: 'White Parade & Ceremonial Gloves',
      desc: '100% premium combed cotton or stretch nylon with traditional 3-line raised pintuck stitching for honor guards and military drill teams.',
      img: '/hero-1.webp',
      link: '/quote'
    },
    {
      name: 'Military Dress Uniform Gloves',
      desc: 'Mil-Spec formal dress gloves in bleached white, optic black, and officer cream with snap wrist closures or ribbed cuffs.',
      img: '/banner-2.webp',
      link: '/quote'
    },
    {
      name: 'Grip-Dot Parade Gloves',
      desc: 'Ceremonial parade gloves with discrete clear or white silicone palm micro-dots for secure rifle drill, sword handling, and flagpole grip.',
      img: '/c-55.webp',
      link: '/quote'
    },
    {
      name: 'Military Cavalry Gloves',
      desc: 'Heavy-duty equestrian and cavalry riding gloves with reinforced rein fingers, goatskin leather palm, and articulated gauntlets.',
      img: '/c-888.webp',
      link: '/quote'
    },
    {
      name: 'Capular Gloves',
      desc: 'Traditional capular gloves crafted for ceremonial regiments, police mounted units, and formal security details with custom brass hardware.',
      img: '/pp-1.webp',
      link: '/quote'
    },
    {
      name: 'Custom OEM Uniform Handwear',
      desc: 'Private-label dress gloves with embroidered regimental badges, custom packaging cards, and barcode ticketing for uniform distributors.',
      img: '/c-555.webp',
      link: '/oem'
    }
  ];

  const features = [
    {
      icon: Sparkles,
      title: 'Bleached Optic White & Custom Dye',
      desc: 'Colorfast optical-brightened white cotton and nylon that maintain crisp ceremonial presentation under inspection scrutiny.'
    },
    {
      icon: Star,
      title: 'Three-Line Raised Pintuck Points',
      desc: 'Traditional raised stitch darting on back of hand gives authentic military elegance and structured formal silhouette.'
    },
    {
      icon: Feather,
      title: 'Breathable Combed Cotton & Kidskin',
      desc: 'Ultra-soft, skin-friendly natural fibers prevent hand perspiration during extended standing parades and outdoor ceremonies.'
    },
    {
      icon: Shield,
      title: 'Reinforced Rein & Saber Grip',
      desc: 'Specialized cavalry models feature double-ply reinforced index and pinky fingers specifically constructed for equestrian rein control.'
    },
    {
      icon: Layers,
      title: 'Snap, Elastic & Ribbed Cuff Styles',
      desc: 'Available with traditional pearlized snap wrist fasteners, hidden elastic gather, or extended formal cuffs to fit under ceremonial tunics.'
    },
    {
      icon: Award,
      title: 'Institutional Tender Compliance',
      desc: 'Tailored to meet strict uniform procurement specifications for police academies, state honor guards, and defense ministries.'
    }
  ];

  const faqs = [
    {
      q: 'Can you produce custom logo dress gloves for uniform suppliers?',
      a: 'Yes. We provide custom heat-transfer badges, woven labels, direct embroidery, and custom-branded presentation packaging with polybags or presentation boxes.'
    },
    {
      q: 'What is the difference between cotton and nylon ceremonial gloves?',
      a: 'Cotton offers natural breathability and classic formal matte texture, while nylon stretch jersey provides a snug form-fitting contour that adapts easily across various hand sizes.'
    },
    {
      q: 'Do you supply police and military mounted units with cavalry gloves?',
      a: 'Yes. We supply municipal mounted police squads and military cavalry regiments with durable riding handwear featuring reinforced grip points and extended cuffs.'
    },
    {
      q: 'What are the production lead times for bulk parade glove orders?',
      a: 'Standard orders of 100–1,000 pairs ship within 2–3 weeks. Volume container orders for national parades or academy graduations are scheduled with guaranteed delivery windows.'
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
            src="/hero-1.webp"
            className="w-full h-full object-cover opacity-20 grayscale scale-105"
            alt="Dress Gloves Manufacturer & White Parade Gloves"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-forge-black/85 via-forge-black/60 to-forge-black" />
        </div>
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-fire to-transparent opacity-60" />

        <div className="max-w-5xl mx-auto px-6 relative z-10 text-center pt-24">
          <SlideIn from="bottom">
            <span className="inline-block px-4 py-1.5 mb-6 text-xs font-mono uppercase tracking-widest bg-amber-fire/10 text-amber-fire border border-amber-fire/20 rounded-full">
              Formal, Ceremonial &amp; Uniform Handwear Factory
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display leading-[0.9] mb-8 uppercase tracking-tighter">
              DRESS GLOVES<br />
              <span className="text-amber-fire drop-shadow-[0_0_50px_rgba(255,106,0,0.5)]">MANUFACTURER.</span>
            </h1>
            <p className="font-sans text-steel-gray text-lg md:text-xl font-light max-w-3xl mx-auto leading-relaxed mb-6">
              MHA Industry is an internationally trusted <strong className="text-white-pure">dress gloves manufacturer</strong> and <strong className="text-white-pure">ceremonial gloves supplier</strong>, producing white parade gloves, military dress uniform handwear, cavalry riding gloves, and capular gloves for armed forces, police honor guards, and uniform distributors. Also explore our <Link to="/police-gloves-manufacturer" className="text-amber-fire hover:underline">police gloves</Link> and <Link to="/military-gloves-manufacturer" className="text-amber-fire hover:underline">military gloves</Link>.
            </p>
            <p className="font-mono text-white/40 text-xs uppercase tracking-widest max-w-2xl mx-auto mb-12">
              White Parade Gloves · Ceremonial Uniform · Grip-Dot Palms · Cavalry Riding · Capular Gloves · Factory Direct Wholesale
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
              <Link to="/quote" className="btn-industrial px-10 py-4 w-full sm:w-auto">
                <span>REQUEST DRESS GLOVES QUOTE</span>
              </Link>
              <Link to="/oem" className="btn-outline px-10 py-4 w-full sm:w-auto">
                OEM UNIFORM SUPPLY
              </Link>
            </div>

            {/* Metrics */}
            <div className="mt-16 flex flex-wrap justify-center gap-6">
              {[
                { label: '50 PAIRS', sub: 'Low MOQ Starting' },
                { label: '100% COTTON', sub: 'Pure Combed Yarn' },
                { label: 'MIL-SPEC', sub: 'Parade Standards' },
                { label: 'SIALKOT', sub: 'Direct Factory Export' }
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

      {/* Product Lineup */}
      <section className="py-28 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <SlideIn from="bottom">
            <div className="text-center mb-16">
              <span className="font-mono text-xs uppercase tracking-widest text-amber-fire mb-3 block">
                Ceremonial &amp; Uniform Portfolio
              </span>
              <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tight mb-4">
                DRESS &amp; PARADE GLOVES WE <span className="text-amber-fire">MANUFACTURE.</span>
              </h2>
              <p className="font-sans text-steel-gray text-base max-w-2xl mx-auto font-light">
                Meticulously tailored for military drill ceremonies, police honor guards, formal marching bands, and ceremonial state occasions.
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

      {/* Engineering & Craftsmanship Section */}
      <section className="py-28 bg-steel-dark/10 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <SlideIn from="bottom">
            <div className="text-center mb-16">
              <span className="font-mono text-xs uppercase tracking-widest text-amber-fire mb-3 block">
                Ceremonial Craftsmanship &amp; Precision
              </span>
              <h2 className="text-4xl md:text-5xl font-display uppercase tracking-tight mb-4">
                TAILORED FOR <span className="text-amber-fire">INSPECTION PERFECTION.</span>
              </h2>
              <p className="font-sans text-steel-gray text-base max-w-2xl mx-auto font-light">
                From flawless three-line back darts to high-traction palm dots for ceremonial weapon handling, our formal handwear meets the strictest dress regulations.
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
                Uniform Contract Manufacturing
              </span>
              <h2 className="text-4xl md:text-5xl font-display uppercase tracking-tight mb-6">
                OEM &amp; PRIVATE LABEL <span className="text-amber-fire">CEREMONIAL HANDWEAR.</span>
              </h2>
              <p className="font-sans text-steel-gray leading-relaxed mb-6 font-light">
                MHA Industry supplies municipal police departments, military academies, and uniform apparel wholesalers with private-label dress handwear. Combine your ceremonial glove orders with our <Link to="/military-apparel" className="text-amber-fire hover:underline">military uniforms &amp; apparel</Link>, <Link to="/police-gear-manufacturer" className="text-amber-fire hover:underline">police gear</Link>, and <Link to="/tactical-gear-wholesale" className="text-amber-fire hover:underline">wholesale tactical gear</Link>.
              </p>
              <div className="space-y-3 mb-8">
                {[
                  '100% Combed Cotton, Stretch Nylon, and Kidskin Leather Options',
                  'Traditional 3-Dart Back Stitching & Snug Inset Thumb Geometry',
                  'Clear Silicone Palm Grip Dots for Rifle Drill and Saber Handling',
                  'Low 50-Pair MOQ for Honor Guards & Ceremonial Units',
                  'High-Capacity Volume Contract Supply up to 50,000 Pairs per Month'
                ].map((spec, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle2 size={16} className="text-amber-fire flex-shrink-0" />
                    <span className="font-sans text-steel-gray text-sm">{spec}</span>
                  </div>
                ))}
              </div>
              <div className="flex gap-4">
                <Link to="/oem" className="btn-industrial px-8 py-3">
                  <span>OEM CUSTOM LOGO SPECIFICATIONS</span>
                </Link>
                <Link to="/quote" className="btn-outline px-8 py-3">
                  REQUEST TENDER QUOTE
                </Link>
              </div>
            </SlideIn>

            <SlideIn from="right" delay={0.15}>
              <div className="border border-white/10 p-8 bg-steel-dark/20 relative">
                <div className="absolute top-0 right-0 w-24 h-24 bg-amber-fire/5 -z-0 pointer-events-none" />
                <h3 className="font-display text-2xl uppercase tracking-tight mb-6 text-white-pure">
                  DRESS GLOVE TECHNICAL SPECS
                </h3>
                <div className="space-y-4">
                  {[
                    { label: 'Fiber Sourcing', value: '240 GSM heavy combed cotton / 4-way stretch tricot nylon / select grade lambskin' },
                    { label: 'Back Detailing', value: 'Classic 3-line raised pintuck darting with reinforced double-chain stitching' },
                    { label: 'Wrist Fastening', value: 'Inset snap closure / open hem cuff with elastic wrist gather' },
                    { label: 'Grip Enhancement', value: 'Non-marking transparent silicone grip dots on palm and fingers (optional)' }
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

      {/* Ceremonial & Uniform Handwear Sourcing Directory */}
      <GloveKeywordsDirectory
        title="Ceremonial, Uniform & Cavalry Gloves Directory"
        subtitle="Formal Dress & Cavalry Handwear Sourcing Taxonomy"
        description="Explore our specialized manufacturing capabilities across white parade gloves, military honor guard handwear, formal uniform dress accessories, cavalry riding gloves, and capular gloves."
        categories={[
          {
            heading: "Ceremonial, Parade & White Dress Handwear",
            description: "Premium pure white cotton and leather dress gloves designed for military parades, police color guards, formal inspections, and honor details.",
            keywords: dressCeremonialGlovesKeywords.slice(0, 17),
          },
          {
            heading: "Uniform, Formal & Private Label Supply",
            description: "Direct OEM and contract manufacturing for uniform companies, security agencies, government organizations, and international distributors.",
            keywords: dressCeremonialGlovesKeywords.slice(17),
          },
          {
            heading: "Cavalry, Riding & Capular Specialty Handwear",
            description: "Traditional military mounted cavalry riding gloves and capular handwear crafted with reinforced rein grips and durable gauntlet styling.",
            keywords: cavalryCapularGlovesKeywords,
          },
        ]}
      />

      {/* Cross-Category Gear Hub */}
      <RelatedGearHub currentPath="/dress-gloves-manufacturer" category="gloves" />

      {/* FAQ Section */}
      <section className="py-28 bg-steel-dark/20 border-b border-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <SlideIn from="bottom">
            <div className="text-center mb-16">
              <span className="font-mono text-xs uppercase tracking-widest text-amber-fire mb-3 block">
                Uniform Procurement Answers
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
              SOURCE DRESS GLOVES <span className="text-amber-fire">DIRECT FROM FACTORY.</span>
            </h2>
            <p className="font-sans text-steel-gray text-lg font-light mb-10">
              Request a factory-direct quote for white parade gloves, ceremonial uniform handwear, cavalry riding gloves, or custom OEM production. Fast 24-hour turnaround.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
              <Link to="/quote" className="btn-industrial px-10 py-4 w-full sm:w-auto">
                <span>REQUEST DRESS GLOVES QUOTE</span>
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
