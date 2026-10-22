import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Shield, CheckCircle2, ChevronRight, ArrowRight, Factory, Target,
  Layers, Settings, Award, Truck, HelpCircle, Package, Lock, Crosshair, Siren
} from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { SlideIn, RelatedGearHub } from '../components/ui';

export const SecuritySwatEquipmentPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useSEO({
    title: 'SWAT Tactical Gear Manufacturer | Patrol Equipment | MHA Industry',
    description: 'Specialized SWAT tactical gear manufacturer. We build robust patrol equipment, modular gear, and specialized tactical vests for high-risk security teams.',
    keywords: 'SWAT tactical gear manufacturer, tactical vests, patrol equipment, modular gear',
    canonical: 'https://www.mhaindustry.com/security-tactical-equipment-manufacturer',
    ogImage: '/c-888.webp',
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Security Vest & SWAT Gear Manufacturing",
        "serviceType": "Law Enforcement & High-Risk Tactical Gear Contract Manufacturing",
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
        "description": "Specialized B2B manufacturing of high-visibility security vests, overt security guard carriers, tactical SWAT entry gear, ballistic shield harnesses, and dynamic breacher pouches."
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mhaindustry.com" },
          { "@type": "ListItem", "position": 2, "name": "Tactical Gear Manufacturer", "item": "https://www.mhaindustry.com/tactical-gear-manufacturer" },
          { "@type": "ListItem", "position": 3, "name": "Security & SWAT Equipment", "item": "https://www.mhaindustry.com/security-tactical-equipment-manufacturer" }
        ]
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What custom features are available for security vest manufacturing?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We manufacture security vest models with EN ISO 20471 compliant high-visibility reflective bands, modular radio pockets, body camera clip docks, baton and handcuff retention pouches, and custom embroidered agency insignia."
            }
          },
          {
            "@type": "Question",
            "name": "What tactical specifications are engineered into your SWAT gear production?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Our SWAT gear platforms incorporate 1000D Cordura ballistic fabric, heavy-duty drag handles rated to 150kg tensile pull, multi-point quick-release buckles for emergency medical access, and modular ballistic throat, groin, and bicep protector attachments."
            }
          },
          {
            "@type": "Question",
            "name": "Can MHA Industry manufacture to specific police or government department tenders?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. We regularly produce law enforcement equipment to exact departmental tender specifications, color matching standards, and dimensional CAD tech packs with full batch quality testing documentation."
            }
          },
          {
            "@type": "Question",
            "name": "What is the minimum order quantity for security and SWAT tactical equipment?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Our standard minimum order quantity is 50 units per design. We provide rapid physical samples within 5 to 7 business days for departmental evaluation before proceeding to full production."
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
                  <Siren size={14} /> High-Risk Tactical &amp; Guard Equipment
                </div>
                <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl uppercase leading-[0.95] tracking-tight mb-8">
                  Security Vest &amp; SWAT Gear Manufacturer
                </h1>
                <p className="font-sans text-steel-gray text-lg sm:text-xl font-light leading-relaxed max-w-3xl mb-10">
                  MHA Industry is a contract <Link to="/tactical-gear-manufacturer" className="text-amber-fire hover:underline font-medium">tactical gear manufacturer</Link> specializing in heavy-duty <strong className="text-white-pure">security vest</strong> platforms, mission-critical <strong className="text-white-pure">swat gear</strong>, and specialized law enforcement protective solutions built for metropolitan police departments, high-risk security details, and tactical gear distributors. For more on the production process, see our <Link to="/blog/security-vest-manufacturing-guide" className="text-amber-fire hover:underline font-medium">security vest manufacturing guide</Link> and <Link to="/blog/professional-swat-gear-manufacturing-process" className="text-amber-fire hover:underline font-medium">professional swat gear manufacturing process</Link>.
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    to="/quote"
                    className="font-mono text-xs uppercase tracking-widest text-forge-black bg-amber-fire hover:bg-amber-400 font-bold px-8 py-4 transition-all duration-300 shadow-[0_0_25px_rgba(255,106,0,0.2)] hover:shadow-[0_0_35px_rgba(255,106,0,0.4)] cursor-pointer inline-flex items-center gap-3"
                  >
                    REQUEST DEPARTMENT PROCUREMENT QUOTE <ArrowRight size={15} />
                  </Link>
                  <Link
                    to="/plate-carrier-manufacturer"
                    className="font-mono text-xs uppercase tracking-widest text-white-pure hover:text-amber-fire border border-white/20 hover:border-amber-fire/60 px-6 py-4 transition-colors bg-steel-dark/40 font-bold inline-flex items-center gap-2"
                  >
                    BALLISTIC PLATE CARRIERS &rarr;
                  </Link>
                </div>
              </SlideIn>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-steel-dark shadow-2xl group">
                <img
                  src="/security-vest.webp"
                  alt="Security vest and SWAT gear manufacturer"
                  className="w-full h-auto max-h-[520px] object-cover object-top transform group-hover:scale-105 transition-transform duration-700"
                  loading="eager"
                  width="600"
                  height="450"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forge-black via-forge-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-steel-dark/95 border border-white/10 backdrop-blur-md">
                  <div className="flex items-center justify-between text-xs font-mono text-white-pure">
                    <span className="text-amber-fire font-bold">CONFIGURATION:</span>
                    <span>SECURITY & SWAT VEST</span>
                  </div>
                  <p className="text-xs text-steel-gray mt-1 font-light">
                    High-visibility and covert guard carriers with modular radio, handcuff, and body camera retention systems.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 pt-12 border-t border-white/10">
            <div className="p-4 bg-steel-dark/20 border border-white/5">
              <span className="font-mono text-[10px] text-white/40 uppercase tracking-widest block mb-1">Standard MOQ</span>
              <span className="font-display text-xl text-amber-fire">50 UNITS</span>
            </div>
            <div className="p-4 bg-steel-dark/20 border border-white/5">
              <span className="font-mono text-[10px] text-white/40 uppercase tracking-widest block mb-1">Fabric Ratings</span>
              <span className="font-display text-xl text-white-pure">500D / 1000D</span>
            </div>
            <div className="p-4 bg-steel-dark/20 border border-white/5">
              <span className="font-mono text-[10px] text-white/40 uppercase tracking-widest block mb-1">High-Vis Norms</span>
              <span className="font-display text-xl text-amber-fire">EN ISO 20471</span>
            </div>
            <div className="p-4 bg-steel-dark/20 border border-white/5">
              <span className="font-mono text-[10px] text-white/40 uppercase tracking-widest block mb-1">Seam Technology</span>
              <span className="font-display text-xl text-white-pure">VT-295 BONDED</span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Security Vest Manufacturing */}
      <section className="py-20 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SlideIn from="left">
            <span className="font-mono text-xs text-amber-fire uppercase tracking-[0.3em] block mb-3">Facility Operations // Section 01</span>
            <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-tight mb-6">
              Commercial &amp; Guard Security Vest Manufacturing
            </h2>
            <p className="font-sans text-steel-gray text-base sm:text-lg font-light leading-relaxed max-w-3xl mb-12">
              Private security companies, correctional officers, and VIP protective details demand equipment that delivers clear visual identification alongside heavy utility load management.
            </p>
          </SlideIn>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-6 font-sans text-steel-gray leading-relaxed font-light">
              <p>
                Our production lines manufacture multi-functional <strong className="text-white-pure">security vest</strong> configurations engineered for diverse operational theaters—from high-visibility reflective traffic security carriers to covert under-garment stab-resistant nylon shells.
              </p>
              <p>
                Every <strong className="text-white-pure">security vest</strong> we produce integrates ergonomic load-distribution yokes, heavy-duty front zip closures with secondary Velcro storm flaps, dual mic-tab loops at the chest, and universal body-worn camera docks compatible with Axon and Motorola docking clips.
              </p>
              <p>
                To maintain brand identity across corporate guard forces, we incorporate hook-and-loop identification zones on the chest and upper back, enabling guards to display reflective "SECURITY", "ENFORCEMENT", or custom organization badges.
              </p>
            </div>

            <div className="p-8 bg-steel-dark/20 border border-white/10">
              <h3 className="font-mono text-sm uppercase text-amber-fire tracking-wider font-bold mb-4 flex items-center gap-2">
                <Shield size={16} /> Security Vest Technical Configurations
              </h3>
              <ul className="space-y-3 font-sans text-sm text-steel-gray">
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={16} className="text-amber-fire shrink-0 mt-1" />
                  <span><strong className="text-white-pure">Hi-Vis Security Vests:</strong> Fluorescent yellow and orange fabrics with 3M Scotchlite reflective stripes.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={16} className="text-amber-fire shrink-0 mt-1" />
                  <span><strong className="text-white-pure">Overt Tactical Security Vests:</strong> Black and navy 1000D Cordura carriers with fixed radio, handcuff, and pepper spray pouches.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={16} className="text-amber-fire shrink-0 mt-1" />
                  <span><strong className="text-white-pure">Stab &amp; Spike Carrier Shells:</strong> Specially pocketed outer carriers sized to hold KR1/SP1 anti-stab internal panels.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: SWAT Gear Production */}
      <section className="py-20 border-b border-white/10 bg-steel-dark/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SlideIn from="left">
            <span className="font-mono text-xs text-amber-fire uppercase tracking-[0.3em] block mb-3">High-Threat Engineering // Section 02</span>
            <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-tight mb-6">
              Specialized SWAT Gear Production for Dynamic Breach Operations
            </h2>
            <p className="font-sans text-steel-gray text-base sm:text-lg font-light leading-relaxed max-w-3xl mb-12">
              Tactical entry teams and Special Weapons and Tactics units operate under extreme kinetic conditions where gear failure is intolerable. We manufacture specialized <strong className="text-white-pure">swat gear</strong> built to conquer dynamic room clearances, vehicle interdictions, and urban counter-terror assaults.
            </p>
          </SlideIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-8 bg-steel-dark/20 border border-white/10">
              <span className="font-mono text-xs text-amber-fire font-bold block mb-2">SWAT GEAR 01</span>
              <h3 className="font-display text-xl uppercase text-white-pure mb-3">Heavy Entry Armor Carriers</h3>
              <p className="font-sans text-sm text-steel-gray font-light leading-relaxed">
                Full-coverage overt tactical carriers designed for point-men and shield operators. Features integrated retention for Level IV ceramic torso plates, full-wrap Level IIIA soft armor, and optional detachable collar, throat, shoulder, and groin protector components.
              </p>
            </div>

            <div className="p-8 bg-steel-dark/20 border border-white/10">
              <span className="font-mono text-xs text-amber-fire font-bold block mb-2">SWAT GEAR 02</span>
              <h3 className="font-display text-xl uppercase text-white-pure mb-3">Breaching Tool &amp; Charge Bags</h3>
              <p className="font-sans text-sm text-steel-gray font-light leading-relaxed">
                Heavy-duty ballistic nylon backpacks and scabbards purpose-engineered to carry hydraulic cutters, battering rams, sledgehammers, and linear explosive charges. Reinforced with internal Kydex stiffeners and heavy-gauge Mil-Spec web handles.
              </p>
            </div>

            <div className="p-8 bg-steel-dark/20 border border-white/10">
              <span className="font-mono text-xs text-amber-fire font-bold block mb-2">SWAT GEAR 03</span>
              <h3 className="font-display text-xl uppercase text-white-pure mb-3">Dynamic Deployment Pouches</h3>
              <p className="font-sans text-sm text-steel-gray font-light leading-relaxed">
                Flashbang distraction grenade pouches with sound-dampened elastic retention, tear-gas canister carriers, 40mm less-lethal round bandoliers, and rapid-draw flex cuff organizers designed for silent, single-handed operation in dark environments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Law Enforcement Equipment */}
      <section className="py-20 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SlideIn from="left">
            <span className="font-mono text-xs text-amber-fire uppercase tracking-[0.3em] block mb-3">Agency Integration // Section 03</span>
            <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-tight mb-6">
              Law Enforcement Equipment &amp; Agency-Specification Manufacturing
            </h2>
            <p className="font-sans text-steel-gray text-base sm:text-lg font-light leading-relaxed max-w-3xl mb-12">
              From everyday municipal patrol equipment to federal agency tactical units, MHA Industry manufactures customized law enforcement gear that adheres strictly to departmental uniform codes and performance standards.
            </p>
          </SlideIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 bg-steel-dark/20 border border-white/10">
              <h4 className="font-display text-lg uppercase text-white-pure mb-2">External Duty Carriers</h4>
              <p className="font-sans text-xs text-steel-gray leading-relaxed font-light">
                Uniform-matched external carriers resembling traditional button-down shirts, reducing duty-belt weight by transferring gear to the chest while preserving professional presentation.
              </p>
            </div>

            <div className="p-6 bg-steel-dark/20 border border-white/10">
              <h4 className="font-display text-lg uppercase text-white-pure mb-2">Tactical Duty Belts</h4>
              <p className="font-sans text-xs text-steel-gray leading-relaxed font-light">
                2-inch dual-layer scuba webbing duty belts paired with non-slip inner hook-and-loop belts and authentic AustriAlpin Cobra or heavy-duty shatterproof polymer buckles.
              </p>
            </div>

            <div className="p-6 bg-steel-dark/20 border border-white/10">
              <h4 className="font-display text-lg uppercase text-white-pure mb-2">Police Vehicle Organizers</h4>
              <p className="font-sans text-xs text-steel-gray leading-relaxed font-light">
                Reinforced headrest and seat-back tactical organizers designed to hold patrol rifles, citation clipboards, trauma supplies, and tactical flashlights securely within cruiser cabins.
              </p>
            </div>

            <div className="p-6 bg-steel-dark/20 border border-white/10">
              <h4 className="font-display text-lg uppercase text-white-pure mb-2">Corrections Officer Gear</h4>
              <p className="font-sans text-xs text-steel-gray leading-relaxed font-light">
                Puncture-resistant tactical nylon vests, soft-sided key pouches, radio cases, and <Link to="/product/mha-full-body-riot-control-suit" className="text-amber-fire hover:underline">riot protection</Link> utility gear tailored for detention and correctional facility wardens.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cross-Category Gear Hub */}
      <RelatedGearHub currentPath="/security-tactical-equipment-manufacturer" category="police" />

      {/* Section 4: Custom Tactical Solutions & CTA */}
      <section className="py-24 relative overflow-hidden bg-steel-dark/10">
        <div className="absolute inset-0 bg-gradient-to-b from-forge-black via-amber-fire/5 to-forge-black pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          <SlideIn from="bottom">
            <span className="font-mono text-xs text-amber-fire uppercase tracking-[0.35em] block mb-3 font-bold">
              Custom Departmental Manufacturing
            </span>
            <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-tight mb-6">
              Procure Custom Security Vests &amp; SWAT Gear Directly from the Factory
            </h2>
            <p className="font-sans text-steel-gray text-base sm:text-lg font-light leading-relaxed mb-10 max-w-2xl mx-auto">
              Partner directly with MHA Industry to manufacture mission-ready security vests, SWAT gear, and tactical equipment. We supply departmental tenders, distributor catalogues, and international defense brands with reliable volume capacity.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/quote"
                className="font-mono text-xs uppercase tracking-widest text-forge-black bg-amber-fire hover:bg-amber-400 font-bold px-10 py-5 transition-all duration-300 shadow-[0_0_30px_rgba(255,106,0,0.3)] hover:shadow-[0_0_40px_rgba(255,106,0,0.5)] cursor-pointer inline-flex items-center gap-3 w-full sm:w-auto justify-center"
              >
                REQUEST CUSTOM AGENCY QUOTE <ArrowRight size={16} />
              </Link>
              <Link
                to="/bulk-tactical-gear-orders"
                className="font-mono text-xs uppercase tracking-widest text-white-pure hover:text-amber-fire border border-white/20 hover:border-amber-fire/60 px-8 py-5 transition-colors bg-steel-dark/40 font-bold w-full sm:w-auto justify-center inline-flex items-center gap-2"
              >
                BULK ORDER PROCEDURES &rarr;
              </Link>
            </div>
          </SlideIn>
        </div>
      </section>
    </div>
  );
};
