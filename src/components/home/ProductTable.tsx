import React, { useState, useEffect, useRef, FormEvent, useCallback, useMemo, memo } from 'react';
import { Link, NavLink, useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence, useInView, animate, useMotionValue, useScroll, useMotionValueEvent } from 'motion/react';
import {
  Shield, MapPin, Mail, Phone, Globe, Menu, X, ChevronRight, ChevronLeft, Settings,
  Truck, Zap, Instagram, Facebook, Twitter, Linkedin, Plus, Search, ArrowRight, Factory,
  Target, Box, Activity, Grid, PenTool, Cpu, FileText, Layers, Tag, FlaskConical,
  Crosshair, HeartPulse, Siren, Backpack
} from 'lucide-react';
import { useSEO } from '../../hooks/useSEO';
import { handleGlobalNavClick } from '../../utils/navigation';
import { SlideIn, RevolvingStrip } from '../../components/ui';


export const ProductTable = () => {
  const [activeMainIndex, setActiveMainIndex] = useState(0);

  const mainCategories = [
    {
      id: "tactical-military-gear",
      name: "MHA Phantom Plate Carrier",
      desc: "Advanced, low-profile armor carrier from a direct tactical vest manufacturer. Features heavy-duty load-bearing MOLLE webbing, quick-release buckles, and 3D mesh padding engineered for tactical equipment suppliers.",
      cat: "GEAR",
      img: "/n15.webp",
      material: "1000D CORDURA", moq: "50 PCS", lead: "14-21 DAYS"
    },
    {
      id: "tactical-belts-holsters",
      name: "MHA PHANTOM™ Elite Plate Carrier",
      desc: "Sleek, low-profile ballistic carrier crafted by a certified tactical vest manufacturer and custom tactical gear manufacturer for military and police gear buyers.",
      cat: "GEAR",
      img: "/pp-12-.webp",
      material: "KINETIC POLYMER", moq: "50 PCS", lead: "14-21 DAYS"
    },
    {
      id: "molle-pouches-attachments",
      name: "MHA PREDATOR™ Combat Carrier System",
      desc: "Heavy-duty tactical combat carrier system manufactured by a premier military gear manufacturer, offering modular MOLLE attachment options for law enforcement gear buyers.",
      cat: "GEAR",
      img: "/pp-13-.webp",
      material: "1000D CORDURA", moq: "50 PCS", lead: "10 DAYS"
    },
    {
      id: "trauma-response-kits",
      name: "MHA SENTINEL™ Modular Plate Carrier",
      desc: "Premium modular plate carrier system designed by an experienced tactical equipment supplier for global tactical gear wholesale and private label tactical gear brands.",
      cat: "MEDICAL",
      img: "/pp-14-.webp",
      material: "TCCC GRADE", moq: "50 PCS", lead: "12 DAYS"
    },
    {
      id: "digital-camo-plate-carrier",
      name: "MHA FUSION™ Woodland Digital Combat Carrier",
      desc: "Heavy-duty combat vest in digital green camo with integrated mag pouches and quick-release modular attachment options.",
      cat: "GEAR",
      img: "/pp-17.webp",
      material: "1000D CORDURA", moq: "50", lead: "15 DAYS"
    },
    {
      id: "rescue-plate-carrier",
      name: "MHA FIRST RESPONDER Plate Carrier",
      desc: "High-visibility tactical plate carrier designed for emergency rescue operations, civilian defense, or tactical medics.",
      cat: "GEAR",
      img: "/pp-19.webp",
      material: "1000D CORDURA", moq: "50", lead: "14 DAYS"
    },
    {
      id: "coyote-brown-plate-carrier",
      name: "MHA Mission Ready Plate Carrier",
      desc: "Professional plate carrier in tactical coyote brown featuring integrated magazine pockets and heavy-duty load webbing.",
      cat: "GEAR",
      img: "/pp-21.webp",
      material: "1000D CORDURA", moq: "50", lead: "14 DAYS"
    },
    {
      id: "black-laser-cut-plate-carrier",
      name: "MHA Modular Combat Plate Carrier",
      desc: "Sleek black combat plate carrier featuring advanced laser-cut MOLLE slots and quick-release tactical buckles.",
      cat: "GEAR",
      img: "/pp-27.webp",
      material: "1000D BALLISTIC NYLON", moq: "50", lead: "14 DAYS"
    },
    {
      id: "assault-backpacks",
      name: "MHA Defender-X Tactical Vest",
      desc: "Modular, high-durability tactical vest designed to distribute heavy combat loads and accommodate ballistic plates.",
      cat: "GEAR",
      img: "/pp-10.jpeg",
      material: "1000D CORDURA", moq: "50", lead: "15 DAYS"
    },
    {
      id: "swat-utility-combat-vest",
      name: "MHA Tactical Duty Vest",
      desc: "High-strength mesh combat vest equipped with multiple utility pockets, ammunition slots, and adjustable shoulder straps.",
      cat: "GEAR",
      img: "/pp-32-removebg-preview.webp",
      baseScale: 1.5,
      material: "REINFORCED BALLISTIC MESH", moq: "50", lead: "15 DAYS"
    },
    {
      id: "tactical-military-gear",
      name: "MHA Quick Response Medical Pouch",
      desc: "Compact, ruggedized tactical medical pouch engineered for rapid one-hand access to trauma supplies. MOLLE-compatible attachment, tear-away design, and color-coded internal organizers for mission-critical speed.",
      cat: "GEAR",
      img: "/n14.webp",
      baseScale: 1.6,
      material: "1000D CORDURA", moq: "VARIES", lead: "14-21 DAYS"
    },
    {
      id: "tactical-military-gear",
      name: "MHA TacMedic Elite Pouch",
      desc: "Premium, high-capacity combat medical pouch designed for professional responders. Includes quick-pull tab, modular interior layout, and heavy-duty water-resistant construction for critical environments.",
      cat: "GEAR",
      img: "/n12.webp",
      baseScale: 1.6,
      material: "1000D CORDURA", moq: "VARIES", lead: "14-21 DAYS"
    },
    {
      id: "tactical-military-gear",
      name: "MHA Medic Pro Pouch",
      desc: "Professional-grade modular medical utility pouch for tactical first responders. Secure zip closure, reinforced MOLLE webbing, and segmented interior pockets optimized for field-ready gear organization.",
      cat: "GEAR",
      img: "/n13-removebg-preview.webp",
      baseScale: 1.2,
      material: "1000D CORDURA", moq: "VARIES", lead: "14-21 DAYS"
    },
    {
      id: "military-medical-gear",
      name: "MHA MEDIC-X™ First Aid Backpack",
      desc: "Battlefield-tested trauma response backpack with modular quick-access compartments for first aid kits and evacuation gear.",
      cat: "MEDICAL",
      img: "/pp-2-removebg-preview.webp",
      material: "TCCC COMPLIANT", moq: "VARIES", lead: "14-25 DAYS"
    },
    {
      id: "ems-rescue-gear",
      name: "MHA MEDIC-X™ Trauma Backpack",
      desc: "High-visibility emergency medical response backpack designed for paramedics and critical rescue operations.",
      cat: "EMS",
      img: "/pp-3-removebg-preview.webp",
      material: "HIGH-VIS / WATERPROOF", moq: "VARIES", lead: "10-21 DAYS"
    },
    {
      id: "law-enforcement-police-gear",
      name: "MHA RAPID-AID™ IFAK Pouch",
      desc: "Compact, rapid-access Individual First Aid Kit (IFAK) pouch designed for quick deployment of lifesaving trauma supplies.",
      cat: "POLICE",
      img: "/pp-4-removebg-preview.webp",
      material: "REINFORCED BALLISTIC", moq: "VARIES", lead: "14-21 DAYS"
    },
    {
      id: "tactical-headwear-cover",
      name: "Tactical Medical Bag",
      desc: "Specialized tactical medical bag with modular internal organization for field-ready first responders.",
      cat: "ACCESSORIES",
      img: "/pp-15-removebg-preview.webp",
      material: "NOMEX / MERINO MESH", moq: "200", lead: "10 DAYS"
    },
    {
      id: "modular-ems-backpack",
      name: "MHA Critical Care Trauma Kit Bag",
      desc: "A comprehensive tactical medical backpack featuring rapid-access modular color-coded organizer pouches for emergency triage.",
      cat: "EMS",
      img: "/pp-16.webp",
      material: "1000D CORDURA", moq: "100", lead: "14 DAYS"
    },
    {
      id: "rapid-deploy-medical-pouch",
      name: "MHA RAPID-AID™ Responder Kit",
      desc: "Compact, quick-tear tactical medical pouch in safety red, complete with trauma shear slot and reflective warning strips.",
      cat: "MEDICAL",
      img: "/pp-18.webp",
      baseScale: 1.6,
      material: "500D CORDURA / NYLON", moq: "150", lead: "10 DAYS"
    },
    {
      id: "tactical-tourniquet-pouch",
      name: "MHA Responder TQ Pouch",
      desc: "High-visibility MultiCam tourniquet holder with embroidered red TQ markings for rapid life-saving medical access.",
      cat: "MEDICAL",
      img: "/pp-22.webp",
      material: "500D MULTICAM NYLON", moq: "200", lead: "10 DAYS"
    },
    {
      id: "defense-riot-gear",
      name: "MHA Medic Pro Pouch",
      desc: "Professional-grade, rapid-deploy medical utility pouch optimized for tactical first responders.",
      cat: "POLICE",
      img: "/pp-11-removebg-preview.webp",
      baseScale: 1.6,
      yOffset: -40,
      material: "HIGH PROTECTION", moq: "30", lead: "20 DAYS"
    },
    {
      id: "multicam-assault-backpack",
      name: "MHA MEDIC-X™ Gen 2 Trauma bag",
      desc: "Expandable MultiCam modular backpack featuring detachable side organizers and lower utility compartments for combat medics.",
      cat: "GEAR",
      img: "/pp-25.webp",
      material: "1000D CORDURA", moq: "50", lead: "15 DAYS"
    },
    {
      id: "tactical-rescue-stretcher",
      name: "Tactical Rescue Stretcher",
      desc: "High-strength, lightweight tactical rescue stretcher designed for rapid casualty evacuation in active combat zones and emergency rescue scenarios.",
      cat: "EMS",
      img: "/stretcher-removebg-preview.webp",
      material: "REINFORCED TPU / HEAVY-DUTY WEBBING", moq: "50", lead: "10 DAYS"
    },
    {
      id: "load-bearing-loadouts",
      name: "MHA Combat Rescue Stretcher",
      desc: "Heavy-duty, lightweight tactical rescue stretcher designed for rapid casualty evacuation in active combat zones.",
      cat: "GEAR",
      img: "/pp-9-removebg-preview.webp",
      material: "500D CORDURA", moq: "50", lead: "14 DAYS"
    },
    {
      id: "heavy-duty-range-bag",
      name: "MHA Police Range Bag",
      desc: "Spacious black tactical range bag with dual handles, side compartments, and ID panel for ammunition and gear transport.",
      cat: "GEAR",
      img: "/pp-24.webp",
      material: "1000D BALLISTIC NYLON", moq: "100", lead: "14 DAYS"
    },
    {
      id: "multicam-tactical-rifle-case",
      name: "MHA Tactical Rifle Transport Case",
      desc: "Heavy-duty MultiCam padded rifle transport bag equipped with laser-cut MOLLE webbing and reinforced carry straps.",
      cat: "GEAR",
      img: "/pp-29.webp",
      material: "1000D CORDURA", moq: "50", lead: "15 DAYS"
    },
    {
      id: "tactical-patrol-gear-bag",
      name: "MHA TITAN Police Duty Bag",
      desc: "Heavy-duty black tactical gear bag featuring a front laser-cut MOLLE panel, large loop area for ID patches, and dual zippered side pockets.",
      cat: "GEAR",
      img: "/pp-31.webp",
      material: "1000D BALLISTIC NYLON", moq: "100", lead: "14 DAYS"
    },
    {
      id: "organized-gear-duffel-bag",
      name: "MHA Police duty bag",
      desc: "Spacious tactical duffel bag showing interior tool loops, mesh organizing pockets, and dual pistol sleeves.",
      cat: "GEAR",
      img: "/pp-34.webp",
      material: "1000D BALLISTIC NYLON", moq: "100", lead: "14 DAYS"
    },
    {
      id: "deployment-gear-duffel-bag",
      name: "MHA Deployment Gear Duffel Bag",
      desc: "Heavy-duty tactical deployment gear duffel bag in camouflage pattern featuring reinforced carry straps, multiple compartments, and advanced MOLLE webbing for custom attachments.",
      cat: "GEAR",
      img: "/duffel-bag.webp",
      material: "1000D CORDURA NYLON", moq: "50", lead: "15 DAYS"
    },
    {
      id: "ems-responder-kits",
      name: "MHA SHIELD™ Concealable Armor Vest",
      desc: "Lightweight, high-protection concealable body armor vest designed for discreet ballistic protection.",
      cat: "EMS",
      img: "/pp-7-removebg-preview.webp",
      baseScale: 1.5,
      material: "LIFE SUPPORT", moq: "100", lead: "12 DAYS"
    },
    {
      id: "tactical-duty-belt",
      name: "MHA Gen 2 Police Utility & Gear Belt",
      desc: "Reinforced duty belt equipped with modular quick-access gear pouches for law enforcement and tactical security operators.",
      cat: "GEAR",
      img: "/pp-20.webp",
      material: "REINFORCED BALLISTIC", moq: "100", lead: "12 DAYS"
    },
    {
      id: "coyote-modular-chest-rig",
      name: "MHA Vanguard Tactical Chest Rig",
      desc: "Lightweight modular chest rig system in coyote brown with an integrated front utility pouch and lower roll attachment.",
      cat: "GEAR",
      img: "/pp-30.webp",
      material: "500D CORDURA", moq: "100", lead: "12 DAYS"
    },
    {
      id: "police-duty-belt-system",
      name: "MHA POLICE DUTY POUCHE BELT",
      desc: "Complete law enforcement duty belt system including holster, handcuff pouch, radio holder, and utility pouches.",
      cat: "POLICE",
      img: "/pp-33.webp",
      material: "REINFORCED NYLON WEBBING", moq: "100", lead: "12 DAYS"
    },
    {
      id: "gray-operator-patrol-vest",
      name: "MHA Security Operations Vest",
      desc: "Sleek slate-gray utility vest with front loop panels, dual breast cargo pockets, and lower webbing slots.",
      cat: "POLICE",
      img: "/pp-35-removebg-preview.webp",
      material: "NYCO CANVAS / MESH LINING", moq: "50", lead: "14 DAYS"
    },
    {
      id: "riot-control-suit",
      name: "MHA Full Body Riot Control Suit",
      desc: "Comprehensive tactical body protection system designed for law enforcement, featuring impact-resistant hard plates, trauma-dampening padding, and integrated joint guards.",
      cat: "POLICE",
      img: "/riot-suit-removebg-preview.webp",
      material: "HIGH-IMPACT POLYCARBONATE / EVA", moq: "10", lead: "15 DAYS"
    },
    {
      id: "tactical-uniforms-apparel",
      name: "Gen 2 Leaser molle military medical backpack",
      desc: "Next-generation laser-cut MOLLE military medical backpack with modular organization for combat medics.",
      cat: "GEAR",
      img: "/pp-8-removebg-preview.webp",
      material: "NYCO RIPSTOP", moq: "200", lead: "21 DAYS"
    },
    {
      id: "tactical-accessories",
      name: "MHA CORE™ Utility Pouch",
      desc: "Heavy-duty tactical utility pouch designed for organizing essential accessories, tools, and field gear.",
      cat: "ACCESSORIES",
      img: "/pp-5-removebg-preview.webp",
      baseScale: 1.6,
      material: "TACTICAL GRADE", moq: "VARIES", lead: "7-14 DAYS"
    },
    {
      id: "tactical-shemagh-scarf",
      name: "MHA SHEMAGH",
      desc: "Traditional desert operator shemagh in black and tan pattern, providing climate and sand protection.",
      cat: "ACCESSORIES",
      img: "/pp-23.webp",
      material: "100% PREMIUM COTTON", moq: "200", lead: "10 DAYS"
    },
    {
      id: "camo-scrim-net",
      name: "MHA CAMOUFLAGE NET SCRIM",
      desc: "Woodland camouflage scrim net scarf designed for tactical concealment and climate protection.",
      cat: "ACCESSORIES",
      img: "/pp-26.webp",
      material: "POLY-COTTON MESH", moq: "200", lead: "10 DAYS"
    },
    {
      id: "sniper-veil-draped",
      name: "MHA CAMOUFLAGE NET SCRIM",
      desc: "Woodland camo sniper concealment veil, drapable over helmets or gear for maximum battlefield stealth.",
      cat: "ACCESSORIES",
      img: "/pp-28.webp",
      material: "BREATHABLE COTTON MESH", moq: "200", lead: "10 DAYS"
    },

    {
      id: "deployment-gear-duffel-bag",
      name: "MHA Deployment Gear Duffel Bag",
      desc: "Heavy-duty tactical deployment gear duffel bag in camouflage pattern featuring reinforced carry straps, multiple compartments, and advanced MOLLE webbing for custom attachments.",
      cat: "GEAR",
      img: "/duffel-bag.webp",
      material: "1000D CORDURA NYLON", moq: "50", lead: "15 DAYS"
    }
  ];

  const filteredMainCategories = mainCategories;

  return (
    <>
      <section id="products" className="bg-forge-black relative z-20 py-10 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">

          {/* Header */}
          <div className="mb-16 border-b border-white/5 pb-8 flex items-center justify-between flex-wrap gap-4">
            <SlideIn from="left">
              <div className="flex items-center gap-4">
                <div className="h-8 w-[2px] bg-amber-fire hidden sm:block" />
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display text-white-pure tracking-tight whitespace-nowrap uppercase">
                  FEATURED <span className="text-amber-fire animate-glow">PRODUCTS.</span>
                </h2>
              </div>
            </SlideIn>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-amber-fire hover:text-forge-black border border-amber-fire/40 hover:bg-amber-fire px-5 py-3 transition-all bg-steel-dark/40 shadow-[0_0_15px_rgba(255,106,0,0.15)] font-bold"
            >
              VIEW ALL PRODUCTS CATALOGUE <ArrowRight size={14} />
            </Link>
          </div>

          <RevolvingStrip
            items={filteredMainCategories}
            activeIndex={activeMainIndex}
            setActiveIndex={setActiveMainIndex}
            titlePrefix="VIEW PRODUCT DETAILS →"
          />
        </div>

      </section>
    </>
  );
};

