import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Shield, ArrowRight, CheckCircle2, ChevronRight, Package, Truck, Clock, Layers
} from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { SlideIn } from '../components/ui';
import { CategoryEnquireModal } from '../components/modals';

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  tag: string;
  desc: string;
  img: string;
  material: string;
  moq: string;
  leadTime: string;
  features: string[];
}

export const PRODUCTS_LIST: ProductItem[] = [
  {
    id: "mha-phantom-plate-carrier",
    name: "MHA Phantom Plate Carrier",
    category: "TACTICAL CARRIERS",
    tag: "OEM FLAGSHIP",
    desc: "Advanced, low-profile armor carrier from a direct tactical vest manufacturer. Features heavy-duty load-bearing MOLLE webbing, quick-release buckles, and 3D mesh padding engineered for tactical equipment suppliers.",
    img: "/n15.webp",
    material: "1000D CORDURA NYLON",
    moq: "50 PCS",
    leadTime: "14-21 DAYS",
    features: [
      "MIL-SPEC 1000D Cordura Construction",
      "Laser-Cut & Heavy Duty MOLLE Webbing",
      "Quick-Release Emergency Egress System",
      "Breathable 3D Padded Mesh Lining"
    ]
  },
  {
    id: "mha-phantom-elite-plate-carrier",
    name: "MHA PHANTOM™ Elite Plate Carrier",
    category: "BALLISTIC CARRIERS",
    tag: "ELITE SERIES",
    desc: "Sleek, low-profile ballistic carrier crafted by a certified tactical vest manufacturer and custom tactical gear manufacturer for military and police gear buyers.",
    img: "/pp-12-.webp",
    material: "KINETIC POLYMER / 1000D CORDURA",
    moq: "50 PCS",
    leadTime: "14-21 DAYS",
    features: [
      "Low-Profile Ballistic Plate Pockets",
      "Adjustable Cummerbund with Side Plate Pockets",
      "Water-Repellent & Abrasion-Resistant Coating",
      "Reinforced Drag Handle (150kg rated)"
    ]
  },
  {
    id: "mha-predator-combat-carrier-system",
    name: "MHA PREDATOR™ Combat Carrier System",
    category: "COMBAT SYSTEMS",
    tag: "TACTICAL HEAVY DUTY",
    desc: "Heavy-duty tactical combat carrier system manufactured by a premier military gear manufacturer, offering modular MOLLE attachment options for law enforcement gear buyers.",
    img: "/pp-13-.webp",
    material: "1000D CORDURA NYLON",
    moq: "50 PCS",
    leadTime: "10 DAYS",
    features: [
      "Integrated Magazine & Utility Pouch Mounts",
      "Full Front & Rear Hook-and-Loop ID Panels",
      "Ergonomic Padded Shoulder Straps",
      "Heavy Load Weight-Distribution Matrix"
    ]
  },
  {
    id: "mha-sentinel-modular-plate-carrier",
    name: "MHA SENTINEL™ Modular Plate Carrier",
    category: "MODULAR CARRIERS",
    tag: "SYSTEM SPEC",
    desc: "Premium modular plate carrier system designed by an experienced tactical equipment supplier for global tactical gear wholesale and private label tactical gear brands.",
    img: "/pp-14-.webp",
    material: "TCCC GRADE / 500D CORDURA",
    moq: "50 PCS",
    leadTime: "12 DAYS",
    features: [
      "Modular Front Placard Attachment System",
      "Compatible with ESAPI Hard Armor Plates",
      "Reinforced Stitching at Stress Points",
      "Custom Brand Patch Placement Ready"
    ]
  },
  {
    id: "mha-fusion-woodland-digital-combat-carrier",
    name: "MHA FUSION™ Woodland Digital Combat Carrier",
    category: "CAMO CARRIERS",
    tag: "DIGITAL WOODLAND",
    desc: "Heavy-duty combat vest in digital green camo with integrated mag pouches and quick-release modular attachment options.",
    img: "/pp-17.webp",
    material: "1000D DIGITAL CAMO NYLON",
    moq: "50 PCS",
    leadTime: "15 DAYS",
    features: [
      "High-Density Digital Woodland Camo Fabric",
      "Integrated Triple Rifle Magazine Pouches",
      "Quick-Detach Side Buckles",
      "Modular Belt Attachment Loop Rails"
    ]
  },
  {
    id: "mha-first-responder-plate-carrier",
    name: "MHA FIRST RESPONDER Plate Carrier",
    category: "RESCUE CARRIERS",
    tag: "CIVIL & RESCUE",
    desc: "High-visibility tactical plate carrier designed for emergency rescue operations, civilian defense, or tactical medics.",
    img: "/pp-19.webp",
    material: "1000D BALLISTIC CORDURA",
    moq: "50 PCS",
    leadTime: "14 DAYS",
    features: [
      "High-Visibility Identification Strips",
      "Rapid Access Trauma Shear Pocket",
      "Lightweight Ergonomic Armor Carrier Core",
      "Dual Side Radio & Comms Wire Guides"
    ]
  },
  {
    id: "mha-mission-ready-plate-carrier",
    name: "MHA Mission Ready Plate Carrier",
    category: "TACTICAL CARRIERS",
    tag: "COYOTE BROWN",
    desc: "Professional plate carrier in tactical coyote brown featuring integrated magazine pockets and heavy-duty load webbing.",
    img: "/pp-21.webp",
    material: "1000D CORDURA NYLON",
    moq: "50 PCS",
    leadTime: "14 DAYS",
    features: [
      "Coyote Brown Tactical Colorway",
      "Integrated Elastic Magazine Compartments",
      "Adjustable Waist Cummerbund Rail",
      "Heavy Duty Drag Handle & ID Loop"
    ]
  },
  {
    id: "mha-modular-combat-plate-carrier",
    name: "MHA Modular Combat Plate Carrier",
    category: "LASER-CUT CARRIERS",
    tag: "BLACK EDITION",
    desc: "Sleek black combat plate carrier featuring advanced laser-cut MOLLE slots and quick-release tactical buckles.",
    img: "/pp-27.webp",
    material: "1000D BALLISTIC NYLON",
    moq: "50 PCS",
    leadTime: "14 DAYS",
    features: [
      "Precision Laser-Cut MOLLE Matrix",
      "Tactical Quick-Release Egress Handles",
      "Slim Profile High-Mobility Design",
      "Hydro-Pack Attachment Points"
    ]
  },
  {
    id: "mha-defender-x-tactical-vest",
    name: "MHA Defender-X Tactical Vest",
    category: "TACTICAL VESTS",
    tag: "HEAVY DUTY",
    desc: "Modular, high-durability tactical vest designed to distribute heavy combat loads and accommodate ballistic plates.",
    img: "/pp-10.jpeg",
    material: "1000D CORDURA NYLON",
    moq: "50 PCS",
    leadTime: "15 DAYS",
    features: [
      "Full Body Load Distribution Frame",
      "Reinforced Utility & Ammo Pouch Slots",
      "Adjustable Shoulder Padding Belts",
      "Heavy Tactical Duty Zipper & Buckles"
    ]
  },
  {
    id: "mha-tactical-duty-vest",
    name: "MHA Tactical Duty Vest",
    category: "UTILITY VESTS",
    tag: "DUTY MESH",
    desc: "High-strength mesh combat vest equipped with multiple utility pockets, ammunition slots, and adjustable shoulder straps.",
    img: "/pp-32-removebg-preview.webp",
    material: "REINFORCED BALLISTIC MESH",
    moq: "50 PCS",
    leadTime: "15 DAYS",
    features: [
      "Breathable High-Tenacity Mesh Base",
      "Multi-Pocket Utility & Mag Slots",
      "Pistol Holster Mounting Capability",
      "Adjustable Side Strap Tensioners"
    ]
  },
  {
    id: "mha-shield-concealable-armor-vest",
    name: "MHA SHIELD™ Concealable Armor Vest",
    category: "CONCEALABLE VESTS",
    tag: "EXECUTIVE PROTECTION",
    desc: "Ultra-lightweight concealable body armor vest carrier designed for executive protection, undercover law enforcement, and private security detail.",
    img: "/pp-8-removebg-preview.webp",
    material: "RIPSTOP NYLON / HYPALON",
    moq: "50 PCS",
    leadTime: "12 DAYS",
    features: [
      "Ultra-Thin Concealable Carrier Design",
      "Moisture-Wicking Antimicrobial Interior",
      "Flexible Elastic Side Adjusters",
      "Discreet Under-Shirt Profile"
    ]
  },
  {
    id: "mha-vanguard-tactical-chest-rig",
    name: "MHA Vanguard Tactical Chest Rig",
    category: "CHEST RIGS",
    tag: "LIGHTWEIGHT RIG",
    desc: "Lightweight, high-capacity chest rig system with H-harness configuration, integrated mag inserts, and rapid-detach utility buckles.",
    img: "/c-888.webp",
    material: "500D CORDURA LAMINATE",
    moq: "50 PCS",
    leadTime: "10 DAYS",
    features: [
      "Ergonomic H-Harness Shoulder Rig",
      "Triple Open-Top Rifle Mag Inserts",
      "Utility GP Storage Zipper Pouch",
      "Quick-Detach Swift-Clip Buckles"
    ]
  },
  {
    id: "mha-security-operations-vest",
    name: "MHA Security Operations Vest",
    category: "SECURITY GEAR",
    tag: "LAW ENFORCEMENT",
    desc: "Heavy-duty police & security utility vest featuring ID patch panels, radio holster, tactical belt loops, and high-tenacity reinforced stitching.",
    img: "/pp-7-removebg-preview.webp",
    material: "1000D REINFORCED NYLON",
    moq: "50 PCS",
    leadTime: "14 DAYS",
    features: [
      "Velcro Identification Patch Panels",
      "Integrated Universal Radio Holder",
      "Duty Belt Attachment Straps",
      "High-Reflective Safety Accents"
    ]
  }
];

