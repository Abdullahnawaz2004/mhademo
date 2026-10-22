import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Shield, CheckCircle2, ChevronRight, ArrowRight,
  Layers, HelpCircle, Backpack, Compass,
  Crosshair, Award
} from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { RelatedGearHub } from '../components/ui';

export const MilitaryBackpacksAssaultPacksPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useSEO({
    title: 'Military Backpack Manufacturer | Assault Packs | MHA Industry',
    description: 'Premium military backpack manufacturer specializing in assault packs, three-day assault packs, and combat backpacks built to mil-spec standards.',
    keywords: 'military backpack manufacturer, assault pack manufacturer, three-day assault pack, combat backpack',
    canonical: 'https://www.mhaindustry.com/military-backpacks-assault-packs',
    ogImage: '/Tactical & Military Gear.webp',
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "ItemPage",
        "name": "Military Backpacks & Tactical Assault Packs | MHA Industry",
        "url": "https://www.mhaindustry.com/military-backpacks-assault-packs",
        "description": "Combat-grade assault packs and military backpack designs featuring reinforced PALS webbing, ergonomic load distribution, and rugged field durability.",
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
          { "@type": "ListItem", "position": 4, "name": "Military Backpacks & Assault Packs", "item": "https://www.mhaindustry.com/military-backpacks-assault-packs" }
        ]
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What defines the mission profile of tactical assault packs?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Assault packs are streamlined 24-to-72 hour combat patrol backpacks engineered for immediate operational agility. They feature low-profile silhouettes, quick-release shoulder buckles for emergency egress, radio antenna pass-throughs, and external PALS webbing for mission-specific pouch configuration."
            }
          },
          {
            "@type": "Question",
            "name": "How does an authentic army bag differ from standard commercial rucksacks?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "An authentic army bag is constructed according to military specifications with 500D or 1000D Cordura nylon, reinforced stress bar-tacks, infrared-reflective (IRR) fabric coatings, and robust drainage grommets designed to survive severe field conditions and abrasive handling."
            }
          },
          {
            "@type": "Question",
            "name": "Does MHA Industry have an official affiliation with the U.S. Marine Corps?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No. MHA Industry is an independent tactical gear manufacturer. References to marine corps backpack design principles refer strictly to military-specification load-carriage architectures, ergonomics, and durability concepts widely studied and adopted across the tactical industry, without implying any official government endorsement or military affiliation."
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
            <span className="text-amber-fire">MILITARY BACKPACKS &amp; ASSAULT PACKS</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-16 pb-20 overflow-hidden border-b border-white/10 bg-gradient-to-b from-steel-dark/70 via-forge-black to-forge-black">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ff7300_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white-pure tracking-tight uppercase font-mono leading-tight">
                Military Backpacks &amp; <span className="text-amber-fire">Tactical Assault Packs</span>
              </h1>

              <p className="text-base sm:text-lg text-steel-gray leading-relaxed font-light">
                Engineered for combat patrols, dynamic tactical operations, and demanding outdoor endurance, modern <strong>military backpacks</strong> must withstand extreme mechanical friction, severe weather, and heavy load demands. Whether you need a compact 24-hour rig, a specialized <Link to="/tactical-bag" className="text-amber-fire hover:underline font-medium">tactical bag</Link>, or full 3-day <strong>assault packs</strong>, MHA Industry manufactures field-proven load-bearing platforms inspired by standard military-specification architecture. Discover how these systems are built in our <Link to="/blog/military-bag-tactical-backpack-manufacturing" className="text-amber-fire hover:underline font-medium">military bag &amp; tactical backpack manufacturing</Link> overview.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  to="/quote"
                  className="inline-flex items-center gap-2 bg-amber-fire hover:bg-amber-dim text-forge-black font-bold px-6 py-3 text-sm tracking-wider uppercase transition-all shadow-[0_0_20px_rgba(255,115,0,0.3)] font-mono"
                >
                  Request Military Pack Quote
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
                  <span className="block text-amber-fire font-bold text-lg">MIL-SPEC</span>
                  500D/1000D Cordura®
                </div>
                <div>
                  <span className="block text-amber-fire font-bold text-lg">RAPID EGRESS</span>
                  Quick-Release Buckles
                </div>
                <div>
                  <span className="block text-amber-fire font-bold text-lg">MODULAR</span>
                  PALS/MOLLE Webbing
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-steel-dark shadow-2xl group">
                <img
                  src="/military-medical-bagpack.webp"
                  alt="Military backpacks and tactical assault packs"
                  className="w-full h-auto max-h-[500px] object-cover object-top transform group-hover:scale-105 transition-transform duration-700"
                  loading="eager"
                  width="600"
                  height="450"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forge-black via-forge-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-steel-dark/95 border border-white/10 backdrop-blur-md">
                  <div className="flex items-center justify-between text-xs font-mono text-white-pure">
                    <span className="text-amber-fire font-bold">CONFIGURATION:</span>
                    <span>MILITARY ASSAULT PACK</span>
                  </div>
                  <p className="text-xs text-steel-gray mt-1 font-light">
                    24–72hr combat ruck with MOLLE webbing, hydration bladder sleeve, and quick-release shoulder system.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">

        {/* SECTION 1: Anatomy of Combat Assault Packs */}
        <section id="assault-pack-anatomy" className="scroll-mt-24 space-y-6">
          <div className="border-l-4 border-amber-fire pl-4">
            <span className="text-xs font-mono text-amber-fire uppercase tracking-widest">Combat Architecture</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono mt-1">
              The Anatomy of Combat Assault Packs: 24-Hour to 72-Hour Sustained Operations
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4 text-steel-gray leading-relaxed font-light">
              <p>
                Combat <strong>assault packs</strong> serve as an operator's life-support platform between the immediate gear carried on a plate carrier and a heavy base-camp duffle. Designed to sustain a warfighter during short-duration tactical patrols and direct-action assaults, these packs must carry ammunition reserves (when not utilizing a dedicated <Link to="/tactical-range-bag" className="text-amber-fire hover:underline font-medium">tactical range bag</Link>), tactical communications equipment, specialized <Link to="/tactical-medical-bags" className="text-amber-fire hover:underline font-medium">tactical medical bags</Link> for emergency trauma response, hydration bladders, and protective foul-weather garments. For extended multi-day sustainment beyond 72 hours, operators often scale up to our full-size <Link to="/tactical-backpack" className="text-amber-fire hover:underline font-medium">tactical backpack</Link> systems.
              </p>
              <p>
                Unlike standard hiking daypacks, tactical assault packs feature a low-profile silhouette designed to avoid snagging when maneuvering through doorframes, dense brush, or military vehicles. The shoulder straps are ergonomically contoured and reinforced with low-profile padding so they do not interfere with the proper seating of a rifle stock in the shoulder pocket.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="p-4 rounded-lg border border-white/10 bg-steel-dark/40">
                  <h3 className="text-white-pure font-mono font-semibold text-sm mb-2 flex items-center gap-2">
                    <Layers className="w-4 h-4 text-amber-fire" />
                    Quick-Release Emergency Egress
                  </h3>
                  <p className="text-xs text-steel-gray font-light">
                    Dual quick-release side-release buckles on both shoulder straps allow the operator to jettison the pack in seconds if trapped in water, an overturned vehicle, or an ambush.
                  </p>
                </div>
                <div className="p-4 rounded-lg border border-white/10 bg-steel-dark/40">
                  <h3 className="text-white-pure font-mono font-semibold text-sm mb-2 flex items-center gap-2">
                    <Crosshair className="w-4 h-4 text-amber-fire" />
                    Communication &amp; Hydration Routing
                  </h3>
                  <p className="text-xs text-steel-gray font-light">
                    Triple weather-sealed ports allow radio antenna masts, push-to-talk (PTT) wiring, and hydration drink tubes to exit cleanly while keeping the pack interior sealed against dust.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 p-6 rounded-xl border border-amber-fire/20 bg-steel-dark/50 space-y-4">
              <h3 className="text-white-pure font-mono font-bold text-sm tracking-wider uppercase text-amber-fire">
                Assault Pack Essentials
              </h3>
              <ul className="space-y-3 text-xs text-steel-gray font-light">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-fire shrink-0 mt-0.5" />
                  <span><strong>Full Clamshell Opening:</strong> Main compartment opens flat for instant gear access.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-fire shrink-0 mt-0.5" />
                  <span><strong>Bottom Drainage Eyelets:</strong> Corrosion-resistant brass grommets shed submerged water immediately.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-fire shrink-0 mt-0.5" />
                  <span><strong>Silent Pull Tabs:</strong> 550 paracord zipper pulls eliminate metallic noise on patrol.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-fire shrink-0 mt-0.5" />
                  <span><strong>Removable Sternum &amp; Waist Belts:</strong> Configurable for standalone carry or armor wear.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* SECTION 2: Army Bag Heritage & Marine Corps Backpack Design Patterns */}
        <section id="heritage-and-standards" className="scroll-mt-24 space-y-6">
          <div className="border-l-4 border-amber-fire pl-4">
            <span className="text-xs font-mono text-amber-fire uppercase tracking-widest">Standards &amp; Principles</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono mt-1">
              Mil-Spec Durability: Military Specifications &amp; Load Architecture
            </h2>
          </div>

          <div className="space-y-6 text-steel-gray font-light leading-relaxed">
            <p>
              The heritage of the traditional <strong>army bag</strong>—from the early canvas ALICE packs to contemporary MOLLE II modular load carriage systems—stems from a singular imperative: absolute mechanical reliability in the most unforgiving environments on earth. Today, tactical gear enthusiasts and defense professionals searching for an authentic <strong>army bag</strong> demand modern technical fabrics, precision computerized stitching, and modular expandability.
            </p>

            <div className="p-4 rounded-lg border border-white/10 bg-steel-dark/20 text-xs text-steel-gray space-y-1">
              <span className="text-amber-fire font-mono font-bold block">Important Clarification on Military Terminology:</span>
              <p>
                References to terms such as <em>marine corps backpack</em> or <em>army bag</em> describe standard military-style design conventions, load carriage geometry, and field durability concepts. MHA Industry is an independent commercial manufacturer and does not imply official affiliation with, sponsorship by, or military issue from the U.S. Marine Corps, the U.S. Army, or the Department of Defense.
              </p>
            </div>

            <p>
              When evaluating a tactical pack built according to <strong>marine corps backpack</strong> design principles, one discovers key engineering priorities developed through decades of combat doctrine:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              <div className="border border-white/10 bg-steel-dark/30 p-6 rounded-xl space-y-3">
                <span className="text-xs font-mono text-amber-fire uppercase font-bold">1. Reinforced Frame Integrity</span>
                <h3 className="text-lg font-bold text-white-pure font-mono">Structural Load Transfer</h3>
                <p className="text-xs text-steel-gray font-light leading-relaxed">
                  Internal polymer frame sheets contoured to the thoracic curve prevent the pack from barrel-distorting when stuffed with bulky gear, ensuring uniform weight transfer to the hips.
                </p>
              </div>

              <div className="border border-white/10 bg-steel-dark/30 p-6 rounded-xl space-y-3">
                <span className="text-xs font-mono text-amber-fire uppercase font-bold">2. Heavy-Duty Hardware</span>
                <h3 className="text-lg font-bold text-white-pure font-mono">Shatterproof Acetal Components</h3>
                <p className="text-xs text-steel-gray font-light leading-relaxed">
                  All buckles, D-rings, and triglides are molded from military-grade virgin acetal or ITW Nexus hardware that resists crushing under boot heels and retains flexibility in sub-zero cold.
                </p>
              </div>

              <div className="border border-white/10 bg-steel-dark/30 p-6 rounded-xl space-y-3">
                <span className="text-xs font-mono text-amber-fire uppercase font-bold">3. Exterior Lashing Capability</span>
                <h3 className="text-lg font-bold text-white-pure font-mono">Universal PALS/MOLLE Grids</h3>
                <p className="text-xs text-steel-gray font-light leading-relaxed">
                  High-tensile Mil-W-43668 webbing loops across all exterior faces allow direct lashing of sleeping mats, mortar rounds, breaching tools, and secondary utility pouches.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: Outdoor & Field Applications */}
        <section id="applications" className="scroll-mt-24 space-y-6">
          <div className="border-l-4 border-amber-fire pl-4">
            <span className="text-xs font-mono text-amber-fire uppercase tracking-widest">Field Applications</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono mt-1">
              Field Patrol, Search-and-Rescue &amp; Backcountry Endurance
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-steel-gray font-light leading-relaxed">
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white-pure font-mono">Tactical Field Missions &amp; Patrols</h3>
              <p>
                During multi-day perimeter patrols, wilderness search-and-rescue, or rural perimeter sweeps, a military backpack provides organized storage for navigation devices, optical night vision gear, thermal scopes, and cold-weather layers.
              </p>
              <p>
                Integrated side compression straps cinch the load inward, eliminating internal gear bounce when running, crawling, or jumping over field obstacles. Dual side pockets accommodate 32-ounce wide-mouth canteens or tactical tripods with cinch straps.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white-pure font-mono">Backcountry Survival &amp; Expedition Rucking</h3>
              <p>
                Civilian outdoor adventurers, hunters, and survivalists rely on military-style assault packs because they outlast consumer trekking packs by orders of magnitude. The heavy-duty polyurethane-backed Cordura resists thorny brambles, sharp shale rock, and heavy downpours without punctures or water soaking through.
              </p>
              <p>
                The ergonomic lumbar support and load-lifter adjustment buckles keep the weight close to the center of gravity, preventing lumbar fatigue over demanding ascents.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 4: Connected Systems */}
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
              to="/tactical-backpack"
              className="p-4 rounded-lg border border-white/10 bg-steel-dark/20 hover:border-amber-fire/50 hover:bg-steel-dark/50 transition-all group"
            >
              <span className="text-xs font-mono text-amber-fire block mb-1">MOLLE PACKS</span>
              <h3 className="text-white-pure font-mono font-bold text-sm group-hover:text-amber-fire transition-colors">Tactical Backpacks</h3>
              <p className="text-xs text-steel-gray font-light mt-2">Heavy-duty backpacks, small tactical packs, and expedition gear.</p>
            </Link>

            <Link
              to="/tactical-bag"
              className="p-4 rounded-lg border border-white/10 bg-steel-dark/20 hover:border-amber-fire/50 hover:bg-steel-dark/50 transition-all group"
            >
              <span className="text-xs font-mono text-amber-fire block mb-1">EDC &amp; SLING</span>
              <h3 className="text-white-pure font-mono font-bold text-sm group-hover:text-amber-fire transition-colors">Tactical Bags</h3>
              <p className="text-xs text-steel-gray font-light mt-2">Sling bags, chest rigs, and crossbody packs for agile daily carry.</p>
            </Link>

            <Link
              to="/tactical-medical-bags"
              className="p-4 rounded-lg border border-white/10 bg-steel-dark/20 hover:border-amber-fire/50 hover:bg-steel-dark/50 transition-all group"
            >
              <span className="text-xs font-mono text-amber-fire block mb-1">FIELD TRAUMA</span>
              <h3 className="text-white-pure font-mono font-bold text-sm group-hover:text-amber-fire transition-colors">Tactical Medical Bags</h3>
              <p className="text-xs text-steel-gray font-light mt-2">Rapid-response IFAKs, trauma backpacks, and medic organizers.</p>
            </Link>

            <Link
              to="/tactical-duffle-bag"
              className="p-4 rounded-lg border border-white/10 bg-steel-dark/20 hover:border-amber-fire/50 hover:bg-steel-dark/50 transition-all group"
            >
              <span className="text-xs font-mono text-amber-fire block mb-1">DEPLOYMENT</span>
              <h3 className="text-white-pure font-mono font-bold text-sm group-hover:text-amber-fire transition-colors">Tactical Duffle Bags</h3>
              <p className="text-xs text-steel-gray font-light mt-2">High-capacity deployment bags and rolling gear haulers.</p>
            </Link>
          </div>
        </section>

        {/* SECTION 5: FAQ */}
        <section id="faq" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
          <div className="border-l-4 border-amber-fire pl-4">
            <span className="text-xs font-mono text-amber-fire uppercase tracking-widest">Frequently Asked Questions</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono mt-1">
              Military Backpack &amp; Assault Pack Specs
            </h2>
          </div>

          <div className="space-y-4">
            <div className="p-5 rounded-xl border border-white/10 bg-steel-dark/20 space-y-2">
              <h3 className="text-white-pure font-mono font-bold text-sm flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-amber-fire shrink-0" />
                What is the typical volume of 3-day assault packs?
              </h3>
              <p className="text-xs sm:text-sm text-steel-gray font-light leading-relaxed">
                Standard 3-day assault packs range between 35 and 45 liters. This provides sufficient cargo volume for 72 hours of field sustainment without hindering tactical agility or requiring an external metal pack frame.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-white/10 bg-steel-dark/20 space-y-2">
              <h3 className="text-white-pure font-mono font-bold text-sm flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-amber-fire shrink-0" />
                Can assault packs be worn comfortably over a plate carrier?
              </h3>
              <p className="text-xs sm:text-sm text-steel-gray font-light leading-relaxed">
                Yes. Mil-spec assault packs feature contoured, relatively flat shoulder pads designed specifically to sit securely over armor shoulder straps without slipping off or bunching up against ballistic plates.
              </p>
            </div>
          </div>
        </section>

        {/* Cross-Category Gear Hub */}
        <RelatedGearHub currentPath="/military-backpacks-assault-packs" category="bags" />

        {/* CTA Section */}
        <section className="relative p-8 sm:p-12 rounded-2xl border border-amber-fire/30 bg-gradient-to-r from-steel-dark/90 via-forge-black to-steel-dark/90 text-center space-y-6 overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-4 relative z-10">
            <h2 className="text-2xl sm:text-3xl font-bold font-mono text-white-pure uppercase">
              Equip Your Agency With Combat-Ready Assault Packs
            </h2>
            <p className="text-sm text-steel-gray font-light leading-relaxed">
              MHA Industry manufactures mil-spec military backpacks, combat assault packs, and custom tactical gear for government procurement, tactical distributors, and defense contractors.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <Link
                to="/quote"
                className="bg-amber-fire hover:bg-amber-dim text-forge-black font-bold px-8 py-3.5 text-sm uppercase tracking-wider transition-all shadow-[0_0_25px_rgba(255,115,0,0.4)] font-mono"
              >
                Inquire For Agency Contracts
              </Link>
              <Link
                to="/products"
                className="border border-white/20 hover:border-amber-fire text-white-pure font-semibold px-8 py-3.5 text-sm uppercase tracking-wider transition-all font-mono bg-steel-dark/40"
              >
                Explore Product Catalog
              </Link>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};
