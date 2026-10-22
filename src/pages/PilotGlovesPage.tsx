import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Award, Crosshair, CheckCircle2, Flame, Plane, Wind, Layers } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { SlideIn, RelatedGearHub, GloveKeywordsDirectory } from '../components/ui';
import { pilotFlightGlovesKeywords } from '../seo/keywordGroups';
import { LeadCaptureModal } from '../components/LeadCaptureModal';

export const PilotGlovesPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [showModal, setShowModal] = useState(false);
  const handleModalSubmit = (_data: { name: string; email: string }) => {
    setShowModal(false);
  };

  useSEO({
    title: 'Pilot Gloves Manufacturer | Military Flight & Aviation Gloves OEM | MHA Industry',
    description: 'Specialized pilot gloves manufacturer and flight gloves supplier. OEM Nomex flight gloves, leather aviator handwear, and military pilot gloves in bulk from Sialkot, Pakistan.',
    keywords: pilotFlightGlovesKeywords.join(', '),
    canonical: 'https://www.mhaindustry.com/pilot-gloves-manufacturer',
    ogImage: '/c-888.webp',
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Pilot Gloves Manufacturer | Aviation & Flight Gloves Supplier | MHA Industry",
        "description": "Direct OEM manufacturer and exporter of pilot gloves, Nomex military flight gloves, aviator leather handwear, and aviation equipment gloves for defense forces, flight academies, and tactical distributors.",
        "provider": {
          "@type": "Organization",
          "name": "MHA Industry Tactical Gear Manufacturer",
          "url": "https://www.mhaindustry.com"
        },
        "areaServed": "Worldwide",
        "url": "https://www.mhaindustry.com/pilot-gloves-manufacturer"
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mhaindustry.com" },
          { "@type": "ListItem", "position": 2, "name": "Pilot Gloves", "item": "https://www.mhaindustry.com/pilot-gloves-manufacturer" }
        ]
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Are your pilot gloves flame-resistant?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. We manufacture flight gloves using genuine DuPont Nomex fabric and heat-resistant thread that withstand flash fires up to 800°F (427°C) according to Mil-Spec MIL-DTL-81188C."
            }
          },
          {
            "@type": "Question",
            "name": "What leather is used in your aviation flight gloves?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We utilize premium ultra-soft hairsheep and Grade-A goatskin leather on the palms and fingers, providing maximum tactile cockpit instrument feel and stick sensitivity."
            }
          },
          {
            "@type": "Question",
            "name": "Can you manufacture custom pilot gloves for aviation distributors and flight clubs?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. We offer complete OEM and private-label flight glove contract manufacturing with custom squadron patches, embossed leather logos, and custom gauntlet lengths."
            }
          },
          {
            "@type": "Question",
            "name": "What is the minimum order quantity (MOQ) for pilot gloves?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Our standard MOQ starts at 50 pairs per style and colorway, with scalable wholesale production capacity reaching 20,000+ pairs per month for defense tenders."
            }
          }
        ]
      }
    ]
  });

  const products = [
    {
      name: 'Nomex Military Flight Gloves',
      desc: 'Mil-Spec MIL-DTL-81188C flame-resistant aramid fabric with soft hairsheep leather palm for fighter jet and helicopter cockpits.',
      img: '/c-888.webp',
      link: '/quote'
    },
    {
      name: 'Leather Pilot Aviator Gloves',
      desc: 'Full-grain goatskin leather flight gloves engineered for commercial aviation pilots, flight training academies, and rotorcraft crews.',
      img: '/hero-1.webp',
      link: '/quote'
    },
    {
      name: 'Tactical Aviation Assault Gloves',
      desc: 'Extended gauntlet flight gloves with padded knuckles and touchscreen-conductive index fingers for airborne tactical missions.',
      img: '/c-55.webp',
      link: '/quote'
    },
    {
      name: 'OEM Private Label Flight Gloves',
      desc: 'Factory-direct custom pilot gloves with squadron insignia, custom colorways (Sage Green, Desert Tan, Black), and branded packaging.',
      img: '/banner-2.webp',
      link: '/oem'
    },
    {
      name: 'Aviation Equipment Bulk Wholesale',
      desc: 'High-volume production runs and wholesale container supply for defense contractors, military supply stores, and airline distributors.',
      img: '/c-555.webp',
      link: '/quote'
    },
    {
      name: 'Extended Gauntlet Pilot Gloves',
      desc: 'Extended forearm cuff designed to tuck securely under flight suits, providing full wrist and forearm burn protection.',
      img: '/pp-1.webp',
      link: '/quote'
    }
  ];

  const features = [
    {
      icon: Flame,
      title: 'DuPont Nomex® Thermal Protection',
      desc: 'Flame-resistant aramid fabric chassis shields pilots from flash temperatures and cockpit fires without melting or dripping.'
    },
    {
      icon: Wind,
      title: 'Hairsheep & Goatskin Tactility',
      desc: 'Micro-thin premium leather palm provides ultra-high tactile sensitivity for fine cockpit switches, flight sticks, and throttle controls.'
    },
    {
      icon: Plane,
      title: 'Mil-Spec MIL-DTL-81188C Build',
      desc: 'Manufactured to defense aerospace standards with continuous filament heat-resistant thread and reinforced stress seams.'
    },
    {
      icon: Crosshair,
      title: 'Capacitive Cockpit Screen Compatibility',
      desc: 'Conductive leather treatments enable seamless operation of avionics touchscreens, electronic flight bags (EFB), and GPS displays.'
    },
    {
      icon: Shield,
      title: 'Anti-Static & Non-Sparking Fabric',
      desc: 'Engineered with anti-static fiber blends that eliminate static discharge near aviation fuel lines and delicate cockpit avionics.'
    },
    {
      icon: Layers,
      title: 'Extended Gauntlet Wrist Protection',
      desc: 'Anatomical forearm gauntlet with elasticized wrist gathering ensures total coverage when paired with standard military flight suits.'
    }
  ];

  const faqs = [
    {
      q: 'What sizes are available for military pilot gloves?',
      a: 'We manufacture aviation flight gloves in standard numerical military sizes 6 through 12, as well as XS through 3XL, with custom sizing runs available for tender contracts.'
    },
    {
      q: 'Do you offer custom colors for aviation flight gloves?',
      a: 'Yes. Our standard military flight glove colors include Sage Green, Coyote Tan, Foliage Green, and Stealth Black. Custom Pantone shades are available on volume orders.'
    },
    {
      q: 'Can you manufacture pilot gloves with custom squadron patches?',
      a: 'Yes, we provide direct embroidery, embossed leather patches, heat-transfer insignia, and custom woven label integration for squadrons and flight academies.'
    },
    {
      q: 'What is your sample turnaround and bulk lead time?',
      a: 'Custom prototype samples are completed in 7–10 days. Production runs of 100–1,000 pairs ship within 3–4 weeks via direct air or ocean freight from Sialkot, Pakistan.'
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
            alt="Pilot Gloves Manufacturer & Military Flight Handwear"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-forge-black/85 via-forge-black/60 to-forge-black" />
        </div>
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-fire to-transparent opacity-60" />

        <div className="max-w-5xl mx-auto px-6 relative z-10 text-center pt-24">
          <SlideIn from="bottom">
            <span className="inline-block px-4 py-1.5 mb-6 text-xs font-mono uppercase tracking-widest bg-amber-fire/10 text-amber-fire border border-amber-fire/20 rounded-full">
              Defense Aerospace &amp; Aviation Handwear Factory
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display leading-[0.9] mb-8 uppercase tracking-tighter">
              PILOT GLOVES<br />
              <span className="text-amber-fire drop-shadow-[0_0_50px_rgba(255,106,0,0.5)]">MANUFACTURER.</span>
            </h1>
            <p className="font-sans text-steel-gray text-lg md:text-xl font-light max-w-3xl mx-auto leading-relaxed mb-6">
              MHA Industry is a premier <strong className="text-white-pure">pilot gloves manufacturer</strong> and <strong className="text-white-pure">flight gloves supplier</strong>, delivering Mil-Spec Nomex flight gloves, leather aviator gloves, and tactical aviation handwear for defense forces, flight academies, and aviation equipment distributors worldwide. Also explore our <Link to="/military-gloves-manufacturer" className="text-amber-fire hover:underline">military gloves</Link> and <Link to="/tactical-gloves-manufacturer" className="text-amber-fire hover:underline">tactical gloves</Link>.
            </p>
            <p className="font-mono text-white/40 text-xs uppercase tracking-widest max-w-2xl mx-auto mb-12">
              DuPont Nomex® · Hairsheep Leather Palms · MIL-DTL-81188C Compliant · Touchscreen Avionics · Factory Direct Wholesale
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
              <Link to="/quote" className="btn-industrial px-10 py-4 w-full sm:w-auto">
                <span>REQUEST PILOT GLOVES QUOTE</span>
              </Link>
              <Link to="/oem" className="btn-outline px-10 py-4 w-full sm:w-auto">
                OEM &amp; PRIVATE LABEL
              </Link>
            </div>

            {/* Metrics */}
            <div className="mt-16 flex flex-wrap justify-center gap-6">
              {[
                { label: '50 PAIRS', sub: 'Low MOQ Starting' },
                { label: '800°F', sub: 'Flash Fire Defense' },
                { label: 'MIL-SPEC', sub: 'DTL-81188C Norms' },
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
                Aerospace Handwear Series
              </span>
              <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tight mb-4">
                PILOT &amp; FLIGHT GLOVES WE <span className="text-amber-fire">MANUFACTURE.</span>
              </h2>
              <p className="font-sans text-steel-gray text-base max-w-2xl mx-auto font-light">
                Built for cockpit precision and cockpit thermal survivability, using genuine aramid fibers and drum-dyed goatskin leather.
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
                Military Aerospace Engineering
              </span>
              <h2 className="text-4xl md:text-5xl font-display uppercase tracking-tight mb-4">
                BUILT FOR <span className="text-amber-fire">COCKPIT SURVIVABILITY.</span>
              </h2>
              <p className="font-sans text-steel-gray text-base max-w-2xl mx-auto font-light">
                Our aviation flight glove manufacturing process integrates rigorous flame testing, ultra-fine seam tolerances, and premium leather tactile selection.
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
                Aviation Contract Manufacturing
              </span>
              <h2 className="text-4xl md:text-5xl font-display uppercase tracking-tight mb-6">
                OEM &amp; PRIVATE LABEL <span className="text-amber-fire">FLIGHT GLOVES.</span>
              </h2>
              <p className="font-sans text-steel-gray leading-relaxed mb-6 font-light">
                As a specialized aviation handwear factory in Sialkot, Pakistan, MHA Industry partners with flight gear brands, defense equipment contractors, and rotorcraft operators. Pair your pilot glove orders with our <Link to="/military-gear-manufacturer" className="text-amber-fire hover:underline">military gear</Link>, <Link to="/military-apparel" className="text-amber-fire hover:underline">flight suits &amp; uniforms</Link>, and <Link to="/tactical-gear-wholesale" className="text-amber-fire hover:underline">wholesale tactical gear</Link>.
              </p>
              <div className="space-y-3 mb-8">
                {[
                  'Genuine DuPont Nomex® & Kevlar® Thread Stitching',
                  'Ultra-Thin Hairsheep & Goatskin Leather Precision Palms',
                  'Custom Squadron Insignia, Embroidered Emblems & Woven Labels',
                  'Low 50-Pair Starting MOQ for Flight Schools & Specialty Retailers',
                  'Volume Production Capacity up to 25,000 Pairs per Month'
                ].map((spec, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle2 size={16} className="text-amber-fire flex-shrink-0" />
                    <span className="font-sans text-steel-gray text-sm">{spec}</span>
                  </div>
                ))}
              </div>
              <div className="flex gap-4">
                <Link to="/oem" className="btn-industrial px-8 py-3">
                  <span>OEM CUSTOM LOGO OPTIONS</span>
                </Link>
                <Link to="/quote" className="btn-outline px-8 py-3">
                  REQUEST FLIGHT QUOTE
                </Link>
              </div>
            </SlideIn>

            <SlideIn from="right" delay={0.15}>
              <div className="border border-white/10 p-8 bg-steel-dark/20 relative">
                <div className="absolute top-0 right-0 w-24 h-24 bg-amber-fire/5 -z-0 pointer-events-none" />
                <h3 className="font-display text-2xl uppercase tracking-tight mb-6 text-white-pure">
                  AVIATION FLIGHT GLOVE SPECS
                </h3>
                <div className="space-y-4">
                  {[
                    { label: 'Flame Resistance', value: 'DuPont Nomex® fabric certified up to 800°F (427°C) without melting' },
                    { label: 'Palm Sourcing', value: 'Grade-A 0.5–0.7mm digital hairsheep / goatskin leather with high tactile sensitivity' },
                    { label: 'Thread Standard', value: 'Mil-Spec Nomex® continuous filament sewing thread with 9–10 stitches per inch' },
                    { label: 'Gauntlet Design', value: 'Extended forearm cuff with elastic gathered back for full wrist burn shielding' }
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

      {/* Aviation Handwear Sourcing Taxonomy & Procurement Directory */}
      <GloveKeywordsDirectory
        title="Pilot & Aviation Gloves Sourcing Directory"
        subtitle="Flight Handwear & Aviation Procurement Taxonomy"
        description="Comprehensive manufacturing capabilities across military pilot gloves, Nomex flight handwear, aviator leather gloves, and global wholesale supply for aviation equipment distributors."
        categories={[
          {
            heading: "Military Flight & Cockpit Tactility",
            description: "Precision-fit flight gloves meeting Mil-Spec flash flame defense, sensitive avionics touch, and tactile throttle control.",
            keywords: pilotFlightGlovesKeywords.slice(0, 10),
          },
          {
            heading: "Aviation & Aviator Handwear OEM",
            description: "DuPont™ Nomex® fabric coupled with ultra-soft hairsheep leather palms for aerospace pilots and private-label flight brands.",
            keywords: pilotFlightGlovesKeywords.slice(10, 20),
          },
          {
            heading: "Wholesale & Aviation Equipment Distribution",
            description: "Bulk supply agreements, contract manufacturing, and export logistics for commercial aviation, defense contractors, and air fleets.",
            keywords: pilotFlightGlovesKeywords.slice(20),
          },
        ]}
      />

      {/* Cross-Category Gear Hub */}
      <RelatedGearHub currentPath="/pilot-gloves-manufacturer" category="gloves" />

      {/* FAQ Section */}
      <section className="py-28 bg-steel-dark/20 border-b border-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <SlideIn from="bottom">
            <div className="text-center mb-16">
              <span className="font-mono text-xs uppercase tracking-widest text-amber-fire mb-3 block">
                Aviation Handwear Answers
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
              SOURCE PILOT GLOVES <span className="text-amber-fire">DIRECT FROM FACTORY.</span>
            </h2>
            <p className="font-sans text-steel-gray text-lg font-light mb-10">
              Request a factory-direct quote for military pilot gloves, Nomex flight handwear, or private-label aviation gear. Fast 24-hour quotation turnaround.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
              <Link to="/quote" className="btn-industrial px-10 py-4 w-full sm:w-auto">
                <span>REQUEST PILOT GLOVES QUOTE</span>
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
