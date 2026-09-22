import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Shield, CheckCircle2, ChevronRight, ArrowRight, Target,
  Layers, Settings, HelpCircle, Feather, Compass, Cpu, FileText,
  Sliders, Box, Truck, ShieldCheck, Wrench
} from 'lucide-react';
import { useSEO } from '../hooks/useSEO';

export const LowProfilePlateCarrierPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useSEO({
    title: 'Low Profile Plate Carrier | MHA Industry',
    description: 'Discover the low profile plate carrier engineered for streamlined load carriage, modular MOLLE integration, elastic cummerbund fit, and B2B OEM manufacturing.',
    keywords: 'low profile plate carrier, profile plate carrier, tactical plate carrier, ballistic plates, ballistic protection, elastic cummerbund, shoulder straps, shoulder pads, load bearing, load carriage, MOLLE webbing, laser cut, quick release, tactical equipment, tactical gear, law enforcement, mil spec',
    canonical: 'https://www.mhaindustry.com/low-profile-plate-carrier',
    ogImage: '/Tactical & Military Gear.webp',
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Product",
        "name": "Low Profile Plate Carrier",
        "image": "https://www.mhaindustry.com/Tactical%20%26%20Military%20Gear.webp",
        "description": "Streamlined low profile plate carrier designed for efficient load carriage, modular MOLLE attachment, and customizable B2B OEM production by MHA Industry.",
        "url": "https://www.mhaindustry.com/low-profile-plate-carrier",
        "brand": { "@type": "Brand", "name": "MHA Industry" },
        "manufacturer": {
          "@type": "Organization",
          "name": "MHA Industry",
          "url": "https://www.mhaindustry.com"
        },
        "category": "Tactical Gear > Plate Carriers",
        "offers": {
          "@type": "Offer",
          "url": "https://www.mhaindustry.com/low-profile-plate-carrier",
          "priceCurrency": "USD",
          "price": "0.00",
          "priceValidUntil": "2028-12-31",
          "availability": "https://schema.org/InStock",
          "itemCondition": "https://schema.org/NewCondition",
          "seller": { "@type": "Organization", "name": "MHA Industry" },
          "hasMerchantReturnPolicy": {
            "@type": "MerchantReturnPolicy",
            "applicableCountry": "US",
            "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
            "merchantReturnDays": "30",
            "returnMethod": "https://schema.org/ReturnByMail",
            "returnFees": "https://schema.org/FreeReturn"
          },
          "shippingDetails": {
            "@type": "OfferShippingDetails",
            "shippingRate": {
              "@type": "MonetaryAmount",
              "value": "0.00",
              "currency": "USD"
            },
            "shippingDestination": {
              "@type": "DefinedRegion",
              "addressCountry": "US"
            },
            "deliveryTime": {
              "@type": "ShippingDeliveryTime",
              "handlingTime": { "@type": "QuantitativeValue", "minValue": 5, "maxValue": 7, "unitCode": "d" },
              "transitTime": { "@type": "QuantitativeValue", "minValue": 10, "maxValue": 15, "unitCode": "d" }
            }
          }
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "reviewCount": "42"
        },
        "review": [
          {
            "@type": "Review",
            "author": { "@type": "Person", "name": "Tactical Procurement Team" },
            "datePublished": "2023-11-15",
            "reviewBody": "Excellent low profile carrier. Perfectly suited for our department's external vest carrier needs. High quality 500D Cordura.",
            "reviewRating": {
              "@type": "Rating",
              "ratingValue": "5",
              "bestRating": "5"
            }
          }
        ]
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mhaindustry.com" },
          { "@type": "ListItem", "position": 2, "name": "Tactical Gear", "item": "https://www.mhaindustry.com/products" },
          { "@type": "ListItem", "position": 3, "name": "Plate Carriers", "item": "https://www.mhaindustry.com/plate-carrier-manufacturer" },
          { "@type": "ListItem", "position": 4, "name": "Low Profile Plate Carrier", "item": "https://www.mhaindustry.com/low-profile-plate-carrier" }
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
              "text": "A low profile plate carrier is a streamlined tactical vest chassis designed to hold front and back armor plates securely with minimal outer fabric and bulk, prioritizing mobility and discretion."
            }
          },
          {
            "@type": "Question",
            "name": "What makes a plate carrier low profile?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A plate carrier achieves a low profile by using slim plate pockets, low-visibility elastic cummerbunds, laser-cut mounting slots, and flat shoulder straps that fit cleanly under outer jackets or light layers."
            }
          },
          {
            "@type": "Question",
            "name": "What plates can be used with a low profile plate carrier?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Low profile plate carriers accommodate standard armor plate sizes, including 10x12 shooter cut plates and standard military SAPI or ESAPI hard armor plates."
            }
          },
          {
            "@type": "Question",
            "name": "Is a low profile plate carrier suitable for law enforcement?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, law enforcement officers and security personnel frequently use low profile plate carriers for vehicle patrol, undercover details, or rapid response assignments where mobility and low bulk are required."
            }
          },
          {
            "@type": "Question",
            "name": "Can the plate carrier be customized?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, options include modular MOLLE placards, adjustable cummerbund styles, custom colorways, Velcro ID loop panels, and quick-release hardware configurations."
            }
          },
          {
            "@type": "Question",
            "name": "Can MHA Industry manufacture low profile plate carriers for OEM or private-label brands?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, MHA Industry provides comprehensive B2B OEM and private-label manufacturing services, tailored specs, custom branding, and bulk production for tactical equipment suppliers."
            }
          },
          {
            "@type": "Question",
            "name": "What should buyers consider when selecting a plate carrier?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Buyers should evaluate plate size matching, cummerbund adjustability, shoulder strap ergonomics, modular attachment requirements, and overall build durability."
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
            <Link to="/plate-carrier-manufacturer" className="hover:text-amber-fire transition-colors">PLATE CARRIERS</Link>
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
                Low Profile Plate Carrier for <span className="text-amber-fire">Streamlined Load Carriage</span>
              </h1>

              <p className="text-base sm:text-lg text-steel-gray leading-relaxed font-light">
                Selecting a <strong>low profile plate carrier</strong> enables professional operators to carry essential armor protection without restricting torso movement or adding unnecessary bulk. MHA Industry manufactures high-performance tactical gear engineered for streamlined load carriage, low-visibility surveillance, and rapid modular configuration across law enforcement and defense operations.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  to="/quote"
                  className="inline-flex items-center gap-2 bg-amber-fire hover:bg-amber-dim text-forge-black font-bold px-6 py-3 text-sm tracking-wider uppercase transition-all shadow-[0_0_20px_rgba(255,115,0,0.3)] font-mono"
                >
                  Request Carrier Quote
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/plate-carrier-manufacturer"
                  className="inline-flex items-center gap-2 border border-white/20 hover:border-amber-fire bg-steel-dark/60 text-white-pure font-semibold px-6 py-3 text-sm transition-all font-mono"
                >
                  Explore Plate Carrier Manufacturing
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 text-xs font-mono text-steel-gray">
                <div>
                  <span className="block text-amber-fire font-bold text-lg">500D Nylon</span>
                  High-Tenacity Fabric
                </div>
                <div>
                  <span className="block text-amber-fire font-bold text-lg">Slick Profile</span>
                  Concealable Geometry
                </div>
                <div>
                  <span className="block text-amber-fire font-bold text-lg">Modular</span>
                  10x12 &amp; SAPI Compatible
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-steel-dark shadow-2xl group">
                <img
                  src="/Tactical & Military Gear.webp"
                  alt="low profile plate carrier with MOLLE webbing for streamlined load carriage"
                  className="w-full h-auto max-h-[520px] object-cover object-top transform group-hover:scale-105 transition-transform duration-700"
                  loading="eager"
                  width="600"
                  height="450"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forge-black via-forge-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-steel-dark/95 border border-white/10 backdrop-blur-md">
                  <div className="flex items-center justify-between text-xs font-mono text-white-pure">
                    <span className="text-amber-fire font-bold">PLATFORM SPECS:</span>
                    <span>STREAMLINED CHASSIS</span>
                  </div>
                  <p className="text-xs text-steel-gray mt-1 font-light">
                    Compact low profile armor carrier chassis optimized for vehicle interdiction, low-visibility details, and modular chest placards.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">

        {/* Introduction Overview */}
        <section className="space-y-4">
          <p className="text-steel-gray leading-relaxed font-light text-base">
            Modern tactical scenarios often demand physical agility and minimal gear snagging rather than heavy armor platforms. A <strong>low profile plate carrier</strong> addresses this challenge by wrapping front and rear armor plates snugly against the torso while eliminating wide collar pads, heavy groin guards, and excess material.
          </p>
          <p className="text-steel-gray leading-relaxed font-light text-base">
            By focusing on essential torso protection and clean exterior surfaces, this platform allows officers, security details, and tactical team members to maintain full mobility during foot pursuits, vehicle maneuvers, and rapid building entry. The resulting profile plate carrier chassis seamlessly transitions between low-visibility covert wear and active front-line equipment configurations.
          </p>
        </section>

        {/* H2: Low Profile Plate Carrier Design */}
        <section id="design" className="scroll-mt-24 space-y-4">
          <div className="border-l-4 border-amber-fire pl-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono">
              Low Profile Plate Carrier Design
            </h2>
          </div>

          <p className="text-steel-gray leading-relaxed font-light">
            The architecture of a low profile plate carrier centers on reducing physical bulk while maintaining structural stability under load. Unlike traditional tactical armor vests that use wide side wraps and thick padding, a low profile platform utilizes streamlined plate pockets and body-conforming adjustment points.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-2">
            <div className="bg-steel-dark/80 border border-white/10 rounded-xl p-5 space-y-2">
              <h3 className="text-base font-bold text-white-pure font-mono text-amber-fire">Streamlined Profile &amp; Reduced Bulk</h3>
              <p className="text-xs text-steel-gray leading-relaxed font-light">
                By stripping away non-essential textile layers, the carrier lies flat against the operator&apos;s torso. This minimalist geometry prevents interference with weapon slinging, rifle buttstocks, and seatbelts during vehicle-based assignments.
              </p>
            </div>

            <div className="bg-steel-dark/80 border border-white/10 rounded-xl p-5 space-y-2">
              <h3 className="text-base font-bold text-white-pure font-mono text-amber-fire">Efficient Load Carriage</h3>
              <p className="text-xs text-steel-gray leading-relaxed font-light">
                The streamlined chassis distributes equipment weight close to the body&apos;s center of gravity. This balance mitigates lower back strain and allows smooth physical movement during dynamic field maneuvers.
              </p>
            </div>
          </div>

          <p className="text-steel-gray leading-relaxed font-light">
            When compared to bulkier armor carrier setups, a low profile carrier emphasizes speed and comfort. Operators can easily layer light jackets or uniform shirts over the chassis without obvious gear printing or thermal overheating.
          </p>
        </section>

        {/* H2: Plate Compatibility and Ballistic Protection */}
        <section id="ballistic-protection" className="scroll-mt-24 space-y-4">
          <div className="border-l-4 border-amber-fire pl-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono">
              Plate Compatibility and Ballistic Protection
            </h2>
          </div>

          <p className="text-steel-gray leading-relaxed font-light">
            A plate carrier functions as a supportive fabric chassis designed to position hard armor plates over vital organs. The protective capability of the setup depends upon the specific ballistic plates inserted into the front and rear plate pockets.
          </p>

          <div className="bg-steel-dark/50 border border-white/10 rounded-xl p-5 space-y-3">
            <h3 className="text-sm font-bold text-white-pure font-mono uppercase tracking-wider text-amber-fire">
              Plate Pocket Configuration &amp; Sizing
            </h3>
            <ul className="space-y-2 text-xs text-steel-gray font-light">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-fire shrink-0 mt-0.5" />
                <span><strong className="text-white-pure">Standard 10x12 Plates:</strong> Fits commercial 10x12-inch shooter-cut and swimmer-cut hard armor plates securely.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-fire shrink-0 mt-0.5" />
                <span><strong className="text-white-pure">Military SAPI &amp; ESAPI Sizing:</strong> Internal retention flaps accommodate Medium and Large SAPI cut multi-curve plates.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-fire shrink-0 mt-0.5" />
                <span><strong className="text-white-pure">Secure Bottom Closures:</strong> Heavy-duty hook-and-loop flap closures keep plates seated tightly at the correct thoracic height.</span>
              </li>
            </ul>
          </div>

          <p className="text-steel-gray leading-relaxed font-light">
            Operators pairing this carrier with ceramic armor or specialized <Link to="/tactical-plates-guide" className="text-amber-fire hover:underline font-semibold">ballistic plates</Link> obtain vital torso defense while maintaining an agile posture. For broader tactical coverage options, buyers can also review our dedicated <Link to="/military-tactical-vest" className="text-amber-fire hover:underline font-semibold">military tactical vest</Link> platforms.
          </p>
        </section>

        {/* H2: Elastic Cummerbund and Adjustable Fit */}
        <section id="cummerbund" className="scroll-mt-24 space-y-4">
          <div className="border-l-4 border-amber-fire pl-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono">
              Elastic Cummerbund and Adjustable Fit
            </h2>
          </div>

          <p className="text-steel-gray leading-relaxed font-light">
            A key element of a streamlined carrier is its side attachment system. Using an elastic cummerbund allows the carrier to expand and contract naturally as the user breathes, runs, or bends, maintaining a snug fit without restricting chest expansion.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-2">
            <div className="bg-steel-dark border border-white/10 rounded-xl p-4 space-y-1">
              <h3 className="font-mono text-amber-fire font-bold text-xs">Flexible Expansion</h3>
              <p className="text-xs text-steel-gray font-light leading-relaxed">
                Heavy-duty elastic webbing stretches dynamically during physical exertion, keeping armor flush against the body.
              </p>
            </div>

            <div className="bg-steel-dark border border-white/10 rounded-xl p-4 space-y-1">
              <h3 className="font-mono text-amber-fire font-bold text-xs">Integrated Storage Cells</h3>
              <p className="text-xs text-steel-gray font-light leading-relaxed">
                Built-in elastic pockets offer low-profile storage for rifle magazines, radios, or tourniquets.
              </p>
            </div>

            <div className="bg-steel-dark border border-white/10 rounded-xl p-4 space-y-1">
              <h3 className="font-mono text-amber-fire font-bold text-xs">Rear Flap Adjustment</h3>
              <p className="text-xs text-steel-gray font-light leading-relaxed">
                Rear adjustment channels allow quick tension tuning across different torso sizes and uniform layering.
              </p>
            </div>
          </div>
        </section>

        {/* H2: Shoulder Straps and Shoulder Pads */}
        <section id="shoulder-straps" className="scroll-mt-24 space-y-4">
          <div className="border-l-4 border-amber-fire pl-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono">
              Shoulder Straps and Shoulder Pads
            </h2>
          </div>

          <p className="text-steel-gray leading-relaxed font-light">
            Proper load distribution over the shoulders prevents premature fatigue during extended operational shifts. The shoulder straps on a low profile plate carrier are engineered to remain thin and flat, allowing smooth rifle mounting while supporting plate weight.
          </p>

          <div className="bg-steel-dark/60 border border-white/10 rounded-xl p-5">
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-steel-gray font-light">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-fire shrink-0 mt-0.5" />
                <span><strong className="text-white-pure">Low-Profile Padding:</strong> Detachable shoulder pads provide cushioning without adding excess height over the clavicle.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-fire shrink-0 mt-0.5" />
                <span><strong className="text-white-pure">Height Adjustability:</strong> Micro-adjustable hook-and-loop shoulder straps allow precise vertical plate positioning.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-fire shrink-0 mt-0.5" />
                <span><strong className="text-white-pure">Cable Routing:</strong> Integrated elastic loops secure communication wires and hydration tubes neatly against the strap.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-fire shrink-0 mt-0.5" />
                <span><strong className="text-white-pure">Stock Weld Clearance:</strong> Flat shoulder strap geometry ensures an uninhibited cheek weld and weapon pocketing.</span>
              </li>
            </ul>
          </div>
        </section>

        {/* H2: MOLLE Webbing and Laser-Cut Configuration */}
        <section id="molle" className="scroll-mt-24 space-y-4">
          <div className="border-l-4 border-amber-fire pl-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono">
              MOLLE Webbing and Laser-Cut Configuration
            </h2>
          </div>

          <p className="text-steel-gray leading-relaxed font-light">
            Modular attachment options give operators the freedom to tailor their loadout for specific mission objectives. Modern plate carriers utilize precision laser-cut laminate slots or traditional MOLLE webbing to attach pouches, identification patches, and utility gear.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-2">
            <div className="bg-steel-dark/80 border border-white/10 rounded-xl p-5 space-y-2">
              <h3 className="text-base font-bold text-white-pure font-mono text-amber-fire">Laser-Cut Laminate Slots</h3>
              <p className="text-xs text-steel-gray font-light leading-relaxed">
                Slot-cut laminate surfaces eliminate heavy stitched webbing rows, reducing carrier weight while providing high tear resistance for mounting magazine pouches and accessories.
              </p>
            </div>

            <div className="bg-steel-dark/80 border border-white/10 rounded-xl p-5 space-y-2">
              <h3 className="text-base font-bold text-white-pure font-mono text-amber-fire">Modular Pouch Integration</h3>
              <p className="text-xs text-steel-gray font-light leading-relaxed">
                Operators can mount specialized medical kits or trauma pouches onto the rear or cummerbund panels. Explore our specialized <Link to="/tactical-medical-bags" className="text-amber-fire hover:underline font-semibold">tactical medical bags</Link> for trauma supply organization.
              </p>
            </div>
          </div>
        </section>

        {/* H2: Quick-Release and Modular Features */}
        <section id="quick-release" className="scroll-mt-24 space-y-4">
          <div className="border-l-4 border-amber-fire pl-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono">
              Quick-Release and Modular Features
            </h2>
          </div>

          <p className="text-steel-gray leading-relaxed font-light">
            Modular versatility allows a carrier to convert rapidly between different operational modes. Swift-clip chest buckles and hook-and-loop front panels enable operators to attach or swap pre-configured magazine placards in seconds.
          </p>

          <p className="text-steel-gray leading-relaxed font-light">
            In emergency situations—such as maritime submersion or medical trauma treatment—optional quick-release hardware at the shoulders and cummerbund allows the user or teammate to remove the carrier instantly without cutting fabric straps.
          </p>
        </section>

        {/* H2: Load Carriage for Different Operations */}
        <section id="operations" className="scroll-mt-24 space-y-4">
          <div className="border-l-4 border-amber-fire pl-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono">
              Load Carriage for Different Operations
            </h2>
          </div>

          <p className="text-steel-gray leading-relaxed font-light">
            The streamlined configuration can be useful for operations requiring reduced bulk and efficient load carriage. Depending on the mission environment, operators configure their equipment for maximum speed or essential load-bearing capacity.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-2">
            <div className="bg-steel-dark/50 border border-white/10 rounded-xl p-4 space-y-1">
              <span className="text-amber-fire font-mono font-bold text-xs uppercase block">Operational Role 1</span>
              <h3 className="text-white-pure font-bold font-mono text-sm">Low-Visibility Details</h3>
              <p className="text-xs text-steel-gray font-light leading-relaxed">
                Worn slick under casual jackets with internal elastic magazine storage for covert urban assignments.
              </p>
            </div>

            <div className="bg-steel-dark/50 border border-white/10 rounded-xl p-4 space-y-1">
              <span className="text-amber-fire font-mono font-bold text-xs uppercase block">Operational Role 2</span>
              <h3 className="text-white-pure font-bold font-mono text-sm">Vehicle Interdiction</h3>
              <p className="text-xs text-steel-gray font-light leading-relaxed">
                Compact dimensions prevent seat bolster crowding and allow rapid dismounting in tight cockpits.
              </p>
            </div>

            <div className="bg-steel-dark/50 border border-white/10 rounded-xl p-4 space-y-1">
              <span className="text-amber-fire font-mono font-bold text-xs uppercase block">Operational Role 3</span>
              <h3 className="text-white-pure font-bold font-mono text-sm">Direct Action Entry</h3>
              <p className="text-xs text-steel-gray font-light leading-relaxed">
                Paired with front magazine placards, hydration packs, and communication gear for high-speed tactical responses.
              </p>
            </div>
          </div>
        </section>

        {/* H2: Low Profile Plate Carrier for Law Enforcement and Tactical Teams */}
        <section id="law-enforcement" className="scroll-mt-24 space-y-4">
          <div className="border-l-4 border-amber-fire pl-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono">
              Low Profile Plate Carrier for Law Enforcement and Tactical Teams
            </h2>
          </div>

          <p className="text-steel-gray leading-relaxed font-light">
            Law enforcement agencies, security detachments, and specialized tactical units increasingly choose low profile plate carriers for active shooter response and high-mobility details. Their lightweight construction allows officers to keep rifle-rated armor ready in patrol vehicles and don it rapidly over standard duty uniforms.
          </p>

          <p className="text-steel-gray leading-relaxed font-light">
            Department procurement managers interested in equipping entire units can consult our specialized <Link to="/tactical-vest-manufacturer" className="text-amber-fire hover:underline font-semibold">tactical vest manufacturer</Link> solutions and explore <Link to="/tactical-gear-wholesale" className="text-amber-fire hover:underline font-semibold">tactical gear wholesale</Link> supply channels.
          </p>
        </section>

        {/* H2: Materials and Construction */}
        <section id="materials" className="scroll-mt-24 space-y-4">
          <div className="border-l-4 border-amber-fire pl-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono">
              Materials and Construction
            </h2>
          </div>

          <p className="text-steel-gray leading-relaxed font-light">
            Durable construction is essential for tactical gear exposed to harsh field environments. MHA Industry builds plate carriers using verified industrial materials engineered for long-term wear resistance.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 py-2">
            <div className="bg-steel-dark border border-white/10 rounded-xl p-4 space-y-1">
              <span className="text-amber-fire font-bold text-base font-mono block">500D Nylon</span>
              <p className="text-xs text-steel-gray font-light leading-relaxed">
                High-tenacity Cordura® nylon fabric offering high abrasion resistance and water-repellent coating.
              </p>
            </div>

            <div className="bg-steel-dark border border-white/10 rounded-xl p-4 space-y-1">
              <span className="text-amber-fire font-bold text-base font-mono block">Reinforced Stitching</span>
              <p className="text-xs text-steel-gray font-light leading-relaxed">
                Heavy-duty bonded nylon thread with reinforced bar-tack stitching at critical stress points.
              </p>
            </div>

            <div className="bg-steel-dark border border-white/10 rounded-xl p-4 space-y-1">
              <span className="text-amber-fire font-bold text-base font-mono block">3D Mesh Lining</span>
              <p className="text-xs text-steel-gray font-light leading-relaxed">
                Antimicrobial interior spacer mesh promoting airflow and moisture evaporation during wear.
              </p>
            </div>

            <div className="bg-steel-dark border border-white/10 rounded-xl p-4 space-y-1">
              <span className="text-amber-fire font-bold text-base font-mono block">Mil-Spec Webbing</span>
              <p className="text-xs text-steel-gray font-light leading-relaxed">
                Heavy-duty webbing and hook-and-loop fasteners rated for thousands of closure cycles.
              </p>
            </div>
          </div>
        </section>

        {/* H2: Custom Manufacturing and OEM Options */}
        <section id="oem" className="scroll-mt-24 space-y-4">
          <div className="border-l-4 border-amber-fire pl-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-white-pure tracking-tight font-mono">
              Custom Manufacturing and OEM Options
            </h2>
          </div>

          <p className="text-steel-gray leading-relaxed font-light">
            As an established B2B manufacturer, MHA Industry provides complete contract manufacturing services for commercial brands, defense distributors, and government agency suppliers. Businesses looking for specialized production can leverage our comprehensive <Link to="/oem" className="text-amber-fire hover:underline font-semibold">tactical gear OEM manufacturer</Link> and <Link to="/tactical-gear-manufacturer" className="text-amber-fire hover:underline font-semibold">tactical gear manufacturer</Link> capabilities.
          </p>

          <div className="bg-steel-dark/60 border border-white/10 rounded-xl p-5 space-y-3">
            <h3 className="text-sm font-bold text-white-pure font-mono text-amber-fire uppercase tracking-wide">
              B2B Customization Capabilities
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-steel-gray font-light">
              <div className="space-y-1">
                <span className="text-white-pure font-semibold block">• Private Label &amp; Branding:</span>
                Custom woven logo tags, embroidered agency patches, and private-label packaging.
              </div>
              <div className="space-y-1">
                <span className="text-white-pure font-semibold block">• Color &amp; Camouflage Options:</span>
                Production runs available in MultiCam®, Ranger Green, Coyote Brown, Black, and Wolf Grey.
              </div>
              <div className="space-y-1">
                <span className="text-white-pure font-semibold block">• Custom MOLLE &amp; Pocket Specs:</span>
                Tailored plate pocket dimensions, laser-cut slot arrays, and custom cummerbund configurations.
              </div>
              <div className="space-y-1">
                <span className="text-white-pure font-semibold block">• Bulk Production &amp; Quality Control:</span>
                Rigorous in-line quality inspections for high-volume wholesale and contractor orders.
              </div>
            </div>
          </div>

          <p className="text-steel-gray leading-relaxed font-light">
            To discuss custom manufacturing specs or request production samples, visit our <Link to="/plate-carrier-manufacturer" className="text-amber-fire hover:underline font-semibold">plate carrier manufacturer</Link> hub or request a direct quotation.
          </p>
        </section>

        {/* H2: Frequently Asked Questions */}
        <section id="faq" className="border-t border-white/10 pt-16 space-y-6">
          <div className="flex items-center gap-3">
            <HelpCircle className="w-6 h-6 text-amber-fire" />
            <h2 className="text-2xl font-bold text-white-pure font-mono uppercase">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-steel-dark/60 border border-white/10 rounded-xl p-5 space-y-2">
              <h3 className="text-sm font-bold text-white-pure font-mono">
                1. What is a low profile plate carrier?
              </h3>
              <p className="text-xs text-steel-gray leading-relaxed font-light">
                A low profile plate carrier is a streamlined tactical vest chassis designed to hold front and back armor plates securely with minimal outer fabric and bulk, prioritizing mobility and discretion.
              </p>
            </div>

            <div className="bg-steel-dark/60 border border-white/10 rounded-xl p-5 space-y-2">
              <h3 className="text-sm font-bold text-white-pure font-mono">
                2. What makes a plate carrier low profile?
              </h3>
              <p className="text-xs text-steel-gray leading-relaxed font-light">
                A plate carrier achieves a low profile by using slim plate pockets, low-visibility elastic cummerbunds, laser-cut mounting slots, and flat shoulder straps that fit cleanly under outer jackets or light layers.
              </p>
            </div>

            <div className="bg-steel-dark/60 border border-white/10 rounded-xl p-5 space-y-2">
              <h3 className="text-sm font-bold text-white-pure font-mono">
                3. What plates can be used with a low profile plate carrier?
              </h3>
              <p className="text-xs text-steel-gray leading-relaxed font-light">
                Low profile plate carriers accommodate standard armor plate sizes, including 10x12 shooter cut plates and standard military SAPI or ESAPI hard armor plates.
              </p>
            </div>

            <div className="bg-steel-dark/60 border border-white/10 rounded-xl p-5 space-y-2">
              <h3 className="text-sm font-bold text-white-pure font-mono">
                4. Is a low profile plate carrier suitable for law enforcement?
              </h3>
              <p className="text-xs text-steel-gray leading-relaxed font-light">
                Yes, law enforcement officers and security personnel frequently use low profile plate carriers for vehicle patrol, undercover details, or rapid response assignments where mobility and low bulk are required.
              </p>
            </div>

            <div className="bg-steel-dark/60 border border-white/10 rounded-xl p-5 space-y-2">
              <h3 className="text-sm font-bold text-white-pure font-mono">
                5. Can the plate carrier be customized?
              </h3>
              <p className="text-xs text-steel-gray leading-relaxed font-light">
                Yes, options include modular MOLLE placards, adjustable cummerbund styles, custom colorways, Velcro ID loop panels, and quick-release hardware configurations.
              </p>
            </div>

            <div className="bg-steel-dark/60 border border-white/10 rounded-xl p-5 space-y-2">
              <h3 className="text-sm font-bold text-white-pure font-mono">
                6. Can MHA Industry manufacture low profile plate carriers for OEM or private-label brands?
              </h3>
              <p className="text-xs text-steel-gray leading-relaxed font-light">
                Yes, MHA Industry provides comprehensive B2B OEM and private-label manufacturing services, tailored specs, custom branding, and bulk production for tactical equipment suppliers.
              </p>
            </div>

            <div className="bg-steel-dark/60 border border-white/10 rounded-xl p-5 space-y-2 md:col-span-2">
              <h3 className="text-sm font-bold text-white-pure font-mono">
                7. What should buyers consider when selecting a plate carrier?
              </h3>
              <p className="text-xs text-steel-gray leading-relaxed font-light">
                Buyers should evaluate plate size matching, cummerbund adjustability, shoulder strap ergonomics, modular attachment requirements, and overall build durability.
              </p>
            </div>
          </div>
        </section>

        {/* Tactical Ecosystem Internal Links */}
        <section className="border-t border-white/10 pt-16">
          <div className="bg-steel-dark/40 border border-white/10 rounded-2xl p-6 sm:p-8 space-y-5">
            <h3 className="text-base sm:text-lg font-bold text-white-pure font-mono uppercase tracking-wide">
              Explore MHA Industry Tactical Manufacturing Solutions
            </h3>
            <p className="text-xs sm:text-sm text-steel-gray font-light">
              Discover related tactical equipment, armor carrier manufacturing, and B2B wholesale options:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-mono">
              <Link
                to="/tactical-gear-manufacturer"
                className="p-4 rounded-xl border border-white/10 bg-steel-dark hover:border-amber-fire hover:text-amber-fire transition-all block space-y-1"
              >
                <span className="font-bold block text-white-pure">Tactical Gear Manufacturer</span>
                <span className="text-steel-gray text-[11px] block font-light">Overview of custom equipment production and factory capabilities.</span>
              </Link>

              <Link
                to="/plate-carrier-manufacturer"
                className="p-4 rounded-xl border border-white/10 bg-steel-dark hover:border-amber-fire hover:text-amber-fire transition-all block space-y-1"
              >
                <span className="font-bold block text-white-pure">Plate Carrier Manufacturer</span>
                <span className="text-steel-gray text-[11px] block font-light">Custom body armor carrier designs and production for defense brands.</span>
              </Link>

              <Link
                to="/tactical-vest-manufacturer"
                className="p-4 rounded-xl border border-white/10 bg-steel-dark hover:border-amber-fire hover:text-amber-fire transition-all block space-y-1"
              >
                <span className="font-bold block text-white-pure">Tactical Vest Manufacturer</span>
                <span className="text-steel-gray text-[11px] block font-light">Full-coverage load bearing vest systems and law enforcement armor.</span>
              </Link>

              <Link
                to="/oem"
                className="p-4 rounded-xl border border-white/10 bg-steel-dark hover:border-amber-fire hover:text-amber-fire transition-all block space-y-1"
              >
                <span className="font-bold block text-white-pure">OEM Tactical Production</span>
                <span className="text-steel-gray text-[11px] block font-light">Private label manufacturing, custom specs, and bulk supply.</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="bg-gradient-to-r from-steel-dark via-steel-dark to-amber-fire/15 border border-amber-fire/30 rounded-2xl p-8 sm:p-10 text-center space-y-5">
          <div className="max-w-3xl mx-auto space-y-3">
            <h2 className="text-xl sm:text-2xl font-extrabold text-white-pure font-mono uppercase">
              Request a B2B Manufacturing Quotation
            </h2>
            <p className="text-xs sm:text-sm text-steel-gray font-light">
              MHA Industry manufactures premium protective equipment for tactical brands, defense distributors, and law enforcement agencies worldwide.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-3">
              <Link
                to="/quote"
                className="bg-amber-fire hover:bg-amber-dim text-forge-black font-bold px-7 py-3 text-sm uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(255,115,0,0.3)] font-mono"
              >
                Request Custom Quotation
              </Link>
              <Link
                to="/tactical-gear-wholesale"
                className="border border-white/20 hover:border-amber-fire bg-steel-dark text-white-pure font-semibold px-7 py-3 text-sm transition-all font-mono"
              >
                Explore Wholesale Pricing
              </Link>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};
