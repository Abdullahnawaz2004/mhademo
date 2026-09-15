import React, { useState, useEffect, useRef, FormEvent, useCallback, useMemo, memo } from 'react';
import { Link, NavLink, useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence, useInView, animate, useMotionValue, useScroll, useMotionValueEvent } from 'motion/react';
import {
  Shield, MapPin, Mail, Phone, Globe, Menu, X, ChevronRight, ChevronLeft, Settings,
  Truck, Zap, Instagram, Facebook, Twitter, Linkedin, Plus, Search, ArrowRight, Factory,
  Target, Box, Activity, Grid, PenTool, Cpu, FileText, Layers, Tag, FlaskConical,
  Crosshair, HeartPulse, Siren, Backpack
} from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { handleGlobalNavClick } from '../utils/navigation';
import { SlideIn } from '../components/ui';


export const TacticalGearManufacturingBlogPost = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  useSEO({
    title: 'The Complete Guide to Tactical Gear Manufacturing | MHA Industry',
    description: 'A comprehensive guide to tactical and military gear manufacturing — covering 1000D CORDURA fabrics, MOLLE system production, ballistic panel integration, OEM processes, quality standards, and how to source from a certified tactical gear manufacturer in 2025.',
    keywords: 'tactical gear manufacturer, military gear manufacturing, OEM tactical equipment, MOLLE system manufacturer, 1000D CORDURA tactical gear, ballistic vest manufacturer, police gear manufacturer, tactical backpack manufacturer, military equipment supplier USA, tactical gear supplier Europe, custom tactical gear OEM, military webbing manufacturer, law enforcement equipment manufacturer, tactical vest production, body armor manufacturer, military bag manufacturer, CORDURA fabric military, modular tactical equipment, defense equipment supplier, tactical gear wholesale, military gear private label, custom plate carrier manufacturer, combat gear manufacturer, field gear manufacturer, tactical pouches manufacturer, military gear standards, NIJ certified gear, NATO standard military equipment, tactical gear export, defense procurement supplier',
    canonical: 'https://www.mhaindustry.com/blog/tactical-gear-manufacturing-guide',
    ogImage: '/c-55.webp',
  
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": "The Complete Guide to Tactical Gear Manufacturing | MHA Industry",
        "description": "A comprehensive guide to tactical and military gear manufacturing — covering 1000D CORDURA fabrics, MOLLE system production, ballistic panel integration, OEM processes, quality standards, and how to source from a certified tactical gear manufacturer in 2025.",
        "image": "https://www.mhaindustry.com/c-55.webp",
        "author": { "@type": "Organization", "name": "MHA Industry Tactical Gear Manufacturer" },
        "publisher": {
          "@type": "Organization",
          "name": "MHA Industry",
          "logo": { "@type": "ImageObject", "url": "https://www.mhaindustry.com/logo.webp" }
        },
        "mainEntityOfPage": "https://www.mhaindustry.com/blog/tactical-gear-manufacturing-guide"
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mhaindustry.com" },
          { "@type": "ListItem", "position": 2, "name": "Tactical Blog", "item": "https://www.mhaindustry.com/blog" },
          { "@type": "ListItem", "position": 3, "name": "The Complete Guide to Tactical Gear Manufacturing | MHA Industry", "item": "https://www.mhaindustry.com/blog/tactical-gear-manufacturing-guide" }
        ]
      }
    ],
  });

  const sections = [
    {
      id: 'materials',
      tag: '01',
      title: 'Materials & Fabrics: The Foundation of Tactical Excellence',
      content: [
        `The quality of any tactical or military gear begins at the material selection stage. Professional-grade tactical equipment demands fabrics that can withstand extreme abuse in operational environments — from desert heat and Arctic cold to combat stress and repeated washing cycles.`,
        `**1000D CORDURA® Nylon** remains the gold standard for tactical load-bearing equipment worldwide. Developed by INVISTA, 1000-Denier CORDURA is a ballistic nylon fabric known for exceptional abrasion resistance, tear resistance, and dimensional stability. The "1000D" denotes the denier weight — a measure of thread thickness — making it significantly heavier and more durable than consumer-grade nylons. For military plate carriers, tactical backpacks, and MOLLE pouches, 1000D CORDURA is the material of choice among US military and NATO procurement agencies.`,
        `**500D CORDURA®** offers a lighter-weight alternative while maintaining excellent durability standards. It is commonly used for tactical accessories, lightweight patrol packs, and urban carry gear where weight savings matter without compromising field performance.`,
        `**NYCO (Nylon-Cotton Blend Ripstop)** fabrics are widely used for tactical uniforms, field shirts, and combat trousers. The nylon-cotton blend delivers the moisture management of natural cotton with the strength and quick-dry properties of synthetic fibers. NATO militaries and US Army uniform specifications frequently call for NYCO ripstop fabrics in MIL-SPEC blends.`,
        `**Ballistic-Grade Fabrics** — including woven ultra-high-molecular-weight polyethylene (UHMWPE) and aramid fibers (Kevlar®, Twaron®) — are used in body armor panels, plate carrier soft armor inserts, and blast protection apparel. These materials are certified to NIJ (National Institute of Justice) standards and STANAG ballistic protection levels used by NATO forces.`,
        `**High-Visibility and NOMEX® Fabrics** serve specialized niches in law enforcement (hi-vis police vests) and military aviation or vehicle crew gear (flame-resistant flight suits and tanker uniforms). NOMEX aramid fibers provide inherent flame resistance, a critical requirement for vehicle crew, EOD operators, and fire rescue first responders.`,
      ],
    },
    {
      id: 'molle',
      tag: '02',
      title: 'MOLLE System Manufacturing: Precision Webbing & Integration',
      content: [
        `The **Modular Lightweight Load-carrying Equipment (MOLLE)** system is a US military standard modular attachment system that has become the global benchmark for tactical load-bearing equipment. Understanding MOLLE manufacturing is essential for any tactical gear producer targeting US military, law enforcement, NATO, or commercial tactical markets.`,
        `MOLLE webbing consists of rows of heavy-duty nylon webbing loops sewn onto tactical panels, vests, and backpacks at precise 1-inch intervals. The spacing is standardized so that MOLLE-compatible accessories — pouches, holsters, radio holders, first-aid kits — can be securely attached via ALICE clips, Malice clips, or woven polymer buckles.`,
        `**Precision stitching is critical.** MOLLE webbing rows must be sewn with reinforced box-X stitch patterns at load-bearing stress points. Industrial sewing machines with programmable stitch controls produce consistent, high-density stitching at the anchor points. Any deviation in stitch density or webbing spacing causes compatibility issues with MOLLE accessories — a defect that fails military quality audits.`,
        `**Bar-Tack reinforcement** at webbing endpoints prevents fraying and distributes load stress evenly across attachment points. Tactical gear manufacturers use industrial bar-tacking machines that concentrate dozens of zigzag stitches in a tight horizontal band at every webbing edge.`,
        `Modern MOLLE production at certified manufacturers like MHA Industry involves multi-stage in-line inspection: webbing tension testing, stitch density measurement, load pull testing on completed MOLLE panels, and final visual inspection against technical pattern drawings provided by buyers or developed in-house during OEM sampling.`,
      ],
    },
    {
      id: 'production',
      tag: '03',
      title: 'Tactical Gear Production Processes: From Pattern to Final Product',
      content: [
        `World-class tactical gear manufacturing is a multi-stage industrial process requiring specialized equipment, trained technical staff, and rigorous quality management systems. Here is a step-by-step walkthrough of how professional tactical equipment moves from design brief to finished product:`,
        `**Pattern Development & Grading.** Every tactical product begins with a precision technical pattern. Pattern makers — often called "technical designers" in the defense industry — create flat 2D templates for each component of a tactical item: front panels, back panels, shoulder straps, side pockets, zipper bays, and MOLLE fields. Pattern grading scales these templates across multiple sizes (S/M/L/XL) while maintaining precise proportions and fit.`,
        `**Material Cutting.** Industrial cutting systems — computer-controlled cutting machines (CNC cutters) or manual die-cutting presses — cut bulk fabric into component pieces with tolerances as tight as ±1mm. Laser cutting systems are increasingly used for high-precision components, particularly internal frame sheets and stiffener inserts.`,
        `**Sub-Assembly.** Components are joined in sub-assembly stages before main assembly. Straps are folded and stitched, buckles are attached, zipper tapes are sewn to panel edges, and MOLLE webbing rows are precision-sewn onto panels. Dividing the work into sub-assemblies improves production efficiency and allows parallel quality checks.`,
        `**Main Assembly.** Sub-assemblies are joined into the complete product. Industrial programmable lockstitch machines, bartack machines, and overlock machines perform different stitching roles. Main panel closures, hip belt attachments, back panel integration, and final hardware assembly all occur at this stage.`,
        `**Finishing & Hardware.** Buckles, D-rings, compression straps, drawcord loops, and zipper pulls are installed and function-tested. Velcro patches, embroidery logos, heat-transferred labels, and woven ID tags are applied. Products are inspected for alignment, symmetry, and hardware function.`,
        `**Quality Control & Testing.** Finished products undergo multi-stage QC including physical pull tests on all load-bearing seams (minimum 50-100 lbs pull force), zipper function tests, hardware buckle cycle tests, and dimensional conformance checks against technical specification sheets. Products failing any QC checkpoint are quarantined for repair or rejection.`,
      ],
    },
    {
      id: 'standards',
      tag: '04',
      title: 'Quality Standards & Certifications: What US & European Buyers Require',
      content: [
        `Tactical gear sold to US military, US law enforcement, European NATO forces, and major commercial markets must meet rigorous quality and safety standards. Here is a breakdown of the most important certifications and specifications buyers should understand:`,
        `**MIL-SPEC (Military Specifications).** US military procurement is governed by MIL-SPEC standards covering materials, construction methods, dimensional tolerances, and testing protocols. Common MIL-SPEC references include MIL-A-8625 (anodizing), MIL-W-4088 (webbing), and MIL-DTL-6645 (nylon fabric). Tactical gear manufacturers supplying DSCA (Defense Security Cooperation Agency) or direct DoD channels must demonstrate MIL-SPEC compliance.`,
        `**NIJ Standards (National Institute of Justice).** Body armor and ballistic protection products sold in the USA must be certified to NIJ 0101.06 or the updated NIJ 0101.07 standard. NIJ certification requires laboratory ballistic testing by NIJ-approved laboratories and ongoing follow-up testing to maintain certification status. Law enforcement tactical vest manufacturers must maintain active NIJ certification for ballistic panels.`,
        `**NATO STANAG Standards.** NATO Standardization Agreements (STANAGs) define interoperability requirements for equipment used by NATO member nation forces. STANAG 2920 covers ballistic protection levels; STANAG 4569 covers armor for vehicles. European military procurement agencies in Germany, France, UK, Poland, and the Nordics increasingly require STANAG compliance for tactical gear purchases.`,
        `**ISO 9001:2015 Quality Management Systems.** ISO 9001 certification demonstrates that a manufacturer has implemented systematic quality management processes, document control, corrective action procedures, and continuous improvement frameworks. For European buyers and institutional procurement agencies worldwide, ISO 9001 certification is often a minimum requirement for supplier approval.`,
        `**REACH & OEKO-TEX® Standards (Europe).** European buyers — particularly commercial tactical brands in Germany, UK, France, Scandinavia, and Benelux — often require REACH compliance (EU chemical safety regulation) and OEKO-TEX® Standard 100 certification on textile inputs to ensure materials are free from harmful substances. Tactical gear manufacturers exporting to European markets must verify REACH compliance in their material supply chains.`,
        `**CE Marking (Europe).** Certain protective equipment categories — including ballistic vests, stab-resistant jackets, and cut-resistant gloves — require CE marking under EU Regulation 2016/425 on Personal Protective Equipment (PPE). European law enforcement and security agency procurement mandates CE-marked protective gear for officer safety.`,
      ],
    },
    {
      id: 'oem',
      tag: '05',
      title: 'OEM & Private Label Tactical Gear: Building Your Brand',
      content: [
        `**Original Equipment Manufacturing (OEM)** is the preferred model for tactical gear brands that want to focus on design, marketing, and distribution while leveraging specialized manufacturing expertise. In an OEM model, the brand provides specifications, design concepts, or reference samples, and the manufacturer produces finished goods under the brand's label.`,
        `The global OEM tactical gear market is estimated at over $8 billion annually, driven by growing demand from US law enforcement agencies, European security forces, military allied nations (via DSCA Foreign Military Sales), and the rapidly expanding commercial tactical/outdoor segment served by brands like 5.11 Tactical, Condor Outdoor, and Helikon-Tex.`,
        `**Private Label manufacturing** takes OEM a step further — the manufacturer produces a standard product line that the brand labels with its own name, logo, and packaging. Private label is ideal for startups entering the tactical market or established retailers wanting to offer house-brand tactical gear alongside established brands.`,
        `Key factors in choosing an OEM tactical gear manufacturer include:`,
        `**Production Capacity.** Can the manufacturer handle your volume requirements — both minimum order quantities (MOQs) and maximum capacity for scaling? Leading tactical OEM manufacturers handle MOQs ranging from 30-50 units for specialty items (plate carriers, riot suits) to 200-500 units for accessories and pouches.`,
        `**R&D and Sampling Capability.** The best OEM manufacturers maintain in-house R&D teams that can transform a design brief or reference sketch into a physical prototype within 7-14 working days. Rapid prototyping is essential for bringing new tactical products to market quickly.`,
        `**Material Sourcing Transparency.** Professional OEM manufacturers document material specifications — fabric type, denier, weight, weave pattern, coating, and supplier — so buyers can verify compliance with their brand standards and export/import regulations.`,
        `**Quality Management.** Request documented QC processes, including in-line inspection procedures, final inspection protocols, and third-party audit reports. Reputable tactical gear OEM manufacturers welcome factory audits and provide full production documentation.`,
        `**Global Logistics & Export Experience.** A capable OEM manufacturer handles export documentation, customs compliance, packing specifications, and international shipping logistics. Experience exporting to the USA (US Customs clearance, HTS classification, FDA compliance for certain items) and Europe (EU Customs, CE marking, REACH) is a critical differentiator.`,
      ],
    },
    {
      id: 'sourcing',
      tag: '06',
      title: 'Sourcing Tactical Gear for US & European Markets: Key Considerations',
      content: [
        `Whether you are a US tactical brand sourcing your private label product line, a European law enforcement agency procuring field equipment, or a defense procurement agency managing an allied nation supply program, sourcing high-quality tactical gear requires careful supplier evaluation.`,
        `**USA Market Sourcing.** The US tactical market is served by a mix of domestic manufacturers (primarily for Berry Amendment-compliant government contracts), Mexican nearshore manufacturers (USMCA trade benefits), and Asian manufacturers for commercial and export markets. Key import considerations include Section 301 tariffs on certain Chinese-origin goods, HS tariff classification for tactical gear (typically HS 6211 for combat uniforms, 6210 for protection apparel, 6307 for other made-up textile articles), and CBP (Customs and Border Protection) country of origin marking requirements.`,
        `**European Market Sourcing.** European buyers benefit from EU-Turkey Customs Union trade arrangements and EU GSP+ preference schemes covering tactical gear from eligible developing countries. EU import duties on tactical gear typically range from 6.3% to 12% depending on product category. REACH compliance documentation and CE marking for PPE categories are mandatory for EU market entry.`,
        `**Pakistan as a Tactical Gear Manufacturing Hub.** Pakistan's textile and tactical gear manufacturing sector represents one of the world's most competitive sources for high-quality OEM tactical equipment. Pakistani tactical gear manufacturers — concentrated in Sialkot (leather and sports goods), Karachi (industrial textiles), and the Punjab export processing zones — supply major US and European tactical brands, military surplus traders, and government procurement programs.`,
        `Pakistan benefits from strong expertise in 1000D CORDURA sewing, MOLLE system production, webbing fabrication, leather and ballistic fabric processing, and large-volume embroidery. With GSP+ trade status with the EU and a strong export track record to the USA, Pakistan-based tactical manufacturers offer competitive pricing, flexible MOQs, and demonstrated quality for demanding international buyers.`,
        `**MHA Industry** is a leading Pakistan-based tactical gear manufacturer with 30+ years of manufacturing experience, exporting high-performance tactical, military, medical, and police gear to buyers in the USA, Europe, the Middle East, and beyond. Our in-house production facility, R&D team, and multi-stage quality control systems make us the preferred OEM partner for global tactical brands and defense procurement agencies.`,
      ],
    },
    {
      id: 'future',
      tag: '07',
      title: 'The Future of Tactical Gear Manufacturing: Trends for 2025 and Beyond',
      content: [
        `The tactical gear manufacturing industry is evolving rapidly, driven by advances in materials science, digital manufacturing technology, and shifting military doctrine. Here are the key trends shaping tactical equipment production in 2025 and beyond:`,
        `**Laser-Cut MOLLE Technology.** Traditional sewn MOLLE webbing is being supplemented by laser-cut MOLLE panels — where the modular attachment slots are precision-cut directly into the fabric panel using computer-controlled laser cutting systems. Laser-cut MOLLE eliminates webbing weight, reduces bulk, and creates a sleeker low-profile tactical profile favored by special operations units and law enforcement tactical teams. Manufacturers with laser cutting capability command premium pricing and attract higher-spec buyers.`,
        `**Advanced Composite Materials.** Ultra-high-molecular-weight polyethylene (UHMWPE) plates, ceramic composite trauma plates, and hybrid soft armor inserts continue to advance in protection levels while reducing weight. The global body armor market is projected to reach $3.5 billion by 2030, with plate carrier and soft armor system integration as the fastest-growing segments.`,
        `**Digital Pattern Making & 3D Visualization.** Computer-aided design (CAD) software for pattern development and 3D digital fit visualization is transforming tactical gear design. Brands can now virtually prototype a tactical vest or backpack, evaluate proportions and ergonomics, and generate production-ready pattern files before cutting a single piece of fabric — dramatically reducing sampling lead times and cost.`,
        `**Sustainable Tactical Materials.** European military and commercial tactical buyers are increasingly requesting sustainable material alternatives — recycled CORDURA®, bio-based nylon fibers, and PFC-free DWR coatings. The EU Green Deal and EU Textile Strategy are driving sustainability requirements into defense procurement specifications, creating demand for certified sustainable tactical manufacturing supply chains.`,
        `**Direct-to-Military Sales & Defense Tech Partnerships.** Tactical gear manufacturers are increasingly partnering with defense technology companies — integrating smart electronics (GPS trackers, biometric sensors, power distribution systems) into tactical vests, plate carriers, and field packs. This convergence of traditional tactical manufacturing and defense technology creates high-value product categories commanding significant price premiums in the US and European defense markets.`,
      ],
    },
  ];

  return (
    <div className="bg-forge-black min-h-screen">

      {/* Hero Section */}
      <section className="pt-40 pb-24 relative overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(255,106,0,0.07)_0%,transparent_65%)]" />
        <div className="absolute inset-0 bg-[url('/c-55.webp')] bg-cover bg-center opacity-[0.04]" />
        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <SlideIn from="bottom">
            <Link to="/blog" className="inline-flex items-center gap-2 font-mono text-[9px] text-white/40 hover:text-amber-fire transition-colors tracking-widest uppercase mb-12">
              <ChevronLeft size={12} /> Back to Blog
            </Link>

            <div className="flex flex-wrap items-center gap-3 mb-8">
              <span className="font-mono text-[9px] px-3 py-1.5 bg-amber-fire text-forge-black font-bold uppercase tracking-widest">MANUFACTURING</span>
              <span className="font-mono text-[9px] text-white/30 tracking-widest uppercase">JUL 2025</span>
              <div className="h-px flex-1 bg-white/5 hidden sm:block" />
              <span className="font-mono text-[9px] text-amber-fire/60 tracking-widest uppercase">14 MIN READ</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display text-white-pure uppercase tracking-tight leading-[1.05] mb-8">
              The Complete Guide to<br />
              <span className="text-amber-fire">Tactical Gear Manufacturing</span>
            </h1>

            <p className="font-sans text-steel-gray text-lg md:text-xl font-light leading-relaxed max-w-3xl">
              A deep dive into how world-class tactical and military gear is engineered, tested, and manufactured — covering materials, MOLLE systems, quality standards, OEM processes, and why top US and European brands choose certified dedicated tactical manufacturers.
            </p>

            {/* Table of Contents */}
            <div className="mt-16 p-8 border border-white/5 bg-white/[0.02]">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-6 bg-amber-fire" />
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/50">Table of Contents</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {sections.map((s, i) => (
                  <a key={i} href={`#${s.id}`} className="flex items-center gap-3 p-3 hover:bg-white/5 transition-colors group">
                    <span className="font-mono text-[9px] text-amber-fire/50 group-hover:text-amber-fire transition-colors">{s.tag}</span>
                    <span className="font-mono text-[9px] text-white/40 uppercase tracking-widest group-hover:text-white/80 transition-colors">{s.title.split(':')[0]}</span>
                  </a>
                ))}
              </div>
            </div>
          </SlideIn>
        </div>
      </section>

      {/* Article Body */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6">

          {/* Intro paragraph */}
          <SlideIn from="bottom">
            <p className="font-sans text-steel-gray/80 text-lg leading-relaxed border-l-2 border-amber-fire/50 pl-8 mb-24 italic">
              The global tactical gear and military equipment market was valued at over <strong className="text-white-pure">$21 billion in 2024</strong> and is projected to exceed <strong className="text-white-pure">$34 billion by 2032</strong> — driven by escalating global defense budgets, expanding law enforcement modernization programs, and surging demand from the commercial tactical and outdoor markets across North America and Europe.
            </p>
          </SlideIn>

          {/* Article Sections */}
          <div className="space-y-32">
            {sections.map((section, idx) => (
              <SlideIn key={idx} from="bottom" delay={0.1}>
                <div id={section.id} className="scroll-mt-24">
                  {/* Section Header */}
                  <div className="flex items-start gap-6 mb-10 pb-8 border-b border-white/5">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 border border-amber-fire/20 flex items-center justify-center">
                        <span className="font-mono text-[11px] text-amber-fire font-bold">{section.tag}</span>
                      </div>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-display text-white-pure uppercase tracking-tight leading-tight">{section.title}</h2>
                  </div>

                  {/* Section Content */}
                  <div className="space-y-6">
                    {section.content.map((para, pIdx) => {
                      // Check if paragraph is a bullet-style item (starts with **)
                      if (para.startsWith('**') && para.indexOf('.**') > 0) {
                        const boldEnd = para.indexOf('.**') + 3;
                        const boldText = para.slice(2, boldEnd - 3);
                        const rest = para.slice(boldEnd);
                        return (
                          <div key={pIdx} className="flex gap-4 p-5 border-l border-amber-fire/20 bg-white/[0.02]">
                            <div className="flex-shrink-0 w-1.5 h-1.5 bg-amber-fire rotate-45 mt-2" />
                            <p className="font-sans text-steel-gray/80 leading-relaxed text-sm">
                              <strong className="text-white-pure font-semibold">{boldText}.</strong>
                              {rest}
                            </p>
                          </div>
                        );
                      }
                      return (
                        <p key={pIdx} className="font-sans text-steel-gray/80 leading-relaxed text-base">{para}</p>
                      );
                    })}
                  </div>
                </div>
              </SlideIn>
            ))}
          </div>

          {/* Key Stats Banner */}
          <SlideIn from="bottom">
            <div className="mt-32 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 border border-white/5">
              {[
                { value: '30+', label: 'Years Manufacturing Experience' },
                { value: '50K+', label: 'Units Per Month Capacity' },
                { value: '30+', label: 'Export Countries' },
                { value: '99.8%', label: 'Defect-Free Rate' },
              ].map((stat, i) => (
                <div key={i} className="bg-forge-black p-8 text-center">
                  <div className="text-3xl font-display text-amber-fire mb-2">{stat.value}</div>
                  <div className="font-mono text-[9px] text-white/30 uppercase tracking-widest">{stat.label}</div>
                </div>
              ))}
            </div>
          </SlideIn>

          {/* CTA Section */}
          <SlideIn from="bottom">
            <div className="mt-24 p-12 border border-amber-fire/15 bg-amber-fire/5 text-center">
              <span className="font-mono text-[10px] text-amber-fire/60 uppercase tracking-[0.4em]">Ready to Source?</span>
              <h3 className="text-3xl md:text-4xl font-display text-white-pure uppercase mt-4 mb-6">
                Partner with a <span className="text-amber-fire">Certified Tactical Manufacturer.</span>
              </h3>
              <p className="font-sans text-steel-gray font-light max-w-2xl mx-auto mb-10 text-sm leading-relaxed">
                MHA Industry delivers premium tactical, military, police, and EMS gear with 30+ years of manufacturing expertise. Direct factory pricing. Flexible OEM. No middlemen.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/quote" className="btn-industrial px-10 py-4 w-full sm:w-auto">
                  REQUEST OEM QUOTE
                </Link>
                <Link to="/contact" className="btn-outline px-10 py-4 w-full sm:w-auto">
                  CONTACT OUR TEAM
                </Link>
              </div>
            </div>
          </SlideIn>

          {/* Back nav */}
          <div className="mt-16 pt-8 border-t border-white/5">
            <Link to="/blog" className="inline-flex items-center gap-2 font-mono text-[9px] text-white/30 hover:text-amber-fire transition-colors tracking-widest uppercase">
              <ChevronLeft size={12} /> All Articles
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

// ─── HOW TO CHOOSE THE RIGHT OEM MANUFACTURER BLOG POST ─────────────────────────
