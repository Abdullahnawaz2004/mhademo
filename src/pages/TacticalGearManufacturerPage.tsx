import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Shield, CheckCircle2, ChevronRight, ArrowRight, Factory, Target,
  Layers, Settings, Award, Truck, HelpCircle, Package, Lock, Crosshair,
  FileText, Activity, Wrench
} from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { SlideIn, RelatedGearHub } from '../components/ui';

export const TacticalGearManufacturerPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useSEO({
    title: 'Tactical Gear Manufacturer | Custom & OEM | MHA Industry',
    description: 'Partner with a leading tactical gear manufacturer for custom, OEM, and private label manufacturing. We specialize in high-quality tactical equipment for B2B buyers.',
    keywords: 'tactical gear manufacturer, custom tactical gear manufacturer, OEM tactical gear manufacturer, private label tactical gear manufacturer',
    canonical: 'https://www.mhaindustry.com/tactical-gear-manufacturer',
    ogImage: '/hero-1.webp',
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Tactical Gear & Military Equipment Contract Manufacturing",
        "serviceType": "Tactical Gear Manufacturing & OEM Production",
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
        "description": "Full-scale industrial manufacturing of tactical gears, ballistic plate carriers, combat backpacks, modular pouches, tactical uniforms, and law enforcement equipment."
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mhaindustry.com" },
          { "@type": "ListItem", "position": 2, "name": "Tactical Gear Manufacturer", "item": "https://www.mhaindustry.com/tactical-gear-manufacturer" }
        ]
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What range of tactical gears does MHA Industry manufacture?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We produce full-spectrum tactical gears including ballistic plate carriers, modular chest rigs, tactical vests, 3-day assault packs, trauma IFAK pouches, duty belt systems, and weapon transport cases."
            }
          },
          {
            "@type": "Question",
            "name": "What are your minimum order quantities for custom tactical gear production?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Our standard minimum order quantity starts at 50 pieces per product style. We provide rapid physical prototyping in 5 to 7 business days to validate design and fit prior to bulk factory output."
            }
          },
          {
            "@type": "Question",
            "name": "How does MHA Industry ensure quality control across high-volume production?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We enforce a comprehensive 7-stage quality control protocol covering raw material laboratory inspection, laser-cut panel verification, in-line seam checking, computerized tensile testing, and final pre-pack audit."
            }
          },
          {
            "@type": "Question",
            "name": "Can MHA Industry manufacture tactical gears according to client tech packs?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, our engineering team works directly from client tech packs, 2D/3D CAD models, or physical benchmark samples with complete NDA confidentiality protection."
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
          <SlideIn from="bottom">
            <div className="flex items-center gap-2 font-mono text-xs text-amber-fire uppercase tracking-[0.3em] mb-4">
              <Factory size={14} /> Direct Factory Defense Supplier
            </div>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl uppercase leading-[0.95] tracking-tight mb-8">
              Tactical Gear Manufacturer &amp; Custom Military Equipment Supplier
            </h1>
            <p className="font-sans text-steel-gray text-lg sm:text-xl font-light leading-relaxed max-w-3xl mb-10">
              <Link to="/">MHA Industry</Link> is an established <strong className="text-white-pure">tactical gear manufacturer</strong> delivering combat-grade <strong className="text-white-pure">tactical gears</strong>, military load-bearing equipment (as a leading <Link to="/military-gear-manufacturer" className="text-amber-fire hover:underline font-medium">military gear manufacturer</Link>), and OEM protective solutions. We supply defense contractors, tactical apparel brands, and government procurement agencies across the USA (serving as a trusted <Link to="/tactical-gear-manufacturer-usa" className="text-amber-fire hover:underline font-medium">tactical gear manufacturer USA</Link> supplier network), Europe, and global defense markets. Read our guide on <Link to="/blog/choosing-tactical-gear-manufacturers" className="text-amber-fire hover:underline font-medium">choosing tactical gear manufacturers</Link> for your next supply contract. You can also <a href="https://www.mhaindustry.com/products" className="text-amber-fire hover:underline font-medium">explore our complete products catalog</a>.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/quote"
                className="font-mono text-xs uppercase tracking-widest text-forge-black bg-amber-fire hover:bg-amber-400 font-bold px-8 py-4 transition-all duration-300 shadow-[0_0_25px_rgba(255,106,0,0.2)] hover:shadow-[0_0_35px_rgba(255,106,0,0.4)] cursor-pointer inline-flex items-center gap-3"
              >
                REQUEST B2B PRODUCTION QUOTE <ArrowRight size={15} />
              </Link>
              <Link
                to="/tactical-vest-manufacturer"
                className="font-mono text-xs uppercase tracking-widest text-white-pure hover:text-amber-fire border border-white/20 hover:border-amber-fire/60 px-6 py-4 transition-colors bg-steel-dark/40 font-bold inline-flex items-center gap-2"
              >
                TACTICAL VEST MANUFACTURING &rarr;
              </Link>
            </div>
          </SlideIn>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 pt-12 border-t border-white/10">
            <div className="p-4 bg-steel-dark/20 border border-white/5">
              <span className="font-mono text-[10px] text-white/40 uppercase tracking-widest block mb-1">Production Hub</span>
              <span className="font-display text-xl text-amber-fire">SIALKOT, PAKISTAN</span>
            </div>
            <div className="p-4 bg-steel-dark/20 border border-white/5">
              <span className="font-mono text-[10px] text-white/40 uppercase tracking-widest block mb-1">Manufacturing Scale</span>
              <span className="font-display text-xl text-white-pure">45,000 SQ FT</span>
            </div>
            <div className="p-4 bg-steel-dark/20 border border-white/5">
              <span className="font-mono text-[10px] text-white/40 uppercase tracking-widest block mb-1">Quality Assurance</span>
              <span className="font-display text-xl text-amber-fire">7-STAGE QC</span>
            </div>
            <div className="p-4 bg-steel-dark/20 border border-white/5">
              <span className="font-mono text-[10px] text-white/40 uppercase tracking-widest block mb-1">Export Markets</span>
              <span className="font-display text-xl text-white-pure">USA, UK, EU, ASIA</span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Tactical Gear Manufacturing Process */}
      <section className="py-20 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SlideIn from="left">
            <span className="font-mono text-xs text-amber-fire uppercase tracking-[0.3em] block mb-3">Industrial Workflow // Section 01</span>
            <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-tight mb-6">
              The End-to-End Tactical Gear Manufacturing Process
            </h2>
            <p className="font-sans text-steel-gray text-base sm:text-lg font-light leading-relaxed max-w-3xl mb-12">
              Producing mission-critical <strong className="text-white-pure">tactical gears</strong> requires strict engineering discipline. At MHA Industry, our structured manufacturing workflow translates design concepts into rugged, repeatable field products for military contracts and as a specialized <Link to="/security-tactical-equipment-manufacturer" className="text-amber-fire hover:underline font-medium">security tactical equipment manufacturer</Link>. For an in-depth look at our methods, see our <Link to="/blog/tactical-gear-manufacturing-guide" className="text-amber-fire hover:underline font-medium">tactical gear manufacturing guide</Link>.
            </p>
          </SlideIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-8 bg-steel-dark/20 border border-white/10">
              <span className="font-mono text-xs text-amber-fire font-bold block mb-3">STAGE 01 // PATTERNING &amp; PROTOTYPING</span>
              <h3 className="font-display text-xl uppercase text-white-pure mb-3">CAD Engineering &amp; Samples</h3>
              <p className="font-sans text-sm text-steel-gray font-light leading-relaxed">
                We review client tech packs, create 2D/3D digital patterns, and produce pre-production master samples within 5 to 7 business days. Functional fit, load carriage balance, and seam tolerances are thoroughly verified before tooling production runs.
              </p>
            </div>

            <div className="p-8 bg-steel-dark/20 border border-white/10">
              <span className="font-mono text-xs text-amber-fire font-bold block mb-3">STAGE 02 // CNC PRECISION CUTTING</span>
              <h3 className="font-display text-xl uppercase text-white-pure mb-3">Laser &amp; Die Cutting</h3>
              <p className="font-sans text-sm text-steel-gray font-light leading-relaxed">
                Raw fabrics are processed through high-speed CNC laser cutters. Sealed edges prevent thread unravelling while creating high-density MOLLE/PALS matrices with sub-millimeter precision. Heavy webbing is hot-knife cut to eliminate edge fraying.
              </p>
            </div>

            <div className="p-8 bg-steel-dark/20 border border-white/10">
              <span className="font-mono text-xs text-amber-fire font-bold block mb-3">STAGE 03 // AUTOMATED ASSEMBLY</span>
              <h3 className="font-display text-xl uppercase text-white-pure mb-3">Heavy-Duty Sewing &amp; Bar-Tack</h3>
              <p className="font-sans text-sm text-steel-gray font-light leading-relaxed">
                Skilled machinists utilize computerized Juki and Brother programmable sewing machines. Bonded nylon thread and automated 42-stitch bar-tacking secure all high-load anchor points, cummerbund interfaces, and shoulder harness anchor joints. This heavy-duty assembly is showcased in our <Link to="/product/mha-predator-combat-carrier-system" className="text-amber-fire hover:underline font-medium">MHA Predator Combat Carrier System</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Materials */}
      <section className="py-20 border-b border-white/10 bg-steel-dark/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SlideIn from="left">
            <span className="font-mono text-xs text-amber-fire uppercase tracking-[0.3em] block mb-3">Material Science // Section 02</span>
            <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-tight mb-6">
              Certified Defense-Grade Materials &amp; Hardware
            </h2>
            <p className="font-sans text-steel-gray text-base sm:text-lg font-light leading-relaxed max-w-3xl mb-12">
              The operational longevity of modern <strong className="text-white-pure">tactical gears</strong> depends directly upon raw material specifications. We maintain strategic supply relationships with certified textile mills and hardware manufacturers.
            </p>
          </SlideIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 bg-steel-dark/20 border border-white/10">
              <Layers size={20} className="text-amber-fire mb-3" />
              <h4 className="font-display text-lg uppercase text-white-pure mb-2">1000D / 500D CORDURA®</h4>
              <p className="font-sans text-xs text-steel-gray leading-relaxed font-light">
                High-tenacity nylon 6,6 with polyurethane backing and DWR face finish. Unmatched tear and abrasion resistance under desert and jungle field conditions.
              </p>
            </div>

            <div className="p-6 bg-steel-dark/20 border border-white/10">
              <Activity size={20} className="text-amber-fire mb-3" />
              <h4 className="font-display text-lg uppercase text-white-pure mb-2">Mil-Spec Bonded Thread</h4>
              <p className="font-sans text-xs text-steel-gray leading-relaxed font-light">
                VT-295 and V-69 bonded nylon threads offering superior UV resistance, chemical stability, and tensile strength under extreme physical tension.
              </p>
            </div>

            <div className="p-6 bg-steel-dark/20 border border-white/10">
              <Target size={20} className="text-amber-fire mb-3" />
              <h4 className="font-display text-lg uppercase text-white-pure mb-2">Mil-Spec Webbing</h4>
              <p className="font-sans text-xs text-steel-gray leading-relaxed font-light">
                Mil-W-43668 and Mil-W-17337 certified nylon webbing matrices with high breaking strength and color fastness in MultiCam, Coyote, and OD Green.
              </p>
            </div>

            <div className="p-6 bg-steel-dark/20 border border-white/10">
              <Shield size={20} className="text-amber-fire mb-3" />
              <h4 className="font-display text-lg uppercase text-white-pure mb-2">Mil-Grade Hardware</h4>
              <p className="font-sans text-xs text-steel-gray leading-relaxed font-light">
                UTX Duraflex acetal buckles, ITW Nexus quick-attach surface mounts, and genuine YKK weather-sealed coil zippers engineered for silent, mud-resistant operation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Quality Control */}
      <section className="py-20 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SlideIn from="left">
            <span className="font-mono text-xs text-amber-fire uppercase tracking-[0.3em] block mb-3">Defect Prevention // Section 03</span>
            <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-tight mb-6">
              Rigorous Quality Control: The 7-Stage Manufacturing Protocol
            </h2>
            <p className="font-sans text-steel-gray text-base sm:text-lg font-light leading-relaxed max-w-3xl mb-12">
              Every production batch of <strong className="text-white-pure">tactical gears</strong> undergoes sequential gatekeeper audits to verify dimensional accuracy, seam integrity, and aesthetic excellence:
            </p>
          </SlideIn>

          <div className="space-y-4">
            {[
              { num: '01', title: 'Raw Material Verification', desc: 'Fabric rolls are inspected for denier weight, coating thickness, color uniformity, and hydrostatic water-head ratings.' },
              { num: '02', title: 'Laser-Cut Dimensional Audit', desc: 'Laser-cut and die-cut panels are measured against digital CAD master files with zero tolerance for pattern drift.' },
              { num: '03', title: 'In-Process Sewing Audit', desc: 'Station inspectors verify stitch density (8-10 stitches per inch), thread tension, and computerized bar-tack positions.' },
              { num: '04', title: 'Tensile & Hardware Stress Test', desc: 'Load-bearing anchor straps, drag handles, and quick-release buckles undergo destructive batch tensile pull tests.' },
              { num: '05', title: 'Functional Assembly Audit', desc: 'Zippers, cummerbund adjustment ranges, plate insertion tolerances, and hook-and-loop peel strengths are tested.' },
              { num: '06', title: 'NIR Reflectance Compliance', desc: 'Selected military fabrics undergo laboratory spectrophotometer analysis to ensure low Near-Infrared night-vision signature.' },
              { num: '07', title: 'Final Pre-Shipment Audit', desc: 'Comprehensive AQL 2.5 final inspection, barcode label validation, anti-humidity desiccant packing, and export crating.' }
            ].map((step, idx) => (
              <div key={idx} className="p-5 bg-steel-dark/20 border border-white/5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:border-amber-fire/30 transition-colors">
                <div className="flex items-center gap-4">
                  <span className="font-mono text-amber-fire font-bold text-sm">{step.num} //</span>
                  <h4 className="font-display text-base uppercase text-white-pure">{step.title}</h4>
                </div>
                <p className="font-sans text-xs text-steel-gray font-light max-w-xl leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Bulk Production & Export */}
      <section className="py-20 border-b border-white/10 bg-steel-dark/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SlideIn from="left">
            <span className="font-mono text-xs text-amber-fire uppercase tracking-[0.3em] block mb-3">Global Logistics // Section 04</span>
            <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-tight mb-6">
              Bulk Production &amp; International Export Logistics
            </h2>
            <p className="font-sans text-steel-gray text-base sm:text-lg font-light leading-relaxed max-w-3xl mb-12">
              As a full-scale <strong className="text-white-pure">tactical gear manufacturer</strong> based in Sialkot, Pakistan, MHA Industry operates as a leading <Link to="/tactical-gear-exporter" className="text-amber-fire hover:underline font-medium">tactical gear exporter</Link> and provider of <Link to="/tactical-gear-wholesale" className="text-amber-fire hover:underline font-medium">tactical gear wholesale</Link> volumes, delivering reliable container-load ocean freight and expedited air courier logistics to distributors worldwide.
            </p>
          </SlideIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-steel-dark/20 border border-white/10">
              <Truck size={20} className="text-amber-fire mb-3" />
              <h4 className="font-display text-lg uppercase text-white-pure mb-2">Sea &amp; Air Logistics</h4>
              <p className="font-sans text-xs text-steel-gray leading-relaxed font-light">
                Direct export corridors via Karachi port for 20ft/40ft ocean container shipments, and DHL/FedEx/Air Cargo partnerships for rapid air delivery within 4 to 6 transit days.
              </p>
            </div>

            <div className="p-6 bg-steel-dark/20 border border-white/10">
              <FileText size={20} className="text-amber-fire mb-3" />
              <h4 className="font-display text-lg uppercase text-white-pure mb-2">Customs &amp; Documentation</h4>
              <p className="font-sans text-xs text-steel-gray leading-relaxed font-light">
                Complete commercial documentation including Commercial Invoices, Packing Lists, Certificates of Origin, and HS code tariff classifications for seamless customs clearance.
              </p>
            </div>

            <div className="p-6 bg-steel-dark/20 border border-white/10">
              <Package size={20} className="text-amber-fire mb-3" />
              <h4 className="font-display text-lg uppercase text-white-pure mb-2">Carton Packaging</h4>
              <p className="font-sans text-xs text-steel-gray leading-relaxed font-light">
                5-ply corrugated heavy export master cartons with waterproof inner polybag linings, strapped with plastic bands and labeled for automated 3PL warehouse intake.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cross-Category Gear Hub */}
      <RelatedGearHub currentPath="/tactical-gear-manufacturer" category="wholesale" />

      {/* Section 5: OEM & Private Label Services + CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-forge-black via-amber-fire/5 to-forge-black pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          <SlideIn from="bottom">
            <span className="font-mono text-xs text-amber-fire uppercase tracking-[0.35em] block mb-3 font-bold">
              Full-Scale OEM / ODM Manufacturing
            </span>
            <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-tight mb-6">
              Scale Your Tactical Brand with Direct Factory Sourcing
            </h2>
            <p className="font-sans text-steel-gray text-base sm:text-lg font-light leading-relaxed mb-10 max-w-2xl mx-auto">
              Eliminate third-party broker markups. Gain direct access to industrial-capacity cutting, stitching, and assembly lines for your next collection of tactical gears, vests, and protective apparel.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/quote"
                className="font-mono text-xs uppercase tracking-widest text-forge-black bg-amber-fire hover:bg-amber-400 font-bold px-10 py-5 transition-all duration-300 shadow-[0_0_30px_rgba(255,106,0,0.3)] hover:shadow-[0_0_40px_rgba(255,106,0,0.5)] cursor-pointer inline-flex items-center gap-3 w-full sm:w-auto justify-center"
              >
                REQUEST BULK OEM QUOTE <ArrowRight size={16} />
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
