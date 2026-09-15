import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Shield, CheckCircle2, ChevronRight, ArrowRight,
  Layers, HelpCircle, Briefcase, Compass,
  Truck, Anchor
} from 'lucide-react';
import { useSEO } from '../hooks/useSEO';

export const TacticalDuffleBagPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useSEO({
    title: 'Tactical Duffle Bag | Heavy-Duty Deployment & Loadout Bags | MHA Industry',
    description: 'Explore heavy-duty tactical duffle bag systems engineered for military deployment, law enforcement transit, and tactical travel. Built with reinforced Cordura nylon and modular compartments.',
    keywords: 'tactical duffle bag, highland tactical squad rolling duffel bag, deployment duffel, military gear bag, heavy duty duffle, tactical luggage',
    canonical: 'https://www.mhaindustry.com/tactical-duffle-bag',
    ogImage: '/duffel-bag.webp',
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "ItemPage",
        "name": "Tactical Duffle Bag Systems & Deployment Luggage | MHA Industry",
        "url": "https://www.mhaindustry.com/tactical-duffle-bag",
        "description": "Professional tactical duffle bag systems featuring reinforced Cordura nylon, convertible backpack straps, compartmentalized load storage, and heavy-duty deployment durability.",
        "publisher": {
          "@type": "Organization",
          "name": "MHA Industry",
          "url": "https://www.mhaindustry.com",
          "logo": "https://www.mhaindustry.com/logo.webp"
        }
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mhaindustry.com" },
          { "@type": "ListItem", "position": 2, "name": "Tactical Gear", "item": "https://www.mhaindustry.com/products" },
          { "@type": "ListItem", "position": 3, "name": "Tactical Bags", "item": "https://www.mhaindustry.com/tactical-bag" },
          { "@type": "ListItem", "position": 4, "name": "Tactical Duffle Bag", "item": "https://www.mhaindustry.com/tactical-duffle-bag" }
        ]
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What distinguishes a tactical duffle bag from a standard gym duffel?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A tactical duffle bag is built from military-grade 1000D or 500D Cordura nylon with polyurethane water-resistant backing, reinforced wrap-around webbing handles, heavy-gauge YKK zippers, internal divider panels, and often convertible backpack straps designed to transport heavy tactical kits and ballistic plates."
            }
          },
          {
            "@type": "Question",
            "name": "How do rolling deployment duffels compare to traditional carry duffels?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Rolling duffels feature rigid skid plates and all-terrain wheels to transport heavy 70-120 lb payloads through airports and paved bases without physical strain. Traditional carry duffels offer lighter tare weight, full compressibility for vehicle packing, and backpack strap conversions for unpaved terrain."
            }
          },
          {
            "@type": "Question",
            "name": "What size tactical duffle bag is best for deployment and tactical travel?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "For short 48-to-72 hour operations and gym carry, 40L to 60L duffels are optimal. For extended overseas deployment, tactical body armor transport, and multi-week missions, 80L to 120L loadout duffels provide the required volume."
            }
          }
        ]
      }
    ]
  });

  return (
    <div className="bg-forge-black text-white-pure min-h-screen selection:bg-amber-fire selection:text-forge-black">
      {/* Breadcrumbs */}
      <div className="border-b border-white/10 bg-steel-dark/60 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center space-x-2 text-xs font-mono text-steel-gray">
            <Link to="/" className="hover:text-amber-fire transition-colors">HOME</Link>
            <ChevronRight className="w-3.5 h-3.5 text-steel-gray/40" />
            <Link to="/products" className="hover:text-amber-fire transition-colors">TACTICAL GEAR</Link>
            <ChevronRight className="w-3.5 h-3.5 text-steel-gray/40" />
            <Link to="/tactical-bag" className="hover:text-amber-fire transition-colors">TACTICAL BAGS</Link>
            <ChevronRight className="w-3.5 h-3.5 text-steel-gray/40" />
            <span className="text-amber-fire">TACTICAL DUFFLE BAG</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-16 pb-20 overflow-hidden border-b border-white/10 bg-gradient-to-b from-steel-dark/70 via-forge-black to-forge-black">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ff7300_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-fire/30 bg-amber-fire/10 text-amber-fire text-xs font-mono uppercase tracking-wider">
            <Shield className="w-3.5 h-3.5" />
            <span>Heavy-Duty Deployment &amp; Mission Transit</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white-pure tracking-tight uppercase font-mono leading-tight">
            Tactical Duffle Bag <span className="text-amber-fire">Engineering &amp; Gear Transit</span>
          </h1>

          <p className="text-base sm:text-lg text-steel-gray leading-relaxed font-light">
            Engineered for rapid mobilization, extended deployments, and high-volume gear transport, a high-performance <strong>tactical duffle bag</strong> provides the structural integrity required to move heavy tactical loadouts, uniforms, boots, and personal armor. For mobile field rucking, operators pair this gear hauler with a <Link to="/tactical-backpack" className="text-amber-fire hover:underline font-medium">tactical backpack</Link> or an agile <Link to="/tactical-bag" className="text-amber-fire hover:underline font-medium">tactical bag</Link>. MHA Industry builds battle-tested duffel systems utilizing reinforced high-denier nylon, wrap-around load-bearing webbing, and convertible ergonomics.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              to="/quote"
              className="inline-flex items-center gap-2 bg-amber-fire hover:bg-amber-dim text-forge-black font-bold px-6 py-3 text-sm tracking-wider uppercase transition-all shadow-[0_0_20px_rgba(255,115,0,0.3)] font-mono"
            >
              Request Duffle Quotation
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/tactical-backpack"
              className="inline-flex items-center gap-2 border border-white/20 hover:border-amber-fire bg-steel-dark/60 text-white-pure font-semibold px-6 py-3 text-sm transition-all font-mono"
            >
              Explore Tactical Backpacks
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/10 text-xs font-mono text-steel-gray">
            <div>
              <span className="block text-amber-fire font-bold text-lg">REINFORCED</span>
              1000D Ballistic Nylon
            </div>
            <div>
              <span className="block text-amber-fire font-bold text-lg">HIGH VOLUME</span>
              50L to 120L Capacity
            </div>
            <div>
              <span className="block text-amber-fire font-bold text-lg">MULTI-CARRY</span>
              Duffle / Backpack Modes
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">

        {/* SECTION 1: Tactical Duffle Purpose & Engineering */}
        <section id="engineering" className="scroll-mt-24 space-y-6">
          <div className="border-l-4 border-amber-fire pl-4">
            <span className="text-xs font-mono text-amber-fire uppercase tracking-widest">Design Standards</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono mt-1">
              The Demands of Operational Gear Transit
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4 text-steel-gray leading-relaxed font-light">
              <p>
                When armed forces personnel, federal agents, or specialized contractors deploy across continents or remote training sites, standard commercial luggage quickly fails under the extreme weight of ballistic vests, helmets, duty belts, and field uniforms. A purpose-built <strong>tactical duffle bag</strong> solves this challenge by pairing massive open-mouth cargo volume with structural load-bearing reinforcement. When organizing medical aid stations or range training logistics, duffels can be staged alongside specialized <Link to="/tactical-medical-bags" className="text-amber-fire hover:underline font-medium">tactical medical bags</Link> and dedicated <Link to="/tactical-range-bag" className="text-amber-fire hover:underline font-medium">tactical range bag</Link> systems.
              </p>
              <p>
                Unlike standard luggage where handles are merely stitched to the top fabric layer, an authentic tactical duffle bag features continuous wrap-around webbing that cradles the entire underside of the bag. This continuous harness transfers weight directly to the high-tensile straps, ensuring that even when loaded beyond 80 lbs, the bag will not suffer seam blowouts or fabric tearing.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="p-4 rounded-lg border border-white/10 bg-steel-dark/40">
                  <h3 className="text-white-pure font-mono font-semibold text-sm mb-2 flex items-center gap-2">
                    <Layers className="w-4 h-4 text-amber-fire" />
                    Abrasion-Resistant Bottom
                  </h3>
                  <p className="text-xs text-steel-gray font-light">
                    Reinforced bottom panels built with heavy 1000D Cordura or tarpaulin resist tarmac scraping, gravel abrasion, and moisture penetration during vehicle transit.
                  </p>
                </div>
                <div className="p-4 rounded-lg border border-white/10 bg-steel-dark/40">
                  <h3 className="text-white-pure font-mono font-semibold text-sm mb-2 flex items-center gap-2">
                    <Anchor className="w-4 h-4 text-amber-fire" />
                    Convertible Backpack Straps
                  </h3>
                  <p className="text-xs text-steel-gray font-light">
                    Padded, contoured shoulder straps tuck away neatly when checking bags on flights and deploy instantly to allow hands-free rucking across unpaved terrain.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 p-6 rounded-xl border border-amber-fire/20 bg-steel-dark/50 space-y-4">
              <h3 className="text-white-pure font-mono font-bold text-sm tracking-wider uppercase text-amber-fire">
                Duffle Key Specifications
              </h3>
              <ul className="space-y-3 text-xs text-steel-gray font-light">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-fire shrink-0 mt-0.5" />
                  <span><strong>Full Clamshell U-Zip:</strong> Massive top access for packing bulky armor carriers and helmets.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-fire shrink-0 mt-0.5" />
                  <span><strong>Dedicated Boot/Shoe Tunnel:</strong> Isolates muddy tactical boots from clean uniforms.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-fire shrink-0 mt-0.5" />
                  <span><strong>Lockable Heavy Zippers:</strong> Dual lockable sliders for airport and armory compliance.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-fire shrink-0 mt-0.5" />
                  <span><strong>External ID Window:</strong> Transparent vinyl window for agency dispatch tags.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* SECTION 2: Rolling vs Traditional Duffels & Search Intent Context */}
        <section id="rolling-vs-carry" className="scroll-mt-24 space-y-6">
          <div className="border-l-4 border-amber-fire pl-4">
            <span className="text-xs font-mono text-amber-fire uppercase tracking-widest">Market Perspectives</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono mt-1">
              Rolling Deployment Luggage vs. Field Loadout Duffels
            </h2>
          </div>

          <div className="space-y-6 text-steel-gray font-light leading-relaxed">
            <p>
              In the tactical gear market, users often evaluate wheeled transit bags alongside traditional soft-sided duffels. Consumers searching for heavy-duty squad haulers frequently research platforms such as the <strong>highland tactical squad rolling duffel bag</strong> to understand how rolling luggage compares with military-grade Cordura deployment bags.
            </p>

            <div className="p-4 rounded-lg border border-white/10 bg-steel-dark/20 text-xs text-steel-gray space-y-1">
              <span className="text-amber-fire font-mono font-bold block">Editorial Disclaimer:</span>
              <p>
                Reference to the third-party product model phrase <em>highland tactical squad rolling duffel bag</em> is made solely for educational comparison of rolling deployment luggage styles and search-intent context. MHA Industry is an independent tactical gear manufacturer and does not claim affiliation with, nor manufacture or sell, Highland Tactical branded products.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="border border-white/10 bg-steel-dark/30 p-6 rounded-xl space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-amber-fire/10 border border-amber-fire/30 flex items-center justify-center text-amber-fire">
                    <Truck className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white-pure font-mono">Rolling / Wheeled Duffel Dynamics</h3>
                </div>
                <p className="text-xs text-steel-gray leading-relaxed">
                  Wheeled duffels integrate an internal chassis, corner-mounted ball-bearing wheels, and a telescoping tow handle. They excel in military air terminals, paved deployment centers, and urban travel by eliminating spinal fatigue when transporting heavy gear loads exceeding 70 pounds.
                </p>
              </div>

              <div className="border border-white/10 bg-steel-dark/30 p-6 rounded-xl space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-amber-fire/10 border border-amber-fire/30 flex items-center justify-center text-amber-fire">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white-pure font-mono">Classic Soft-Sided Deployment Duffels</h3>
                </div>
                <p className="text-xs text-steel-gray leading-relaxed">
                  Soft-sided duffels eliminate the tare weight and mechanical vulnerabilities of wheels and handles. They can be compressed flat when empty, stuffed easily into tactical vehicle lockers, helicopters, and boat hulls, and worn like a backpack across rocky terrain.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: Compartments, Organization & Sizing */}
        <section id="organization-sizing" className="scroll-mt-24 space-y-6">
          <div className="border-l-4 border-amber-fire pl-4">
            <span className="text-xs font-mono text-amber-fire uppercase tracking-widest">Capacity Guide</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono mt-1">
              Tactical Duffle Bag Sizing &amp; Compartment Partitioning
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            <div className="border border-white/10 bg-steel-dark/30 p-6 rounded-xl space-y-3">
              <span className="text-xs font-mono text-amber-fire uppercase font-bold">40L – 60L Volume</span>
              <h3 className="text-lg font-bold text-white-pure font-mono">Tactical Patrol &amp; Range Duffel</h3>
              <p className="text-xs text-steel-gray font-light leading-relaxed">
                Ideal for duty gear lockers, daily SWAT gym training, or 48-hour vehicle bags. Features side compartments for ammunition, gloves, eye protection, and hydration.
              </p>
            </div>

            <div className="border border-white/10 bg-steel-dark/30 p-6 rounded-xl space-y-3">
              <span className="text-xs font-mono text-amber-fire uppercase font-bold">70L – 90L Volume</span>
              <h3 className="text-lg font-bold text-white-pure font-mono">Standard Deployment Loadout Duffel</h3>
              <p className="text-xs text-steel-gray font-light leading-relaxed">
                The standard volume for military and law enforcement multi-day mobilizations. Holds a complete armor carrier, ballistic helmet, uniform sets, and tactical footwear.
              </p>
            </div>

            <div className="border border-white/10 bg-steel-dark/30 p-6 rounded-xl space-y-3">
              <span className="text-xs font-mono text-amber-fire uppercase font-bold">100L – 130L+ Volume</span>
              <h3 className="text-lg font-bold text-white-pure font-mono">Heavy Squad &amp; Expedition Duffel</h3>
              <p className="text-xs text-steel-gray font-light leading-relaxed">
                Engineered for extended overseas deployment, cold-weather expeditions, and mass gear relocation. Reinforced drag handles allow two operators to carry simultaneously.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 4: Connected Tactical Systems */}
        <section id="connected-systems" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-mono text-amber-fire uppercase tracking-widest">Complementary Gear</span>
              <h2 className="text-xl sm:text-2xl font-bold text-white-pure font-mono">
                Explore Connected Tactical Carry Platforms
              </h2>
            </div>
            <Link to="/products" className="text-xs font-mono text-amber-fire hover:underline flex items-center gap-1">
              View All Products <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link
              to="/tactical-bag"
              className="p-4 rounded-lg border border-white/10 bg-steel-dark/20 hover:border-amber-fire/50 hover:bg-steel-dark/50 transition-all group"
            >
              <span className="text-xs font-mono text-amber-fire block mb-1">EDC &amp; SLING</span>
              <h3 className="text-white-pure font-mono font-bold text-sm group-hover:text-amber-fire transition-colors">Tactical Bags</h3>
              <p className="text-xs text-steel-gray font-light mt-2">Sling bags, chest bags, and crossbody bags for agile daily carry.</p>
            </Link>

            <Link
              to="/tactical-backpack"
              className="p-4 rounded-lg border border-white/10 bg-steel-dark/20 hover:border-amber-fire/50 hover:bg-steel-dark/50 transition-all group"
            >
              <span className="text-xs font-mono text-amber-fire block mb-1">PATROL &amp; RUCK</span>
              <h3 className="text-white-pure font-mono font-bold text-sm group-hover:text-amber-fire transition-colors">Tactical Backpacks</h3>
              <p className="text-xs text-steel-gray font-light mt-2">Heavy-duty MOLLE backpacks and patrol packs for field missions.</p>
            </Link>

            <Link
              to="/tactical-medical-bags"
              className="p-4 rounded-lg border border-white/10 bg-steel-dark/20 hover:border-amber-fire/50 hover:bg-steel-dark/50 transition-all group"
            >
              <span className="text-xs font-mono text-amber-fire block mb-1">FIELD TRAUMA SYSTEMS</span>
              <h3 className="text-white-pure font-mono font-bold text-sm group-hover:text-amber-fire transition-colors">Tactical Medical Bags</h3>
              <p className="text-xs text-steel-gray font-light mt-2">Rapid-response IFAKs, trauma backpacks, and medic organizers.</p>
            </Link>

            <Link
              to="/tactical-range-bag"
              className="p-4 rounded-lg border border-white/10 bg-steel-dark/20 hover:border-amber-fire/50 hover:bg-steel-dark/50 transition-all group"
            >
              <span className="text-xs font-mono text-amber-fire block mb-1">RANGE &amp; FIREARM</span>
              <h3 className="text-white-pure font-mono font-bold text-sm group-hover:text-amber-fire transition-colors">Tactical Range Bags</h3>
              <p className="text-xs text-steel-gray font-light mt-2">Structured range bags for pistols, ammunition, and shooting gear.</p>
            </Link>
          </div>
        </section>

        {/* SECTION 5: FAQ */}
        <section id="faq" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
          <div className="border-l-4 border-amber-fire pl-4">
            <span className="text-xs font-mono text-amber-fire uppercase tracking-widest">Frequently Asked Questions</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono mt-1">
              Tactical Duffle Bag Specifications &amp; Care
            </h2>
          </div>

          <div className="space-y-4">
            <div className="p-5 rounded-xl border border-white/10 bg-steel-dark/20 space-y-2">
              <h3 className="text-white-pure font-mono font-bold text-sm flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-amber-fire shrink-0" />
                How water-resistant is a military tactical duffle bag?
              </h3>
              <p className="text-xs sm:text-sm text-steel-gray font-light leading-relaxed">
                Most tactical duffle bags use 500D or 1000D Cordura nylon with a dual-coat polyurethane interior backing and durable water repellent (DWR) exterior treatment. This sheds rain, snow, and surface spray effectively, keeping your gear dry during field transfers.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-white/10 bg-steel-dark/20 space-y-2">
              <h3 className="text-white-pure font-mono font-bold text-sm flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-amber-fire shrink-0" />
                What is the advantage of continuous wrap-around webbing handles?
              </h3>
              <p className="text-xs sm:text-sm text-steel-gray font-light leading-relaxed">
                Continuous webbing runs around the entire perimeter of the bag base. When the duffel is lifted, the tension is distributed across the thick webbing strap rather than placing localized stress on the fabric seams, preventing ripping under heavy weight.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative p-8 sm:p-12 rounded-2xl border border-amber-fire/30 bg-gradient-to-r from-steel-dark/90 via-forge-black to-steel-dark/90 text-center space-y-6 overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-4 relative z-10">
            <h2 className="text-2xl sm:text-3xl font-bold font-mono text-white-pure uppercase">
              Equip Your Unit With Mission Deployment Duffels
            </h2>
            <p className="text-sm text-steel-gray font-light leading-relaxed">
              MHA Industry manufactures heavy-duty tactical duffle bags, loadout luggage, and customized gear transit solutions for tactical agencies and global distributors.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <Link
                to="/quote"
                className="bg-amber-fire hover:bg-amber-dim text-forge-black font-bold px-8 py-3.5 text-sm uppercase tracking-wider transition-all shadow-[0_0_25px_rgba(255,115,0,0.4)] font-mono"
              >
                Inquire For Bulk Production
              </Link>
              <Link
                to="/products"
                className="border border-white/20 hover:border-amber-fire text-white-pure font-semibold px-8 py-3.5 text-sm uppercase tracking-wider transition-all font-mono bg-steel-dark/40"
              >
                Explore Products
              </Link>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};