export const ProductsPage = () => {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    // Scroll to hash element if anchor URL present
    if (window.location.hash) {
      const id = window.location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 150);
      }
    }
  }, []);

  useSEO({
    title: 'Tactical Gear Products & Plate Carriers Catalogue | MHA Industry',
    description: 'Explore MHA Industry full product line of OEM tactical plate carriers, combat vests, concealable armor vests, chest rigs, and military equipment. Built to MIL-SPEC standards for defense buyers, police, and global distributors.',
    keywords: 'tactical gear products, plate carriers, tactical vests, armor vest manufacturer, combat carrier system, tactical chest rig, concealable armor vest, OEM tactical gear catalogue, police vest manufacturer',
    canonical: 'https://mhaindustry.com/products',
    ogImage: '/hero-1.webp',
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "name": "MHA Industry Tactical Gear Product Line",
        "itemListElement": PRODUCTS_LIST.map((prod, index) => ({
          "@type": "ListItem",
          "position": index + 1,
          "name": prod.name,
          "description": prod.desc
        }))
      }
    ]
  });

  return (
    <div className="bg-forge-black min-h-screen pt-20 pb-20 relative overflow-hidden">
      {/* Background Grid Accent */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff05_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      {/* Header Banner */}
      <section className="relative overflow-hidden pt-16 pb-24 border-b border-white/5">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src="/hero-1.webp"
            alt="Tactical Products Background"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover max-sm:object-right opacity-[0.07] mix-blend-luminosity grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-forge-black via-transparent to-forge-black opacity-90" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <SlideIn from="left">
            <span className="font-mono text-[10px] tracking-[0.5em] text-amber-fire uppercase mb-6 block font-bold">
              MHA INDUSTRY · FACTORY DIRECT OEM CATALOGUE
            </span>
            <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-display leading-[0.9] uppercase tracking-tighter text-white-pure">
              TACTICAL GEAR &amp; <br />
              <span className="text-amber-fire drop-shadow-[0_0_25px_rgba(255,106,0,0.3)]">ARMOR CARRIERS.</span>
            </h1>
            <p className="mt-8 max-w-3xl font-sans text-steel-gray text-base md:text-lg font-light leading-relaxed">
              Explore our complete manufacturing lineup of high-performance plate carriers, tactical vests, combat rigs, and armor systems. Engineered to strict MIL-SPEC guidelines with direct OEM customization for defense contractors, security forces, and wholesale distributors worldwide.
            </p>
          </SlideIn>
        </div>
      </section>

      {/* Product Showcase Section (Alternating Left & Right Alignment) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 relative z-10 space-y-24 sm:space-y-32">
        {PRODUCTS_LIST.map((product, index) => {
          const isEven = index % 2 === 0;

          return (
            <div
              key={product.id}
              id={product.id}
              className="scroll-mt-28"
            >
              <SlideIn from={isEven ? "left" : "right"}>
                <div className="group relative p-6 sm:p-10 border border-white/10 bg-steel-dark/20 backdrop-blur-md hover:border-amber-fire/40 transition-all duration-500 overflow-hidden">
                  
                  {/* Corner Accent Markers */}
                  <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-amber-fire/40 group-hover:border-amber-fire transition-colors" />
                  <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-amber-fire/40 group-hover:border-amber-fire transition-colors" />
                  <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-amber-fire/40 group-hover:border-amber-fire transition-colors" />
                  <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-amber-fire/40 group-hover:border-amber-fire transition-colors" />

                  {/* Index Watermark */}
                  <div className="absolute top-4 right-6 font-display text-7xl text-white-pure/5 pointer-events-none select-none font-bold">
                    {index + 1 < 10 ? `0${index + 1}` : index + 1}
                  </div>

                  <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center ${isEven ? '' : 'lg:flex-row-reverse'}`}>

                    {/* Image Column */}
                    <div className={`lg:col-span-6 flex justify-center items-center ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                      <div className="relative w-full max-w-lg aspect-square p-6 sm:p-8 bg-forge-black/60 border border-white/5 flex items-center justify-center overflow-hidden group/img">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,106,0,0.15)_0%,transparent_70%)] opacity-50 group-hover/img:opacity-100 transition-opacity duration-700 pointer-events-none" />
                        <img
                          src={product.img}
                          alt={product.name}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-contain filter drop-shadow-[0_10px_25px_rgba(0,0,0,0.8)] group-hover/img:scale-105 transition-transform duration-700 ease-out"
                        />
                        <span className="absolute top-4 left-4 font-mono text-[9px] px-3 py-1 bg-amber-fire/20 border border-amber-fire/40 text-amber-fire uppercase tracking-widest font-bold">
                          {product.tag}
                        </span>
                      </div>
                    </div>

                    {/* Content Column */}
                    <div className={`lg:col-span-6 flex flex-col justify-center ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                      <div className="flex items-center gap-3 mb-4">
                        <span className="font-mono text-[10px] text-amber-fire uppercase tracking-[0.3em] font-bold">
                          {product.category}
                        </span>
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-fire" />
                        <span className="font-mono text-[10px] text-white/40 uppercase tracking-widest">
                          SPEC ID: MHA-PRD-0{index + 1}
                        </span>
                      </div>

                      <h2 className="font-display text-3xl sm:text-4xl text-white-pure uppercase leading-tight mb-6 group-hover:text-amber-fire transition-colors duration-300">
                        {product.name}
                      </h2>

                      <p className="font-sans text-steel-gray text-sm md:text-base font-light leading-relaxed mb-8">
                        {product.desc}
                      </p>

                      {/* Key Features */}
                      <div className="mb-8 space-y-2.5 border-t border-white/10 pt-6">
                        {product.features.map((feat, fIdx) => (
                          <div key={fIdx} className="flex items-center gap-3 font-mono text-xs text-white/80">
                            <CheckCircle2 size={14} className="text-amber-fire shrink-0" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>

                      {/* Specification Badges */}
                      <div className="grid grid-cols-3 gap-3 mb-8 p-4 bg-forge-black/40 border border-white/5 font-mono text-[10px]">
                        <div>
                          <span className="text-white/40 block mb-1 uppercase tracking-wider">MATERIAL</span>
                          <span className="text-amber-fire font-bold block truncate">{product.material}</span>
                        </div>
                        <div>
                          <span className="text-white/40 block mb-1 uppercase tracking-wider">MIN ORDER</span>
                          <span className="text-white-pure font-bold block">{product.moq}</span>
                        </div>
                        <div>
                          <span className="text-white/40 block mb-1 uppercase tracking-wider">LEAD TIME</span>
                          <span className="text-white-pure font-bold block">{product.leadTime}</span>
                        </div>
                      </div>

                      {/* Enquire Button */}
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(product)}
                        className="inline-flex items-center justify-center gap-3 font-mono text-xs uppercase tracking-widest text-forge-black bg-amber-fire hover:bg-amber-400 font-bold px-6 py-4 transition-all duration-300 shadow-[0_0_20px_rgba(255,106,0,0.2)] hover:shadow-[0_0_30px_rgba(255,106,0,0.4)] cursor-pointer w-full sm:w-fit"
                      >
                        ENQUIRE FOR BULK OEM ORDER <ArrowRight size={16} />
                      </button>
                    </div>

                  </div>
                </div>
              </SlideIn>
            </div>
          );
        })}
      </section>

      {/* Enquire Modal Integration */}
      {selectedProduct && (
        <CategoryEnquireModal
          category={selectedProduct.name}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
};
