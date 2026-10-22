import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Shield, CheckCircle2, ChevronRight, ArrowRight, Factory, Target,
  Layers, Settings, Award, Truck, HelpCircle, Package, Lock, Crosshair, Cpu
} from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { SlideIn, RelatedGearHub } from '../components/ui';

export const PlateCarrierManufacturerPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useSEO({
    title: 'Plate Carrier Manufacturer | Custom Factory | MHA Industry',
    description: 'Top plate carrier manufacturer producing custom plate carriers for military and law enforcement. Our plate carrier factory ensures mil-spec quality and durability.',
    keywords: 'plate carrier manufacturer, custom plate carrier, plate carrier factory',
    canonical: 'https://www.mhaindustry.com/plate-carrier-manufacturer',
    ogImage: '/pp-12-.webp',
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Custom Plate Carrier Manufacturing & Tactical Protection Equipment OEM",
        "serviceType": "Armor Carrier & Defense Equipment Manufacturing",
        "provider": {
          "@type": "Organization",
          "name": "MHA Industry",
          "url": "https://www.mhaindustry.com",
          "logo": "https://www.mhaindustry.com/logo.webp",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Sialkot",
            "addressRegion": "Punjab",
            "addressCountry": "PK"
          }
        },
        "areaServed": "Worldwide",
        "description": "OEM manufacturing of ballistic plate carriers, laser-cut armor vests, low-profile tactical carriers, and defense-grade protective nylon gear for defense contractors and international security brands."
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mhaindustry.com" },
          { "@type": "ListItem", "position": 2, "name": "Tactical Gear Manufacturer", "item": "https://www.mhaindustry.com/tactical-gear-manufacturer" },
          { "@type": "ListItem", "position": 3, "name": "Plate Carrier Manufacturer", "item": "https://www.mhaindustry.com/plate-carrier-manufacturer" }
        ]
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What dimensions and plate cuts do your plate carriers support?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Our factory manufactures plate carriers engineered to house standard 10x12 inch standalone ballistic hard plates as well as Small, Medium, Large, and Extra-Large SAPI and ESAPI cuts, Swimmers Cut, and Shooters Cut hard armor plates."
            }
          },
          {
            "@type": "Question",
            "name": "How should professional buyers evaluate and choose the best plate carrier for duty use?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Selecting the best plate carrier requires balancing ballistic coverage requirements with mobility needs. Critical criteria include plate bag retention geometry, weight distribution across shoulders, quick-release emergency egress hardware, ventilation channels, and structural cummerbund rigidity."
            }
          },
          {
            "@type": "Question",
            "name": "Can MHA Industry manufacture laser-cut laminate plate carriers?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, we operate computerized CNC laser-cutting systems that fabricate composite laminate cordura panels. This technology decreases carrier dry weight by up to 25% while eliminating water absorption and thread fraying."
            }
          },
          {
            "@type": "Question",
            "name": "What is the lead time for bulk custom plate carrier orders?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Prototype samples are produced in 5 to 7 business days. Bulk production orders generally deliver in 14 to 28 days depending on order size and custom hardware specifications."
            }
          }
        ]
      }
    ]
  });

  return (
    <div className="bg-forge-black min-h-screen text-white-pure selection:bg-amber-fire selection:text-forge-black">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 border-b border-white/10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#ff6a0010_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <SlideIn from="bottom">
                <div className="flex items-center gap-2 font-mono text-xs text-amber-fire uppercase tracking-[0.3em] mb-4">
                  <Shield size={14} /> Tactical Protection Equipment Factory
                </div>
                <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl uppercase leading-[0.95] tracking-tight mb-8">
                  Plate Carrier Manufacturer &amp; Custom Protection Equipment
                </h1>
                <p className="font-sans text-steel-gray text-lg sm:text-xl font-light leading-relaxed max-w-3xl mb-10">
                  MHA Industry is a dedicated <strong className="text-white-pure">plate carrier manufacturer</strong> supplying military procurement programs, law enforcement contractors, and international tactical gear brands with contract production of precision armor carriers, lightweight laser-cut systems, and tactical protection gear.
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    to="/quote"
                    className="font-mono text-xs uppercase tracking-widest text-forge-black bg-amber-fire hover:bg-amber-400 font-bold px-8 py-4 transition-all duration-300 shadow-[0_0_25px_rgba(255,106,0,0.2)] hover:shadow-[0_0_35px_rgba(255,106,0,0.4)] cursor-pointer inline-flex items-center gap-3"
                  >
                    REQUEST OEM PRODUCTION QUOTE <ArrowRight size={15} />
                  </Link>
                  <Link
                    to="/tactical-vest-manufacturer"
                    className="font-mono text-xs uppercase tracking-widest text-white-pure hover:text-amber-fire border border-white/20 hover:border-amber-fire/60 px-6 py-4 transition-colors bg-steel-dark/40 font-bold inline-flex items-center gap-2"
                  >
                    TACTICAL VEST MANUFACTURING &rarr;
                  </Link>
                </div>
              </SlideIn>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-steel-dark shadow-2xl group">
                <img
                  src="/plate-carrier.webp"
                  alt="Plate carrier manufacturer and custom protection equipment"
                  className="w-full h-auto max-h-[520px] object-cover object-top transform group-hover:scale-105 transition-transform duration-700"
                  loading="eager"
                  width="600"
                  height="450"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forge-black via-forge-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-steel-dark/95 border border-white/10 backdrop-blur-md">
                  <div className="flex items-center justify-between text-xs font-mono text-white-pure">
                    <span className="text-amber-fire font-bold">CONFIGURATION:</span>
                    <span>BALLISTIC PLATE CARRIER</span>
                  </div>
                  <p className="text-xs text-steel-gray mt-1 font-light">
                    SAPI/ESAPI compatible, laser-cut PALS webbing, quick-release cummerbund, and drag handle rated to 150kg.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 pt-12 border-t border-white/10">
            <div className="p-4 bg-steel-dark/20 border border-white/5">
              <span className="font-mono text-[10px] text-white/40 uppercase tracking-widest block mb-1">Plate Compatibility</span>
              <span className="font-display text-xl text-amber-fire">SAPI / ESAPI / 10x12</span>
            </div>
            <div className="p-4 bg-steel-dark/20 border border-white/5">
              <span className="font-mono text-[10px] text-white/40 uppercase tracking-widest block mb-1">Cut Technologies</span>
              <span className="font-display text-xl text-white-pure">CNC LASER-CUT</span>
            </div>
            <div className="p-4 bg-steel-dark/20 border border-white/5">
              <span className="font-mono text-[10px] text-white/40 uppercase tracking-widest block mb-1">Testing Tolerance</span>
              <span className="font-display text-xl text-amber-fire">MIL-SPEC VT-295</span>
            </div>
            <div className="p-4 bg-steel-dark/20 border border-white/5">
              <span className="font-mono text-[10px] text-white/40 uppercase tracking-widest block mb-1">OEM Branding</span>
              <span className="font-display text-xl text-white-pure">100% PRIVATE LABEL</span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: What Is A Plate Carrier? */}
      <section className="py-20 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SlideIn from="left">
            <span className="font-mono text-xs text-amber-fire uppercase tracking-[0.3em] block mb-3">Foundational Architecture // Section 01</span>
            <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-tight mb-6">
              What Is A Plate Carrier? Technical Anatomy and Armor Integration
            </h2>
          </SlideIn>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mt-8">
            <div className="space-y-6 font-sans text-steel-gray leading-relaxed font-light">
              <p>
                A plate carrier is a specialized, load-bearing tactical garment engineered to position and secure rigid ballistic hard armor plates over vital organs—specifically the thoracic cavity, heart, lungs, and spinal column. Unlike traditional heavy fragmentation flak jackets, modern plate carriers prioritize operator agility, weight mitigation, and situational modularity. Learn more in our <Link to="/blog/plate-carrier-manufacturing-armor-vest-guide" className="text-amber-fire hover:underline font-medium">plate carrier manufacturing armor vest guide</Link>.
              </p>
              <p>
                As a specialized <strong className="text-white-pure">plate carrier manufacturer</strong>, MHA Industry constructs armor carriage platforms with front and rear compartmentalized plate bags, reinforced retention flaps, structural side cummerbunds, and adjustable shoulder yokes. The system serves the twin functions of primary vital protection carriage and scalable tactical gear attachment through laser-cut PALS or reinforced webbing fields. For a step-by-step procurement checklist, see our guide on <Link to="/blog/how-to-select-best-plate-carrier" className="text-amber-fire hover:underline font-medium">how to select the best plate carrier</Link>.
              </p>
              <p>
                Internal engineering encompasses high-tenacity 500D/1000D Cordura exterior shells, integrated closed-cell foam trauma dampening, and moisture-wicking antimicrobial 3D spacer mesh linings that facilitate convective airflow across the operator’s torso during sustained operational tempo.
              </p>
            </div>

            <div className="p-8 bg-steel-dark/20 border border-white/10 relative">
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-amber-fire" />
              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-amber-fire" />
              <h3 className="font-mono text-sm uppercase text-amber-fire tracking-wider font-bold mb-4 flex items-center gap-2">
                <Cpu size={16} /> Key Anatomical Subsystems
              </h3>
              <ul className="space-y-3 font-sans text-sm text-steel-gray">
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={16} className="text-amber-fire shrink-0 mt-1" />
                  <span><strong className="text-white-pure">Plate Bags:</strong> Dual-wall envelope designs supporting standalone ceramic, silicon carbide, and UHMWPE plates.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={16} className="text-amber-fire shrink-0 mt-1" />
                  <span><strong className="text-white-pure">Cummerbund Assemblies:</strong> Skeletal, elastic, or soft-armor compatible cummerbunds with integrated side-plate carriers.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={16} className="text-amber-fire shrink-0 mt-1" />
                  <span><strong className="text-white-pure">Shoulder Architecture:</strong> Ergonomic articulated straps with removable closed-cell foam padding and comms routing.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={16} className="text-amber-fire shrink-0 mt-1" />
                  <span><strong className="text-white-pure">Emergency Drag Handle:</strong> Reinforced webbing tethered directly into core structural seams, rated up to 150kg tensile pull.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: How To Select The Best Plate Carrier (Educational) */}
      <section className="py-20 border-b border-white/10 bg-steel-dark/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SlideIn from="left">
            <span className="font-mono text-xs text-amber-fire uppercase tracking-[0.3em] block mb-3">Procurement Guide // Section 02</span>
            <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-tight mb-6">
              How To Select The Best Plate Carrier for Professional &amp; Agency Use
            </h2>
            <p className="font-sans text-steel-gray text-base sm:text-lg font-light leading-relaxed max-w-3xl mb-12">
              Defense procurement officers and tactical equipment buyers frequently evaluate what attributes characterize the <strong className="text-white-pure">best plate carrier</strong> for specific mission profiles. The ideal selection depends entirely on operational doctrine, anticipated threat environment, and mobility requirements. For an in-depth look at armor compatibility, read our <Link to="/tactical-plates-guide" className="text-amber-fire hover:underline font-medium">Tactical Plates Guide</Link>, or examine our <Link to="/blog/load-bearing-vest-guide-tactical-users" className="text-amber-fire hover:underline font-medium">Load Bearing Vest Guide</Link> comparing heavy equipment LBVs against streamlined ballistic plate carriers.
            </p>
          </SlideIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-8 bg-steel-dark/20 border border-white/10">
              <span className="font-mono text-xs text-amber-fire font-bold block mb-2">CRITERIA 01</span>
              <h3 className="font-display text-xl uppercase text-white-pure mb-3">Cut &amp; Plate Geometry</h3>
              <p className="font-sans text-sm text-steel-gray font-light leading-relaxed">
                When determining the <strong className="text-white-pure">best plate carrier</strong> profile for patrol vs. dynamic breach, cut selection is vital. Shooters Cut and Swimmers Cut provide superior shoulder articulation for rifle cheek-weld and weapon presentation, while standard SAPI geometry provides maximized upper-quadrant ballistic coverage.
              </p>
            </div>

            <div className="p-8 bg-steel-dark/20 border border-white/10">
              <span className="font-mono text-xs text-amber-fire font-bold block mb-2">CRITERIA 02</span>
              <h3 className="font-display text-xl uppercase text-white-pure mb-3">Weight &amp; Heat Dissipation</h3>
              <p className="font-sans text-sm text-steel-gray font-light leading-relaxed">
                Prolonged tactical operations mandate minimal base-carrier tare weight. The <strong className="text-white-pure">best plate carrier</strong> configurations utilize hydrophobic 500D Cordura or laser-cut composite laminates paired with raised 3D mesh channels that actively circulate air during vigorous physical exertion.
              </p>
            </div>

            <div className="p-8 bg-steel-dark/20 border border-white/10">
              <span className="font-mono text-xs text-amber-fire font-bold block mb-2">CRITERIA 03</span>
              <h3 className="font-display text-xl uppercase text-white-pure mb-3">Rapid Egress &amp; Scalability</h3>
              <p className="font-sans text-sm text-steel-gray font-light leading-relaxed">
                Emergency trauma triage, vehicle rollovers, or water immersion incidents require rapid single-hand release. Leading platforms integrate magnetic or mechanical quick-release buckles (such as ROC or 2M hardware) at shoulder and cummerbund points without sacrificing structural rigidity.
              </p>
            </div>
          </div>

          <div className="mt-10 p-6 bg-forge-black/80 border border-amber-fire/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <p className="font-sans text-steel-gray text-xs sm:text-sm font-light max-w-3xl">
              <strong className="text-amber-fire font-mono uppercase">Factory Quality Standard:</strong> Rather than promoting a single generic model as the "best plate carrier," MHA Industry builds custom variations engineered precisely to your departmental tender or retail brand tech pack.
            </p>
            <Link to="/quote" className="shrink-0 font-mono text-xs uppercase tracking-wider text-amber-fire hover:text-white-pure border border-amber-fire/50 hover:border-amber-fire px-5 py-3 transition-colors">
              Custom Tech Pack Review &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Section 3: Tactical Protection Equipment Manufacturing */}
      <section className="py-20 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SlideIn from="left">
            <span className="font-mono text-xs text-amber-fire uppercase tracking-[0.3em] block mb-3">Industrial Precision // Section 03</span>
            <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-tight mb-6">
              Tactical Protection Equipment Manufacturing
            </h2>
            <p className="font-sans text-steel-gray text-base sm:text-lg font-light leading-relaxed max-w-3xl mb-12">
              Our Sialkot production plant features specialized industrial production lines dedicated to heavy nylon fabrication, automated structural bar-tacking, and rigorous multi-stage quality assurance, culminating in premium products like the <Link to="/product/mha-mission-ready-plate-carrier" className="text-amber-fire hover:underline font-medium">MHA Mission Ready Plate Carrier</Link>.
            </p>
          </SlideIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 bg-steel-dark/20 border border-white/10">
              <Factory size={20} className="text-amber-fire mb-3" />
              <h4 className="font-display text-lg uppercase text-white-pure mb-2">Laser-Cut Laminate</h4>
              <p className="font-sans text-xs text-steel-gray leading-relaxed font-light">
                High-precision CO2 laser cutting seals fabric edges, preventing fraying while creating low-profile negative-space PALS grids with 0.1mm dimensional repeatability.
              </p>
            </div>

            <div className="p-6 bg-steel-dark/20 border border-white/10">
              <Award size={20} className="text-amber-fire mb-3" />
              <h4 className="font-display text-lg uppercase text-white-pure mb-2">Mil-Spec Stitching</h4>
              <p className="font-sans text-xs text-steel-gray leading-relaxed font-light">
                Every critical stress juncture receives 42-stitch automated computerized box-X bar-tacking utilizing bonded nylon thread, preventing seam failure under extreme loads.
              </p>
            </div>

            <div className="p-6 bg-steel-dark/20 border border-white/10">
              <Shield size={20} className="text-amber-fire mb-3" />
              <h4 className="font-display text-lg uppercase text-white-pure mb-2">Hardware Integration</h4>
              <p className="font-sans text-xs text-steel-gray leading-relaxed font-light">
                Direct integration of military-grade UTX Duraflex, ITW Nexus, and ROC rapid-release buckles capable of functioning in sub-zero and high-sand environments.
              </p>
            </div>

            <div className="p-6 bg-steel-dark/20 border border-white/10">
              <Truck size={20} className="text-amber-fire mb-3" />
              <h4 className="font-display text-lg uppercase text-white-pure mb-2">Bulk Export Ready</h4>
              <p className="font-sans text-xs text-steel-gray leading-relaxed font-light">
                Consolidated carton packing, moisture-barrier polybagging, barcode scanning verification, and complete international customs documentation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Custom Plate Carrier Production */}
      <section className="py-20 border-b border-white/10 bg-steel-dark/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SlideIn from="left">
            <span className="font-mono text-xs text-amber-fire uppercase tracking-[0.3em] block mb-3">B2B Customization // Section 04</span>
            <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-tight mb-6">
              Custom Plate Carrier Production Capabilities
            </h2>
          </SlideIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
            <div className="p-8 bg-steel-dark/20 border border-white/10">
              <h3 className="font-display text-xl uppercase text-amber-fire mb-3 flex items-center gap-2">
                <Layers size={18} /> Camouflage &amp; Fabric Formulation
              </h3>
              <p className="font-sans text-sm text-steel-gray leading-relaxed font-light">
                We manufacture plate carriers in genuine licensed MultiCam (Standard, Black, Tropic, Arid), Ranger Green, Coyote 498, Wolf Grey, Navy Blue, and Black. Materials include 500D CORDURA, 1000D Ballistic Nylon, Hypalon, and NIR compliant coatings that prevent night-vision IR signature detection.
              </p>
            </div>

            <div className="p-8 bg-steel-dark/20 border border-white/10">
              <h3 className="font-display text-xl uppercase text-amber-fire mb-3 flex items-center gap-2">
                <Settings size={18} /> Modular Cummerbund Systems
              </h3>
              <p className="font-sans text-sm text-steel-gray leading-relaxed font-light">
                Tailor cummerbund engineering with options for: elastic multi-cell magazine cummerbunds, skeletal structured webbing cummerbunds with composite thermoplastic inserts (Curv/Tegris), or full-wrap soft-armor carriers with side plate 6x6 and 6x8 inch pouch retention.
              </p>
            </div>

            <div className="p-8 bg-steel-dark/20 border border-white/10">
              <h3 className="font-display text-xl uppercase text-amber-fire mb-3 flex items-center gap-2">
                <Target size={18} /> Front Flap &amp; Placard Systems
              </h3>
              <p className="font-sans text-sm text-steel-gray leading-relaxed font-light">
                Support for industry-standard 1-inch ITW QASM clips and loop fields allowing operators to rapidly interchange mission placards—from triple 5.56 rifle mag pouches to submachine gun inserts or combat medical administrative configurations.
              </p>
            </div>

            <div className="p-8 bg-steel-dark/20 border border-white/10">
              <h3 className="font-display text-xl uppercase text-amber-fire mb-3 flex items-center gap-2">
                <Lock size={18} /> Private Label OEM Branding
              </h3>
              <p className="font-sans text-sm text-steel-gray leading-relaxed font-light">
                Elevate your commercial tactical brand with high-definition rubber PVC patches, woven seam tags, laser-cut hook-and-loop ID panels, custom printed internal sizing labels, and bespoke packaging for retail distribution.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Military & Security Applications */}
      <section className="py-20 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SlideIn from="left">
            <span className="font-mono text-xs text-amber-fire uppercase tracking-[0.3em] block mb-3">Field Deployment // Section 05</span>
            <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-tight mb-6">
              Military and Security Applications
            </h2>
            <p className="font-sans text-steel-gray text-base sm:text-lg font-light leading-relaxed max-w-3xl mb-12">
              Our manufactured armor carriers protect frontline operators across demanding operational theaters globally:
            </p>
          </SlideIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-steel-dark/20 border border-white/10">
              <h4 className="font-display text-lg uppercase text-white-pure mb-2">Armed Forces Infantry</h4>
              <p className="font-sans text-xs text-steel-gray leading-relaxed font-light">
                Full-combat load bearing carriers with integrated cable routing for radio antennas, rear zip-on pack interfaces for hydration and breacher tools, and emergency casualty drag handles.
              </p>
            </div>

            <div className="p-6 bg-steel-dark/20 border border-white/10">
              <h4 className="font-display text-lg uppercase text-white-pure mb-2">Federal SWAT &amp; Entry Teams</h4>
              <p className="font-sans text-xs text-steel-gray leading-relaxed font-light">
                High-coverage overt tactical carriers with integrated neck, throat, bicep, and groin ballistic carrier modules for high-risk warrants and barricaded subject response.
              </p>
            </div>

            <div className="p-6 bg-steel-dark/20 border border-white/10">
              <h4 className="font-display text-lg uppercase text-white-pure mb-2">Maritime Security &amp; PMCs</h4>
              <p className="font-sans text-xs text-steel-gray leading-relaxed font-light">
                Salt-water resistant materials, flotation bladder integrations, and quick-drying hydrophobic fabrics suited for counter-piracy details and offshore defense tasks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Internal Linking & Category Hub */}
      <RelatedGearHub currentPath="/plate-carrier-manufacturer" category="armor" />

      {/* Section 6: OEM Manufacturing Services & CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-forge-black via-amber-fire/5 to-forge-black pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          <SlideIn from="bottom">
            <span className="font-mono text-xs text-amber-fire uppercase tracking-[0.35em] block mb-3 font-bold">
              Direct OEM Contract Supply
            </span>
            <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-tight mb-6">
              Partner with a Direct Factory Plate Carrier Manufacturer
            </h2>
            <p className="font-sans text-steel-gray text-base sm:text-lg font-light leading-relaxed mb-10 max-w-2xl mx-auto">
              Whether you are developing a flagship <Link to="/low-profile-plate-carrier" className="text-amber-fire hover:underline font-medium">low-profile plate carrier</Link> for commercial distribution or fulfilling an agency contract tender, MHA Industry provides the engineering capacity, competitive FOB pricing, and certified quality controls required to succeed.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/quote"
                className="font-mono text-xs uppercase tracking-widest text-forge-black bg-amber-fire hover:bg-amber-400 font-bold px-10 py-5 transition-all duration-300 shadow-[0_0_30px_rgba(255,106,0,0.3)] hover:shadow-[0_0_40px_rgba(255,106,0,0.5)] cursor-pointer inline-flex items-center gap-3 w-full sm:w-auto justify-center"
              >
                REQUEST PLATE CARRIER OEM QUOTE <ArrowRight size={16} />
              </Link>
              <Link
                to="/security-tactical-equipment-manufacturer"
                className="font-mono text-xs uppercase tracking-widest text-white-pure hover:text-amber-fire border border-white/20 hover:border-amber-fire/60 px-8 py-5 transition-colors bg-steel-dark/40 font-bold w-full sm:w-auto justify-center inline-flex items-center gap-2"
              >
                SECURITY &amp; SWAT EQUIPMENT &rarr;
              </Link>
            </div>
          </SlideIn>
        </div>
      </section>
    </div>
  );
};
