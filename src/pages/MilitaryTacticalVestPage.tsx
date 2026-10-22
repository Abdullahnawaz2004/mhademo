import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Shield, CheckCircle2, ChevronRight, ArrowRight, Target,
  Layers, Settings, HelpCircle, Feather, Cpu
} from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { RelatedGearHub } from '../components/ui';

export const MilitaryTacticalVestPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useSEO({
    title: 'Modular Tactical Vest | Load-Bearing | MHA Industry',
    description: 'We specialize in modular tactical vest and load-bearing vest manufacturing. Engineered for demanding military applications and heavy-duty load carriage.',
    keywords: 'modular tactical vest, load-bearing vest, modular vest manufacturing',
    canonical: 'https://www.mhaindustry.com/military-tactical-vest',
    ogImage: '/police.webp',
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Product",
        "name": "Military Tactical Vest For Professional Use",
        "image": "https://www.mhaindustry.com/police.webp",
        "description": "Professional-grade military tactical vest featuring load bearing vest configurations, external vest carrier designs, and outer vest carrier systems for defense and law enforcement.",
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
          "url": "https://www.mhaindustry.com/military-tactical-vest",
          "seller": { "@type": "Organization", "name": "MHA Industry" }
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "reviewCount": "64",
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
          { "@type": "ListItem", "position": 3, "name": "Military Tactical Vest", "item": "https://www.mhaindustry.com/military-tactical-vest" }
        ]
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What is the primary function of a military tactical vest?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A military tactical vest provides dedicated load carriage for mission-critical combat equipment, ammunition magazines, medical supplies, and communications gear while integrating vital ballistic protection and emergency egress."
            }
          },
          {
            "@type": "Question",
            "name": "How does a load bearing vest prevent physical fatigue?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A load bearing vest redistributes heavy gear weight away from the lower spine and duty belt onto the broad muscles of the shoulders and torso, mitigating lumbar compression during extended field operations."
            }
          },
          {
            "@type": "Question",
            "name": "What is the key advantage of an external vest carrier?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "An external vest carrier is worn over uniform shirts, enabling rapid doffing in administrative environments, superior breathability, and direct equipment accessibility without sacrificing soft armor protection."
            }
          },
          {
            "@type": "Question",
            "name": "What distinguishes an outer vest carrier from an overt tactical vest?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "An outer vest carrier often incorporates professional uniform aesthetics such as false button fronts, pleated pockets, and department badges, whereas an overt tactical vest maximizes external MOLLE webbing for field combat."
            }
          },
          {
            "@type": "Question",
            "name": "How do you size a military tactical vest correctly?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Vests are sized according to torso length and ballistic plate dimensions, sitting roughly two finger-widths below the suprasternal notch and ending an inch above the navel to preserve sitting and crouching mobility."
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
            <span className="text-amber-fire">MILITARY TACTICAL VEST</span>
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
                Military Tactical Vest <span className="text-amber-fire">For Professional Use</span>
              </h1>

              <p className="text-base sm:text-lg text-steel-gray leading-relaxed font-light">
                Engineered for elite armed forces, specialized law enforcement units, and defense contractors worldwide, the <strong>military tactical vest</strong> serves as the central hub of operational loadout and vital ballistic protection. MHA Industry engineers, tests, and delivers battle-ready tactical vests integrating advanced <strong>load bearing vest</strong> architecture, overt <strong>external vest carrier</strong> configurations, and uniform-matched <strong>outer vest carrier</strong> solutions. Explore our <Link to="/blog/military-tactical-vest-selection-guide" className="text-amber-fire hover:underline font-medium">military tactical vest selection guide</Link> and <Link to="/blog/load-bearing-vest-guide-tactical-users" className="text-amber-fire hover:underline font-medium">load bearing vest guide</Link> for procurement insights.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  to="/get-quote"
                  className="inline-flex items-center gap-2 bg-amber-fire hover:bg-amber-dim text-forge-black font-bold px-6 py-3 text-sm tracking-wider uppercase transition-all shadow-[0_0_20px_rgba(255,115,0,0.3)] font-mono"
                >
                  Request Agency Quotation
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/low-profile-plate-carrier"
                  className="inline-flex items-center gap-2 border border-white/20 hover:border-amber-fire bg-steel-dark/60 text-white-pure font-semibold px-6 py-3 text-sm transition-all font-mono"
                >
                  Explore Low Profile Plate Carriers
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 text-xs font-mono text-steel-gray">
                <div>
                  <span className="block text-amber-fire font-bold text-lg">MIL-SPEC</span>
                  Cordura® 500D / 1000D
                </div>
                <div>
                  <span className="block text-amber-fire font-bold text-lg">MOLLE / PALS</span>
                  Laser-Cut &amp; Webbing
                </div>
                <div>
                  <span className="block text-amber-fire font-bold text-lg">MULTI-THREAT</span>
                  Soft &amp; Hard Armor Ready
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-steel-dark shadow-2xl group">
                <img
                  src="/military-vest.webp"
                  alt="Military tactical vest for professional tactical applications"
                  className="w-full h-auto max-h-[520px] object-cover object-top transform group-hover:scale-105 transition-transform duration-700"
                  loading="eager"
                  width="600"
                  height="450"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forge-black via-forge-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-steel-dark/95 border border-white/10 backdrop-blur-md">
                  <div className="flex items-center justify-between text-xs font-mono text-white-pure">
                    <span className="text-amber-fire font-bold">CONFIGURATION:</span>
                    <span>OVERT MODULAR VEST</span>
                  </div>
                  <p className="text-xs text-steel-gray mt-1 font-light">
                    Integrated cummerbund, quick-release side buckles, and dual-pocket ballistic compartments for rifle plates and soft inserts.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">

        {/* SECTION 1: Military Tactical Vest Overview */}
        <section id="overview" className="scroll-mt-24 space-y-8">
          <div className="border-l-4 border-amber-fire pl-4">
            <span className="text-xs font-mono text-amber-fire uppercase tracking-widest">Section 1</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono mt-1">
              Military Tactical Vest Overview
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-5 text-steel-gray leading-relaxed font-light">
              <p>
                A <strong>military tactical vest</strong> is a purpose-engineered load carriage and protective garment designed to sustain military warfighters, federal agents, and tactical law enforcement officers during direct combat and high-threat operations. Rather than serving merely as a clothing layer, the contemporary military tactical vest functions as an integrated life-support chassis, uniting personal ballistic armor, ammunition supplies, tactical medical kits, communications equipment, and hydration systems into a unified platform.
              </p>
              <p>
                Modern military conflicts, dynamic urban counter-terrorism, and high-risk warrant executions require gear that offers both complete defensive integrity and instant gear access. The <strong>military tactical vest</strong> fulfills this requirement by balancing ballistic coverage with biomechanical articulation. Through anatomical contouring and reinforced shoulder architectures, operators can shoulder rifles naturally, pivot through confined corridors, and mount or dismount combat vehicles without equipment hang-ups.
              </p>
              <p>
                Common operational applications for the military tactical vest include:
              </p>
              <ul className="space-y-3 pt-2">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-fire shrink-0 mt-0.5" />
                  <span><strong className="text-white-pure">Infantry and Mounted Combat Operations:</strong> Sustaining prolonged combat patrols with multi-magazine loads, side armor plates, and structural load carriage over long distances.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-fire shrink-0 mt-0.5" />
                  <span><strong className="text-white-pure">Specialized Tactical Entry &amp; SWAT:</strong> Outfitting breachers and assaulters with quick-access distraction devices, heavy ceramic hard plates, and emergency egress capabilities.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-fire shrink-0 mt-0.5" />
                  <span><strong className="text-white-pure">Perimeter Security &amp; Critical Infrastructure Defense:</strong> Offering high-visibility deterrent platforms that withstand severe environmental exposure across rain, mud, and extreme temperatures.</span>
                </li>
              </ul>
              <p>
                As tactical requirements evolve, operators increasingly transition between dedicated overt military configurations and streamlined systems such as the <Link to="/low-profile-plate-carrier" className="text-amber-fire hover:underline font-semibold">low profile plate carrier</Link> or the uniform-compatible <Link to="#outer-vest-carrier" className="text-amber-fire hover:underline font-semibold">outer vest carrier</Link>.
              </p>
            </div>

            <div className="lg:col-span-4 space-y-4">
              <div className="bg-steel-dark border border-white/10 rounded-xl p-6 space-y-4">
                <h3 className="text-sm font-mono uppercase text-amber-fire tracking-wider flex items-center gap-2">
                  <Target className="w-4 h-4" />
                  Key Specifications
                </h3>
                <div className="space-y-3 text-xs text-steel-gray">
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span>Primary Textile</span>
                    <span className="font-semibold text-white-pure">500D / 1000D Cordura®</span>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span>Stitching Standard</span>
                    <span className="font-semibold text-white-pure">Mil-Spec Bonded Nylon</span>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span>Plate Compatibility</span>
                    <span className="font-semibold text-white-pure">10x12 &amp; SAPI/ESAPI</span>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span>Hardware Standard</span>
                    <span className="font-semibold text-white-pure">UTX Duraflex / ITW Nexus</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Thermal Lining</span>
                    <span className="font-semibold text-white-pure">3D Antimicrobial Mesh</span>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-amber-fire/10 to-transparent border border-amber-fire/30 rounded-xl p-5 text-xs text-steel-gray">
                <p className="font-semibold text-amber-fire mb-1 font-mono">Looking for Hard Armor Plates?</p>
                <p className="text-steel-gray mb-3 font-light">
                  Pair your military tactical vest with certified ceramic armor and hard ballistic inserts. Read our technical evaluation of defense-grade composites.
                </p>
                <Link to="/tactical-plates-guide" className="text-amber-fire hover:text-white-pure font-bold inline-flex items-center gap-1 font-mono">
                  View Tactical Plates Guide <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: Load Bearing Vest Features */}
        <section id="load-bearing" className="scroll-mt-24 space-y-8">
          <div className="border-l-4 border-amber-fire pl-4">
            <span className="text-xs font-mono text-amber-fire uppercase tracking-widest">Section 2</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono mt-1">
              Load Bearing Vest Features
            </h2>
          </div>

          <p className="text-steel-gray leading-relaxed font-light">
            A premier tactical platform must excel at physical weight management. The modern <strong>load bearing vest</strong> architecture addresses the physical strain caused by carrying 30 to 50 pounds of duty hardware across prolonged shifts. By transferring localized stress from the lower lumbar spine onto the broader skeletal framework of the shoulders and torso, a load bearing vest preserves operator agility and reduces long-term spinal injuries.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
            <div className="bg-steel-dark/80 border border-white/10 rounded-xl p-5 space-y-3 hover:border-amber-fire/50 transition-all">
              <div className="w-10 h-10 rounded-lg bg-amber-fire/10 border border-amber-fire/30 flex items-center justify-center text-amber-fire">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white-pure font-mono">1. Carrying Equipment</h3>
              <p className="text-xs text-steel-gray leading-relaxed font-light">
                Strategic weight distribution channels downward pressure across the trapezius and clavicle. Dual internal stabilization panels prevent the load bearing vest from sagging forward when front magazine pouches and admin gear are fully packed.
              </p>
            </div>

            <div className="bg-steel-dark/80 border border-white/10 rounded-xl p-5 space-y-3 hover:border-amber-fire/50 transition-all">
              <div className="w-10 h-10 rounded-lg bg-amber-fire/10 border border-amber-fire/30 flex items-center justify-center text-amber-fire">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white-pure font-mono">2. MOLLE Systems</h3>
              <p className="text-xs text-steel-gray leading-relaxed font-light">
                High-tensile Mil-W-43668 webbing ladders and laser-cut laminate columns allow operators to securely anchor radio pouches, tourniquet brackets, pistol magazines, and medical kits with zero pouch bounce during high-speed maneuvers.
              </p>
            </div>

            <div className="bg-steel-dark/80 border border-white/10 rounded-xl p-5 space-y-3 hover:border-amber-fire/50 transition-all">
              <div className="w-10 h-10 rounded-lg bg-amber-fire/10 border border-amber-fire/30 flex items-center justify-center text-amber-fire">
                <Settings className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white-pure font-mono">3. Adjustable Configuration</h3>
              <p className="text-xs text-steel-gray leading-relaxed font-light">
                Multi-directional cummerbund adjustability and micro-sliding shoulder hook-and-loop mechanisms allow customized sizing for individual operator body contours, whether worn over light summer combat shirts or bulky winter parkas. Systems like the <Link to="/product/mha-sentinel-modular-plate-carrier" className="text-amber-fire hover:underline font-medium">MHA Sentinel Modular Plate Carrier</Link> showcase this adjustability.
              </p>
            </div>

            <div className="bg-steel-dark/80 border border-white/10 rounded-xl p-5 space-y-3 hover:border-amber-fire/50 transition-all">
              <div className="w-10 h-10 rounded-lg bg-amber-fire/10 border border-amber-fire/30 flex items-center justify-center text-amber-fire">
                <Feather className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white-pure font-mono">4. Operator Comfort</h3>
              <p className="text-xs text-steel-gray leading-relaxed font-light">
                Hydrophobic 3D spacer mesh lines the entire inner surface of the vest, establishing continuous micro-airflow corridors that draw perspiration away from the body and prevent painful hot spots during extended desert or tropical patrols.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 3: External Vest Carrier Systems */}
        <section id="external-carrier" className="scroll-mt-24 space-y-8">
          <div className="border-l-4 border-amber-fire pl-4">
            <span className="text-xs font-mono text-amber-fire uppercase tracking-widest">Section 3</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono mt-1">
              External Vest Carrier Systems
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4 text-steel-gray leading-relaxed font-light">
              <p>
                The <strong>external vest carrier</strong> represents a major leap forward in tactical and law enforcement operational ergonomics. Historically, patrol officers and tactical security personnel were forced to wear ballistic soft armor beneath their uniform shirts, trapping body heat and forcing all utility equipment onto an overloaded duty belt.
              </p>
              <p>
                An <strong>external vest carrier</strong> is purpose-built to be worn on the outside of the operator&apos;s base uniform shirt. This exterior orientation delivers decisive functional advantages:
              </p>
              <ul className="space-y-3 pt-2">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-fire shrink-0 mt-0.5" />
                  <span><strong className="text-white-pure">Duty Belt Relief:</strong> Heavy tools such as hand cuffs, tasers, flashlights, and tourniquets migrate to the torso, eliminating chronic sciatic nerve pressure caused by sitting in patrol vehicle bucket seats.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-fire shrink-0 mt-0.5" />
                  <span><strong className="text-white-pure">Station Doffing &amp; Thermal Relief:</strong> During administrative desk duties or meal breaks, an external vest carrier can be removed in seconds without having to undress, allowing officers to cool down immediately.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-fire shrink-0 mt-0.5" />
                  <span><strong className="text-white-pure">Armor Preservation:</strong> Wearing armor externally shields delicate soft ballistic fiber packs from corrosive body salts and sweat, extending service life and hygiene.</span>
                </li>
              </ul>
              <p>
                Professional applications for the external vest carrier span municipal police patrols, campus law enforcement, corrections emergency response teams, and armed security details where professional appearance and tactical utility must coexist.
              </p>
            </div>

            <div className="lg:col-span-5 bg-steel-dark border border-white/10 rounded-2xl p-6 space-y-4">
              <h3 className="text-base font-bold text-white-pure font-mono uppercase tracking-wide text-amber-fire">
                External Carrier vs. Concealable Vest
              </h3>
              <div className="space-y-3 text-xs text-steel-gray leading-relaxed font-light">
                <div className="border-b border-white/10 pb-3">
                  <span className="font-semibold text-white-pure block mb-1">Equipment Carriage:</span>
                  Concealed vests cannot mount gear; external carriers support 4 to 8 dedicated equipment pouches across chest and flank panels.
                </div>
                <div className="border-b border-white/10 pb-3">
                  <span className="font-semibold text-white-pure block mb-1">Rifle Plate Upgradeability:</span>
                  External carriers frequently integrate external-access top-loading pockets for 10x12 ceramic plates, allowing immediate threat escalation during active shooter events.
                </div>
                <div>
                  <span className="font-semibold text-white-pure block mb-1">Ergonomic Mobility:</span>
                  Contoured side cummerbunds prevent riding up while seated and ensure full draw stroke clearance for holstered service sidearms.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: Outer Vest Carrier Guide */}
        <section id="outer-vest-carrier" className="scroll-mt-24 space-y-8">
          <div className="border-l-4 border-amber-fire pl-4">
            <span className="text-xs font-mono text-amber-fire uppercase tracking-widest">Section 4</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono mt-1">
              Outer Vest Carrier Guide
            </h2>
          </div>

          <p className="text-steel-gray leading-relaxed font-light">
            While military units frequently opt for fully overt laser-cut MOLLE tactical vests, civil law enforcement departments often require an <strong>outer vest carrier</strong> that maintains a clean, traditional uniform appearance for public interactions. An outer vest carrier expertly replicates the look of a class-A or class-B uniform shirt while concealing Level IIIA soft body armor panels inside.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            <div className="bg-steel-dark border border-white/10 rounded-xl p-6 space-y-3">
              <span className="text-xs font-mono text-amber-fire uppercase font-bold block">FEATURE 1</span>
              <h3 className="text-base font-bold text-white-pure font-mono">Uniform Aesthetics</h3>
              <p className="text-xs text-steel-gray leading-relaxed font-light">
                Engineered with matching poly-wool or high-grade twill textiles, sewn-in military creases, mock front button plackets, and dedicated epaulets to blend seamlessly with departmental uniform standards.
              </p>
            </div>

            <div className="bg-steel-dark border border-white/10 rounded-xl p-6 space-y-3">
              <span className="text-xs font-mono text-amber-fire uppercase font-bold block">FEATURE 2</span>
              <h3 className="text-base font-bold text-white-pure font-mono">Concealed Utility Pockets</h3>
              <p className="text-xs text-steel-gray leading-relaxed font-light">
                Low-profile document pockets, internal wire routing channels for body-worn cameras and radio microphones, and integrated front pen slots keep gear discreet and organized without projecting an aggressive military appearance.
              </p>
            </div>

            <div className="bg-steel-dark border border-white/10 rounded-xl p-6 space-y-3">
              <span className="text-xs font-mono text-amber-fire uppercase font-bold block">FEATURE 3</span>
              <h3 className="text-base font-bold text-white-pure font-mono">Critical Selection Factors</h3>
              <p className="text-xs text-steel-gray leading-relaxed font-light">
                When choosing an outer vest carrier, procurement teams must evaluate fabric colorfastness under direct sun, zipper tensile strength, and compatibility with their existing soft armor panel geometry.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 5: How To Choose A Tactical Vest */}
        <section id="selection-guide" className="scroll-mt-24 space-y-8">
          <div className="border-l-4 border-amber-fire pl-4">
            <span className="text-xs font-mono text-amber-fire uppercase tracking-widest">Section 5</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono mt-1">
              How To Choose A Tactical Vest
            </h2>
          </div>

          <p className="text-steel-gray leading-relaxed font-light">
            Procuring a tactical vest platform requires an objective evaluation of structural variables. Using the wrong platform compromises operator endurance, mobility, and ballistic safety. Evaluate prospective vests against these five critical criteria:
          </p>

          <div className="bg-steel-dark border border-white/10 rounded-2xl p-6 sm:p-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 text-xs text-steel-gray">
              <div className="space-y-2">
                <span className="text-amber-fire font-mono font-bold text-sm block">1. Material</span>
                <p className="font-light">
                  Select authentic 500D or 1000D high-tenacity nylon 6,6 with polyurethane water-repellent backing. Beware of cheap polyester knockoffs that unravel under friction.
                </p>
              </div>

              <div className="space-y-2">
                <span className="text-amber-fire font-mono font-bold text-sm block">2. Comfort</span>
                <p className="font-light">
                  Audit internal padding and shoulder contouring. The vest must disperse weight across the clavicle without pinching the neck or restricting head rotation.
                </p>
              </div>

              <div className="space-y-2">
                <span className="text-amber-fire font-mono font-bold text-sm block">3. Weight</span>
                <p className="font-light">
                  An unloaded carrier should not weigh down the operator. Seek minimalist skeletal or laser-cut chassis that weigh under 3.5 lbs bare.
                </p>
              </div>

              <div className="space-y-2">
                <span className="text-amber-fire font-mono font-bold text-sm block">4. Adjustability</span>
                <p className="font-light">
                  Ensure the cummerbund offers elastic articulation to accommodate chest expansion during heavy physical exertion and running.
                </p>
              </div>

              <div className="space-y-2">
                <span className="text-amber-fire font-mono font-bold text-sm block">5. Intended Use</span>
                <p className="font-light">
                  Match the carrier to the threat environment. Choose a <Link to="/low-profile-plate-carrier" className="text-amber-fire hover:underline">low profile plate carrier</Link> for speed and concealment, or a full vest for sustained firepower.
                </p>
              </div>
            </div>

            <div className="border-t border-white/10 pt-6">
              <h4 className="text-sm font-bold text-white-pure font-mono uppercase mb-2">
                Five-Point Evaluation Matrix for Procurement Officers
              </h4>
              <p className="text-xs text-steel-gray leading-relaxed font-light">
                Prior to executing departmental contracts, conduct wear tests with duty-configured magazine pouches, sidearm draws, and tactical rifle presentation from standing, kneeling, and prone positions. Verify that bottom plate retention flaps stay locked during drop tests and that side emergency release cables or buckles function smoothly under tension.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="border-t border-white/10 pt-16 space-y-8">
          <div className="flex items-center gap-3">
            <HelpCircle className="w-6 h-6 text-amber-fire" />
            <h2 className="text-2xl font-bold text-white-pure font-mono uppercase">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-steel-dark/60 border border-white/10 rounded-xl p-6 space-y-3">
              <h3 className="text-sm font-bold text-white-pure font-mono">
                Can hard armor plates be used in an outer vest carrier?
              </h3>
              <p className="text-xs text-steel-gray leading-relaxed font-light">
                Yes. Many outer vest carrier designs include an internal or external front/rear plate pocket specifically designed to accept 10x12 shooter cut ceramic hard armor plates for rapid threat escalation.
              </p>
            </div>

            <div className="bg-steel-dark/60 border border-white/10 rounded-xl p-6 space-y-3">
              <h3 className="text-sm font-bold text-white-pure font-mono">
                What is the difference between 500D and 1000D Cordura?
              </h3>
              <p className="text-xs text-steel-gray leading-relaxed font-light">
                1000D offers slightly higher absolute abrasion resistance but is stiffer and heavier. 500D provides nearly 90% of the tear resistance at roughly 35% less weight, making it the preferred modern standard for tactical vests.
              </p>
            </div>

            <div className="bg-steel-dark/60 border border-white/10 rounded-xl p-6 space-y-3">
              <h3 className="text-sm font-bold text-white-pure font-mono">
                How should a military tactical vest be cleaned and maintained?
              </h3>
              <p className="text-xs text-steel-gray leading-relaxed font-light">
                Remove all ballistic soft armor and hard plates. Hand wash the fabric chassis using mild detergent, lukewarm water, and a nylon bristle brush. Air dry completely away from direct heat and UV radiation.
              </p>
            </div>

            <div className="bg-steel-dark/60 border border-white/10 rounded-xl p-6 space-y-3">
              <h3 className="text-sm font-bold text-white-pure font-mono">
                Does MHA Industry support custom agency color matching?
              </h3>
              <p className="text-xs text-steel-gray leading-relaxed font-light">
                Yes. We manufacture outer vest carriers, load bearing vests, and tactical systems in custom Pantone/uniform dyed shades, including LAPD Navy, Midnight Black, OD Green, Coyote Brown, Ranger Green, and Multi-Cam patterns.
              </p>
            </div>
          </div>
        </section>

        {/* Tactical Internal Linking Grid */}
        <section className="border-t border-white/10 pt-16">
          <div className="bg-steel-dark/40 border border-white/10 rounded-2xl p-8 space-y-6">
            <h3 className="text-lg font-bold text-white-pure font-mono uppercase tracking-wide">
              Explore Connected Tactical Platforms &amp; Guides
            </h3>
            <p className="text-sm text-steel-gray font-light">
              Continue researching specialized tactical solutions, protective gear guides, and factory-direct equipment manufacturing:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs font-mono">
              <Link
                to="/low-profile-plate-carrier"
                className="p-4 rounded-xl border border-white/10 bg-steel-dark hover:border-amber-fire hover:text-amber-fire transition-all block space-y-1"
              >
                <span className="font-bold block text-white-pure">Low Profile Plate Carrier</span>
                <span className="text-steel-gray text-[11px] block font-light">Lightweight minimalist armor platforms engineered for agility and covert operations.</span>
              </Link>

              <Link
                to="/tactical-plates-guide"
                className="p-4 rounded-xl border border-white/10 bg-steel-dark hover:border-amber-fire hover:text-amber-fire transition-all block space-y-1"
              >
                <span className="font-bold block text-white-pure">Tactical Plates Guide</span>
                <span className="text-steel-gray text-[11px] block font-light">In-depth technical analysis of ltc plates, ceramic armor, and plate carrier compatibility.</span>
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

        {/* Cross-Category Gear Hub */}
        <RelatedGearHub currentPath="/military-tactical-vest" category="armor" />

        {/* Bottom CTA */}
        <section className="bg-gradient-to-r from-steel-dark via-steel-dark to-amber-fire/15 border border-amber-fire/30 rounded-2xl p-8 sm:p-12 text-center space-y-6">
          <div className="max-w-3xl mx-auto space-y-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white-pure font-mono uppercase">
              Equip Your Unit With Battle-Proven Tactical Vests
            </h2>
            <p className="text-sm sm:text-base text-steel-gray font-light">
              MHA Industry is a premium tactical gear provider offering custom manufacturing, OEM production, and direct supply for defense forces and law enforcement agencies across the USA and worldwide.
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
                Speak With Tactical Engineers
              </Link>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};
