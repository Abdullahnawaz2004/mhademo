import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Shield, CheckCircle2, ChevronRight, ArrowRight, Target,
  Layers, Settings, HelpCircle, Feather, Compass
} from 'lucide-react';
import { useSEO } from '../hooks/useSEO';

export const LowProfilePlateCarrierPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useSEO({
    title: 'Low Profile Plate Carrier | Lightweight Tactical Protection Gear',
    description: 'Discover the low profile plate carrier platform engineered for covert operations, lightweight mobility, modular MOLLE integration, and maximum tactical performance.',
    keywords: 'low profile plate carrier, lightweight plate carrier, slick plate carrier, minimalist plate carrier, tactical armor carrier, covert body armor, tactical gear',
    canonical: 'https://www.mhaindustry.com/low-profile-plate-carrier',
    ogImage: '/Tactical & Military Gear.webp',
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Product",
        "name": "Low Profile Plate Carrier",
        "image": "https://www.mhaindustry.com/Tactical & Military Gear.webp",
        "description": "Premium low profile plate carrier designed for lightweight tactical protection, covert concealment, high mobility, and mission-adaptive modular configurations.",
        "brand": { "@type": "Brand", "name": "MHA Industry" },
        "manufacturer": {
          "@type": "Organization",
          "name": "MHA Industry",
          "url": "https://www.mhaindustry.com"
        },
        "offers": {
          "@type": "Offer",
          "price": "0.00",
          "priceCurrency": "USD",
          "priceValidUntil": "2028-12-31",
          "availability": "https://schema.org/InStock",
          "url": "https://www.mhaindustry.com/low-profile-plate-carrier",
          "seller": { "@type": "Organization", "name": "MHA Industry" }
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "reviewCount": "52",
          "bestRating": "5",
          "worstRating": "1"
        }
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mhaindustry.com" },
          { "@type": "ListItem", "position": 2, "name": "Tactical Gear", "item": "https://www.mhaindustry.com/products" },
          { "@type": "ListItem", "position": 3, "name": "Low Profile Plate Carrier", "item": "https://www.mhaindustry.com/low-profile-plate-carrier" }
        ]
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What is a low profile plate carrier?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A low profile plate carrier is a streamlined, minimalist tactical armor carrier engineered to hold ballistic plates snugly against the torso with minimal bulk, making it ideal for concealment under outer garments, vehicle operations, or high-speed direct action."
            }
          },
          {
            "@type": "Question",
            "name": "How does a low profile plate carrier differ from a full tactical armor vest?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "While traditional tactical vests offer extensive soft armor coverage, shoulder pauldrons, and high-capacity load carriage, a low profile plate carrier prioritizes speed, torso mobility, and sleek dimensions by focusing on vital organ protection and low-snag geometry."
            }
          },
          {
            "@type": "Question",
            "name": "Can a low profile plate carrier accommodate standard SAPI and ESAPI plates?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, our low profile plate carrier models feature internal multi-directional retention straps and stretch-gusseted pockets that securely house standard 10x12 shooter cut, SAPI, and ESAPI multi-curve ballistic plates."
            }
          },
          {
            "@type": "Question",
            "name": "Is a low profile plate carrier MOLLE compatible?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, modern low profile plate carriers employ laser-cut laminate MOLLE or micro-PALS arrays on chest panels and cummerbunds, allowing operators to attach essential magazine pouches, tourniquets, or placards without adding bulk."
            }
          },
          {
            "@type": "Question",
            "name": "How do you maintain and clean a low profile plate carrier?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Remove all ballistic plates, placards, and inserts. Hand clean using mild detergent, lukewarm water, and a soft nylon brush. Allow the carrier to air-dry thoroughly away from direct heat or harsh UV radiation to preserve fabric coatings."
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
            <span className="text-amber-fire">LOW PROFILE PLATE CARRIER</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-16 pb-20 overflow-hidden border-b border-white/10 bg-gradient-to-b from-steel-dark/70 via-forge-black to-forge-black">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ff7300_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">


              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white-pure tracking-tight uppercase font-mono leading-tight">
                Low Profile <span className="text-amber-fire">Plate Carrier</span>
              </h1>

              <p className="text-base sm:text-lg text-steel-gray leading-relaxed font-light">
                When rapid maneuverability, discreet concealment, and vital organ protection dictate operational success, the <strong>low profile plate carrier</strong> serves as the premier equipment benchmark. Built from ultralight 500D Cordura® and hydrophobic laser-cut composites, MHA Industry delivers battle-ready tactical protection engineered for elite law enforcement, security detachments, and military reconnaissance specialists worldwide.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  to="/get-quote"
                  className="inline-flex items-center gap-2 bg-amber-fire hover:bg-amber-dim text-forge-black font-bold px-6 py-3 text-sm tracking-wider uppercase transition-all shadow-[0_0_20px_rgba(255,115,0,0.3)] font-mono"
                >
                  Request Carrier Quote
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/military-tactical-vest"
                  className="inline-flex items-center gap-2 border border-white/20 hover:border-amber-fire bg-steel-dark/60 text-white-pure font-semibold px-6 py-3 text-sm transition-all font-mono"
                >
                  View Military Tactical Vest Systems
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 text-xs font-mono text-steel-gray">
                <div>
                  <span className="block text-amber-fire font-bold text-lg">500D / Laminate</span>
                  Abrasion Resistance
                </div>
                <div>
                  <span className="block text-amber-fire font-bold text-lg">&lt; 1.4 lbs</span>
                  Ultralight Chassis
                </div>
                <div>
                  <span className="block text-amber-fire font-bold text-lg">Multi-Curve</span>
                  10x12 &amp; SAPI Ready
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-steel-dark shadow-2xl group">
                <img
                  src="/Tactical & Military Gear.webp"
                  alt="Low profile plate carrier for lightweight tactical protection"
                  className="w-full h-auto max-h-[520px] object-cover object-top transform group-hover:scale-105 transition-transform duration-700"
                  loading="eager"
                  width="600"
                  height="450"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forge-black via-forge-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-steel-dark/95 border border-white/10 backdrop-blur-md">
                  <div className="flex items-center justify-between text-xs font-mono text-white-pure">
                    <span className="text-amber-fire font-bold">PLATFORM SPECS:</span>
                    <span>LOW-VIS SLICK</span>
                  </div>
                  <p className="text-xs text-steel-gray mt-1 font-light">
                    Streamlined low-profile geometry engineered for chest rigs, concealment under outer layers, or rapid standalone deployment.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">

        {/* SECTION 1: What Is A Low Profile Plate Carrier? */}
        <section id="overview" className="scroll-mt-24 space-y-8">
          <div className="border-l-4 border-amber-fire pl-4">
            <span className="text-xs font-mono text-amber-fire uppercase tracking-widest">Section 1</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono mt-1">
              What Is A Low Profile Plate Carrier?
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-5 text-steel-gray leading-relaxed font-light">
              <p>
                A <strong>low profile plate carrier</strong> is a specialized tactical armor carrier configured with a minimal footprint, engineered specifically to cradle front and rear ballistic armor plates securely against the torso while stripping away extraneous bulk, unnecessary hardware, and oversized padding. Unlike conventional full-coverage armor chassis that encompass wide cummerbunds, neck protectors, and groin flaps, a low profile plate carrier is intentionally stripped down to its essential tactical core.
              </p>
              <p>
                In high-threat contemporary environments, mission success often hinges on an operator&apos;s agility, speed, and discretion. Whether deployed in VIP close protection, vehicle surveillance details, undercover narcotics task forces, or fast-action tactical entry teams, personnel require ballistic shielding that does not betray their presence or impede their freedom of motion. The <strong>low profile plate carrier</strong> achieves this balance by maintaining sleek dimensions that can be worn seamlessly beneath casual outerwear, rain shells, or loose garments.
              </p>
              <p>
                Key advantages of the low profile plate carrier platform include:
              </p>
              <ul className="space-y-3 pt-2">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-fire shrink-0 mt-0.5" />
                  <span><strong className="text-white-pure">Lightweight tactical protection:</strong> By eliminating non-essential textile layers and replacing bulky webbing with precision composite laminates, the bare carrier chassis weighs as little as 1 to 1.5 pounds, drastically reducing user fatigue during long shifts.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-fire shrink-0 mt-0.5" />
                  <span><strong className="text-white-pure">Uninhibited mobility and agility:</strong> A contoured shooter&apos;s cut front bag allows natural shoulder pocketing for primary weapon stocks, unrestricted cheek weld, and complete torso flexion when mounting vehicles, climbing barricades, or sprinting.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-fire shrink-0 mt-0.5" />
                  <span><strong className="text-white-pure">Discreet low-visibility profile:</strong> Smooth exterior surfaces prevent snagging on vehicle seatbelts or tactical harnesses and prevent awkward printing beneath everyday civilian or duty attire.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-fire shrink-0 mt-0.5" />
                  <span><strong className="text-white-pure">Modular placard integration:</strong> When mission parameters evolve from low-visibility surveillance to direct active enforcement, the carrier can be converted instantly via swift-clip buckles and hook-and-loop placards into a fully capable front-line tactical rig.</span>
                </li>
              </ul>
              <p>
                When paired with advanced ceramic hard armor such as <Link to="/tactical-plates-guide" className="text-amber-fire hover:underline font-semibold">ltc plates</Link> and lightweight multi-curve composites, the low profile plate carrier turns into a high-performance protective shield that guarantees maximum survivability without sacrificing athletic operational agility.
              </p>
            </div>

            <div className="lg:col-span-4 space-y-4">
              <div className="bg-steel-dark border border-white/10 rounded-xl p-6 space-y-4">
                <h3 className="text-sm font-mono uppercase text-amber-fire tracking-wider flex items-center gap-2">
                  <Compass className="w-4 h-4" />
                  Operational Roles
                </h3>
                <div className="space-y-3 text-xs text-steel-gray">
                  <div className="border-b border-white/10 pb-2">
                    <span className="font-semibold text-white-pure block">Executive Protection &amp; PSD:</span>
                    Concealable beneath suits or sports coats during dignitary movements.
                  </div>
                  <div className="border-b border-white/10 pb-2">
                    <span className="font-semibold text-white-pure block">Vehicle Interdiction Units:</span>
                    Eliminates seatbelt tangles and side-bolster restriction in tight cockpits.
                  </div>
                  <div className="border-b border-white/10 pb-2">
                    <span className="font-semibold text-white-pure block">Undercover / Low-Vis Patrol:</span>
                    Fast deployment over civilian attire during spontaneous critical incidents.
                  </div>
                  <div>
                    <span className="font-semibold text-white-pure block">SWAT Assaulter Primary:</span>
                    Operates seamlessly paired with chest placards and micro hydration packs.
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-amber-fire/10 to-transparent border border-amber-fire/30 rounded-xl p-5 text-xs text-steel-gray">
                <p className="font-semibold text-amber-fire mb-1 font-mono">Looking for a full equipment platform?</p>
                <p className="text-steel-gray mb-3 font-light">
                  If your agency demands extensive Molle load carriage and side armor inserts, explore our complete tactical overview.
                </p>
                <Link to="/military-tactical-vest" className="text-amber-fire hover:text-white-pure font-bold inline-flex items-center gap-1 font-mono">
                  Explore Military Tactical Vest Systems <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: Low Profile Plate Carrier Features */}
        <section id="features" className="scroll-mt-24 space-y-8">
          <div className="border-l-4 border-amber-fire pl-4">
            <span className="text-xs font-mono text-amber-fire uppercase tracking-widest">Section 2</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono mt-1">
              Low Profile Plate Carrier Features
            </h2>
          </div>

          <p className="text-steel-gray leading-relaxed font-light">
            Every component of our <strong>low profile plate carrier</strong> line is engineered to fulfill severe tactical benchmarks. We evaluate textile tensile strengths, stitching shear resistance, and thermal dispersion properties under grueling simulated conditions. Below are the defining architecture features that set our platforms apart:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
            <div className="bg-steel-dark/80 border border-white/10 rounded-xl p-5 space-y-3 hover:border-amber-fire/50 transition-all">
              <div className="w-10 h-10 rounded-lg bg-amber-fire/10 border border-amber-fire/30 flex items-center justify-center text-amber-fire">
                <Feather className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white-pure font-mono">1. Lightweight Construction</h3>
              <p className="text-xs text-steel-gray leading-relaxed font-light">
                Fabricated with genuine Mil-Spec 500D Cordura® nylon, Squadron™ multi-layer composite laminates, and bonded nylon thread. The chassis eliminates double-folded bindings and heavy metal grommets, delivering maximum abrasion resistance at a fraction of traditional armor carrier weight.
              </p>
            </div>

            <div className="bg-steel-dark/80 border border-white/10 rounded-xl p-5 space-y-3 hover:border-amber-fire/50 transition-all">
              <div className="w-10 h-10 rounded-lg bg-amber-fire/10 border border-amber-fire/30 flex items-center justify-center text-amber-fire">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white-pure font-mono">2. MOLLE Compatibility</h3>
              <p className="text-xs text-steel-gray leading-relaxed font-light">
                Equipped with laser-cut PALS slots cut directly into structural laminates. This enables micro-pouch mounting, push-to-talk (PTT) cable routing, and tourniquet brackets without the weight and bulk of traditional 1-inch webbing loops.
              </p>
            </div>

            <div className="bg-steel-dark/80 border border-white/10 rounded-xl p-5 space-y-3 hover:border-amber-fire/50 transition-all">
              <div className="w-10 h-10 rounded-lg bg-amber-fire/10 border border-amber-fire/30 flex items-center justify-center text-amber-fire">
                <Settings className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white-pure font-mono">3. Adjustable Fit &amp; Cummerbunds</h3>
              <p className="text-xs text-steel-gray leading-relaxed font-light">
                Featuring interchangeable cummerbund setups—from 4-inch elastic cells with integrated magazine sleeves to lightweight skeletonized webbing. Micro-adjustable shoulder straps ensure the plate pocket positions correctly over thoracic vitals across all body sizes.
              </p>
            </div>

            <div className="bg-steel-dark/80 border border-white/10 rounded-xl p-5 space-y-3 hover:border-amber-fire/50 transition-all">
              <div className="w-10 h-10 rounded-lg bg-amber-fire/10 border border-amber-fire/30 flex items-center justify-center text-amber-fire">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white-pure font-mono">4. Tactical Applications</h3>
              <p className="text-xs text-steel-gray leading-relaxed font-light">
                Optimized for maritime interdiction, counter-terrorist dynamic breaching, executive security details, and rapid vehicle dismounts. Designed to interface directly with chest rigs, tactical belt kits, and ballistic helmets.
              </p>
            </div>
          </div>

          {/* Detailed Feature Breakdown */}
          <div className="bg-steel-dark border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6">
            <h3 className="text-lg font-bold text-white-pure font-mono uppercase tracking-wide">
              Engineering Breakdown of the Low Profile Plate Carrier
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-steel-gray text-sm leading-relaxed font-light">
              <div className="space-y-4">
                <h4 className="text-amber-fire font-mono font-semibold text-base">Torso Plate Pocket Geometry</h4>
                <p>
                  The front and rear plate bags utilize internal high-tensile retaining flaps with commercial-grade Velcro hook-and-loop fasteners. Multi-directional bottom closures ensure that both 0.7-inch standalone ceramic plates and 1.2-inch ceramic plates backed with soft trauma pads seat firmly at the apex of the pocket, preventing vertical bouncing or shifting during foot pursuits.
                </p>
                <p>
                  The 4-way stretch Tweave back panels contour around multi-curve plate architecture, eliminating air voids and maximizing thermal contact with antimicrobial spacer mesh lining that encourages moisture vapor evaporation.
                </p>
              </div>

              <div className="space-y-4">
                <h4 className="text-amber-fire font-mono font-semibold text-base">Shoulder Ergonomics &amp; Quick Egress</h4>
                <p>
                  Unlike standard tactical vests with bulky pads that lift weapon stocks away from the shoulder pocket, our low profile plate carrier utilizes low-profile Hypalon and Cordura® shoulder sleeves. These lie flat against the clavicle, dispersing vertical load without impeding rifle cheek weld.
                </p>
                <p>
                  For emergency egress situations, optional low-profile quick-detach buckles (magnetic slide or single-pull tubes) allow rapid carrier jettison in under two seconds—critical for maritime ops or field casualty treatment.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: Choosing The Right Plate Carrier */}
        <section id="choosing" className="scroll-mt-24 space-y-8">
          <div className="border-l-4 border-amber-fire pl-4">
            <span className="text-xs font-mono text-amber-fire uppercase tracking-widest">Section 3</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono mt-1">
              Choosing The Right Plate Carrier
            </h2>
          </div>

          <p className="text-steel-gray leading-relaxed font-light">
            Selecting the ideal armor platform requires balancing protection level, ergonomic comfort, chassis size, and expected operational conditions. While a <Link to="/military-tactical-vest" className="text-amber-fire hover:underline">load bearing vest</Link> or full external armor carrier is preferred for extended defensive engagements with heavy ordinance, a <strong>low profile plate carrier</strong> is the premier choice for agile, high-mobility scenarios. Use the following guide to determine your ideal configuration:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
            <div className="border border-white/10 bg-steel-dark/60 rounded-xl p-5 space-y-3">
              <span className="text-amber-fire font-mono font-bold text-xs uppercase block">FACTOR 1</span>
              <h3 className="text-white-pure font-bold font-mono text-base">Comfort &amp; Thermal Management</h3>
              <p className="text-xs text-steel-gray leading-relaxed font-light">
                Examine inner facing materials. Continuous body armor wear leads to rapid heat accumulation. Look for breathable 3D spacer mesh, airflow channels, and padded shoulder wraps that absorb downward pressure without retaining perspiration.
              </p>
            </div>

            <div className="border border-white/10 bg-steel-dark/60 rounded-xl p-5 space-y-3">
              <span className="text-amber-fire font-mono font-bold text-xs uppercase block">FACTOR 2</span>
              <h3 className="text-white-pure font-bold font-mono text-base">Sizing &amp; Plate Matching</h3>
              <p className="text-xs text-steel-gray leading-relaxed font-light">
                Plate carriers are sized according to the ballistic plate dimensions, NOT the user&apos;s shirt size. A medium carrier is built for 9.5x12.5-inch SAPI plates, while a large fits 10.25x13.25-inch plates. Ensure proper chest width coverage from nipple line to nipple line.
              </p>
            </div>

            <div className="border border-white/10 bg-steel-dark/60 rounded-xl p-5 space-y-3">
              <span className="text-amber-fire font-mono font-bold text-xs uppercase block">FACTOR 3</span>
              <h3 className="text-white-pure font-bold font-mono text-base">Cummerbund Configuration</h3>
              <p className="text-xs text-steel-gray leading-relaxed font-light">
                Determine your carriage requirement. If you run a minimalist setup with magazines on the belt, an elastic slick cummerbund provides maximum concealment. If you need side plates and radio pouches, select a rigid skeletal cummerbund.
              </p>
            </div>

            <div className="border border-white/10 bg-steel-dark/60 rounded-xl p-5 space-y-3">
              <span className="text-amber-fire font-mono font-bold text-xs uppercase block">FACTOR 4</span>
              <h3 className="text-white-pure font-bold font-mono text-base">Usage &amp; Threat Profiles</h3>
              <p className="text-xs text-steel-gray leading-relaxed font-light">
                Match your carrier with appropriate armor plates. Pair your platform with <Link to="/tactical-plates-guide" className="text-amber-fire hover:underline">ltc plates</Link> or Level III/IV standalone composites when rifle threats are anticipated, or lightweight semi-rigid trauma inserts for pistol calibers.
              </p>
            </div>
          </div>

        </section>

        {/* Section 4: Maintenance & Care */}
        <section className="space-y-6">
          <div className="border-l-4 border-steel-gray/50 pl-4">
            <h3 className="text-xl font-bold text-white-pure font-mono">
              Care &amp; Longevity: Maximizing Carrier Service Life
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-steel-gray text-xs leading-relaxed font-light">
            <div className="bg-steel-dark/50 border border-white/10 rounded-xl p-5 space-y-2">
              <span className="font-bold text-amber-fire font-mono block">1. Inspection Protocols</span>
              <p>
                Regularly inspect cummerbund stitching, shoulder strap hook-and-loop surfaces, and plate retaining flaps for thread fraying or fabric fatigue, particularly after intensive training exercises.
              </p>
            </div>
            <div className="bg-steel-dark/50 border border-white/10 rounded-xl p-5 space-y-2">
              <span className="font-bold text-amber-fire font-mono block">2. Decontamination</span>
              <p>
                Remove all armor inserts before washing. Sponge clean with pH-neutral detergent and cold water. Never machine dry, dry clean, or use chlorine bleach, which degrades polymer coatings and IRR treatments.
              </p>
            </div>
            <div className="bg-steel-dark/50 border border-white/10 rounded-xl p-5 space-y-2">
              <span className="font-bold text-amber-fire font-mono block">3. Storage Best Practices</span>
              <p>
                Store your carrier horizontally or hung on heavy-duty tactical hangers in a cool, well-ventilated dry space away from prolonged direct sunlight to prevent UV deterioration of nylon fibers.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="border-t border-white/10 pt-16 space-y-8">
          <div className="flex items-center gap-3">
            <HelpCircle className="w-6 h-6 text-amber-fire" />
            <h2 className="text-2xl font-bold text-white-pure font-mono uppercase">
              Frequently Asked Questions: Low Profile Plate Carrier
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-steel-dark/60 border border-white/10 rounded-xl p-6 space-y-3">
              <h3 className="text-sm font-bold text-white-pure font-mono">
                Can a low profile plate carrier be worn under a standard civilian jacket?
              </h3>
              <p className="text-xs text-steel-gray leading-relaxed font-light">
                Yes. That is a primary design goal. When loaded with lightweight multi-curve plates and fitted with an elastic slick cummerbund, the carrier contours closely to the body, making it virtually undetectable under casual windbreakers, winter coats, or loose duty shirts.
              </p>
            </div>

            <div className="bg-steel-dark/60 border border-white/10 rounded-xl p-6 space-y-3">
              <h3 className="text-sm font-bold text-white-pure font-mono">
                What plate sizes are compatible with these carriers?
              </h3>
              <p className="text-xs text-steel-gray leading-relaxed font-light">
                Our platforms accommodate standard commercial 10x12-inch shooter cut plates, as well as military SAPI and ESAPI plates across sizes Small, Medium, Large, and Extra Large with dedicated pocket sizing.
              </p>
            </div>

            <div className="bg-steel-dark/60 border border-white/10 rounded-xl p-6 space-y-3">
              <h3 className="text-sm font-bold text-white-pure font-mono">
                Are side armor plates compatible with a low profile setup?
              </h3>
              <p className="text-xs text-steel-gray leading-relaxed font-light">
                Yes. While side armor adds thickness, operators can attach modular 6x6 or 6x8 side plate pockets to skeletal or Molle-compatible cummerbunds whenever mission threat levels necessitate lateral flank protection.
              </p>
            </div>

            <div className="bg-steel-dark/60 border border-white/10 rounded-xl p-6 space-y-3">
              <h3 className="text-sm font-bold text-white-pure font-mono">
                How does MHA Industry assist agency procurement?
              </h3>
              <p className="text-xs text-steel-gray leading-relaxed font-light">
                MHA Industry offers custom department branding, specialized camouflage patterns (Multicam, Ranger Green, Coyote Brown, Black, Wolf Grey), bulk agency discounts, and test samples for tactical team evaluations.
              </p>
            </div>
          </div>
        </section>

        {/* Tactical Ecosystem Internal Links */}
        <section className="border-t border-white/10 pt-16">
          <div className="bg-steel-dark/40 border border-white/10 rounded-2xl p-8 space-y-6">
            <h3 className="text-lg font-bold text-white-pure font-mono uppercase tracking-wide">
              Complete Tactical Gear Ecosystem
            </h3>
            <p className="text-sm text-steel-gray font-light">
              Explore interconnected gear guides, armor analysis, and carrier configurations designed for professional defense and law enforcement operators:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs font-mono">
              <Link
                to="/military-tactical-vest"
                className="p-4 rounded-xl border border-white/10 bg-steel-dark hover:border-amber-fire hover:text-amber-fire transition-all block space-y-1"
              >
                <span className="font-bold block text-white-pure">Military Tactical Vest</span>
                <span className="text-steel-gray text-[11px] block font-light">Full-coverage load bearing vest systems and external carrier architectures.</span>
              </Link>

              <Link
                to="/tactical-plates-guide"
                className="p-4 rounded-xl border border-white/10 bg-steel-dark hover:border-amber-fire hover:text-amber-fire transition-all block space-y-1"
              >
                <span className="font-bold block text-white-pure">Tactical Plates Guide</span>
                <span className="text-steel-gray text-[11px] block font-light">In-depth breakdown of ltc plates, ceramic ballistic materials, and carrier synergy.</span>
              </Link>

              <Link
                to="/blog"
                className="p-4 rounded-xl border border-white/10 bg-steel-dark hover:border-amber-fire hover:text-amber-fire transition-all block space-y-1"
              >
                <span className="font-bold block text-white-pure">Tactical Gear Guides</span>
                <span className="text-steel-gray text-[11px] block font-light">Field evaluations, plate carrier selection advice, and gear maintenance manuals.</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="bg-gradient-to-r from-steel-dark via-steel-dark to-amber-fire/15 border border-amber-fire/30 rounded-2xl p-8 sm:p-12 text-center space-y-6">
          <div className="max-w-3xl mx-auto space-y-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white-pure font-mono uppercase">
              Equip Your Unit With Professional Low Profile Plate Carriers
            </h2>
            <p className="text-sm sm:text-base text-steel-gray font-light">
              MHA Industry manufactures premium protective gear tailored for government contracts, private military contractors, and municipal law enforcement agencies across the USA.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-4">
              <Link
                to="/get-quote"
                className="bg-amber-fire hover:bg-amber-dim text-forge-black font-bold px-8 py-3.5 text-sm uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(255,115,0,0.3)] font-mono"
              >
                Request Custom Quotation
              </Link>
              <Link
                to="/contact"
                className="border border-white/20 hover:border-amber-fire bg-steel-dark text-white-pure font-semibold px-8 py-3.5 text-sm transition-all font-mono"
              >
                Contact Tactical Specialists
              </Link>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};
