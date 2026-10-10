import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Shield, CheckCircle2, ChevronRight, ArrowRight, Target,
  Layers, HelpCircle, Backpack, Compass,
  Briefcase, Crosshair
} from 'lucide-react';
import { useSEO } from '../hooks/useSEO';

export const IfakMedicalPouchesPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useSEO({
    title: 'IFAK & Tactical Medical Pouches | MHA Industry',
    description: 'Custom IFAK and tactical medical pouch manufacturer. We build specialized tourniquet pouches and first aid kits for rapid medical response.',
    keywords: 'IFAK pouch manufacturer, tactical medical pouch manufacturer, tourniquet pouch manufacturer',
    canonical: 'https://www.mhaindustry.com/ifak-medical-pouches',
    ogImage: '/backpack.webp',
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "name": "IFAK & Tactical Medical Pouches | MHA Industry",
        "url": "https://www.mhaindustry.com/ifak-medical-pouches",
        "description": "Explore medical pouch designs including IFAK pouch manufacturer, tactical medical pouch manufacturer, tourniquet pouch manufacturer, and tactical first aid pouch configurations for EDC and field use.",
        "publisher": {
          "@type": "Organization",
          "name": "MHA Industry",
          "url": "https://www.mhaindustry.com",
          "logo": "https://www.mhaindustry.com/logo.webp"
        },
        "mainEntity": {
          "@type": "ItemList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Tactical IFAK pouch", "url": "https://www.mhaindustry.com/ifak-medical-pouches#tactical-bag-types" },
            { "@type": "ListItem", "position": 2, "name": "Tactical tourniquet pouch", "url": "https://www.mhaindustry.com/ifak-medical-pouches#tactical-bag-types" },
            { "@type": "ListItem", "position": 3, "name": "Tactical trauma pouch", "url": "https://www.mhaindustry.com/ifak-medical-pouches#tactical-bag-types" },
            { "@type": "ListItem", "position": 4, "name": "Tactical first aid pouch", "url": "https://www.mhaindustry.com/ifak-medical-pouches#tactical-bag-types" }
          ]
        }
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mhaindustry.com" },
          { "@type": "ListItem", "position": 2, "name": "Tactical Gear", "item": "https://www.mhaindustry.com/products" },
          { "@type": "ListItem", "position": 3, "name": "IFAK Medical Pouches", "item": "https://www.mhaindustry.com/ifak-medical-pouches" }
        ]
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What defines a medical pouch compared to standard civilian luggage?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A medical pouch is built from high-tensile abrasion-resistant textiles such as 500D or 1000D Cordura nylon, featuring reinforced bar-tack stitching, heavy-duty zippers, modular MOLLE attachment webbing, and compartmentalized organization for rapid equipment access under harsh environmental conditions."
            }
          },
          {
            "@type": "Question",
            "name": "When should an operator choose a tactical IFAK pouch over a backpack?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A tactical IFAK pouch allows an operator to rotate the bag to the front of the body without removing the shoulder strap. This provides immediate access to mission gear, concealed carry compartments, or medical supplies while moving, driving, or in confined urban spaces."
            }
          },
          {
            "@type": "Question",
            "name": "What is the primary benefit of a tactical tourniquet pouch?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A tactical tourniquet pouch mounts directly to the torso, distributing weight evenly across the chest and back harness while keeping high-priority navigation, radio, and defensive tools within immediate arm's reach and visible at eye level."
            }
          },
          {
            "@type": "Question",
            "name": "How does a tactical trauma pouch balance low profile utility and readiness?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A tactical trauma pouch blends discreet low-profile external styling with internal tactical organization, enabling civilian everyday carry (EDC), executive protection, or off-duty operations without drawing unnecessary visual attention."
            }
          },
          {
            "@type": "Question",
            "name": "What makes a tactical first aid pouch suitable for professional duty and field work?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A tactical first aid pouch incorporates padded tech dividers, administrative file sleeves, CCW hook-and-loop pockets, and ruggedized base panels, allowing tactical professionals and field commanders to carry digital hardware, documents, and gear securely."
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
            <span className="text-amber-fire">IFAK Medical Pouches</span>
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
                IFAK &amp; <span className="text-amber-fire">Tactical Medical Pouches</span>
              </h1>

              <p className="text-base sm:text-lg text-steel-gray leading-relaxed font-light">
                Whether configured as a rapid-draw <strong>tactical IFAK pouch</strong>, a torso-mounted <strong>tactical tourniquet pouch</strong>, a low-profile <strong>tactical trauma pouch</strong>, or an administrative <strong>tactical first aid pouch</strong>, a true <strong>medical pouch</strong> provides mission-grade durability, intelligent compartment division, and rapid equipment deployment. MHA Industry engineers rugged load carriage gear designed for defense personnel, law enforcement officers, outdoor adventurers, and everyday carry (EDC) specialists across the United States. Explore our <Link to="/blog/ultimate-guide-tactical-gears-and-bags" className="text-amber-fire hover:underline font-medium">ultimate guide to tactical gears and bags</Link> or learn how we <Link to="/blog/manufacture-milspec-tactical-bags" className="text-amber-fire hover:underline font-medium">manufacture mil-spec medical pouches</Link>.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  to="/quote"
                  className="inline-flex items-center gap-2 bg-amber-fire hover:bg-amber-dim text-forge-black font-bold px-6 py-3 text-sm tracking-wider uppercase transition-all shadow-[0_0_20px_rgba(255,115,0,0.3)] font-mono"
                >
                  Request Gear Quotation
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
                  Cordura® 500D / 1000D
                </div>
                <div>
                  <span className="block text-amber-fire font-bold text-lg">MOLLE / PALS</span>
                  Laser-Cut &amp; Webbing Grids
                </div>
                <div>
                  <span className="block text-amber-fire font-bold text-lg">MODULAR</span>
                  Ambidextrous Ergonomics
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-steel-dark shadow-2xl group">
                <img
                  src="/tactical-bag.webp"
                  alt="medical pouch systems and modular carry solutions"
                  className="w-full h-auto max-h-[500px] object-cover object-top transform group-hover:scale-105 transition-transform duration-700"
                  loading="eager"
                  width="600"
                  height="450"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forge-black via-forge-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-steel-dark/95 border border-white/10 backdrop-blur-md">
                  <div className="flex items-center justify-between text-xs font-mono text-white-pure">
                    <span className="text-amber-fire font-bold">CONFIGURATION:</span>
                    <span>MODULAR medical pouch</span>
                  </div>
                  <p className="text-xs text-steel-gray mt-1 font-light">
                    Mil-spec Cordura® construction with MOLLE/PALS webbing, quick-release buckles, and ambidextrous access.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">

        {/* SECTION 1: What is a medical pouch */}
        <section id="what-is-a-tactical-bag" className="scroll-mt-24 space-y-6">
          <div className="border-l-4 border-amber-fire pl-4">
            <span className="text-xs font-mono text-amber-fire uppercase tracking-widest">Core Architecture</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono mt-1">
              What Defines an Authentic IFAK Medical Pouch?
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4 text-steel-gray leading-relaxed font-light">
              <p>
                An authentic <strong>medical pouch</strong> is defined by its ability to perform reliably in unpredictable and demanding environments. While standard civilian backpacks or luggage prioritize lightweight convenience and aesthetic trends, a medical pouch focuses on load integrity, modular expansion, rapid accessibility, and reinforced construction. For multi-day sustained operations, operators often step up to a dedicated <Link to="/tactical-backpack" className="text-amber-fire hover:underline font-medium">tactical backpack</Link> or <Link to="/military-backpacks-assault-packs" className="text-amber-fire hover:underline font-medium">military assault pack</Link>, while long-distance gear deployment is managed with a high-capacity <Link to="/tactical-duffle-bag" className="text-amber-fire hover:underline font-medium">tactical duffle bag</Link>.
              </p>
              <p>
                The cornerstone of tactical load carriage is modularity. Utilizing the Pouch Attachment Ladder System (PALS) and Modular Lightweight Load-carrying Equipment (MOLLE) standards, users can customize their loadout by attaching utility pouches, specialized <Link to="/tactical-medical-bags" className="text-amber-fire hover:underline font-medium">tactical medical bags</Link>, communication gear, and specialized firearm accessories like a <Link to="/tactical-range-bag" className="text-amber-fire hover:underline font-medium">tactical range bag</Link> organizer directly to the exterior of the bag. Internally, a medical pouch provides partitioned organization that keeps critical gear stationary and protected, preventing items from shifting during rapid movement.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="p-4 rounded-lg border border-white/10 bg-steel-dark/40">
                  <h3 className="text-white-pure font-mono font-semibold text-sm mb-2 flex items-center gap-2">
                    <Layers className="w-4 h-4 text-amber-fire" />
                    High-Tenacity Materials
                  </h3>
                  <p className="text-xs text-steel-gray font-light">
                    Constructed with polyurethane-coated 500D or 1000D Cordura nylon, heavy-duty composite hardware, and Mil-Spec bonded nylon threading that resists tears, water, and rot.
                  </p>
                </div>
                <div className="p-4 rounded-lg border border-white/10 bg-steel-dark/40">
                  <h3 className="text-white-pure font-mono font-semibold text-sm mb-2 flex items-center gap-2">
                    <Crosshair className="w-4 h-4 text-amber-fire" />
                    Rapid Deployment Access
                  </h3>
                  <p className="text-xs text-steel-gray font-light">
                    Engineered with glove-friendly zipper pulls, full clamshell openings, and quick-release buckles for immediate equipment retrieval in high-stress moments.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 p-6 rounded-xl border border-amber-fire/20 bg-steel-dark/50 space-y-4">
              <h3 className="text-white-pure font-mono font-bold text-sm tracking-wider uppercase text-amber-fire">
                Medical Pouch Key Benchmarks
              </h3>
              <ul className="space-y-3 text-xs text-steel-gray font-light">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-fire shrink-0 mt-0.5" />
                  <span><strong>Ballistic Nylon Weave:</strong> Extreme puncture and abrasion resistance.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-fire shrink-0 mt-0.5" />
                  <span><strong>Reinforced Bar-Tacking:</strong> All major stress joints reinforced to handle heavy weights.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-fire shrink-0 mt-0.5" />
                  <span><strong>Ambidextrous Ergonomics:</strong> Reversible straps and carry points for left- or right-hand use.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-fire shrink-0 mt-0.5" />
                  <span><strong>Modular MOLLE Lattice:</strong> Direct mounting for external pouches and accessories.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* SECTION 2: Core medical pouch Types */}
        <section id="tactical-bag-types" className="scroll-mt-24 space-y-8">
          <div className="border-l-4 border-amber-fire pl-4">
            <span className="text-xs font-mono text-amber-fire uppercase tracking-widest">Configurations</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono mt-1">
              Common Medical Pouch Types &amp; Carry Formats
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Tactical IFAK pouch */}
            <div className="p-6 rounded-xl border border-white/10 bg-steel-dark/30 hover:border-amber-fire/40 transition-all space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-lg bg-amber-fire/10 border border-amber-fire/30 flex items-center justify-center text-amber-fire">
                  <Backpack className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono uppercase px-2.5 py-1 rounded bg-white/5 border border-white/10 text-amber-fire">
                  Rapid Transition
                </span>
              </div>
              <h3 className="text-xl font-bold text-white-pure font-mono">Tactical IFAK pouch</h3>
              <p className="text-sm text-steel-gray font-light leading-relaxed">
                The <strong>tactical IFAK pouch</strong> is designed with a single diagonal cross-torso shoulder strap that allows the user to rotate the pack from the back to the chest in seconds without taking the bag off. This rapid-draw motion enables seamless access to side-entry compartments, concealed carry utility pockets, and immediate trauma supplies. Ideal for patrol officers, urban commuters, and active outdoor shooters who need agile portability without the bulk of a dual-strap backpack.
              </p>
              <ul className="text-xs text-steel-gray space-y-1.5 font-mono pt-2 border-t border-white/10">
                <li>• Rapid swing-around torso deployment</li>
                <li>• Ambidextrous shoulder strap options</li>
                <li>• Integrated CCW and organizer pockets</li>
              </ul>
            </div>

            {/* Tactical tourniquet pouch */}
            <div className="p-6 rounded-xl border border-white/10 bg-steel-dark/30 hover:border-amber-fire/40 transition-all space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-lg bg-amber-fire/10 border border-amber-fire/30 flex items-center justify-center text-amber-fire">
                  <Target className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono uppercase px-2.5 py-1 rounded bg-white/5 border border-white/10 text-amber-fire">
                  Hands-Free Access
                </span>
              </div>
              <h3 className="text-xl font-bold text-white-pure font-mono">Tactical tourniquet pouch</h3>
              <p className="text-sm text-steel-gray font-light leading-relaxed">
                A <strong>tactical tourniquet pouch</strong> (often referred to as a chest rig or chest utility pack) secures across the sternum with a multi-point harness system. By placing essential items directly in front of the operator, it maintains complete accessibility while driving, running, or wearing a heavy expedition backpack. The tactical tourniquet pouch keeps high-priority navigation gear, radios, range finders, and self-defense tools in view and within reach at all times.
              </p>
              <ul className="text-xs text-steel-gray space-y-1.5 font-mono pt-2 border-t border-white/10">
                <li>• Balanced weight distribution across the upper torso</li>
                <li>• Compatible with backpacks and vehicle seats</li>
                <li>• Drop-down flat workstation platform</li>
              </ul>
            </div>

            {/* Tactical trauma pouch */}
            <div className="p-6 rounded-xl border border-white/10 bg-steel-dark/30 hover:border-amber-fire/40 transition-all space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-lg bg-amber-fire/10 border border-amber-fire/30 flex items-center justify-center text-amber-fire">
                  <Compass className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono uppercase px-2.5 py-1 rounded bg-white/5 border border-white/10 text-amber-fire">
                  Discreet Low-Profile
                </span>
              </div>
              <h3 className="text-xl font-bold text-white-pure font-mono">Tactical trauma pouch</h3>
              <p className="text-sm text-steel-gray font-light leading-relaxed">
                Combining covert aesthetics with field readiness, the <strong>tactical trauma pouch</strong> is engineered for discreet everyday carry (EDC), executive protection, and low-profile travel. Unlike overt combat packs, modern tactical trauma pouchs blend cleanly into civilian settings while housing dedicated loop-lined weapon sleeves, RFID-blocking document compartments, and internal retention bands for tactical flashlights and multi-tools.
              </p>
              <ul className="text-xs text-steel-gray space-y-1.5 font-mono pt-2 border-t border-white/10">
                <li>• Minimalist urban appearance with tactical internals</li>
                <li>• Reinforced anti-slash shoulder straps</li>
                <li>• Quick-release security buckle systems</li>
              </ul>
            </div>

            {/* Tactical first aid pouch */}
            <div className="p-6 rounded-xl border border-white/10 bg-steel-dark/30 hover:border-amber-fire/40 transition-all space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-lg bg-amber-fire/10 border border-amber-fire/30 flex items-center justify-center text-amber-fire">
                  <Briefcase className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono uppercase px-2.5 py-1 rounded bg-white/5 border border-white/10 text-amber-fire">
                  Admin &amp; Field Duty
                </span>
              </div>
              <h3 className="text-xl font-bold text-white-pure font-mono">Tactical first aid pouch</h3>
              <p className="text-sm text-steel-gray font-light leading-relaxed">
                The <strong>tactical first aid pouch</strong> serves as a ruggedized mobile command office. Built with dedicated padded sleeves for laptops and tablets, zippered file dividers, and external PALS webbing, it is favored by investigators, field supervisors, military officers, and tactical contractors. A cross-body stabilizer strap prevents the bag from slipping when sprinting or maneuvering, while rugged waterproof bases protect electronics from wet ground.
              </p>
              <ul className="text-xs text-steel-gray space-y-1.5 font-mono pt-2 border-t border-white/10">
                <li>• Padded tech and ballistic panel compartments</li>
                <li>• Luggage handle pass-through for air travel</li>
                <li>• Structured admin panel with pen/tool slots</li>
              </ul>
            </div>
          </div>
        </section>

        {/* SECTION 3: Everyday Carry & Outdoor Use */}
        <section id="applications" className="scroll-mt-24 space-y-6">
          <div className="border-l-4 border-amber-fire pl-4">
            <span className="text-xs font-mono text-amber-fire uppercase tracking-widest">Applications</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono mt-1">
              Everyday Carry (EDC), Outdoor Utility &amp; Portability
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-steel-gray font-light leading-relaxed">
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white-pure font-mono">Everyday Carry (EDC) Optimization</h3>
              <p>
                In the context of everyday carry, a <strong>medical pouch</strong> bridges the gap between pocket-straining gear and an oversized daypack. By utilizing modular pockets, hook-and-loop organizer inserts, and key retention clips, users can carry medical tourniquets, folding knives, flashlights, power banks, and personal defense tools in consistent, indexed positions. This muscle-memory indexing ensures that in an emergency, equipment can be retrieved without fumbling.
              </p>
              <p>
                Furthermore, medical pouches designed for EDC utilize silent cord zipper pulls instead of metal clappers, reducing audible noise during movement. Breathable spacer mesh back panels provide airflow, preventing sweat build-up during long days on foot.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white-pure font-mono">Outdoor &amp; Field Endurance</h3>
              <p>
                When taken into the backcountry, hunting trails, or tactical training grounds, a medical pouch must resist harsh elements. Water-repellent DWR coatings, polyurethane interior backing, and drainage eyelets ensure the contents stay dry through downpours and river crossings.
              </p>
              <p>
                The integration of MOLLE compatibility enables outdoor enthusiasts to expand their capacity by mounting canteen pouches, bear spray holsters, or navigation instruments. When moving across steep terrain, tactical load-compression straps cinch the pack closer to the spine, stabilizing the center of gravity and minimizing fatigue.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 4: How to Select the Appropriate Bag */}
        <section id="selection-guide" className="scroll-mt-24 space-y-6">
          <div className="border-l-4 border-amber-fire pl-4">
            <span className="text-xs font-mono text-amber-fire uppercase tracking-widest">Buyer's Handbook</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono mt-1">
              How to Select the Appropriate medical pouch
            </h2>
          </div>

          <div className="space-y-6 text-steel-gray font-light leading-relaxed">
            <p>
              Selecting the ideal <strong>medical pouch</strong> requires evaluating your specific operational envelope, gear payload, and mobility requirements. Consider these key factors before making a selection:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              <div className="border border-white/10 bg-steel-dark/30 p-5 rounded-xl space-y-2">
                <span className="text-amber-fire font-mono font-bold text-sm">1. Capacity &amp; Volume</span>
                <p className="text-xs text-steel-gray">
                  For quick trips and personal EDC, 5L–15L sling or tourniquet pouchs prevent overpacking. For multi-item duty loadouts or technical hardware, 20L–35L first aid pouchs or small tactical backpacks offer superior organizational capacity.
                </p>
              </div>

              <div className="border border-white/10 bg-steel-dark/30 p-5 rounded-xl space-y-2">
                <span className="text-amber-fire font-mono font-bold text-sm">2. Carry Ergonomics</span>
                <p className="text-xs text-steel-gray">
                  If dynamic movement, fast swinging, or driving is priority, a <strong>tactical IFAK pouch</strong> or <strong>tactical tourniquet pouch</strong> excels. For heavier, prolonged walks with electronic devices, a <strong>tactical first aid pouch</strong> with an ergonomic padded shoulder strap distributes weight better.
                </p>
              </div>

              <div className="border border-white/10 bg-steel-dark/30 p-5 rounded-xl space-y-2">
                <span className="text-amber-fire font-mono font-bold text-sm">3. Visibility &amp; Profile</span>
                <p className="text-xs text-steel-gray">
                  Determine whether your environment requires overt PALS webbing and patch panels, or a covert <strong>tactical trauma pouch</strong> style in neutral tones that does not stand out in metropolitan areas.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: Internal Links & Related Tactical Gear */}
        <section id="related-gear" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-mono text-amber-fire uppercase tracking-widest">Connected Systems</span>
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
              to="/tactical-backpack"
              className="p-4 rounded-lg border border-white/10 bg-steel-dark/20 hover:border-amber-fire/50 hover:bg-steel-dark/50 transition-all group"
            >
              <span className="text-xs font-mono text-amber-fire block mb-1">HEAVY LOAD CARRIAGE</span>
              <h3 className="text-white-pure font-mono font-bold text-sm group-hover:text-amber-fire transition-colors">Tactical Backpacks</h3>
              <p className="text-xs text-steel-gray font-light mt-2">MOLLE backpacks and heavy-duty patrol packs for extended field missions.</p>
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

            <Link
              to="/tactical-range-bag"
              className="p-4 rounded-lg border border-white/10 bg-steel-dark/20 hover:border-amber-fire/50 hover:bg-steel-dark/50 transition-all group"
            >
              <span className="text-xs font-mono text-amber-fire block mb-1">FIREARM &amp; AMMO</span>
              <h3 className="text-white-pure font-mono font-bold text-sm group-hover:text-amber-fire transition-colors">Tactical Range Bags</h3>
              <p className="text-xs text-steel-gray font-light mt-2">Structured range bags for pistols, ammunition, and shooting accessories.</p>
            </Link>
          </div>
        </section>

        {/* SECTION 6: FAQ */}
        <section id="faq" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
          <div className="border-l-4 border-amber-fire pl-4">
            <span className="text-xs font-mono text-amber-fire uppercase tracking-widest">Frequently Asked Questions</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono mt-1">
              Medical Pouch Inquiries &amp; Specifications
            </h2>
          </div>

          <div className="space-y-4">
            <div className="p-5 rounded-xl border border-white/10 bg-steel-dark/20 space-y-2">
              <h3 className="text-white-pure font-mono font-bold text-sm flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-amber-fire shrink-0" />
                What materials are best for a heavy-duty medical pouch?
              </h3>
              <p className="text-xs sm:text-sm text-steel-gray font-light leading-relaxed">
                Genuine 500D and 1000D Cordura® nylon remain the industry standard. 500D balances lightweight flexibility with superior abrasion resistance, while 1000D provides maximum resistance against punctures, cuts, and rigorous field use. Look for polyurethane interior coatings for water repellency and bonded nylon thread at all seam junctions.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-white/10 bg-steel-dark/20 space-y-2">
              <h3 className="text-white-pure font-mono font-bold text-sm flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-amber-fire shrink-0" />
                Can a tactical IFAK pouch be worn on either shoulder?
              </h3>
              <p className="text-xs sm:text-sm text-steel-gray font-light leading-relaxed">
                Most modern tactical IFAK pouchs feature ambidextrous attachment points with swiveling D-rings and detachable anchor straps, allowing operators to configure the carry orientation for either left-shoulder or right-shoulder bias.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-white/10 bg-steel-dark/20 space-y-2">
              <h3 className="text-white-pure font-mono font-bold text-sm flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-amber-fire shrink-0" />
                How does MOLLE integration benefit everyday carry bags?
              </h3>
              <p className="text-xs sm:text-sm text-steel-gray font-light leading-relaxed">
                MOLLE webbing allows users to mount small utility pouches, tourniquet holders, flashlight sheaths, or carabiners externally without opening the main compartment. This keeps frequently used gear instantly accessible while preserving interior storage space.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative p-8 sm:p-12 rounded-2xl border border-amber-fire/30 bg-gradient-to-r from-steel-dark/90 via-forge-black to-steel-dark/90 text-center space-y-6 overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-4 relative z-10">
            <h2 className="text-2xl sm:text-3xl font-bold font-mono text-white-pure uppercase">
              Engineered For Extreme Readiness
            </h2>
            <p className="text-sm text-steel-gray font-light leading-relaxed">
              MHA Industry supplies high-durability medical pouches, packs, and gear for defense contractors, police agencies, and tactical brands across the United States.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <Link
                to="/quote"
                className="bg-amber-fire hover:bg-amber-dim text-forge-black font-bold px-8 py-3.5 text-sm uppercase tracking-wider transition-all shadow-[0_0_25px_rgba(255,115,0,0.4)] font-mono"
              >
                Inquire For Custom Production
              </Link>
              <Link
                to="/products"
                className="border border-white/20 hover:border-amber-fire text-white-pure font-semibold px-8 py-3.5 text-sm uppercase tracking-wider transition-all font-mono bg-steel-dark/40"
              >
                Browse Catalog
              </Link>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};
