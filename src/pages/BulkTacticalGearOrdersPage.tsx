import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Shield, CheckCircle2, ChevronRight, ArrowRight, Factory, Target,
  Layers, Settings, Award, Truck, HelpCircle, Package, Lock, FileText, Clock, DollarSign
} from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { SlideIn, RelatedGearHub } from '../components/ui';

export const BulkTacticalGearOrdersPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useSEO({
    title: 'Bulk Tactical Gear Supplier | US Distributors | MHA Industry',
    description: 'Reliable bulk tactical gear supplier for US distributors and agencies. Contact us for bulk orders of custom-manufactured tactical and military equipment.',
    keywords: 'bulk tactical gear supplier, tactical gear supplier for US distributors, bulk orders',
    canonical: 'https://www.mhaindustry.com/bulk-tactical-gear-orders',
    ogImage: '/hero-1.webp',
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Bulk Tactical Gear Procurement & OEM Manufacturing",
        "serviceType": "B2B Tactical Equipment Wholesale & Contract Production",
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
        "description": "Factory-direct B2B wholesale order processing, bulk tactical gear production, private label branding, and global container logistics for military and law enforcement buyers."
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mhaindustry.com" },
          { "@type": "ListItem", "position": 2, "name": "Bulk Tactical Gear Orders", "item": "https://www.mhaindustry.com/bulk-tactical-gear-orders" }
        ]
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "How do professional buyers apply to place bulk tactical gear orders?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Professional buyers, defense contractors, and tactical brands can apply to initiate a bulk tactical gear order by submitting their bill of materials (BOM), tech pack specifications, target volume, and delivery destination through our Request a Quote portal."
            }
          },
          {
            "@type": "Question",
            "name": "What are the minimum order quantities (MOQ) for bulk tactical equipment?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Our factory MOQ starts at 50 pieces per SKU for custom manufactured tactical vests, plate carriers, and tactical backpacks. Higher volume tiers (250, 500, and 1,000+ units) receive progressive volume discount pricing."
            }
          },
          {
            "@type": "Question",
            "name": "What are the typical lead times for bulk tactical gear manufacturing?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Physical prototypes are produced and dispatched via air courier within 5 to 7 business days. Bulk factory production generally runs 14 to 28 days depending on total order volume and specialized hardware availability."
            }
          },
          {
            "@type": "Question",
            "name": "What shipping methods are available for international bulk orders?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We offer air courier (DHL/FedEx) for urgent sample and pre-production batches, commercial air cargo for mid-sized priority consignments (4-6 days), and sea container shipping (FCL and LCL) through Karachi port for bulk wholesale delivery to major US and international ports."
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
              <Package size={14} /> Professional B2B Procurement Portal
            </div>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl uppercase leading-[0.95] tracking-tight mb-8">
              Bulk Tactical Gear Orders For Professional Buyers
            </h1>
            <p className="font-sans text-steel-gray text-lg sm:text-xl font-light leading-relaxed max-w-3xl mb-10">
              A comprehensive procurement guide for commercial brands, government contractors, law enforcement distributors, and <Link to="/tactical-gear-wholesale" className="text-amber-fire hover:underline font-medium">tactical gear wholesale</Link> buyers. Learn how to navigate factory MOQs, custom private-label branding, streamlined production scheduling, and worldwide export logistics.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/quote"
                className="font-mono text-xs uppercase tracking-widest text-forge-black bg-amber-fire hover:bg-amber-400 font-bold px-8 py-4 transition-all duration-300 shadow-[0_0_25px_rgba(255,106,0,0.2)] hover:shadow-[0_0_35px_rgba(255,106,0,0.4)] cursor-pointer inline-flex items-center gap-3"
              >
                APPLY FOR BULK ORDER QUOTE <ArrowRight size={15} />
              </Link>
              <Link
                to="/tactical-gear-manufacturer"
                className="font-mono text-xs uppercase tracking-widest text-white-pure hover:text-amber-fire border border-white/20 hover:border-amber-fire/60 px-6 py-4 transition-colors bg-steel-dark/40 font-bold inline-flex items-center gap-2"
              >
                TACTICAL GEAR MANUFACTURING &rarr;
              </Link>
            </div>
          </SlideIn>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 pt-12 border-t border-white/10">
            <div className="p-4 bg-steel-dark/20 border border-white/5">
              <span className="font-mono text-[10px] text-white/40 uppercase tracking-widest block mb-1">Standard Entry MOQ</span>
              <span className="font-display text-xl text-amber-fire">50 PCS / STYLE</span>
            </div>
            <div className="p-4 bg-steel-dark/20 border border-white/5">
              <span className="font-mono text-[10px] text-white/40 uppercase tracking-widest block mb-1">Sample Prototype</span>
              <span className="font-display text-xl text-white-pure">5-7 DAYS</span>
            </div>
            <div className="p-4 bg-steel-dark/20 border border-white/5">
              <span className="font-mono text-[10px] text-white/40 uppercase tracking-widest block mb-1">Bulk Lead Time</span>
              <span className="font-display text-xl text-amber-fire">14-28 DAYS</span>
            </div>
            <div className="p-4 bg-steel-dark/20 border border-white/5">
              <span className="font-mono text-[10px] text-white/40 uppercase tracking-widest block mb-1">Incoterms</span>
              <span className="font-display text-xl text-white-pure">FOB / CIF / DDP</span>
            </div>
          </div>
        </div>
      </section>

      {/* Step 1: Minimum Order Quantities */}
      <section className="py-20 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SlideIn from="left">
            <span className="font-mono text-xs text-amber-fire uppercase tracking-[0.3em] block mb-3">Procurement Step 01 // Volume Tiers</span>
            <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-tight mb-6">
              Minimum Order Quantities (MOQ) &amp; Volume Pricing Tiers
            </h2>
            <p className="font-sans text-steel-gray text-base sm:text-lg font-light leading-relaxed max-w-3xl mb-12">
              Unlike consumer retail channels, professional defense procurement relies on volume manufacturing lines to achieve cost efficiency and rigorous batch consistency. When professional buyers initiate a bulk tactical gear order process, understanding MOQ structures is crucial:
            </p>
          </SlideIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-8 bg-steel-dark/20 border border-white/10">
              <span className="font-mono text-xs text-amber-fire font-bold block mb-2">TIER 1 // EVALUATION &amp; PILOT</span>
              <h3 className="font-display text-xl uppercase text-white-pure mb-2">50 - 200 Pieces</h3>
              <p className="font-sans text-xs text-steel-gray font-light leading-relaxed mb-4">
                Ideal for emerging tactical brands launching a signature plate carrier or municipal police departments outfitting specialized tactical entry units.
              </p>
              <ul className="space-y-2 font-mono text-[11px] text-white/70">
                <li className="flex items-center gap-2"><CheckCircle2 size={12} className="text-amber-fire" /> Custom camo selection</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={12} className="text-amber-fire" /> Private label woven tags</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={12} className="text-amber-fire" /> Standard air cargo delivery</li>
              </ul>
            </div>

            <div className="p-8 bg-steel-dark/20 border border-white/10">
              <span className="font-mono text-xs text-amber-fire font-bold block mb-2">TIER 2 // COMMERCIAL SCALE</span>
              <h3 className="font-display text-xl uppercase text-white-pure mb-2">200 - 1,000 Pieces</h3>
              <p className="font-sans text-xs text-steel-gray font-light leading-relaxed mb-4">
                Engineered for established retail distributors, security contractor supply chains, and annual agency equipment refresh contracts.
              </p>
              <ul className="space-y-2 font-mono text-[11px] text-white/70">
                <li className="flex items-center gap-2"><CheckCircle2 size={12} className="text-amber-fire" /> Tiered volume unit discount</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={12} className="text-amber-fire" /> Molded PVC rubber badges</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={12} className="text-amber-fire" /> Priority line scheduling</li>
              </ul>
            </div>

            <div className="p-8 bg-steel-dark/20 border border-white/10">
              <span className="font-mono text-xs text-amber-fire font-bold block mb-2">TIER 3 // DEFENSE CONTRACT</span>
              <h3 className="font-display text-xl uppercase text-white-pure mb-2">1,000+ Pieces</h3>
              <p className="font-sans text-xs text-steel-gray font-light leading-relaxed mb-4">
                Designed for prime defense contractors, nationwide security guard companies, and large-scale military procurement programs.
              </p>
              <ul className="space-y-2 font-mono text-[11px] text-white/70">
                <li className="flex items-center gap-2"><CheckCircle2 size={12} className="text-amber-fire" /> Maximum wholesale margin</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={12} className="text-amber-fire" /> Full ocean container (FCL)</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={12} className="text-amber-fire" /> Dedicated QC station &amp; audit reports</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Step 2: Custom Branding */}
      <section className="py-20 border-b border-white/10 bg-steel-dark/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SlideIn from="left">
            <span className="font-mono text-xs text-amber-fire uppercase tracking-[0.3em] block mb-3">Procurement Step 02 // Identity Integration</span>
            <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-tight mb-6">
              Custom Branding &amp; Private Label Configuration
            </h2>
            <p className="font-sans text-steel-gray text-base sm:text-lg font-light leading-relaxed max-w-3xl mb-12">
              For brands seeking to establish proprietary market equity, MHA Industry delivers comprehensive private label options that transform technical equipment into branded retail assets:
            </p>
          </SlideIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 bg-steel-dark/20 border border-white/10">
              <Award size={20} className="text-amber-fire mb-3" />
              <h4 className="font-display text-lg uppercase text-white-pure mb-2">PVC Rubber Patches</h4>
              <p className="font-sans text-xs text-steel-gray leading-relaxed font-light">
                3D molded waterproof PVC rubber patches with hook backing, custom color-matched to brand pantones and sewn directly onto outer panels.
              </p>
            </div>

            <div className="p-6 bg-steel-dark/20 border border-white/10">
              <Layers size={20} className="text-amber-fire mb-3" />
              <h4 className="font-display text-lg uppercase text-white-pure mb-2">Woven Seam Tags</h4>
              <p className="font-sans text-xs text-steel-gray leading-relaxed font-light">
                High-definition damask woven labels sewn into seams, cummerbund closures, and internal plate bags displaying brand logos, care codes, and lot numbers.
              </p>
            </div>

            <div className="p-6 bg-steel-dark/20 border border-white/10">
              <Settings size={20} className="text-amber-fire mb-3" />
              <h4 className="font-display text-lg uppercase text-white-pure mb-2">Laser-Engraved Hardware</h4>
              <p className="font-sans text-xs text-steel-gray leading-relaxed font-light">
                Custom fiber laser engraving on metal AustriAlpin Cobra buckles, D-rings, zipper pullers, and composite side-release clips.
              </p>
            </div>

            <div className="p-6 bg-steel-dark/20 border border-white/10">
              <Package size={20} className="text-amber-fire mb-3" />
              <h4 className="font-display text-lg uppercase text-white-pure mb-2">Retail Packaging</h4>
              <p className="font-sans text-xs text-steel-gray leading-relaxed font-light">
                Custom printed header cards, branded dust bags, heavy retail polybags, and pre-applied UPC/EAN barcode stickers ready for distribution center scanning.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Step 3: Manufacturing Process & Timelines */}
      <section className="py-20 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SlideIn from="left">
            <span className="font-mono text-xs text-amber-fire uppercase tracking-[0.3em] block mb-3">Procurement Step 03 // Production Schedule</span>
            <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-tight mb-6">
              Manufacturing Process &amp; Production Timelines
            </h2>
            <p className="font-sans text-steel-gray text-base sm:text-lg font-light leading-relaxed max-w-3xl mb-12">
              Predictable delivery schedules are vital for inventory replenishment and military contract fulfillment. Here is our standardized production progression:
            </p>
          </SlideIn>

          <div className="space-y-4">
            {[
              { days: 'DAYS 1 - 3', title: 'Tech Pack Analysis & Commercial Agreement', desc: 'Our technical team analyzes technical drawings, BOM specs, and packaging codes. Formal proforma invoice and milestone schedules are signed under non-disclosure protection.' },
              { days: 'DAYS 4 - 8', title: 'Rapid Prototype Fabrication & Air Dispatch', desc: 'A physical golden sample is handcrafted, dimensional tolerances verified, and dispatched via express DHL air courier to your headquarters for physical fit validation.' },
              { days: 'DAYS 9 - 14', title: 'Material Allocation & CNC Cutting', desc: 'Upon sample sign-off, bulk Cordura fabric rolls, mil-spec webbing spools, and certified hardware enter automated CNC laser-cutting stations.' },
              { days: 'DAYS 15 - 24', title: 'Assembly Line Sewing & In-Line QC', desc: 'Dedicated assembly lines perform structural seam welding, automated bar-tacking, zipper installation, and continuous quality inspection at every work station.' },
              { days: 'DAYS 25 - 28', title: 'Final Inspection, Packaging & Export Dispatch', desc: 'Finished goods undergo AQL 2.5 final inspection, barcode scanning, polybagging, heavy carton crating, and transfer to customs freight forwarding.' }
            ].map((phase, idx) => (
              <div key={idx} className="p-5 bg-steel-dark/20 border border-white/5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <span className="font-mono text-amber-fire font-bold text-xs shrink-0">{phase.days} //</span>
                  <h4 className="font-display text-base uppercase text-white-pure">{phase.title}</h4>
                </div>
                <p className="font-sans text-xs text-steel-gray font-light max-w-lg leading-relaxed">
                  {phase.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Step 4: International Shipping & Export Logistics */}
      <section className="py-20 border-b border-white/10 bg-steel-dark/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SlideIn from="left">
            <span className="font-mono text-xs text-amber-fire uppercase tracking-[0.3em] block mb-3">Procurement Step 04 // Global Freight</span>
            <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-tight mb-6">
              International Shipping, Freight Forwarding &amp; Compliance
            </h2>
            <p className="font-sans text-steel-gray text-base sm:text-lg font-light leading-relaxed max-w-3xl mb-12">
              Based in Sialkot, Pakistan—a recognized world manufacturing center for high-performance sporting and tactical gear—MHA Industry manages end-to-end export documentation:
            </p>
          </SlideIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-steel-dark/20 border border-white/10">
              <Truck size={20} className="text-amber-fire mb-3" />
              <h4 className="font-display text-lg uppercase text-white-pure mb-2">Ocean Freight (FCL / LCL)</h4>
              <p className="font-sans text-xs text-steel-gray leading-relaxed font-light">
                Cost-efficient bulk shipping through Karachi Port with 20ft and 40ft container capacity directly to US West Coast (Long Beach/Oakland), East Coast (New York/Savannah), and European gateway ports.
              </p>
            </div>

            <div className="p-6 bg-steel-dark/20 border border-white/10">
              <Clock size={20} className="text-amber-fire mb-3" />
              <h4 className="font-display text-lg uppercase text-white-pure mb-2">Commercial Air Cargo</h4>
              <p className="font-sans text-xs text-steel-gray leading-relaxed font-light">
                Priority air freight routes from Sialkot/Lahore international airports connecting to major US and European logistics hubs with standard 4-6 business day airport-to-airport transit times.
              </p>
            </div>

            <div className="p-6 bg-steel-dark/20 border border-white/10">
              <FileText size={20} className="text-amber-fire mb-3" />
              <h4 className="font-display text-lg uppercase text-white-pure mb-2">Customs &amp; Tariffs</h4>
              <p className="font-sans text-xs text-steel-gray leading-relaxed font-light">
                Complete commercial paperwork with accurate Harmonized Tariff Schedule (HTS) codes, Generalized System of Preferences (GSP) documentation, and fumigation certificates for frictionless clearance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cross-Category Gear Hub */}
      <RelatedGearHub currentPath="/bulk-tactical-gear-orders" category="wholesale" />

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-forge-black via-amber-fire/5 to-forge-black pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          <SlideIn from="bottom">
            <span className="font-mono text-xs text-amber-fire uppercase tracking-[0.35em] block mb-3 font-bold">
              Ready to Initiate Your Bulk Order?
            </span>
            <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-tight mb-6">
              Connect Directly with Our Factory Manufacturing Team
            </h2>
            <p className="font-sans text-steel-gray text-base sm:text-lg font-light leading-relaxed mb-10 max-w-2xl mx-auto">
              Submit your required quantities, tech packs, and custom branding criteria. Receive a detailed factory-direct quotation and production timeline within 24 hours.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/quote"
                className="font-mono text-xs uppercase tracking-widest text-forge-black bg-amber-fire hover:bg-amber-400 font-bold px-10 py-5 transition-all duration-300 shadow-[0_0_30px_rgba(255,106,0,0.3)] hover:shadow-[0_0_40px_rgba(255,106,0,0.5)] cursor-pointer inline-flex items-center gap-3 w-full sm:w-auto justify-center"
              >
                REQUEST BULK ORDER QUOTATION <ArrowRight size={16} />
              </Link>
              <Link
                to="/contact"
                className="font-mono text-xs uppercase tracking-widest text-white-pure hover:text-amber-fire border border-white/20 hover:border-amber-fire/60 px-8 py-5 transition-colors bg-steel-dark/40 font-bold w-full sm:w-auto justify-center inline-flex items-center gap-2"
              >
                CONTACT B2B SPECIALIST &rarr;
              </Link>
            </div>
          </SlideIn>
        </div>
      </section>
    </div>
  );
};
