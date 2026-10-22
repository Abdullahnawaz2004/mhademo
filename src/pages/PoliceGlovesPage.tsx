import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, ChevronRight, Award, Crosshair, Zap, Layers, Lock, CheckCircle2 } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { SlideIn, RelatedGearHub, GloveKeywordsDirectory } from '../components/ui';
import { policeGlovesKeywords, lawEnforcementGlovesKeywords, institutionalGlovesKeywords } from '../seo/keywordGroups';
import { LeadCaptureModal } from '../components/LeadCaptureModal';

export const PoliceGlovesPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [showModal, setShowModal] = useState(false);
  const handleModalSubmit = (_data: { name: string; email: string }) => {
    setShowModal(false);
  };

  useSEO({
    title: 'Police Gloves Manufacturer | Duty, Search & Law Enforcement Handwear | MHA Industry',
    description: 'Specialized police gloves manufacturer and law enforcement gloves supplier offering duty, search, cut-resistant, and custom police gloves in bulk. OEM, private label, and custom logo options available worldwide.',
    keywords: [...policeGlovesKeywords, ...lawEnforcementGlovesKeywords, ...institutionalGlovesKeywords].join(', '),
    canonical: 'https://www.mhaindustry.com/police-gloves-manufacturer',
    ogImage: '/c-55.webp',
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Police Gloves Manufacturer | Custom Police Gloves Supplier | MHA Industry",
        "description": "MHA Industry provides a full range of police gloves including duty, tactical, custom logo, and bulk production for law enforcement agencies and distributors.",
        "provider": {
          "@type": "Organization",
          "name": "MHA Industry Tactical Gear Manufacturer",
          "url": "https://www.mhaindustry.com"
        },
        "areaServed": "Worldwide",
        "url": "https://www.mhaindustry.com/police-gloves-manufacturer"
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mhaindustry.com" },
          { "@type": "ListItem", "position": 2, "name": "Police Gloves", "item": "https://www.mhaindustry.com/police-gloves-manufacturer" }
        ]
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Can you produce police gloves to custom specifications?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. We work from department tech packs, physical samples, or detailed drawings to create exact glove specifications."
            }
          },
          {
            "@type": "Question",
            "name": "What materials do you offer for police gloves?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Full-grain leather, DuPont Nomex, Kevlar-woven fabrics, needle/puncture-resistant synthetic liners, and touchscreen-conductive palms."
            }
          },
          {
            "@type": "Question",
            "name": "Do you provide branding and insignia on gloves?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We can add embroidered badges, woven patches, screen-printed department crests, or custom-molded PVC/TPR panels on any glove style."
            }
          }
        ]
      }
    ]
  });

  const products = [
    {
      name: 'Police Duty Gloves',
      desc: 'Durable leather and Nomex duty gloves engineered for police patrol and everyday field operations.',
      img: '/c-55.webp',
      link: '/quote'
    },
    {
      name: 'Puncture & Search Gloves',
      desc: 'High-puncture and needle-resistant lined gloves designed for safe pat-downs, frisks, and contraband searches.',
      img: '/hero-1.webp',
      link: '/quote'
    },
    {
      name: 'SWAT Tactical Police Gloves',
      desc: 'Cut-resistant, reinforced tactical assault gloves for SWAT teams, dynamic entries, and high-risk operations.',
      img: '/c-888.webp',
      link: '/quote'
    },
    {
      name: 'Custom Logo Police Gloves',
      desc: 'Gloves with embroidered department crests, reflective badge lettering, and agency colorways.',
      img: '/banner-2.webp',
      link: '/quote'
    },
    {
      name: 'OEM Private Label Gloves',
      desc: 'Factory-direct OEM production for law enforcement gear brands, distributors, and department procurement.',
      img: '/c-555.webp',
      link: '/oem'
    },
    {
      name: 'Bulk Police Gloves Wholesale',
      desc: 'Scalable wholesale pricing from 50 pairs up to 50,000+ units per month for municipal and national tenders.',
      img: '/pp-1.webp',
      link: '/quote'
    }
  ];

  const faqs = [
    {
      q: 'Can you produce police gloves to custom department specifications?',
      a: 'Yes. We work from tech packs, samples, or detailed agency requirements to produce exact glove specifications, cut levels, and cuff styles.'
    },
    {
      q: 'What protective materials do you offer for police gloves?',
      a: 'Full-grain cowhide/goatskin leather, DuPont Nomex, Kevlar cut-resistant fabrics, hypodermic needle-resistant synthetic layers, and anti-static blends.'
    },
    {
      q: 'Do you provide department branding and custom logos?',
      a: 'We can add embroidered badges, woven patches, high-visibility reflective lettering, screen-printed logos, or molded PVC panels.'
    },
    {
      q: 'What are your minimum order quantities (MOQ)?',
      a: 'MOQ starts at 50 pairs per style; larger procurement orders benefit from volume-tiered factory pricing.'
    },
    {
      q: 'What is the typical production lead time?',
      a: 'Custom samples are completed within 7–14 days. Production runs of 50–500 units take 3–4 weeks, while larger 1,000+ unit orders take 4–8 weeks.'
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
            src="/c-55.webp"
            className="w-full h-full object-cover opacity-20 grayscale scale-105"
            alt="Police Gloves Manufacturer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-forge-black/85 via-forge-black/60 to-forge-black" />
        </div>
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-fire to-transparent opacity-60" />

        <div className="max-w-5xl mx-auto px-6 relative z-10 text-center pt-24">
          <SlideIn from="bottom">
            <span className="inline-block px-4 py-1.5 mb-6 text-xs font-mono uppercase tracking-widest bg-amber-fire/10 text-amber-fire border border-amber-fire/20 rounded-full">
              Law Enforcement Handwear Factory
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display leading-[0.9] mb-8 uppercase tracking-tighter">
              POLICE GLOVES<br />
              <span className="text-amber-fire drop-shadow-[0_0_50px_rgba(255,106,0,0.5)]">MANUFACTURER.</span>
            </h1>
            <p className="font-sans text-steel-gray text-lg md:text-xl font-light max-w-3xl mx-auto leading-relaxed mb-6">
              MHA Industry is a dedicated <strong className="text-white-pure">police gloves manufacturer</strong> and <strong className="text-white-pure">law enforcement gloves supplier</strong> delivering patrol duty, search, puncture-resistant, and custom-logo gloves for law enforcement agencies, municipal police departments, and tactical distributors worldwide. Also explore our <Link to="/tactical-gloves-manufacturer" className="text-amber-fire hover:underline">tactical gloves</Link>, <Link to="/military-gloves-manufacturer" className="text-amber-fire hover:underline">military gloves</Link>, <Link to="/pilot-gloves-manufacturer" className="text-amber-fire hover:underline">pilot gloves</Link>, and <Link to="/dress-gloves-manufacturer" className="text-amber-fire hover:underline">dress &amp; parade gloves</Link>.
            </p>
            <p className="font-mono text-white/40 text-xs uppercase tracking-widest max-w-2xl mx-auto mb-12">
              Patrol Duty · Puncture Resistant · SWAT Hard Knuckle · Touchscreen Palms · Custom Department Crests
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
                { label: '50 PAIRS', sub: 'Low MOQ' },
                { label: '50K+', sub: 'Units / Month' },
                { label: 'EN388', sub: 'Cut & Puncture Rated' },
                { label: '30+ YEARS', sub: 'Factory History' }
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
                Law Enforcement Lineup
              </span>
              <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tight mb-4">
                POLICE GLOVES WE <span className="text-amber-fire">MANUFACTURE.</span>
              </h2>
              <p className="font-sans text-steel-gray text-base max-w-2xl mx-auto">
                Tailored for patrol officers, tactical search units, and special response teams demanding protection, grip, and tactile dexterity.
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

      {/* Law Enforcement Handwear Standards Section */}
      <section className="py-28 bg-steel-dark/10 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <SlideIn from="bottom">
            <div className="text-center mb-16">
              <span className="font-mono text-xs uppercase tracking-widest text-amber-fire mb-3 block">
                Field Survivability &amp; Tactical Ergonomics
              </span>
              <h2 className="text-4xl md:text-5xl font-display uppercase tracking-tight mb-4">
                LAW ENFORCEMENT <span className="text-amber-fire">PROTECTION STANDARDS.</span>
              </h2>
              <p className="font-sans text-steel-gray text-base max-w-2xl mx-auto">
                Every pair of law enforcement duty and search gloves is engineered to meet strict puncture resistance, blade-cut thresholds, and tactile firearm manipulation standards.
              </p>
            </div>
          </SlideIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Shield,
                title: 'ASTM F2878 Hypodermic Needle Protection',
                desc: 'Specialized micro-mesh synthetic liner guards officer fingertips and palms against 28-gauge needle sticks during suspect pat-downs and vehicular contraband searches.'
              },
              {
                icon: Award,
                title: 'ANSI A6–A9 & EN388 Cut Resistance',
                desc: 'Multi-layer Kevlar® and high-density UHMWPE inner cut barriers designed to protect against razor blades, broken glass shards, and edged weapon attacks in close quarters.'
              },
              {
                icon: Crosshair,
                title: 'Trigger Guard Tactile Dexterity',
                desc: 'Ergonomically contoured index finger seams allow unimpeded weapon manipulation, weapon retention, handcuffs ratcheting, and sidearm safety toggling.'
              },
              {
                icon: Zap,
                title: 'MDT & Touchscreen Capacitive Tech',
                desc: 'Conductive leather fingertips woven into index fingers and thumbs enable seamless use of in-vehicle Mobile Data Terminals, radios, body-worn camera controls, and smartphones.'
              },
              {
                icon: Layers,
                title: 'Fluid & Bloodborne Pathogen Barrier',
                desc: 'Optional waterproof breathable internal membrane provides critical hygienic defense against bodily fluids, chemical sprays, and environmental contaminants.'
              },
              {
                icon: Lock,
                title: 'Short-Cuff Snag-Free Duty Closure',
                desc: 'Low-profile hook-and-loop neoprene cuffs prevent duty belt snagging while ensuring secure wrist closure and rapid don/doff capabilities during emergency calls.'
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

      {/* Agency Procurement & OEM Section */}
      <section className="py-28 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <SlideIn from="left">
              <span className="font-mono text-xs uppercase tracking-widest text-amber-fire mb-3 block">
                Agency Procurement &amp; Department Contracting
              </span>
              <h2 className="text-4xl md:text-5xl font-display uppercase tracking-tight mb-6">
                OEM &amp; PRIVATE LABEL <span className="text-amber-fire">POLICE HANDWEAR.</span>
              </h2>
              <p className="font-sans text-steel-gray leading-relaxed mb-6 font-light">
                MHA Industry manufactures certified handwear for municipal police forces, state troopers, and tactical gear distributors worldwide. Integrate our police gloves with our <Link to="/police-gear-manufacturer" className="text-amber-fire hover:underline">police gear systems</Link>, <Link to="/law-enforcement-gear-manufacturer" className="text-amber-fire hover:underline">law enforcement uniforms</Link>, and <Link to="/tactical-vest-manufacturer" className="text-amber-fire hover:underline">tactical body armor vests</Link> for complete agency uniform packages.
              </p>
              <div className="space-y-3 mb-8">
                {[
                  'Custom Department Badges, Silkscreen & Embroidered Crests',
                  'ASTM F2878 Hypodermic Needle and EN388 Cut-Resistant Certifications',
                  'Premium Drum-Dyed Cowhide, Goatskin Leather, and Clarino® Synthetic Palm',
                  'Low 50-Pair Minimum Order Quantity for Small Municipalities & Trial Orders',
                  'High-Capacity Volume Contract Supply up to 50,000 Pairs per Month'
                ].map((spec, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle2 size={16} className="text-amber-fire flex-shrink-0" />
                    <span className="font-sans text-steel-gray text-sm">{spec}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-4">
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
                  LAW ENFORCEMENT HANDWEAR SPECS
                </h3>
                <div className="space-y-4">
                  {[
                    { label: 'Palm Architecture', value: '0.8mm digitally textured goatskin leather with reinforcement patch on thumb crotch' },
                    { label: 'Cut Protection', value: 'Full 360-degree inner Kevlar® aramid lining with ANSI Level A7 cut performance' },
                    { label: 'Needle Resistance', value: 'Dual-ply Hypodermic Needle Barrier layer on palm side and fingertip rolls (ASTM F2878)' },
                    { label: 'Wrist Fastening', value: 'Direct-molded TPR rubber pull tab with industrial hook-and-loop closure rated for 5,000+ cycles' }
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

      {/* Handwear Sourcing Taxonomy & Procurement Directory */}
      <GloveKeywordsDirectory
        title="Police & Law Enforcement Handwear Directory"
        subtitle="Officer Duty & Protection Sourcing Taxonomy"
        description="Explore MHA Industry's comprehensive manufacturing scope across duty patrol gloves, needle-puncture search handwear, department contract supply, and institutional tender production."
        categories={[
          {
            heading: "Police Duty & Patrol Handwear",
            description: "Certified duty gloves engineered for everyday law enforcement patrol, traffic details, weapon manipulation, and vehicle handling.",
            keywords: policeGlovesKeywords,
          },
          {
            heading: "Law Enforcement Tactical Protection",
            description: "High-threat tactical, search, and frisk handwear featuring cut-resistant liners, puncture defense, and tactical grip reinforcement.",
            keywords: lawEnforcementGlovesKeywords,
          },
          {
            heading: "Institutional & Tender Manufacturing",
            description: "Factory-direct volume production for government procurement agencies, police distributors, and institutional tender contracts.",
            keywords: institutionalGlovesKeywords,
          },
        ]}
      />

      {/* Cross-Category Gear Hub */}
      <RelatedGearHub currentPath="/police-gloves-manufacturer" category="gloves" />

      {/* FAQ Section */}
      <section className="py-28 bg-steel-dark/20 border-b border-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <SlideIn from="bottom">
            <div className="text-center mb-16">
              <span className="font-mono text-xs uppercase tracking-widest text-amber-fire mb-3 block">
                Agency Inquiries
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
              SOURCE POLICE GLOVES <span className="text-amber-fire">DIRECT FROM FACTORY.</span>
            </h2>
            <p className="font-sans text-steel-gray text-lg font-light mb-10">
              Request a factory-direct quote for police duty, search, or custom department-logo gloves. Fast turnaround within 24 hours.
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
