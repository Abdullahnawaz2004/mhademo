import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Shield, CheckCircle2, ChevronRight, ArrowRight, Factory, Target,
  Layers, Settings, Award, Truck, HelpCircle, Package, Lock, Crosshair
} from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { SlideIn, RelatedGearHub } from '../components/ui';

export const TacticalVestManufacturerPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useSEO({
    title: 'Tactical Vest Manufacturer | Custom Factory | MHA Industry',
    description: 'Leading tactical vest manufacturer offering custom tactical vest production. Our tactical vest factory delivers modular and scalable body armor carriers.',
    keywords: 'tactical vest manufacturer, custom tactical vest, tactical vest factory',
    canonical: 'https://www.mhaindustry.com/tactical-vest-manufacturer',
    ogImage: '/police.webp',
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Custom Tactical Vest Manufacturing & OEM Production",
        "serviceType": "Tactical Vest & Military Equipment Contract Manufacturing",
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
        "description": "Full-spectrum B2B tactical vest manufacturing, modular tactical vest production, army vest engineering, and private label OEM supply for defense contractors and tactical brands."
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mhaindustry.com" },
          { "@type": "ListItem", "position": 2, "name": "Tactical Gear Manufacturer", "item": "https://www.mhaindustry.com/tactical-gear-manufacturer" },
          { "@type": "ListItem", "position": 3, "name": "Tactical Vest Manufacturer", "item": "https://www.mhaindustry.com/tactical-vest-manufacturer" }
        ]
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What is the minimum order quantity (MOQ) for custom tactical vest manufacturing?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Our standard minimum order quantity is 50 pieces per SKU for custom tactical vest production. We accommodate initial prototype sampling in 5 to 7 business days before scaling to full production runs."
            }
          },
          {
            "@type": "Question",
            "name": "Can you manufacture custom tactical vest for men with specific ergonomic sizing?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, we engineer each tactical vest for men with anatomical load-distribution geometry, multi-point cummerbund adjustments, and contoured shoulder padding to ensure high-mobility fit across all standard sizes from Small to 4XL."
            }
          },
          {
            "@type": "Question",
            "name": "What fabrics and thread standards are used in your army vest and modular tactical vest lines?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We manufacture utilizing genuine 1000D and 500D CORDURA nylon, Mil-Spec VT-295 bonded nylon thread with automated computerized bar-tacking, laser-cut composite laminates, and genuine Duraflex or ROC quick-release hardware."
            }
          },
          {
            "@type": "Question",
            "name": "Do you provide OEM and private label branding on tactical vests?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We provide end-to-end private label manufacturing including woven brand labels, laser-engraved hardware, PVC molded patches, custom camouflage patterns, and retail packaging ready for distribution."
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
              <Shield size={14} /> Factory Direct Tactical Vest Manufacturer
            </div>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl uppercase leading-[0.95] tracking-tight mb-8">
              Custom Tactical Vest Manufacturer &amp; OEM Supplier
            </h1>
            <p className="font-sans text-steel-gray text-lg sm:text-xl font-light leading-relaxed max-w-3xl mb-10">
              MHA Industry is a premier contract manufacturer and direct OEM supplier specializing in engineering high-durability <strong className="text-white-pure">tactical vest</strong> platforms, rugged <strong className="text-white-pure">tactical vest for men</strong>, specialized <strong className="text-white-pure">modular tactical vest</strong> configurations, and combat-proven <strong className="text-white-pure">army vest</strong> platforms for defense agencies, security contractors, and global tactical brands.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/quote"
                className="font-mono text-xs uppercase tracking-widest text-forge-black bg-amber-fire hover:bg-amber-400 font-bold px-8 py-4 transition-all duration-300 shadow-[0_0_25px_rgba(255,106,0,0.2)] hover:shadow-[0_0_35px_rgba(255,106,0,0.4)] cursor-pointer inline-flex items-center gap-3"
              >
                REQUEST BULK MANUFACTURING QUOTE <ArrowRight size={15} />
              </Link>
              <Link
                to="/plate-carrier-manufacturer"
                className="font-mono text-xs uppercase tracking-widest text-white-pure hover:text-amber-fire border border-white/20 hover:border-amber-fire/60 px-6 py-4 transition-colors bg-steel-dark/40 font-bold inline-flex items-center gap-2"
              >
                VIEW PLATE CARRIER LINE <ChevronRight size={14} />
              </Link>
            </div>
          </SlideIn>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 pt-12 border-t border-white/10">
            <div className="p-4 bg-steel-dark/20 border border-white/5">
              <span className="font-mono text-[10px] text-white/40 uppercase tracking-widest block mb-1">Standard MOQ</span>
              <span className="font-display text-2xl text-amber-fire">50 PIECES</span>
            </div>
            <div className="p-4 bg-steel-dark/20 border border-white/5">
              <span className="font-mono text-[10px] text-white/40 uppercase tracking-widest block mb-1">Rapid Prototyping</span>
              <span className="font-display text-2xl text-white-pure">5-7 DAYS</span>
            </div>
            <div className="p-4 bg-steel-dark/20 border border-white/5">
              <span className="font-mono text-[10px] text-white/40 uppercase tracking-widest block mb-1">Monthly Capacity</span>
              <span className="font-display text-2xl text-amber-fire">35,000+ UNITS</span>
            </div>
            <div className="p-4 bg-steel-dark/20 border border-white/5">
              <span className="font-mono text-[10px] text-white/40 uppercase tracking-widest block mb-1">Export Compliance</span>
              <span className="font-display text-2xl text-white-pure">GLOBAL B2B</span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Tactical Vest Manufacturing Solutions */}
      <section className="py-20 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SlideIn from="left">
            <span className="font-mono text-xs text-amber-fire uppercase tracking-[0.3em] block mb-3">Section 01 // Engineering Solutions</span>
            <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-tight mb-6">
              Tactical Vest Manufacturing Solutions for Modern Defense
            </h2>
          </SlideIn>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mt-8">
            <div className="space-y-6 font-sans text-steel-gray leading-relaxed font-light">
              <p>
                In high-threat tactical environments, the performance of a <strong className="text-white-pure">tactical vest</strong> can determine operator survivability and mission success. At MHA Industry, our specialized cutting and sewing production facilities are tailored for end-to-end tactical load-carriage production. We manufacture purpose-built equipment that balances ergonomic agility with maximum load-bearing integrity.
              </p>
              <p>
                When engineering a durable <strong className="text-white-pure">tactical vest for men</strong>, operator biomechanics dictate every stitch and panel cut. Tactical operators, special response teams, and infantry personnel require load distribution systems that eliminate hot spots across the trapezius and clavicle while preserving full range of motion during dynamic weapon manipulation. Whether manufacturing lightweight low-profile carriers or high-coverage platforms, every <strong className="text-white-pure">tactical tactical vest</strong> we produce undergoes exhaustive stress testing. For guidance on selecting the right platform, read our guide on <Link to="/blog/choose-tactical-vest-professional-use" className="text-amber-fire hover:underline font-medium">how to choose a tactical vest for professional use</Link>.
              </p>
              <p>
                Our facility integrates automated CAD pattern nesting, CNC laser-cutting stations, and computerized heavy-duty bar-tack sewing machines capable of stitching through multi-layered 1000D Cordura, high-tenacity hypalon laminates, and dense hook-and-loop closure fields without tension failure. For a deeper look at modular design principles, read our guide on <Link to="/blog/understanding-modular-tactical-vest-systems" className="text-amber-fire hover:underline font-medium">understanding modular tactical vest systems</Link>.
              </p>
            </div>
            <div className="p-8 bg-steel-dark/20 border border-white/10 relative">
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-amber-fire" />
              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-amber-fire" />
              <h3 className="font-mono text-sm uppercase text-amber-fire tracking-wider font-bold mb-4 flex items-center gap-2">
                <Factory size={16} /> Technical Production Benchmark
              </h3>
              <ul className="space-y-3 font-sans text-sm text-steel-gray">
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={16} className="text-amber-fire shrink-0 mt-1" />
                  <span><strong className="text-white-pure">Tensile Strength:</strong> Mil-Spec VT-295 bonded nylon thread rated for extreme shear loads.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={16} className="text-amber-fire shrink-0 mt-1" />
                  <span><strong className="text-white-pure">Abrasion Resistance:</strong> Genuine 1000D and 500D CORDURA nylon with DWR polyurethane coating.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={16} className="text-amber-fire shrink-0 mt-1" />
                  <span><strong className="text-white-pure">Thermal Dissipation:</strong> Antimicrobial 3D spacer mesh interior lining preventing thermal buildup.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={16} className="text-amber-fire shrink-0 mt-1" />
                  <span><strong className="text-white-pure">Modular Egress:</strong> Rapid-release hardware integrations rated for single-motion emergency ditching.</span>
                </li>
              </ul>
              <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
                <span className="font-mono text-xs text-white/60 uppercase">Direct Factory OEM</span>
                <Link to="/contact" className="font-mono text-xs text-amber-fire hover:underline uppercase tracking-wider">Consult Engineers &rarr;</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Types of Tactical Vests */}
      <section className="py-20 border-b border-white/10 bg-steel-dark/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SlideIn from="left">
            <span className="font-mono text-xs text-amber-fire uppercase tracking-[0.3em] block mb-3">Section 02 // Product Classifications</span>
            <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-tight mb-6">
              Types of Tactical Vests Engineered at Scale
            </h2>
            <p className="font-sans text-steel-gray text-base sm:text-lg font-light leading-relaxed max-w-3xl mb-12">
              From modular MOLLE platforms to rugged defense-issue body armor carriers, we manufacture distinct platform classes customized to client tender technical specifications.
            </p>
          </SlideIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="p-8 bg-steel-dark/20 border border-white/10 hover:border-amber-fire/50 transition-all flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 border border-amber-fire/40 flex items-center justify-center text-amber-fire mb-6">
                  <Layers size={20} />
                </div>
                <h3 className="font-display text-xl uppercase text-white-pure mb-3">Modular Tactical Vest Systems</h3>
                <p className="font-sans text-sm text-steel-gray font-light leading-relaxed mb-6">
                  Our <strong className="text-white-pure">modular tactical vest</strong> platforms feature high-density laser-cut PALS matrices or traditional reinforced nylon webbing. Operators can hot-swap magazine pouches, medical IFAK packs, radio holsters, and hydration bladders based on mission profiles. Includes internal cummerbund stabilizers and side-plate pocket compatibility. An excellent example of this is the <Link to="/product/mha-modular-combat-plate-carrier" className="text-amber-fire hover:underline font-medium">MHA Modular Combat Plate Carrier</Link>. Explore our <Link to="/blog/load-bearing-vest-guide-tactical-users" className="text-amber-fire hover:underline font-medium">tactical load bearing vest guide</Link> for ergonomic weight balancing insights.
                </p>
              </div>
              <div className="pt-4 border-t border-white/10 font-mono text-xs text-amber-fire uppercase tracking-wider font-bold">
                MOLLE / PALS COMPATIBLE
              </div>
            </div>

            {/* Card 2 */}
            <div className="p-8 bg-steel-dark/20 border border-white/10 hover:border-amber-fire/50 transition-all flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 border border-amber-fire/40 flex items-center justify-center text-amber-fire mb-6">
                  <Shield size={20} />
                </div>
                <h3 className="font-display text-xl uppercase text-white-pure mb-3">Military &amp; Army Vest Lines</h3>
                <p className="font-sans text-sm text-steel-gray font-light leading-relaxed mb-6">
                  Built to rigorous defense standards, our specialized <Link to="/military-tactical-vest" className="text-amber-fire hover:underline font-bold">military tactical vest</Link> and army vest designs accommodate standard SAPI and ESAPI Level III/IV ballistic hard plates alongside wrap-around soft armor inserts. Built with reinforced drag handles rated to 150kg tensile load and reinforced shoulder epaulets for field combat operations.
                </p>
              </div>
              <div className="pt-4 border-t border-white/10 font-mono text-xs text-amber-fire uppercase tracking-wider font-bold">
                BALLISTIC PLATE READY
              </div>
            </div>

            {/* Card 3 */}
            <div className="p-8 bg-steel-dark/20 border border-white/10 hover:border-amber-fire/50 transition-all flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 border border-amber-fire/40 flex items-center justify-center text-amber-fire mb-6">
                  <Target size={20} />
                </div>
                <h3 className="font-display text-xl uppercase text-white-pure mb-3">Low-Profile &amp; Recon Vests</h3>
                <p className="font-sans text-sm text-steel-gray font-light leading-relaxed mb-6">
                  Engineered for covert reconnaissance, executive protection, and tactical surveillance units. These ultra-lightweight vests feature sleek elastic cummerbunds, concealed armor pockets, and breathable 4-way stretch side wings that minimize print under overt outer clothing.
                </p>
              </div>
              <div className="pt-4 border-t border-white/10 font-mono text-xs text-amber-fire uppercase tracking-wider font-bold">
                COVERT &amp; SLICK PROFILE
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Custom Tactical Vest Production */}
      <section className="py-20 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SlideIn from="left">
            <span className="font-mono text-xs text-amber-fire uppercase tracking-[0.3em] block mb-3">Section 03 // Custom OEM Capabilities</span>
            <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-tight mb-6">
              Custom Tactical Vest Production: From Tech Pack to Mass Volume
            </h2>
            <p className="font-sans text-steel-gray text-base sm:text-lg font-light leading-relaxed max-w-3xl mb-12">
              We empower tactical brands, government suppliers, and defense wholesalers to develop proprietary tactical vest designs backed by industrial-grade Pakistani manufacturing infrastructure.
            </p>
          </SlideIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 bg-steel-dark/20 border border-white/10">
              <span className="font-mono text-xs text-amber-fire font-bold block mb-2">01 // CUSTOM DESIGNS</span>
              <h4 className="font-display text-lg uppercase text-white-pure mb-2">Bespoke Patterning</h4>
              <p className="font-sans text-xs text-steel-gray leading-relaxed">
                Send your technical drawings, 3D CAD files, or physical reference samples. Our master patternmakers generate scalable grading from size XS through 4XL.
              </p>
            </div>

            <div className="p-6 bg-steel-dark/20 border border-white/10">
              <span className="font-mono text-xs text-amber-fire font-bold block mb-2">02 // MATERIALS</span>
              <h4 className="font-display text-lg uppercase text-white-pure mb-2">Certified Fabrics</h4>
              <p className="font-sans text-xs text-steel-gray leading-relaxed">
                Choose from 500D/1000D Cordura, heavy-duty ballistic nylon, Hypalon composite laminates, flame-retardant treated blends, and NIR-compliant fabrics.
              </p>
            </div>

            <div className="p-6 bg-steel-dark/20 border border-white/10">
              <span className="font-mono text-xs text-amber-fire font-bold block mb-2">03 // COLOR &amp; CAMO</span>
              <h4 className="font-display text-lg uppercase text-white-pure mb-2">Military Patterns</h4>
              <p className="font-sans text-xs text-steel-gray leading-relaxed">
                Full-spectrum camouflage and tactical solid dyes: MultiCam, Ranger Green, Coyote Brown, Wolf Grey, All-Black Tactical, Olive Drab, and Desert Tan.
              </p>
            </div>

            <div className="p-6 bg-steel-dark/20 border border-white/10">
              <span className="font-mono text-xs text-amber-fire font-bold block mb-2">04 // BRANDING</span>
              <h4 className="font-display text-lg uppercase text-white-pure mb-2">Private Label</h4>
              <p className="font-sans text-xs text-steel-gray leading-relaxed">
                Precision laser-engraved hardware, PVC molded badges, jacquard woven tags, custom care labels, barcode hangtags, and bulk export packaging.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Tactical Vest Applications */}
      <section className="py-20 border-b border-white/10 bg-steel-dark/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SlideIn from="left">
            <span className="font-mono text-xs text-amber-fire uppercase tracking-[0.3em] block mb-3">Section 04 // Field Deployment</span>
            <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-tight mb-6">
              Tactical Vest Applications Across Professional Sectors
            </h2>
          </SlideIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
            <div className="p-8 bg-steel-dark/20 border border-white/10">
              <h3 className="font-display text-xl uppercase text-amber-fire mb-3 flex items-center gap-2">
                <Crosshair size={18} /> Military &amp; Defense Forces
              </h3>
              <p className="font-sans text-sm text-steel-gray leading-relaxed font-light">
                Infantry frontline deployment, special reconnaissance battalions, airborne units, and amphibious assault detachments requiring salt-water resistant, heavy load-bearing combat carriers built to withstand extreme desert, jungle, and arctic field operational demands.
              </p>
            </div>

            <div className="p-8 bg-steel-dark/20 border border-white/10">
              <h3 className="font-display text-xl uppercase text-amber-fire mb-3 flex items-center gap-2">
                <Shield size={18} /> Law Enforcement &amp; SWAT Teams
              </h3>
              <p className="font-sans text-sm text-steel-gray leading-relaxed font-light">
                Metropolitan police departments, SWAT entry squads, canine handlers, and active-shooter rapid response units demanding quick-donning carrier systems with modular pouch attachment grids, high-visibility agency patches, and integral soft-armor collar/groin protection attachments.
              </p>
            </div>

            <div className="p-8 bg-steel-dark/20 border border-white/10">
              <h3 className="font-display text-xl uppercase text-amber-fire mb-3 flex items-center gap-2">
                <Lock size={18} /> Private Security &amp; Protective Details
              </h3>
              <p className="font-sans text-sm text-steel-gray leading-relaxed font-light">
                Private military contractors (PMCs), cash-in-transit security guards, maritime protection personnel, and close protection officers seeking customizable overt and semi-covert tactical carriers with modular radio and non-lethal equipment retention holsters.
              </p>
            </div>

            <div className="p-8 bg-steel-dark/20 border border-white/10">
              <h3 className="font-display text-xl uppercase text-amber-fire mb-3 flex items-center gap-2">
                <Award size={18} /> Outdoor &amp; Search and Rescue Professionals
              </h3>
              <p className="font-sans text-sm text-steel-gray leading-relaxed font-light">
                Wildland tactical firefighters, mountain search and rescue (SAR) technicians, and tactical medical responders who rely on ergonomic vest platforms with trauma kit integration, reflective piping, high-tensile extraction drag loops, and hydration routing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Internal Linking & Category Hub */}
      <RelatedGearHub currentPath="/tactical-vest-manufacturer" category="armor" />

      {/* Section 5: OEM and Private Label Tactical Vest Manufacturing + CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-forge-black via-amber-fire/5 to-forge-black pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          <SlideIn from="bottom">
            <span className="font-mono text-xs text-amber-fire uppercase tracking-[0.35em] block mb-3 font-bold">
              OEM &amp; Private Label Partnership
            </span>
            <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-tight mb-6">
              Launch Your Custom Tactical Vest Line with Direct Factory Pricing
            </h2>
            <p className="font-sans text-steel-gray text-base sm:text-lg font-light leading-relaxed mb-10 max-w-2xl mx-auto">
              Partner with MHA Industry to bypass trading intermediaries. Benefit from true factory-direct wholesale pricing, strict MIL-SPEC quality verification, and reliable international sea or air container logistics to the USA, Europe, and worldwide.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/quote"
                className="font-mono text-xs uppercase tracking-widest text-forge-black bg-amber-fire hover:bg-amber-400 font-bold px-10 py-5 transition-all duration-300 shadow-[0_0_30px_rgba(255,106,0,0.3)] hover:shadow-[0_0_40px_rgba(255,106,0,0.5)] cursor-pointer inline-flex items-center gap-3 w-full sm:w-auto justify-center"
              >
                REQUEST BULK MANUFACTURING QUOTE <ArrowRight size={16} />
              </Link>
              <Link
                to="/tactical-gear-manufacturer"
                className="font-mono text-xs uppercase tracking-widest text-white-pure hover:text-amber-fire border border-white/20 hover:border-amber-fire/60 px-8 py-5 transition-colors bg-steel-dark/40 font-bold w-full sm:w-auto justify-center inline-flex items-center gap-2"
              >
                EXPLORE ALL TACTICAL GEAR &rarr;
              </Link>
            </div>
          </SlideIn>
        </div>
      </section>
    </div>
  );
};
