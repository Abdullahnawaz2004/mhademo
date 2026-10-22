import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Shield, CheckCircle2, ChevronRight, ArrowRight,
  Layers, HelpCircle, Briefcase, Compass,
  Truck, Anchor, Zap, Award, Package, Lock, Droplets
} from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { SlideIn, RelatedGearHub } from '../components/ui';
import { LeadCaptureModal } from '../components/LeadCaptureModal';

export const TacticalDuffleBagPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [showModal, setShowModal] = useState(false);
  const handleModalSubmit = (_data: { name: string; email: string }) => {
    setShowModal(false);
  };

  useSEO({
    title: 'Tactical Duffle Bag Manufacturer | Military Deployment & Heavy-Duty Duffels OEM | MHA Industry',
    description: 'Premier tactical duffle bag manufacturer and military deployment luggage factory. Heavy-duty 1000D Cordura, convertible backpack straps, lockable YKK zips, and OEM wholesale from Sialkot, Pakistan.',
    keywords: 'tactical duffle bag manufacturer, military duffle bag manufacturer, military deployment duffel bag, heavy duty tactical duffel, tactical duffle bag with backpack straps, military gear duffel OEM, tactical duffle bag wholesale, waterproof tactical duffel bag, custom military duffle bag factory, tactical travel duffle bag, tactical gear manufacturer Pakistan, tactical gym duffel bag, tactical wheeled duffel bag',
    canonical: 'https://www.mhaindustry.com/tactical-duffle-bag',
    ogImage: '/duffel-bag.webp',
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Product",
        "name": "Tactical Duffle Bag & Military Deployment Systems",
        "image": "https://www.mhaindustry.com/duffel-bag.webp",
        "description": "Professional tactical duffle bags and deployment gear haulers built from 1000D Cordura nylon with continuous wrap-around tensile harness, stowable backpack straps, and YKK lockable zippers.",
        "brand": {
          "@type": "Brand",
          "name": "MHA Industry"
        },
        "manufacturer": {
          "@type": "Organization",
          "name": "MHA Industry",
          "url": "https://www.mhaindustry.com"
        },
        "offers": {
          "@type": "AggregateOffer",
          "priceCurrency": "USD",
          "lowPrice": "24.00",
          "highPrice": "68.00",
          "offerCount": "12",
          "availability": "https://schema.org/InStock",
          "url": "https://www.mhaindustry.com/tactical-duffle-bag"
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "reviewCount": "58"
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
            "name": "What distinguishes an authentic tactical duffle bag from a standard gym duffel?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A genuine tactical duffle bag is built from military-grade 1000D or 500D Cordura nylon with dual-coat polyurethane water-resistant backing, continuous wrap-around load-bearing webbing rated to 2,000+ lbs, heavy-gauge lockable YKK zippers, internal divider panels, and stowable backpack straps engineered to transport heavy ballistic plates, helmets, and weaponry without seam failure."
            }
          },
          {
            "@type": "Question",
            "name": "How do rolling deployment duffels compare to traditional soft-sided duffels?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Rolling duffels feature rigid chassis, skid plates, and all-terrain ball-bearing wheels to transport 70-130 lb payloads across airports, naval decks, and paved deployment staging areas with minimal spinal strain. Traditional soft-sided carry duffels eliminate mechanical wheel weight, compress flat for vehicle packing, and convert quickly into hands-free backpacks for rugged field maneuvers."
            }
          },
          {
            "@type": "Question",
            "name": "What capacity tactical duffle bag is best for deployment and tactical travel?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "For short 48-to-72 hour patrols, range days, and SWAT gym carry, 40L to 60L duffels are optimal. For standard multi-day deployments transporting complete plate carriers and uniforms, 70L to 90L duffels provide balanced capacity. For multi-week overseas military deployments, 100L to 130L expedition duffels accommodate full mission suites."
            }
          },
          {
            "@type": "Question",
            "name": "Can MHA Industry manufacture custom OEM tactical duffle bags with private labels?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. As a factory-direct manufacturer, MHA Industry provides complete OEM/ODM production including custom camouflage fabric patterns (MultiCam, Woodland, Coyote Brown, Ranger Green, Black), laser-cut MOLLE side panels, molded PVC or embroidered logo patches, custom carton packaging, and low MOQs starting at 50 units."
            }
          },
          {
            "@type": "Question",
            "name": "What quality certifications and water-resistance standards apply to your deployment duffels?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Our tactical duffle bags are built in ISO 9001-certified facilities using genuine Cordura nylon treated with Durable Water Repellent (DWR) exterior coatings and polyurethane interior barriers. Critical stress points feature reinforced Box-X bar-tacking and Mil-Spec bonded nylon threading tested to withstand drop, puncture, and abrasion resistance standards."
            }
          }
        ]
      }
    ]
  });

  const duffleModels = [
    {
      id: 'mha-deployment-gear-duffel-bag',
      name: 'MHA 90L Deployment Gear Duffel',
      tag: 'FLAGSHIP MIL-SPEC',
      desc: 'Heavy-duty military camouflage deployment duffle featuring concealable padded backpack shoulder straps, lockable YKK #10 main compartment, and laser-cut MOLLE webbing.',
      img: '/duffel-bag.webp',
      capacity: '90 Liters',
      material: '1000D Mil-Spec Cordura Nylon',
      weightRating: '120 lbs Payload',
      link: '/product/mha-deployment-gear-duffel-bag'
    },
    {
      id: 'mha-45l-patrol-range-duffel',
      name: 'MHA 45L Tactical Patrol & Range Duffel',
      tag: 'RAPID RESPONSE',
      desc: 'Compact 48-hour tactical duffel engineered with an isolated ventilated boot/footwear tunnel, internal padded ammo dividers, and water-repellent ripstop chassis.',
      img: '/tactical-bag.webp',
      capacity: '45 Liters',
      material: '500D High-Tenacity Cordura',
      weightRating: '60 lbs Payload',
      link: '/quote'
    },
    {
      id: 'mha-75l-mission-loadout-duffel',
      name: 'MHA 75L Mission Loadout Duffel',
      tag: 'ARMOR CARRIER SUITE',
      desc: 'Deep U-zip clamshell duffel designed to transport complete tactical plate carriers, ballistic helmets, and duty uniforms with reinforced Box-X webbing anchors.',
      img: '/hero-1.webp',
      capacity: '75 Liters',
      material: '1000D Ballistic Nylon',
      weightRating: '95 lbs Payload',
      link: '/quote'
    },
    {
      id: 'mha-120l-squad-expedition-duffel',
      name: 'MHA 120L Heavy Squad Expedition Duffel',
      tag: 'EXTENDED OVERSEAS',
      desc: 'Maximum-capacity squad relocation duffle featuring heavy tarpaulin waterproof tub bottom, dual-operator reinforced drag handles, and compression cinch harness.',
      img: '/c-888.webp',
      capacity: '120+ Liters',
      material: '1000D Cordura + Tarpaulin Base',
      weightRating: '160 lbs Payload',
      link: '/quote'
    }
  ];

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

          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-fire/10 border border-amber-fire/30 text-amber-fire text-xs font-mono tracking-widest uppercase">
            <Shield size={14} />
            FACTORY DIRECT OEM &amp; BULK MILITARY SUPPLY
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white-pure tracking-tight uppercase font-mono leading-tight">
            Tactical Duffle Bag <span className="text-amber-fire">Manufacturer &amp; Deployment Systems</span>
          </h1>

          <p className="text-base sm:text-lg text-steel-gray leading-relaxed font-light">
            Engineered for rapid mobilization, overseas troop rotations, and severe tactical transit, a genuine <strong>tactical duffle bag</strong> delivers the structural load-bearing reinforcement needed to transport heavy armor plates, helmets, field uniforms, and mission equipment. MHA Industry engineers and manufactures battle-proven deployment duffels from certified 1000D Cordura nylon with continuous wrap-around load harnesses and convertible backpack ergonomics. Pair these transit bags with our <Link to="/tactical-backpack" className="text-amber-fire hover:underline font-medium">tactical backpacks</Link>, <Link to="/tactical-range-bag" className="text-amber-fire hover:underline font-medium">tactical range bags</Link>, and <Link to="/plate-carrier-manufacturer" className="text-amber-fire hover:underline font-medium">plate carrier platforms</Link> for complete agency supply.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={() => setShowModal(true)}
              className="inline-flex items-center gap-2 bg-amber-fire hover:bg-amber-dim text-forge-black font-bold px-6 py-3 text-sm tracking-wider uppercase transition-all shadow-[0_0_20px_rgba(255,115,0,0.3)] font-mono cursor-pointer"
            >
              Request Duffle Quotation
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="#models"
              className="inline-flex items-center gap-2 border border-white/20 hover:border-amber-fire bg-steel-dark/60 text-white-pure font-semibold px-6 py-3 text-sm transition-all font-mono"
            >
              Explore Duffle Models
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-white/10 text-xs font-mono text-steel-gray">
            <div>
              <span className="block text-amber-fire font-bold text-lg">1000D CORDURA</span>
              Mil-Spec Ballistic Nylon
            </div>
            <div>
              <span className="block text-amber-fire font-bold text-lg">45L TO 120L+</span>
              Mission Volume Scalability
            </div>
            <div>
              <span className="block text-amber-fire font-bold text-lg">CONVERTIBLE</span>
              Backpack / Duffle Harness
            </div>
            <div>
              <span className="block text-amber-fire font-bold text-lg">LOW MOQ: 50 PCS</span>
              Custom OEM &amp; Private Label
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">

        {/* SECTION 1: Product Showcase Catalog */}
        <section id="models" className="scroll-mt-24 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-l-4 border-amber-fire pl-4">
            <div>
              <span className="text-xs font-mono text-amber-fire uppercase tracking-widest">Product Catalog</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono mt-1">
                Featured Tactical Duffle &amp; Deployment Models
              </h2>
            </div>
            <p className="text-xs font-mono text-steel-gray max-w-md">
              Factory direct volume manufacturing for defense contractors, tactical apparel brands, and government procurement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {duffleModels.map((bag) => (
              <SlideIn key={bag.id} from="bottom">
                <div className="h-full border border-white/10 bg-steel-dark/30 hover:border-amber-fire/40 transition-all flex flex-col justify-between group rounded-sm overflow-hidden">
                  <div>
                    <div className="relative aspect-[4/3] bg-forge-black/80 overflow-hidden border-b border-white/5">
                      <img
                        src={bag.img}
                        alt={`${bag.name} - tactical duffle bag manufactured by MHA Industry`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <span className="absolute top-2 left-2 font-mono text-[10px] uppercase tracking-wider bg-forge-black/90 text-amber-fire border border-amber-fire/30 px-2 py-0.5">
                        {bag.tag}
                      </span>
                      <span className="absolute bottom-2 right-2 font-mono text-[10px] uppercase tracking-wider bg-amber-fire text-forge-black font-bold px-2 py-0.5">
                        {bag.capacity}
                      </span>
                    </div>

                    <div className="p-5 space-y-3">
                      <h3 className="font-mono text-base font-bold text-white-pure group-hover:text-amber-fire transition-colors">
                        {bag.name}
                      </h3>
                      <p className="font-sans text-steel-gray text-xs leading-relaxed font-light">
                        {bag.desc}
                      </p>

                      <div className="pt-2 border-t border-white/5 space-y-1 font-mono text-[11px] text-steel-gray">
                        <div className="flex justify-between">
                          <span className="text-steel-gray/60">Fabric:</span>
                          <span className="text-white-pure">{bag.material}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-steel-gray/60">Rating:</span>
                          <span className="text-amber-fire">{bag.weightRating}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 pt-0">
                    <button
                      onClick={() => setShowModal(true)}
                      className="w-full inline-flex items-center justify-center gap-2 bg-amber-fire/10 hover:bg-amber-fire text-amber-fire hover:text-forge-black border border-amber-fire/30 text-xs font-mono font-bold py-2.5 px-4 transition-all uppercase cursor-pointer"
                    >
                      Inquire Quote
                      <ArrowRight size={13} />
                    </button>
                  </div>
                </div>
              </SlideIn>
            ))}
          </div>
        </section>

        {/* SECTION 2: Position Zero / Featured Snippet Comparison Table */}
        <section id="specifications-table" className="scroll-mt-24 space-y-6">
          <div className="border-l-4 border-amber-fire pl-4">
            <span className="text-xs font-mono text-amber-fire uppercase tracking-widest">Technical Specifications Comparison</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono mt-1">
              Tactical Duffle Bag Sizing &amp; Load Capacity Guide
            </h2>
          </div>

          <p className="text-sm text-steel-gray font-light leading-relaxed max-w-4xl">
            Compare tactical duffle bag capacities, material builds, and carry harness configurations to select the ideal platform for department deployments, field operations, and wholesale distribution.
          </p>

          <div className="overflow-x-auto border border-white/10 rounded-sm">
            <table className="w-full text-left border-collapse text-xs font-mono">
              <thead>
                <tr className="bg-steel-dark/60 border-b border-white/10 text-amber-fire uppercase tracking-wider">
                  <th className="py-3 px-4">Duffle Classification</th>
                  <th className="py-3 px-4">Volume (Liters)</th>
                  <th className="py-3 px-4">Shell Fabric</th>
                  <th className="py-3 px-4">Harness Configuration</th>
                  <th className="py-3 px-4">Tensile Load Rating</th>
                  <th className="py-3 px-4">Operational Mission Profile</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 bg-forge-black/80 text-steel-gray">
                <tr className="hover:bg-steel-dark/30 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-white-pure">Patrol &amp; Range Duffle</td>
                  <td className="py-3.5 px-4 text-amber-fire">40L – 55L</td>
                  <td className="py-3.5 px-4">500D Ripstop Cordura</td>
                  <td className="py-3.5 px-4">Padded Shoulder + Dual Handles</td>
                  <td className="py-3.5 px-4 font-semibold text-white-pure">60 lbs (27 kg)</td>
                  <td className="py-3.5 px-4 font-sans text-xs">Duty locker storage, daily SWAT gym workout, 48-hr trunk kit</td>
                </tr>
                <tr className="hover:bg-steel-dark/30 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-white-pure">Mission Deployment Duffle</td>
                  <td className="py-3.5 px-4 text-amber-fire">70L – 90L</td>
                  <td className="py-3.5 px-4">1000D Ballistic Cordura</td>
                  <td className="py-3.5 px-4">Stowable Backpack Straps + Duffle</td>
                  <td className="py-3.5 px-4 font-semibold text-white-pure">120 lbs (54 kg)</td>
                  <td className="py-3.5 px-4 font-sans text-xs">Plate carrier, ballistic helmet, duty boots, uniform rotations</td>
                </tr>
                <tr className="hover:bg-steel-dark/30 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-white-pure">Heavy Squad Expedition Duffle</td>
                  <td className="py-3.5 px-4 text-amber-fire">100L – 130L+</td>
                  <td className="py-3.5 px-4">1000D Nylon + Tarpaulin Base</td>
                  <td className="py-3.5 px-4">Dual 2-Man Drag Handles + Backpack</td>
                  <td className="py-3.5 px-4 font-semibold text-white-pure">160 lbs (72 kg)</td>
                  <td className="py-3.5 px-4 font-sans text-xs">Multi-week overseas deployment, cold-weather arctic gear relocation</td>
                </tr>
                <tr className="hover:bg-steel-dark/30 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-white-pure">Wheeled Deployment Luggage</td>
                  <td className="py-3.5 px-4 text-amber-fire">80L – 120L</td>
                  <td className="py-3.5 px-4">1000D Cordura + Polycarbonate Chassis</td>
                  <td className="py-3.5 px-4">All-Terrain Wheels + Telescoping Tow</td>
                  <td className="py-3.5 px-4 font-semibold text-white-pure">130 lbs (59 kg)</td>
                  <td className="py-3.5 px-4 font-sans text-xs">Military airfield transit, commercial flights, paved base transport</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* SECTION 3: Tactical Duffle Purpose & Engineering */}
        <section id="engineering" className="scroll-mt-24 space-y-6">
          <div className="border-l-4 border-amber-fire pl-4">
            <span className="text-xs font-mono text-amber-fire uppercase tracking-widest">Engineering &amp; Anatomy</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono mt-1">
              The Structural Demands of Operational Gear Transit
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4 text-steel-gray leading-relaxed font-light">
              <p>
                When armed forces personnel, federal agents, or specialized security contractors deploy across continents or remote training sites, standard commercial luggage fails rapidly under the sheer concentrated weight of ceramic armor plates, ballistic helmets, heavy duty belts, and field footwear. A purpose-built <strong>tactical duffle bag</strong> solves this vulnerability by combining massive open-mouth cargo volume with structural load-bearing reinforcement.
              </p>
              <p>
                Unlike standard consumer duffels where handles are stitched merely to the top fabric layer, an authentic tactical duffle bag features continuous wrap-around webbing that cradles the entire underside of the bag. This continuous harness transfers gravitational force directly to high-tensile nylon webbing rated to over 2,000 lbs break strength, guaranteeing zero seam blowouts or fabric tearing under heavy 80+ lb kit payloads.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="p-4 rounded-lg border border-white/10 bg-steel-dark/40">
                  <h3 className="text-white-pure font-mono font-semibold text-sm mb-2 flex items-center gap-2">
                    <Droplets className="w-4 h-4 text-amber-fire" />
                    Abrasion &amp; Weather-Sealed Base
                  </h3>
                  <p className="text-xs text-steel-gray font-light">
                    Heavy tarpaulin or 1000D Cordura bottom tubs with dual polyurethane coatings resist tarmac scraping, gravel abrasion, mud, and water pooling in harsh transit zones.
                  </p>
                </div>
                <div className="p-4 rounded-lg border border-white/10 bg-steel-dark/40">
                  <h3 className="text-white-pure font-mono font-semibold text-sm mb-2 flex items-center gap-2">
                    <Anchor className="w-4 h-4 text-amber-fire" />
                    Convertible Stowable Backpack Straps
                  </h3>
                  <p className="text-xs text-steel-gray font-light">
                    Contoured, high-density EVA foam shoulder straps tuck seamlessly into dedicated zippered back pockets when checked onto military flights and deploy in seconds for hands-free rucking.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 p-6 rounded-xl border border-amber-fire/20 bg-steel-dark/50 space-y-4">
              <h3 className="text-white-pure font-mono font-bold text-sm tracking-wider uppercase text-amber-fire">
                Duffle Build Anatomy
              </h3>
              <ul className="space-y-3 text-xs text-steel-gray font-light">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-fire shrink-0 mt-0.5" />
                  <span><strong>Full Clamshell U-Zip:</strong> Massive top access for packing bulky body armor, vests, and tactical helmets.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-fire shrink-0 mt-0.5" />
                  <span><strong>Ventilated Boot Tunnel:</strong> Isolated compartment keeps muddy tactical boots separate from clean dress uniforms.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-fire shrink-0 mt-0.5" />
                  <span><strong>Lockable YKK #10 RC Zippers:</strong> Dual lockable sliders for airport, commercial airline, and armory security compliance.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-fire shrink-0 mt-0.5" />
                  <span><strong>Laser-Cut MOLLE Panels:</strong> External attachment slots for adding IFAK pouches, tourniquets, or utility organizers.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-fire shrink-0 mt-0.5" />
                  <span><strong>Transparent Document Sleeve:</strong> Vinyl travel order and personnel identification slot on the top lid.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* SECTION 4: Rolling vs Traditional Duffels & Search Intent Context */}
        <section id="rolling-vs-carry" className="scroll-mt-24 space-y-6">
          <div className="border-l-4 border-amber-fire pl-4">
            <span className="text-xs font-mono text-amber-fire uppercase tracking-widest">Market Perspectives</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono mt-1">
              Rolling Deployment Luggage vs. Field Loadout Duffels
            </h2>
          </div>

          <div className="space-y-6 text-steel-gray font-light leading-relaxed">
            <p>
              In the tactical gear market, institutional procurement officers and commercial buyers evaluate wheeled transit luggage alongside soft-sided duffels. Consumers searching for heavy-duty squad haulers frequently research platforms such as the <strong>highland tactical squad rolling duffel bag</strong> to understand how rolling luggage compares with military-grade Cordura deployment bags.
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
                  Wheeled duffels integrate an internal composite chassis, heavy corner skid guards, and sealed ball-bearing wheels. They excel across paved military airfields, commercial terminals, and smooth staging bays by removing lumbar load when moving kits exceeding 80 pounds.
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
                  Soft-sided duffels eliminate the dead weight and mechanical breakdown points of wheels and telescoping handles. They can be compressed flat when unladen, stacked easily into tactical vehicles and helicopter bays, and worn comfortably as a backpack over broken terrain.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: OEM Custom Manufacturing & Brand Private Labeling */}
        <section id="oem-manufacturing" className="scroll-mt-24 space-y-6">
          <div className="border-l-4 border-amber-fire pl-4">
            <span className="text-xs font-mono text-amber-fire uppercase tracking-widest">B2B Private Label Capabilities</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono mt-1">
              Custom OEM Tactical Duffle Manufacturing
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border border-white/10 bg-steel-dark/20 p-6 rounded-sm space-y-3">
              <Package className="w-6 h-6 text-amber-fire" />
              <h3 className="font-mono text-base font-bold text-white-pure uppercase">Camouflage &amp; Colorways</h3>
              <p className="text-xs text-steel-gray leading-relaxed font-light">
                Fabricate in genuine MultiCam®, MultiCam Black, Coyote Brown, Ranger Green, Olive Drab, Navy Blue, and Tactical Black. Custom pigment dyeing and IRR camouflage coatings available upon request.
              </p>
            </div>

            <div className="border border-white/10 bg-steel-dark/20 p-6 rounded-sm space-y-3">
              <Award className="w-6 h-6 text-amber-fire" />
              <h3 className="font-mono text-base font-bold text-white-pure uppercase">Branding &amp; Insignia</h3>
              <p className="text-xs text-steel-gray leading-relaxed font-light">
                Hook-and-loop loop fields for moral patches, direct 3D sonic-welded rubber PVC branding, high-density embroidery, laser-cut logo labels, and custom branded zipper pull-tabs.
              </p>
            </div>

            <div className="border border-white/10 bg-steel-dark/20 p-6 rounded-sm space-y-3">
              <Zap className="w-6 h-6 text-amber-fire" />
              <h3 className="font-mono text-base font-bold text-white-pure uppercase">Volume Scalability &amp; Low MOQ</h3>
              <p className="text-xs text-steel-gray leading-relaxed font-light">
                Low minimum order quantities starting at just 50 units for emerging tactical brands, scaling up to full ocean container production runs for defense contractors and government tenders.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 6: Connected Tactical Carry Platforms */}
        <section id="connected-systems" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-mono text-amber-fire uppercase tracking-widest">Complementary Gear Platforms</span>
              <h2 className="text-xl sm:text-2xl font-bold text-white-pure font-mono">
                Explore Connected Tactical Carry &amp; Deployment Systems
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
              <p className="text-xs text-steel-gray font-light mt-2">Heavy-duty MOLLE assault backpacks and patrol packs for field missions.</p>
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

        {/* SECTION 7: FAQ */}
        <section id="faq" className="scroll-mt-24 space-y-6 pt-6 border-t border-white/10">
          <div className="border-l-4 border-amber-fire pl-4">
            <span className="text-xs font-mono text-amber-fire uppercase tracking-widest">Frequently Asked Questions</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono mt-1">
              Tactical Duffle Bag Specifications, Care &amp; B2B Procurement
            </h2>
          </div>

          <div className="space-y-4">
            {[
              {
                q: 'What distinguishes an authentic tactical duffle bag from a standard gym duffel?',
                a: 'A genuine tactical duffle bag is built from military-grade 1000D or 500D Cordura nylon with dual-coat polyurethane water-resistant backing, continuous wrap-around load-bearing webbing rated to 2,000+ lbs, heavy-gauge lockable YKK zippers, internal divider panels, and stowable backpack straps engineered to transport heavy ballistic plates, helmets, and weaponry without seam failure.'
              },
              {
                q: 'How do rolling deployment duffels compare to traditional soft-sided duffels?',
                a: 'Rolling duffels feature rigid chassis, skid plates, and all-terrain ball-bearing wheels to transport 70-130 lb payloads across airports, naval decks, and paved deployment staging areas with minimal spinal strain. Traditional soft-sided carry duffels eliminate mechanical wheel weight, compress flat for vehicle packing, and convert quickly into hands-free backpacks for rugged field maneuvers.'
              },
              {
                q: 'What capacity tactical duffle bag is best for deployment and tactical travel?',
                a: 'For short 48-to-72 hour patrols, range days, and SWAT gym carry, 40L to 60L duffels are optimal. For standard multi-day deployments transporting complete plate carriers and uniforms, 70L to 90L duffels provide balanced capacity. For multi-week overseas military deployments, 100L to 130L expedition duffels accommodate full mission suites.'
              },
              {
                q: 'Can MHA Industry manufacture custom OEM tactical duffle bags with private labels?',
                a: 'Yes. As a factory-direct manufacturer, MHA Industry provides complete OEM/ODM production including custom camouflage fabric patterns (MultiCam, Woodland, Coyote Brown, Ranger Green, Black), laser-cut MOLLE side panels, molded PVC or embroidered logo patches, custom carton packaging, and low MOQs starting at 50 units.'
              },
              {
                q: 'What quality certifications and water-resistance standards apply to your deployment duffels?',
                a: 'Our tactical duffle bags are built in ISO 9001-certified facilities using genuine Cordura nylon treated with Durable Water Repellent (DWR) exterior coatings and polyurethane interior barriers. Critical stress points feature reinforced Box-X bar-tacking and Mil-Spec bonded nylon threading tested to withstand drop, puncture, and abrasion resistance standards.'
              }
            ].map((faq, i) => (
              <div key={i} className="p-5 rounded-xl border border-white/10 bg-steel-dark/20 space-y-2">
                <h3 className="text-white-pure font-mono font-bold text-sm flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-amber-fire shrink-0" />
                  {faq.q}
                </h3>
                <p className="text-xs sm:text-sm text-steel-gray font-light leading-relaxed pl-6">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Cross-Category Gear Hub */}
        <RelatedGearHub currentPath="/tactical-duffle-bag" category="bags" />

        {/* CTA Section */}
        <section className="relative p-8 sm:p-12 rounded-2xl border border-amber-fire/30 bg-gradient-to-r from-steel-dark/90 via-forge-black to-steel-dark/90 text-center space-y-6 overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-4 relative z-10">
            <h2 className="text-2xl sm:text-3xl font-bold font-mono text-white-pure uppercase">
              Equip Your Agency With Mission Deployment Duffels
            </h2>
            <p className="text-sm text-steel-gray font-light leading-relaxed">
              MHA Industry manufactures heavy-duty tactical duffle bags, loadout luggage, and customized gear transit solutions for tactical units, defense contractors, and global distributors.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <button
                onClick={() => setShowModal(true)}
                className="bg-amber-fire hover:bg-amber-dim text-forge-black font-bold px-8 py-3.5 text-sm uppercase tracking-wider transition-all shadow-[0_0_25px_rgba(255,115,0,0.4)] font-mono cursor-pointer"
              >
                Inquire For Bulk Production
              </button>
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

      {/* Lead Capture Modal */}
      {showModal && (
        <LeadCaptureModal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          onSubmit={handleModalSubmit}
          productContext={{
            id: 'tactical-duffle-bag',
            name: 'Tactical Duffle Bag Manufacturing & OEM Supply'
          }}
        />
      )}
    </div>
  );
};
