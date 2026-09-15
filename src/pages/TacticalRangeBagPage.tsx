import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Shield, CheckCircle2, ChevronRight, ArrowRight,
  Layers, HelpCircle, Target, Crosshair,
  Lock, Wrench
} from 'lucide-react';
import { useSEO } from '../hooks/useSEO';

export const TacticalRangeBagPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useSEO({
    title: 'Tactical Range Bag | Firearm Storage & Shooting Gear Organizer | MHA Industry',
    description: 'Explore tactical range bag platforms engineered for firearm transport, ammunition organization, magazine storage, and field shooting sessions. Built with reinforced 1000D Cordura.',
    keywords: 'tactical range bag, range bag, shooting gear bag, pistol range bag, ammo bag, tactical shooting bag, firearm transport bag',
    canonical: 'https://www.mhaindustry.com/tactical-range-bag',
    ogImage: '/duffel-bag.webp',
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "ItemPage",
        "name": "Tactical Range Bag & Shooting Equipment Carriage System",
        "url": "https://www.mhaindustry.com/tactical-range-bag",
        "image": "https://www.mhaindustry.com/duffel-bag.webp",
        "description": "Heavy-duty tactical range bag designed with padded firearm compartments, dedicated magazine retention slots, fold-down cleaning mat workstations, and reinforced base panels.",
        "publisher": {
          "@type": "Organization",
          "name": "MHA Industry",
          "url": "https://www.mhaindustry.com",
          "logo": {
            "@type": "ImageObject",
            "url": "https://www.mhaindustry.com/logo.webp"
          }
        }
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mhaindustry.com" },
          { "@type": "ListItem", "position": 2, "name": "Tactical Gear", "item": "https://www.mhaindustry.com/products" },
          { "@type": "ListItem", "position": 3, "name": "Tactical Bags", "item": "https://www.mhaindustry.com/tactical-bag" },
          { "@type": "ListItem", "position": 4, "name": "Tactical Range Bag", "item": "https://www.mhaindustry.com/tactical-range-bag" }
        ]
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What essential features define a dedicated tactical range bag?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A tactical range bag features structured, padded walls to protect handguns and optics from impact, removable internal divider panels, dedicated magazine retention slots, lockable zipper sliders for legal compliance during vehicle transport, and reinforced base panels with non-slip skid feet to bear heavy ammunition weight."
            }
          },
          {
            "@type": "Question",
            "name": "How much ammunition weight can a heavy-duty tactical range bag carry?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A properly engineered tactical range bag built from 1000D Cordura nylon with continuous wrap-around webbing handles is rated to carry 40 to 60+ pounds of boxed ammunition, magazines, steel targets, and tools without tearing or warping the chassis."
            }
          },
          {
            "@type": "Question",
            "name": "Why is a fold-down front workstation flap useful on a range bag?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A drop-down front pocket that zips open flat creates a clean, padded workstation on firing line benches. This allows shooters to load magazines, perform routine gun maintenance, or swap optical batteries without dropping small screws or springs into range gravel."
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
            <span className="text-amber-fire">TACTICAL RANGE BAG</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-16 pb-20 overflow-hidden border-b border-white/10 bg-gradient-to-b from-steel-dark/70 via-forge-black to-forge-black">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ff7300_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-fire/30 bg-amber-fire/10 text-amber-fire text-xs font-mono uppercase tracking-wider">
            <Target className="w-3.5 h-3.5" />
            <span>Shooting Range Organization &amp; Equipment Storage</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white-pure tracking-tight uppercase font-mono leading-tight">
            Tactical Range Bag <span className="text-amber-fire">Architecture &amp; Storage</span>
          </h1>

          <p className="text-base sm:text-lg text-steel-gray leading-relaxed font-light">
            A purpose-built <strong>tactical range bag</strong> transforms an unorganized collection of handguns, boxed ammunition, magazines, hearing protection, and cleaning tools into an efficient, mobile shooting workstation. MHA Industry engineers heavy-duty tactical range bags built with reinforced ballistic nylon, lockable compartments, and rigid base panels capable of carrying heavy lead ammunition loads with zero sagging or seam fatigue.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              to="/quote"
              className="inline-flex items-center gap-2 bg-amber-fire hover:bg-amber-dim text-forge-black font-bold px-6 py-3 text-sm tracking-wider uppercase transition-all shadow-[0_0_20px_rgba(255,115,0,0.3)] font-mono"
            >
              Request Range Bag Quotation
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/tactical-bag"
              className="inline-flex items-center gap-2 border border-white/20 hover:border-amber-fire bg-steel-dark/60 text-white-pure font-semibold px-6 py-3 text-sm transition-all font-mono"
            >
              Explore Tactical Bags
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/10 text-xs font-mono text-steel-gray">
            <div>
              <span className="block text-amber-fire font-bold text-lg">REINFORCED</span>
              Padded Side Walls
            </div>
            <div>
              <span className="block text-amber-fire font-bold text-lg">LOCKABLE</span>
              Dual Zipper Sliders
            </div>
            <div>
              <span className="block text-amber-fire font-bold text-lg">RIGID BASE</span>
              Heavy-Duty Skid Feet
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">

        {/* SECTION 1: Range Organization & Equipment Storage */}
        <section id="range-organization" className="scroll-mt-24 space-y-6">
          <div className="border-l-4 border-amber-fire pl-4">
            <span className="text-xs font-mono text-amber-fire uppercase tracking-widest">Section 1: The Firing Line Workflow</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono mt-1">
              Range Organization: Systematic Equipment Storage on the Firing Line
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4 text-steel-gray leading-relaxed font-light">
              <p>
                A successful training session at the shooting range requires structured equipment management. From precision handguns and magazines to electronic ear protection, ballistic eye shields, speed loaders, targets, and chamber flags, each tool requires dedicated containment. Throwing these items into a generic duffle leads to scratched optics, scuffed finishes, and wasted time on the shooting bench—unlike organized <Link to="/tactical-duffle-bag" className="text-amber-fire hover:underline">tactical duffle bag platforms</Link> or purpose-built range carriers.
              </p>
              <p>
                A professional <strong>tactical range bag</strong> provides compartmentalized storage that keeps fragile optics isolated from heavy, sharp metal magazines and lead ammunition boxes. By incorporating customizable hook-and-loop interior divider walls, shooters can partition the main cavern to fit their exact loadout—whether carrying two full-size service pistols with 500 rounds of ammunition, pairing with a <Link to="/tactical-backpack" className="text-amber-fire hover:underline">tactical backpack</Link> for long-distance training ranges, or integrating emergency trauma supplies from dedicated <Link to="/tactical-medical-bags" className="text-amber-fire hover:underline">tactical medical bags</Link>.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="p-4 rounded-lg border border-white/10 bg-steel-dark/40">
                  <h3 className="text-white-pure font-mono font-semibold text-sm mb-2 flex items-center gap-2">
                    <Layers className="w-4 h-4 text-amber-fire" />
                    Dedicated Padded Firearm Sleeves
                  </h3>
                  <p className="text-xs text-steel-gray font-light">
                    Removable closed-cell foam handgun sleeves protect firearm finishes from scratching during transport and can be brought individually to the shooting stall.
                  </p>
                </div>
                <div className="p-4 rounded-lg border border-white/10 bg-steel-dark/40">
                  <h3 className="text-white-pure font-mono font-semibold text-sm mb-2 flex items-center gap-2">
                    <Crosshair className="w-4 h-4 text-amber-fire" />
                    Magazine Retention Rows
                  </h3>
                  <p className="text-xs text-steel-gray font-light">
                    Elastic retention loops organized inside side zipper pockets keep 6 to 12 loaded pistol or rifle magazines securely indexed and ready for rapid reloading drills.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 p-6 rounded-xl border border-amber-fire/20 bg-steel-dark/50 space-y-4">
              <h3 className="text-white-pure font-mono font-bold text-sm tracking-wider uppercase text-amber-fire">
                Range Bag Essentials
              </h3>
              <ul className="space-y-3 text-xs text-steel-gray font-light">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-fire shrink-0 mt-0.5" />
                  <span><strong>Lockable Zipper Pulls:</strong> Compatible with TSA padlocks for lawful vehicle transport.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-fire shrink-0 mt-0.5" />
                  <span><strong>Fold-Down Cleaning Station:</strong> Padded front flap opens flat to serve as a clean bench surface.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-fire shrink-0 mt-0.5" />
                  <span><strong>Bottle &amp; Solvent Pouch:</strong> Spill-proof elastic sleeve for bore cleaners and gun lubricants.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-fire shrink-0 mt-0.5" />
                  <span><strong>Ear Pro Stash Pocket:</strong> Quick-access top compartment for electronic ear muffs.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* SECTION 2: Durability Concepts & Ammunition Carriage */}
        <section id="durability-and-construction" className="scroll-mt-24 space-y-6">
          <div className="border-l-4 border-amber-fire pl-4">
            <span className="text-xs font-mono text-amber-fire uppercase tracking-widest">Section 2: Heavy Load Engineering</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono mt-1">
              Durability Concepts: Heavy Ammunition Carriage &amp; Base Reinforcement
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-steel-gray font-light leading-relaxed">
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white-pure font-mono">Structural Bottom Panels &amp; Skid Feet</h3>
              <p>
                Ammunition is notoriously dense and heavy; carrying 1,000 rounds of 9mm or 5.56 ammunition easily adds 30 to 35 pounds of localized weight to the bottom of the bag. A standard bag will sag into an awkward V-shape, straining zippers and dragging on the ground.
              </p>
              <p>
                A professional <strong>tactical range bag</strong> incorporates a rigid internal PE board floor that prevents sagging. Molded composite skid feet on the exterior elevate the fabric off wet range tables, oily concrete, or muddy outdoor ground, keeping ammunition dry and preventing bottom abrasion.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white-pure font-mono">Continuous Webbing &amp; Reinforced Handles</h3>
              <p>
                To handle heavy loads, range bags feature dual wrap-around carry handles made from 1.5-inch or 2-inch high-tensile nylon webbing. Rather than stitching the handles to the top zipper rim, the webbing passes underneath the entire bag structure, providing an unbroken cradle of support.
              </p>
              <p>
                A removable, contoured shoulder strap equipped with a breathable non-slip pad and heavy-duty metal swivel snap hooks distributes weight evenly during long walks from the parking lot to the shooting bay.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 3: How to Choose a Tactical Range Bag */}
        <section id="choosing-a-range-bag" className="scroll-mt-24 space-y-6">
          <div className="border-l-4 border-amber-fire pl-4">
            <span className="text-xs font-mono text-amber-fire uppercase tracking-widest">Section 3: Buyer's Guide</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono mt-1">
              Choosing the Right Tactical Range Bag for Your Discipline
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            <div className="border border-white/10 bg-steel-dark/30 p-6 rounded-xl space-y-3">
              <span className="text-xs font-mono text-amber-fire uppercase font-bold">Compact / Single Handgun</span>
              <h3 className="text-lg font-bold text-white-pure font-mono">Pistol Qualifier Range Bag</h3>
              <p className="text-xs text-steel-gray font-light leading-relaxed">
                Ideal for concealed carry permit holders, rapid lunch-hour practice, or single-firearm qualification. Holds 1–2 handguns, 200–300 rounds, hearing/eye protection, and 4 magazines without unnecessary bulk.
              </p>
            </div>

            <div className="border border-white/10 bg-steel-dark/30 p-6 rounded-xl space-y-3">
              <span className="text-xs font-mono text-amber-fire uppercase font-bold">Standard 3-Pistol Medium</span>
              <h3 className="text-lg font-bold text-white-pure font-mono">Tactical Training Range Bag</h3>
              <p className="text-xs text-steel-gray font-light leading-relaxed">
                The most popular format for law enforcement officers and recreational shooters. Accommodates 2–3 handguns in padded sleeves, 500+ rounds, staple gun, shot timer, multi-tools, and a complete cleaning kit.
              </p>
            </div>

            <div className="border border-white/10 bg-steel-dark/30 p-6 rounded-xl space-y-3">
              <span className="text-xs font-mono text-amber-fire uppercase font-bold">Large Competition / 3-Gun</span>
              <h3 className="text-lg font-bold text-white-pure font-mono">Match Day Heavy Range Bag</h3>
              <p className="text-xs text-steel-gray font-light leading-relaxed">
                Engineered for USPSA, IDPA, and 3-gun competitors. Features massive central storage for shot shells, rifle mags, and handguns, with side drop-down workstation trays and brass dump pouches.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 4: Connected Tactical Systems */}
        <section id="connected-systems" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-mono text-amber-fire uppercase tracking-widest">Connected Platforms</span>
              <h2 className="text-xl sm:text-2xl font-bold text-white-pure font-mono">
                Explore Complementary Tactical Gear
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
              to="/tactical-duffle-bag"
              className="p-4 rounded-lg border border-white/10 bg-steel-dark/20 hover:border-amber-fire/50 hover:bg-steel-dark/50 transition-all group"
            >
              <span className="text-xs font-mono text-amber-fire block mb-1">DEPLOYMENT LUGGAGE</span>
              <h3 className="text-white-pure font-mono font-bold text-sm group-hover:text-amber-fire transition-colors">Tactical Duffle Bags</h3>
              <p className="text-xs text-steel-gray font-light mt-2">High-capacity deployment bags and rolling gear haulers.</p>
            </Link>

            <Link
              to="/tactical-medical-bags"
              className="p-4 rounded-lg border border-white/10 bg-steel-dark/20 hover:border-amber-fire/50 hover:bg-steel-dark/50 transition-all group"
            >
              <span className="text-xs font-mono text-amber-fire block mb-1">FIELD TRAUMA SYSTEMS</span>
              <h3 className="text-white-pure font-mono font-bold text-sm group-hover:text-amber-fire transition-colors">Tactical Medical Bags</h3>
              <p className="text-xs text-steel-gray font-light mt-2">Rapid-response IFAKs, trauma backpacks, and medic organizers.</p>
            </Link>
          </div>
        </section>

        {/* SECTION 5: FAQ */}
        <section id="faq" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
          <div className="border-l-4 border-amber-fire pl-4">
            <span className="text-xs font-mono text-amber-fire uppercase tracking-widest">Frequently Asked Questions</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono mt-1">
              Tactical Range Bag Inquiries &amp; Features
            </h2>
          </div>

          <div className="space-y-4">
            <div className="p-5 rounded-xl border border-white/10 bg-steel-dark/20 space-y-2">
              <h3 className="text-white-pure font-mono font-bold text-sm flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-amber-fire shrink-0" />
                Are zipper locks necessary on a tactical range bag?
              </h3>
              <p className="text-xs sm:text-sm text-steel-gray font-light leading-relaxed">
                In many jurisdictions and state firearm transport statutes, unloaded firearms must be transported in a fully locked container. Equipping main firearm compartments with interlocking dual zipper sliders allows shooters to attach TSA-approved padlocks, ensuring full legal compliance during vehicular travel.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-white/10 bg-steel-dark/20 space-y-2">
              <h3 className="text-white-pure font-mono font-bold text-sm flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-amber-fire shrink-0" />
                How do I clean lead dust and carbon residue from a range bag?
              </h3>
              <p className="text-xs sm:text-sm text-steel-gray font-light leading-relaxed">
                Empty all compartments, vacuum interior corners with a HEPA vacuum to remove lead particles, and wipe surfaces with D-Lead or mild detergent wipes. Ensure the bag is completely air-dried before storing firearms to prevent surface corrosion.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative p-8 sm:p-12 rounded-2xl border border-amber-fire/30 bg-gradient-to-r from-steel-dark/90 via-forge-black to-steel-dark/90 text-center space-y-6 overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-4 relative z-10">
            <h2 className="text-2xl sm:text-3xl font-bold font-mono text-white-pure uppercase">
              Equip Your Range Line With MHA Industry Range Bags
            </h2>
            <p className="text-sm text-steel-gray font-light leading-relaxed">
              MHA Industry supplies heavy-duty tactical range bags, shooting organizers, and custom tactical luggage for law enforcement academies, shooting clubs, and tactical distributors.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <Link
                to="/quote"
                className="bg-amber-fire hover:bg-amber-dim text-forge-black font-bold px-8 py-3.5 text-sm uppercase tracking-wider transition-all shadow-[0_0_25px_rgba(255,115,0,0.4)] font-mono"
              >
                Inquire For Volume Production
              </Link>
              <Link
                to="/products"
                className="border border-white/20 hover:border-amber-fire text-white-pure font-semibold px-8 py-3.5 text-sm uppercase tracking-wider transition-all font-mono bg-steel-dark/40"
              >
                Browse All Gear
              </Link>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};
