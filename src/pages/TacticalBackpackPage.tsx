import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Shield, CheckCircle2, ChevronRight, ArrowRight,
  Layers, HelpCircle, Backpack, Compass,
  Scale, Crosshair
} from 'lucide-react';
import { useSEO } from '../hooks/useSEO';

export const TacticalBackpackPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useSEO({
    title: 'Tactical Backpack | Heavy Duty MOLLE Backpacks & Packs | MHA Industry',
    description: 'Discover tactical backpack engineering built for demanding missions. Featuring heavy duty backpack construction, molle backpack modularity, small tactical pack setups, and extended expedition packs.',
    keywords: 'tactical backpack, heavy duty backpack, molle backpack, backpack heavy duty, black military backpack, small tactical pack, tactical backpack 70 l camping, tactical gear',
    canonical: 'https://www.mhaindustry.com/tactical-backpack',
    ogImage: '/backpack.webp',
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "ItemPage",
        "name": "Tactical Backpack Systems & Heavy-Duty Field Packs | MHA Industry",
        "url": "https://www.mhaindustry.com/tactical-backpack",
        "description": "Tactical backpack systems built with heavy duty backpack construction, molle backpack modularity, black military backpack aesthetics, and expedition capacity.",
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
          { "@type": "ListItem", "position": 4, "name": "Tactical Backpack", "item": "https://www.mhaindustry.com/tactical-backpack" }
        ]
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What structural features make a backpack a heavy duty backpack?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A heavy duty backpack utilizes high-denier textiles (500D to 1000D Cordura), double-stitched and bar-tacked stress seams, reinforced base panels, shatterproof acetal or metal buckles, and self-repairing YKK heavy-gauge zippers capable of carrying 40+ lbs of gear over rugged terrain."
            }
          },
          {
            "@type": "Question",
            "name": "How does a molle backpack system enhance field versatility?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A molle backpack features a grid of high-tensile PALS webbing or laser-cut composite laminate across the front and sides, enabling operators to attach customized modular pouches such as IFAKs, canteen holders, magazine pouches, and admin organizers exactly where needed."
            }
          },
          {
            "@type": "Question",
            "name": "When is a small tactical pack preferable over a large expedition pack?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A small tactical pack (ranging from 15 to 25 liters) is ideal for 12-to-24 hour rapid missions, law enforcement active shooter response, daily commutes, and fast-and-light trail hiking where agility, streamlined clearance, and minimal weight are critical."
            }
          },
          {
            "@type": "Question",
            "name": "Why is a black military backpack widely chosen across professional and civilian sectors?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A black military backpack delivers uncompromising combat-grade durability while maintaining a professional, low-signature appearance that complies with departmental dress codes and blends into urban environments without looking overly militaristic."
            }
          },
          {
            "@type": "Question",
            "name": "What operational scenarios require a tactical backpack 70 l camping platform?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A tactical backpack 70 l camping platform is built for prolonged multi-day field deployments, remote wilderness survival, extended winter reconnaissance, and backcountry operations requiring shelter systems, sleep gear, rations, and extensive survival provisions."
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
            <span className="text-amber-fire">TACTICAL BACKPACK</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-16 pb-20 overflow-hidden border-b border-white/10 bg-gradient-to-b from-steel-dark/70 via-forge-black to-forge-black">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ff7300_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-fire/30 bg-amber-fire/10 text-amber-fire text-xs font-mono uppercase tracking-wider">
            <Shield className="w-3.5 h-3.5" />
            <span>Heavy-Duty Load Carriage &amp; MOLLE Integration</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white-pure tracking-tight uppercase font-mono leading-tight">
            Tactical Backpack <span className="text-amber-fire">Engineering &amp; Load Carriage</span>
          </h1>

          <p className="text-base sm:text-lg text-steel-gray leading-relaxed font-light">
            A dependable <strong>heavy duty backpack</strong> is the foundation of field readiness. From compact patrol setups utilizing a streamlined <strong>small tactical pack</strong> or an agile <Link to="/tactical-bag" className="text-amber-fire hover:underline font-medium">tactical sling bag</Link> to a multi-tiered <strong>molle backpack</strong> or an expedition-grade <strong>tactical backpack 70 l camping</strong> platform, MHA Industry builds rugged tactical packs engineered to distribute sustained weight, resist abrasive punishment, and provide rapid access to mission-essential gear.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              to="/quote"
              className="inline-flex items-center gap-2 bg-amber-fire hover:bg-amber-dim text-forge-black font-bold px-6 py-3 text-sm tracking-wider uppercase transition-all shadow-[0_0_20px_rgba(255,115,0,0.3)] font-mono"
            >
              Request Backpack Quotation
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/military-backpacks-assault-packs"
              className="inline-flex items-center gap-2 border border-white/20 hover:border-amber-fire bg-steel-dark/60 text-white-pure font-semibold px-6 py-3 text-sm transition-all font-mono"
            >
              View Military Assault Packs
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/10 text-xs font-mono text-steel-gray">
            <div>
              <span className="block text-amber-fire font-bold text-lg">REINFORCED</span>
              Mil-Spec 1000D / 500D
            </div>
            <div>
              <span className="block text-amber-fire font-bold text-lg">PALS / MOLLE</span>
              Modular Attachment Grid
            </div>
            <div>
              <span className="block text-amber-fire font-bold text-lg">ERGONOMIC</span>
              Contoured Spinal Support
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">

        {/* SECTION 1: Heavy Duty Construction Concepts */}
        <section id="heavy-duty-construction" className="scroll-mt-24 space-y-6">
          <div className="border-l-4 border-amber-fire pl-4">
            <span className="text-xs font-mono text-amber-fire uppercase tracking-widest">Engineering Benchmarks</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono mt-1">
              Heavy-Duty Construction Concepts: Building a Backpack Heavy Duty
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4 text-steel-gray leading-relaxed font-light">
              <p>
                What separates a generic commercial pack from a true <strong>heavy duty backpack</strong> is its structural resilience under prolonged, multi-vector mechanical stress. When loaded with ammunition magazines, ceramic body armor plates, hydration bladders, and communication radios, a standard pack will suffer burst seams, sheared zipper teeth, or torn shoulder anchors. A professional <strong>backpack heavy duty</strong> platform is built to eliminate these failure points through deliberate material selection and reinforced joinery.
              </p>
              <p>
                MHA Industry incorporates dense 500D and 1000D high-tenacity Cordura® nylon weaves coated with internal water-resistant polyurethane. Every high-stress junction—including top grab handles, shoulder strap anchor tabs, and load-stabilizing compression straps—receives computerized box-X and bar-tack stitching using bonded nylon thread. For dedicated combat patrol configurations, review our specialized <Link to="/military-backpacks-assault-packs" className="text-amber-fire hover:underline font-medium">military backpacks &amp; assault packs</Link>. When mission equipment requires immediate trauma readiness, integrate a tear-away pouch from our <Link to="/tactical-medical-bags" className="text-amber-fire hover:underline font-medium">tactical medical bags</Link> collection or pack auxiliary gear into a rugged <Link to="/tactical-duffle-bag" className="text-amber-fire hover:underline font-medium">tactical duffle bag</Link>.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="p-4 rounded-lg border border-white/10 bg-steel-dark/40">
                  <h3 className="text-white-pure font-mono font-semibold text-sm mb-2 flex items-center gap-2">
                    <Layers className="w-4 h-4 text-amber-fire" />
                    Double-Walled Reinforced Base
                  </h3>
                  <p className="text-xs text-steel-gray font-light">
                    High-wear bottom panels are constructed with dual layers of 1000D nylon or rubberized hypalon to prevent punctures when set down on gravel, concrete, or wet mud.
                  </p>
                </div>
                <div className="p-4 rounded-lg border border-white/10 bg-steel-dark/40">
                  <h3 className="text-white-pure font-mono font-semibold text-sm mb-2 flex items-center gap-2">
                    <Crosshair className="w-4 h-4 text-amber-fire" />
                    Heavy-Gauge Zippers &amp; Hardware
                  </h3>
                  <p className="text-xs text-steel-gray font-light">
                    Oversized self-healing coil zippers paired with paracord loop pulls ensure reliable, silent operation even when choked with sand, dirt, or ice.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 p-6 rounded-xl border border-amber-fire/20 bg-steel-dark/50 space-y-4">
              <h3 className="text-white-pure font-mono font-bold text-sm tracking-wider uppercase text-amber-fire">
                Structural Load Features
              </h3>
              <ul className="space-y-3 text-xs text-steel-gray font-light">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-fire shrink-0 mt-0.5" />
                  <span><strong>Internal Frame Sheets:</strong> High-density polyethylene (HDPE) frame sheets with aluminum stays prevent pack deformation.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-fire shrink-0 mt-0.5" />
                  <span><strong>Closed-Cell EVA Padding:</strong> Dual-density shoulder foam that will not compress or bottom out over time.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-fire shrink-0 mt-0.5" />
                  <span><strong>Quadruple Compression:</strong> Dual side straps compress volume and pull the center of gravity inward.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-fire shrink-0 mt-0.5" />
                  <span><strong>Low-Sound Profile:</strong> Elastic silencer covers on buckles to prevent acoustic signatures in the field.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* SECTION 2: MOLLE Systems & Modular Expansion */}
        <section id="molle-systems" className="scroll-mt-24 space-y-6">
          <div className="border-l-4 border-amber-fire pl-4">
            <span className="text-xs font-mono text-amber-fire uppercase tracking-widest">Modularity</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono mt-1">
              MOLLE Backpack Systems: Modular Customization in Action
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-steel-gray font-light leading-relaxed">
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white-pure font-mono">PALS Webbing vs. Laser-Cut Technology</h3>
              <p>
                A modern <strong>molle backpack</strong> utilizes either traditional 1-inch Mil-W-43668 nylon webbing or advanced laser-cut composite laminate slots arranged in standardized 1.5-inch spacing. This standardized PALS grid enables users to weave secondary pouches, sheath holsters, radio pockets, and utility bags securely against the backpack chassis.
              </p>
              <p>
                Laser-cut MOLLE systems provide a lower external profile, shedding overall pack weight and preventing external snagging in thick brush or vehicle doors. Traditional sewn webbing excels in extreme cold and muddy conditions where maximum mechanical pull strength is prioritized.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white-pure font-mono">Mission-Specific Scalability</h3>
              <p>
                With a <strong>molle backpack</strong>, an operator never has to carry separate packs for different tasks. A single 30L patrol pack can be rapidly adapted:
              </p>
              <ul className="text-xs text-steel-gray space-y-2 font-mono">
                <li>• Attach side hydration pouches and an IFAK for an active patrol</li>
                <li>• Strip external pouches down for a streamlined metropolitan commute</li>
                <li>• Lash sleeping pads or tents to lower PALS loops for backcountry treks</li>
                <li>• Mount hard-case optic cases to upper front webbing for instant access</li>
              </ul>
            </div>
          </div>
        </section>

        {/* SECTION 3: Capacity, Sizes & Choosing Backpack Size */}
        <section id="sizing-and-capacity" className="scroll-mt-24 space-y-6">
          <div className="border-l-4 border-amber-fire pl-4">
            <span className="text-xs font-mono text-amber-fire uppercase tracking-widest">Sizing Hierarchy</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono mt-1">
              Choosing Backpack Size: From Small Tactical Pack to 70L Expedition
            </h2>
          </div>

          <p className="text-steel-gray font-light leading-relaxed">
            Choosing the appropriate backpack capacity ensures you carry sufficient provisions without incurring unnecessary bulk or physical drag. Tactical backpacks are generally segmented into three distinct operational size classes:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            {/* Small Tactical Pack */}
            <div className="border border-white/10 bg-steel-dark/30 p-6 rounded-xl space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-amber-fire uppercase font-bold">15L – 25L Capacity</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-steel-gray">12–24 HR</span>
              </div>
              <h3 className="text-xl font-bold text-white-pure font-mono">Small Tactical Pack</h3>
              <p className="text-xs text-steel-gray font-light leading-relaxed">
                A <strong>small tactical pack</strong> is tailored for immediate, rapid-mobility tasks. Its compact footprint fits tight against the torso, allowing quick pivoting and hassle-free vehicle entry. Features dedicated hydration bladder routing, admin pockets, and internal organizer mesh.
              </p>
              <div className="text-[11px] font-mono text-amber-fire pt-2 border-t border-white/10">
                Best For: Daily EDC, swat rapid assault, day hikes &amp; range sessions
              </div>
            </div>

            {/* Mid-Tier 3-Day Patrol Pack */}
            <div className="border border-amber-fire/30 bg-steel-dark/40 p-6 rounded-xl space-y-4 relative shadow-[0_0_20px_rgba(255,115,0,0.1)]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-amber-fire uppercase font-bold">30L – 45L Capacity</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-fire/10 text-amber-fire">3-DAY MISSION</span>
              </div>
              <h3 className="text-xl font-bold text-white-pure font-mono">Black Military Backpack</h3>
              <p className="text-xs text-steel-gray font-light leading-relaxed">
                The classic <strong>black military backpack</strong> in a 3-day format represents the most versatile tactical pack volume. Delivers ample space for change of garments, bivouac gear, rations, ammunition, and field electronics while remaining carry-on compliant for air transport.
              </p>
              <div className="text-[11px] font-mono text-amber-fire pt-2 border-t border-white/10">
                Best For: 72-hour field missions, law enforcement patrol &amp; tactical travel
              </div>
            </div>

            {/* 70L Expedition Pack */}
            <div className="border border-white/10 bg-steel-dark/30 p-6 rounded-xl space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-amber-fire uppercase font-bold">60L – 75L+ Capacity</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-steel-gray">MULTI-DAY</span>
              </div>
              <h3 className="text-xl font-bold text-white-pure font-mono">Tactical Backpack 70 L Camping</h3>
              <p className="text-xs text-steel-gray font-light leading-relaxed">
                Built for extended mountain expeditions, heavy survival sustainment, and backcountry hunting, a <strong>tactical backpack 70 l camping</strong> configuration includes a full internal aluminum load frame, heavily padded load-bearing waist belt, and bottom sleeping bag compartments.
              </p>
              <div className="text-[11px] font-mono text-amber-fire pt-2 border-t border-white/10">
                Best For: Extended wilderness camping, high-altitude trekking &amp; survival loadouts
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: Organization, Portability & Suspension */}
        <section id="ergonomics-suspension" className="scroll-mt-24 space-y-6">
          <div className="border-l-4 border-amber-fire pl-4">
            <span className="text-xs font-mono text-amber-fire uppercase tracking-widest">Biomechanical Design</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono mt-1">
              Ergonomic Suspension, Weight Distribution &amp; Airflow
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-steel-gray font-light leading-relaxed">
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white-pure font-mono">Load Distribution Dynamics</h3>
              <p>
                Carrying 35 to 60 pounds of tactical gear over uneven terrain places intense torque on the lower back and shoulder joints. An advanced tactical backpack solves this through anatomical S-curved shoulder straps, an adjustable sternum strap with emergency whistle buckle, and a broad, contoured lumbar belt.
              </p>
              <p>
                By transferring approximately 70% of the pack's weight downward onto the pelvic girdle, operators maintain free thoracic expansion for unimpeded breathing and preserve physical endurance over 15+ mile rucks.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white-pure font-mono">Active Ventilation Back Panels</h3>
              <p>
                Prolonged physical exertion while carrying a heavy pack generates substantial thermal heat. Tactical packs from MHA Industry integrate vertical 3D mesh airflow chimneys along the spine. This open channel allows trapped body heat to rise and escape, dramatically reducing moisture saturation and preventing skin chaffing during hot summer operations.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 5: Internal Links & Connected Systems */}
        <section id="connected-systems" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-mono text-amber-fire uppercase tracking-widest">System Ecosystem</span>
              <h2 className="text-xl sm:text-2xl font-bold text-white-pure font-mono">
                Explore Related Tactical Load Carriage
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
              to="/military-backpacks-assault-packs"
              className="p-4 rounded-lg border border-white/10 bg-steel-dark/20 hover:border-amber-fire/50 hover:bg-steel-dark/50 transition-all group"
            >
              <span className="text-xs font-mono text-amber-fire block mb-1">COMBAT PATROL</span>
              <h3 className="text-white-pure font-mono font-bold text-sm group-hover:text-amber-fire transition-colors">Military Assault Packs</h3>
              <p className="text-xs text-steel-gray font-light mt-2">Mil-spec 3-day assault packs engineered for field warfighters.</p>
            </Link>

            <Link
              to="/tactical-duffle-bag"
              className="p-4 rounded-lg border border-white/10 bg-steel-dark/20 hover:border-amber-fire/50 hover:bg-steel-dark/50 transition-all group"
            >
              <span className="text-xs font-mono text-amber-fire block mb-1">DEPLOYMENT LUGGAGE</span>
              <h3 className="text-white-pure font-mono font-bold text-sm group-hover:text-amber-fire transition-colors">Tactical Duffle Bags</h3>
              <p className="text-xs text-steel-gray font-light mt-2">Heavy-duty deployment bags and rolling gear haulers.</p>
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

        {/* SECTION 6: FAQ */}
        <section id="faq" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
          <div className="border-l-4 border-amber-fire pl-4">
            <span className="text-xs font-mono text-amber-fire uppercase tracking-widest">Frequently Asked Questions</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono mt-1">
              Tactical Backpack Guidance &amp; Tech Specs
            </h2>
          </div>

          <div className="space-y-4">
            <div className="p-5 rounded-xl border border-white/10 bg-steel-dark/20 space-y-2">
              <h3 className="text-white-pure font-mono font-bold text-sm flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-amber-fire shrink-0" />
                Is 500D or 1000D Cordura better for a tactical backpack?
              </h3>
              <p className="text-xs sm:text-sm text-steel-gray font-light leading-relaxed">
                Both fabrics offer battle-tested durability. 500D nylon is approximately 30-35% lighter, more flexible, and highly abrasion-resistant, making it ideal for patrol packs and everyday carry. 1000D provides maximum puncture, slash, and tensile strength, making it the preferred choice for heavy-duty military expedition bags and base panels.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-white/10 bg-steel-dark/20 space-y-2">
              <h3 className="text-white-pure font-mono font-bold text-sm flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-amber-fire shrink-0" />
                Can a black military backpack be used as an airline carry-on?
              </h3>
              <p className="text-xs sm:text-sm text-steel-gray font-light leading-relaxed">
                Yes. Backpacks under 40 liters (such as a 30L or 35L black military backpack) typically conform to domestic and international carry-on dimensions (approx. 22 x 14 x 9 inches). External compression straps can cinch the pack down to slide easily into overhead bins.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-white/10 bg-steel-dark/20 space-y-2">
              <h3 className="text-white-pure font-mono font-bold text-sm flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-amber-fire shrink-0" />
                How should heavy gear be packed inside a tactical backpack?
              </h3>
              <p className="text-xs sm:text-sm text-steel-gray font-light leading-relaxed">
                Pack heavy items (ammunition, radios, tools) high and close to the spine, directly between your shoulder blades. Medium-weight gear should sit toward the middle and outer portions, while lightweight items (ponchos, sleeping bags) occupy the bottom and top compartments.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative p-8 sm:p-12 rounded-2xl border border-amber-fire/30 bg-gradient-to-r from-steel-dark/90 via-forge-black to-steel-dark/90 text-center space-y-6 overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-4 relative z-10">
            <h2 className="text-2xl sm:text-3xl font-bold font-mono text-white-pure uppercase">
              Equip Your Agency With Combat-Grade Backpacks
            </h2>
            <p className="text-sm text-steel-gray font-light leading-relaxed">
              MHA Industry manufactures heavy-duty tactical backpacks, MOLLE patrol packs, and custom loadout solutions for military distributors and law enforcement agencies worldwide.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <Link
                to="/quote"
                className="bg-amber-fire hover:bg-amber-dim text-forge-black font-bold px-8 py-3.5 text-sm uppercase tracking-wider transition-all shadow-[0_0_25px_rgba(255,115,0,0.4)] font-mono"
              >
                Request Agency Volume Quote
              </Link>
              <Link
                to="/products"
                className="border border-white/20 hover:border-amber-fire text-white-pure font-semibold px-8 py-3.5 text-sm uppercase tracking-wider transition-all font-mono bg-steel-dark/40"
              >
                Browse Full Catalog
              </Link>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};
