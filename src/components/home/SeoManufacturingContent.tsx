import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Factory, Target, PenTool, Cpu, FileText, Layers, Tag, Box, ArrowRight, CheckCircle2 } from 'lucide-react';
import { SlideIn } from '../../components/ui';

export const SeoManufacturingContent = () => {
  return (
    <section id="tactical-manufacturing-solutions" className="bg-forge-black py-24 md:py-32 relative overflow-hidden border-t border-white/5">
      {/* Background Graphic Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] [background-size:36px_36px] pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-fire/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Main Section Header */}
        <div className="text-center mb-20">
          <SlideIn from="bottom">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-[1px] w-12 bg-amber-fire/40" />
              <span className="font-mono text-xs tracking-[0.3em] text-amber-fire uppercase">Direct Factory Manufacturing Solutions</span>
              <div className="h-[1px] w-12 bg-amber-fire/40" />
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-display uppercase tracking-tight mb-6">
              TACTICAL GEAR MANUFACTURING &amp; <span className="text-amber-fire animate-glow">CUSTOM EQUIPMENT SOLUTIONS.</span>
            </h2>
            <p className="font-sans text-steel-gray text-base md:text-lg font-light leading-relaxed max-w-4xl mx-auto">
              MHA Industry operates a modern direct-factory manufacturing facility dedicated to producing high-tenacity tactical gear, custom load carriage equipment, and OEM military solutions for commercial equipment brands, defense contractors, government suppliers, and law enforcement distributors across the United States and international markets.
            </p>
          </SlideIn>
        </div>

        {/* Grid Layout for B2B Sub-sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 mb-16">

          {/* Sub-section 1: Custom Tactical Gear for B2B Applications */}
          <SlideIn from="left" delay={0.1}>
            <div className="p-8 md:p-10 bg-steel-dark/30 border border-white/5 hover:border-amber-fire/30 transition-all duration-500 industrial-border h-full flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded bg-steel-dark flex items-center justify-center text-amber-fire border border-amber-fire/10 mb-6">
                  <Shield size={24} />
                </div>
                <h3 className="text-2xl md:text-3xl font-display uppercase tracking-wide text-white-pure mb-4">
                  Custom Tactical Gear for B2B Applications
                </h3>
                <p className="font-sans text-steel-gray text-sm md:text-base leading-relaxed font-light mb-4">
                  As an established tactical equipment manufacturer and direct contract manufacturing partner, MHA Industry produces specialized load-bearing solutions engineered for severe operational environments. We partner directly with B2B equipment buyers, commercial brand managers, and regional tactical equipment suppliers who require dependable factory-direct manufacturing with zero compromise on structural integrity.
                </p>
                <p className="font-sans text-steel-gray text-sm md:text-base leading-relaxed font-light mb-6">
                  Our textile manufacturing capabilities encompass high-tenacity vest carriers, modular MOLLE pouch systems, tactical chest rigs, combat load-outs, and heavy-duty protective covers. By managing every stage of production in-house—from raw material inspection to automated seam reinforcement—we provide our B2B commercial partners with precise quality control, transparent manufacturing timelines, scalable minimum order quantities, and competitive wholesale container pricing.
                </p>
              </div>
              <div className="pt-4 border-t border-white/5">
                <span className="font-mono text-xs text-amber-fire/80 uppercase tracking-widest flex items-center gap-2">
                  <CheckCircle2 size={14} /> Full Technical Specification &amp; Tech Pack Control
                </span>
              </div>
            </div>
          </SlideIn>

          {/* Sub-section 2: OEM and Private Label Manufacturing */}
          <SlideIn from="right" delay={0.2}>
            <div className="p-8 md:p-10 bg-steel-dark/30 border border-white/5 hover:border-amber-fire/30 transition-all duration-500 industrial-border h-full flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded bg-steel-dark flex items-center justify-center text-amber-fire border border-amber-fire/10 mb-6">
                  <Tag size={24} />
                </div>
                <h3 className="text-2xl md:text-3xl font-display uppercase tracking-wide text-white-pure mb-4">
                  OEM and Private Label Manufacturing
                </h3>
                <p className="font-sans text-steel-gray text-sm md:text-base leading-relaxed font-light mb-4">
                  Expanding your commercial brand’s product catalog requires a reliable <Link to="/oem" className="text-amber-fire hover:underline font-normal">OEM contract manufacturing partner</Link>. MHA Industry provides complete private label manufacturing services tailored to commercial tactical brands, security equipment suppliers, and international distributors seeking private-label production.
                </p>
                <p className="font-sans text-steel-gray text-sm md:text-base leading-relaxed font-light mb-6">
                  We offer comprehensive white-label manufacturing, custom logo embroidery, high-frequency rubberized velocity patch application, custom woven inner tags, custom fabric dye lots, and retail-ready barcode packaging. Whether building a proprietary product design from client tech packs or customizing established equipment templates, our CAD engineering team ensures your brand specifications are manufactured with exact batch-to-batch consistency.
                </p>
              </div>
              <div className="pt-4 border-t border-white/5">
                <span className="font-mono text-xs text-amber-fire/80 uppercase tracking-widest flex items-center gap-2">
                  <CheckCircle2 size={14} /> Private Label Branding &amp; Custom Packaging
                </span>
              </div>
            </div>
          </SlideIn>

          {/* Sub-section 3: Tactical Bags and Equipment */}
          <SlideIn from="left" delay={0.3}>
            <div className="p-8 md:p-10 bg-steel-dark/30 border border-white/5 hover:border-amber-fire/30 transition-all duration-500 industrial-border h-full flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded bg-steel-dark flex items-center justify-center text-amber-fire border border-amber-fire/10 mb-6">
                  <Box size={24} />
                </div>
                <h3 className="text-2xl md:text-3xl font-display uppercase tracking-wide text-white-pure mb-4">
                  Tactical Bags and Equipment
                </h3>
                <p className="font-sans text-steel-gray text-sm md:text-base leading-relaxed font-light mb-4">
                  MHA Industry is a dedicated tactical bags manufacturer producing heavy-duty load carriage systems designed for ergonomic endurance. Our production lines manufacture 3-day assault packs, modular <Link to="/tactical-backpack" className="text-amber-fire hover:underline font-normal">tactical backpacks</Link>, heavy-duty <Link to="/tactical-duffle-bag" className="text-amber-fire hover:underline font-normal">tactical duffle bags</Link>, range holdalls, and specialized <Link to="/tactical-medical-bags" className="text-amber-fire hover:underline font-normal">tactical medical bags</Link>.
                </p>
                <p className="font-sans text-steel-gray text-sm md:text-base leading-relaxed font-light mb-6">
                  Constructed from high-tenacity 1000D and 500D CORDURA nylon fabrics, our tactical bag architectures integrate water-repellent TPU polyurethane coatings, reinforced stress points, heavy-duty YKK zippers, and padded shoulder harness systems. We collaborate directly with gear distributors to customize internal compartment dividers, hydration bladder sleeves, and quick-release hardware options based on mission-specific requirements.
                </p>
              </div>
              <div className="pt-4 border-t border-white/5">
                <span className="font-mono text-xs text-amber-fire/80 uppercase tracking-widest flex items-center gap-2">
                  <CheckCircle2 size={14} /> 1000D CORDURA Nylon &amp; Mil-Spec Webbing
                </span>
              </div>
            </div>
          </SlideIn>

          {/* Sub-section 4: Military, Law Enforcement and Security Solutions */}
          <SlideIn from="right" delay={0.4}>
            <div className="p-8 md:p-10 bg-steel-dark/30 border border-white/5 hover:border-amber-fire/30 transition-all duration-500 industrial-border h-full flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded bg-steel-dark flex items-center justify-center text-amber-fire border border-amber-fire/10 mb-6">
                  <Target size={24} />
                </div>
                <h3 className="text-2xl md:text-3xl font-display uppercase tracking-wide text-white-pure mb-4">
                  Military, Law Enforcement and Security Solutions
                </h3>
                <p className="font-sans text-steel-gray text-sm md:text-base leading-relaxed font-light mb-4">
                  We manufacture specialized duty gear and protective equipment built for defense units, SWAT teams, private security contractors, and municipal law enforcement agencies. Our catalog features outer vest carriers, tactical vest systems, lightweight <Link to="/plate-carrier-manufacturer" className="text-amber-fire hover:underline font-normal">plate carriers</Link>, patrol bags, <Link to="/police-gear-manufacturer" className="text-amber-fire hover:underline font-normal">police gear</Link>, and modular <Link to="/law-enforcement-gear-manufacturer" className="text-amber-fire hover:underline font-normal">law enforcement equipment</Link>.
                </p>
                <p className="font-sans text-steel-gray text-sm md:text-base leading-relaxed font-light mb-6">
                  Every law enforcement carrier and duty belt is designed to balance ballistic armor plate integration with maximum operational mobility. Custom manufacturing options include laser-cut MOLLE webbing platforms, quick-release side buckles, hook-and-loop ID panel placement, radio holsters, handcuff pouches, and reinforced cummerbund systems built to withstand daily law enforcement duty cycles.
                </p>
              </div>
              <div className="pt-4 border-t border-white/5">
                <span className="font-mono text-xs text-amber-fire/80 uppercase tracking-widest flex items-center gap-2">
                  <CheckCircle2 size={14} /> SWAT &amp; Patrol Duty Gear Engineering
                </span>
              </div>
            </div>
          </SlideIn>

        </div>

        {/* Full-width Workflow & Partnership Box */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">

          {/* Sub-section 5: From Product Concept to Production */}
          <SlideIn from="left" delay={0.5} className="lg:col-span-2">
            <div className="p-8 md:p-10 bg-steel-dark/20 border border-white/5 hover:border-amber-fire/30 transition-all duration-500 industrial-border h-full">
              <div className="flex items-center gap-3 mb-6">
                <Factory size={24} className="text-amber-fire" />
                <h3 className="text-2xl md:text-3xl font-display uppercase tracking-wide text-white-pure">
                  From Product Concept to Production
                </h3>
              </div>
              <p className="font-sans text-steel-gray text-sm md:text-base leading-relaxed font-light mb-6">
                MHA Industry offers a structured 4-stage manufacturing process designed to transform client concept sketches, physical reference samples, or detailed technical specifications into production-ready gear:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="border-l-2 border-amber-fire/40 pl-4">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-amber-fire mb-1">Stage 1: Technical Spec Consultation</h4>
                  <p className="font-sans text-steel-gray text-xs font-light leading-relaxed">
                    Analyzing client tech packs, determining fabric deniers (500D vs 1000D), selecting mil-spec hardware, and confirming camouflage or solid color dye lots.
                  </p>
                </div>
                <div className="border-l-2 border-amber-fire/40 pl-4">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-amber-fire mb-1">Stage 2: 3D CAD &amp; Physical Sampling</h4>
                  <p className="font-sans text-steel-gray text-xs font-light leading-relaxed">
                    Digital pattern engineering and pre-production physical prototype sampling for client field evaluation, load testing, and ergonomic verification.
                  </p>
                </div>
                <div className="border-l-2 border-amber-fire/40 pl-4">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-amber-fire mb-1">Stage 3: CNC Laser Cutting &amp; Stitching</h4>
                  <p className="font-sans text-steel-gray text-xs font-light leading-relaxed">
                    Computerized CNC laser fabric cutting for cauterized edges combined with automated multi-thread bartack reinforcement on heavy-duty industrial sewing lines.
                  </p>
                </div>
                <div className="border-l-2 border-amber-fire/40 pl-4">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-amber-fire mb-1">Stage 4: 7-Stage QC &amp; Global Shipping</h4>
                  <p className="font-sans text-steel-gray text-xs font-light leading-relaxed">
                    Rigorous 7-stage quality inspection, tensile stress testing, custom barcode packaging, and direct sea/air container freight shipment to client distribution hubs.
                  </p>
                </div>
              </div>
            </div>
          </SlideIn>

          {/* Sub-section 6: Built for Long-Term B2B Partnerships */}
          <SlideIn from="right" delay={0.6}>
            <div className="p-8 md:p-10 bg-steel-dark/20 border border-white/5 hover:border-amber-fire/30 transition-all duration-500 industrial-border h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <Layers size={24} className="text-amber-fire" />
                  <h3 className="text-2xl md:text-3xl font-display uppercase tracking-wide text-white-pure">
                    Built for B2B Partnerships
                  </h3>
                </div>
                <p className="font-sans text-steel-gray text-sm md:text-base leading-relaxed font-light mb-4">
                  Our core operational focus is centered on building long-term manufacturing partnerships with US commercial equipment brands, government suppliers, and wholesale tactical distributors.
                </p>
                <p className="font-sans text-steel-gray text-sm md:text-base leading-relaxed font-light">
                  By providing direct factory pricing, flexible order quantities, strict NDA IP protections, and consistent delivery schedules, we empower our commercial partners to scale their product offerings with complete supply chain confidence.
                </p>
              </div>
              <div className="pt-6 border-t border-white/5 mt-6">
                <span className="font-mono text-xs text-amber-fire uppercase tracking-wider block">
                  Factory-Direct Wholesale Pricing &amp; NDA Protections
                </span>
              </div>
            </div>
          </SlideIn>

        </div>

        {/* Sub-section 7: Request a Custom Manufacturing Quote */}
        <SlideIn from="bottom" delay={0.7}>
          <div className="p-10 md:p-14 bg-gradient-to-r from-steel-dark/60 via-forge-black to-steel-dark/60 border border-amber-fire/30 text-center relative overflow-hidden industrial-border">
            <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-amber-fire/10 rounded-full blur-2xl pointer-events-none" />
            
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-display uppercase tracking-tight mb-6">
              Request a Custom Manufacturing Quote
            </h3>
            <p className="font-sans text-steel-gray text-base md:text-lg font-light leading-relaxed max-w-3xl mx-auto mb-8">
              Ready to launch your custom tactical equipment project or discuss OEM wholesale container pricing? Contact our technical engineering team to submit your tech packs, request a physical wholesale product catalog, or receive a comprehensive manufacturing estimate tailored to your requirements.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link
                to="/quote"
                className="group relative inline-flex items-center gap-3 bg-amber-fire text-forge-black font-mono text-sm uppercase tracking-[0.2em] px-10 py-4 font-bold hover:shadow-[0_0_30px_rgba(255,106,0,0.6)] transition-all duration-300"
              >
                <span>REQUEST MANUFACTURING QUOTE</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 border border-amber-fire/40 text-amber-fire font-mono text-sm uppercase tracking-[0.2em] px-8 py-4 hover:bg-amber-fire/10 hover:border-amber-fire transition-all duration-300"
              >
                <span>CONTACT SALES TEAM</span>
              </Link>
            </div>
          </div>
        </SlideIn>

      </div>
    </section>
  );
};
