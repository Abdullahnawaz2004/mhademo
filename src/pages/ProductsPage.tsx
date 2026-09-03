import React, { useState, useEffect, useMemo } from 'react';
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
  },
  {
    id: "mha-quick-response-medical-pouch",
    name: "MHA Quick Response Medical Pouch",
    category: "BAGS & POUCHES",
    tag: "TACTICAL MEDICAL",
    desc: "Compact, ruggedized tactical medical pouch engineered for rapid one-hand access to trauma supplies. MOLLE-compatible attachment, tear-away design, and color-coded internal organizers for mission-critical speed.",
    img: "/n14.webp",
    material: "1000D CORDURA NYLON",
    moq: "100 PCS",
    leadTime: "14-21 DAYS",
    features: [
      "Rapid One-Hand Access Pull Tab",
      "MOLLE Compatible Attachment System",
      "Tear-Away Emergency Release",
      "Color-Coded Internal Organizers"
    ]
  },
  {
    id: "mha-tacmedic-elite-pouch",
    name: "MHA TacMedic Elite Pouch",
    category: "BAGS & POUCHES",
    tag: "ELITE MEDICAL",
    desc: "Premium, high-capacity combat medical pouch designed for professional responders. Includes quick-pull tab, modular interior layout, and heavy-duty water-resistant construction for critical environments.",
    img: "/n12.webp",
    material: "1000D CORDURA NYLON",
    moq: "100 PCS",
    leadTime: "14-21 DAYS",
    features: [
      "High-Capacity Modular Interior",
      "Heavy-Duty Water-Resistant Coating",
      "Quick-Pull Emergency Access Tab",
      "Dual MOLLE Attachment Panel"
    ]
  },
  {
    id: "mha-medic-pro-pouch",
    name: "MHA Medic Pro Pouch",
    category: "BAGS & POUCHES",
    tag: "PRO SERIES",
    desc: "Professional-grade modular medical utility pouch for tactical first responders. Secure zip closure, reinforced MOLLE webbing, and segmented interior pockets optimized for field-ready gear organization.",
    img: "/n13-removebg-preview.webp",
    material: "1000D CORDURA NYLON",
    moq: "100 PCS",
    leadTime: "14-21 DAYS",
    features: [
      "YKK Secure Double-Zip Closure",
      "Reinforced MOLLE Webbing Panel",
      "Segmented Field-Ready Interior",
      "Hook-and-Loop Patch Mounting"
    ]
  },
  {
    id: "mha-medic-x-first-aid-backpack",
    name: "MHA MEDIC-X™ First Aid Backpack",
    category: "BAGS & POUCHES",
    tag: "TRAUMA RESPONSE",
    desc: "Battlefield-tested trauma response backpack with modular quick-access compartments for first aid kits and evacuation gear. TCCC-compliant construction for frontline medics and rescue teams.",
    img: "/pp-2-removebg-preview.webp",
    material: "TCCC COMPLIANT 1000D NYLON",
    moq: "50 PCS",
    leadTime: "14-25 DAYS",
    features: [
      "TCCC-Compliant Medical Backpack Design",
      "Modular Quick-Access Main Compartment",
      "Side Panel Admin Organizer Pockets",
      "Padded Shoulder Harness & Lumbar Support"
    ]
  },
  {
    id: "mha-medic-x-trauma-backpack",
    name: "MHA MEDIC-X™ Trauma Backpack",
    category: "BAGS & POUCHES",
    tag: "EMS SERIES",
    desc: "High-visibility emergency medical response backpack designed for paramedics and critical rescue operations. Water-resistant and highly visible for rapid deployment in disaster zones.",
    img: "/pp-3-removebg-preview.webp",
    material: "HIGH-VIS 500D WATERPROOF NYLON",
    moq: "50 PCS",
    leadTime: "10-21 DAYS",
    features: [
      "High-Visibility Safety Yellow Exterior",
      "Waterproof Seam-Sealed Main Compartment",
      "Reflective Paramedic Cross Accents",
      "Integrated Stretcher & Handle Carry System"
    ]
  },
  {
    id: "mha-rapid-aid-ifak-pouch",
    name: "MHA RAPID-AID™ IFAK Pouch",
    category: "BAGS & POUCHES",
    tag: "IFAK SYSTEM",
    desc: "Compact, rapid-access Individual First Aid Kit (IFAK) pouch designed for quick deployment of lifesaving trauma supplies. Used by law enforcement, military, and first responders worldwide.",
    img: "/pp-4-removebg-preview.webp",
    material: "REINFORCED BALLISTIC 500D NYLON",
    moq: "100 PCS",
    leadTime: "14-21 DAYS",
    features: [
      "IFAK Rapid-Deploy Tear-Away System",
      "Tourniquet External Bungee Retention",
      "MOLLE & Belt Loop Dual Mount",
      "Reflective Medical Cross ID Strip"
    ]
  },
  {
    id: "tactical-medical-bag",
    name: "Tactical Medical Bag",
    category: "BAGS & POUCHES",
    tag: "FIELD MEDIC",
    desc: "Specialized tactical medical bag with modular internal organization for field-ready first responders. Built for law enforcement, military, and EMS teams requiring organized gear access.",
    img: "/pp-15-removebg-preview.webp",
    material: "NOMEX / 500D NYLON",
    moq: "50 PCS",
    leadTime: "10 DAYS",
    features: [
      "Modular Interior Divider System",
      "Front Admin Quick-Access Pocket",
      "Heavy-Duty Grab Handle",
      "MOLLE Side Attachment Rails"
    ]
  },
  {
    id: "mha-critical-care-trauma-kit-bag",
    name: "MHA Critical Care Trauma Kit Bag",
    category: "BAGS & POUCHES",
    tag: "TRAUMA KIT",
    desc: "A comprehensive tactical medical backpack featuring rapid-access modular color-coded organizer pouches for emergency triage. Designed for critical care scenarios and frontline medical support.",
    img: "/pp-16.webp",
    material: "1000D CORDURA NYLON",
    moq: "100 PCS",
    leadTime: "14 DAYS",
    features: [
      "Color-Coded Modular Interior Pouches",
      "Padded Medical Equipment Dividers",
      "Oxygen Tank Holder Side Pocket",
      "Rapid-Access Front Trauma Panel"
    ]
  },
  {
    id: "mha-rapid-aid-responder-kit",
    name: "MHA RAPID-AID™ Responder Kit",
    category: "BAGS & POUCHES",
    tag: "FIRST RESPONDER",
    desc: "Compact, quick-tear tactical medical pouch in safety red, complete with trauma shear slot and reflective warning strips. Designed for police, EMS, and tactical medics.",
    img: "/pp-18.webp",
    material: "500D CORDURA / RIPSTOP NYLON",
    moq: "150 PCS",
    leadTime: "10 DAYS",
    features: [
      "Safety Red High-Visibility Exterior",
      "Trauma Shear Slot & Tool Pockets",
      "Reflective Warning Strip Accents",
      "Quick-Tear MOLLE Attachment"
    ]
  },
  {
    id: "mha-responder-tq-pouch",
    name: "MHA Responder TQ Pouch",
    category: "BAGS & POUCHES",
    tag: "TOURNIQUET",
    desc: "High-visibility MultiCam tourniquet holder with embroidered red TQ markings for rapid life-saving medical access. Designed for fast single-hand tourniquet retrieval in combat and rescue situations.",
    img: "/pp-22.webp",
    material: "500D MULTICAM NYLON",
    moq: "200 PCS",
    leadTime: "10 DAYS",
    features: [
      "Single-Hand Rapid Tourniquet Access",
      "Embroidered TQ Red Medical Marking",
      "MultiCam Pattern for Concealment",
      "MOLLE and Belt Attachment Compatible"
    ]
  },
  {
    id: "mha-medic-x-gen2-trauma-bag",
    name: "MHA MEDIC-X™ Gen 2 Trauma Bag",
    category: "BAGS & POUCHES",
    tag: "GEN 2 SERIES",
    desc: "Expandable MultiCam modular backpack featuring detachable side organizers and lower utility compartments for combat medics. Next-generation field trauma bag with expanded carry capacity.",
    img: "/pp-25.webp",
    material: "1000D MULTICAM CORDURA NYLON",
    moq: "50 PCS",
    leadTime: "15 DAYS",
    features: [
      "Expandable Main Compartment Design",
      "Detachable Side Organizer Modules",
      "Lower Utility Gear Compartment",
      "MultiCam Pattern for Tactical Concealment"
    ]
  },
  {
    id: "mha-police-range-bag",
    name: "MHA Police Range Bag",
    category: "BAGS & POUCHES",
    tag: "LAW ENFORCEMENT",
    desc: "Spacious black tactical range bag with dual handles, side compartments, and ID panel for ammunition and gear transport. Trusted by police departments and law enforcement agencies.",
    img: "/pp-24.webp",
    material: "1000D BALLISTIC NYLON",
    moq: "100 PCS",
    leadTime: "14 DAYS",
    features: [
      "Heavy-Duty Dual Carry Handles",
      "Side Zippered Ammo Compartments",
      "Hook-and-Loop ID Panel Window",
      "Reinforced Bottom Drainage Eyelets"
    ]
  },
  {
    id: "mha-titan-police-duty-bag",
    name: "MHA TITAN Police Duty Bag",
    category: "BAGS & POUCHES",
    tag: "TITAN SERIES",
    desc: "Heavy-duty black tactical gear bag featuring a front laser-cut MOLLE panel, large loop area for ID patches, and dual zippered side pockets. Built for police, special forces, and tactical operators.",
    img: "/pp-31.webp",
    material: "1000D BALLISTIC NYLON",
    moq: "100 PCS",
    leadTime: "14 DAYS",
    features: [
      "Front Laser-Cut MOLLE Attachment Panel",
      "Large Hook-and-Loop ID Patch Area",
      "Dual Reinforced Zippered Side Pockets",
      "Waterproof YKK Zipper Closures"
    ]
  },
  {
    id: "mha-police-duty-bag",
    name: "MHA Police Duty Bag",
    category: "BAGS & POUCHES",
    tag: "PATROL DUTY",
    desc: "Spacious tactical duffel bag with interior tool loops, mesh organizing pockets, and dual pistol sleeves. Ideal for patrol officers and law enforcement gear transport.",
    img: "/pp-34.webp",
    material: "1000D BALLISTIC NYLON",
    moq: "100 PCS",
    leadTime: "14 DAYS",
    features: [
      "Interior Tool Loop Organization System",
      "Dual Padded Pistol Sleeve Compartments",
      "Mesh Side Organizing Pockets",
      "Anti-Abrasion Reinforced Base Panel"
    ]
  },
  {
    id: "mha-deployment-gear-duffel-bag",
    name: "MHA Deployment Gear Duffel Bag",
    category: "BAGS & POUCHES",
    tag: "DEPLOYMENT BAG",
    desc: "Heavy-duty tactical deployment gear duffel bag in camouflage pattern featuring reinforced carry straps, multiple compartments, and advanced MOLLE webbing for custom attachments.",
    img: "/duffel-bag.webp",
    material: "1000D CORDURA NYLON",
    moq: "50 PCS",
    leadTime: "15 DAYS",
    features: [
      "Camouflage 1000D CORDURA Exterior",
      "Heavy-Duty Padded Carry & Shoulder Straps",
      "MOLLE Side Webbing for Attachments",
      "Multiple Internal & External Pockets"
    ]
  },
  {
    id: "gen2-laser-molle-military-medical-backpack",
    name: "Gen 2 Laser MOLLE Military Medical Backpack",
    category: "BAGS & POUCHES",
    tag: "GEN 2 LASER",
    desc: "Next-generation laser-cut MOLLE military medical backpack with modular organization for combat medics. Featuring advanced laser-cut panel MOLLE and optimized load distribution for long-duration field use.",
    img: "/pp-8-removebg-preview.webp",
    material: "NYCO RIPSTOP / 1000D NYLON",
    moq: "200 PCS",
    leadTime: "21 DAYS",
    features: [
      "Gen 2 Laser-Cut MOLLE Panel System",
      "Modular Medical Compartment Layout",
      "Padded Back Panel & Lumbar Support",
      "Quick-Access Top Handle & Admin Panel"
    ]
  },
  {
    id: "mha-core-utility-pouch",
    name: "MHA CORE™ Utility Pouch",
    category: "BAGS & POUCHES",
    tag: "UTILITY POUCH",
    desc: "Heavy-duty tactical utility pouch designed for organizing essential accessories, tools, and field gear. Universal MOLLE attachment for seamless integration on any plate carrier, vest, or rig.",
    img: "/pp-5-removebg-preview.webp",
    material: "TACTICAL GRADE 500D NYLON",
    moq: "200 PCS",
    leadTime: "7-14 DAYS",
    features: [
      "Universal MOLLE Back Attachment Panel",
      "YKK Heavy-Duty Zipper Closure",
      "Interior Mesh Organizer Pocket",
      "Water-Resistant Fabric Treatment"
    ]
  },
  {
    id: "tactical-rescue-stretcher",
    name: "Tactical Rescue Stretcher",
    category: "ACCESSORIES & EQUIPMENT",
    tag: "RESCUE GEAR",
    desc: "High-strength, lightweight tactical rescue stretcher designed for rapid casualty evacuation in active combat zones and emergency rescue scenarios. Features reinforced carry handles and heavy-duty webbing attachment points.",
    img: "/stretcher-removebg-preview.webp",
    material: "REINFORCED TPU / HEAVY-DUTY WEBBING",
    moq: "50 PCS",
    leadTime: "10 DAYS",
    features: [
      "Reinforced TPU Load-Bearing Frame",
      "4-Point Heavy-Duty Carry Handles",
      "MOLLE Compatible Side Attachment Loops",
      "Compact Roll-Up Storage Design"
    ]
  },
  {
    id: "mha-combat-rescue-stretcher",
    name: "MHA Combat Rescue Stretcher",
    category: "ACCESSORIES & EQUIPMENT",
    tag: "COMBAT RESCUE",
    desc: "Heavy-duty, lightweight tactical rescue stretcher designed for rapid casualty evacuation in active combat zones. Built for military, law enforcement, and search-and-rescue teams.",
    img: "/pp-9-removebg-preview.webp",
    material: "500D CORDURA / REINFORCED NYLON",
    moq: "50 PCS",
    leadTime: "14 DAYS",
    features: [
      "Military-Grade 500D Cordura Shell",
      "Foldable Compact Field Storage",
      "Drag Handle & Shoulder Carry System",
      "Waterproof & Chemical-Resistant Surface"
    ]
  },
  {
    id: "mha-tactical-rifle-transport-case",
    name: "MHA Tactical Rifle Transport Case",
    category: "ACCESSORIES & EQUIPMENT",
    tag: "TRANSPORT CASE",
    desc: "Heavy-duty MultiCam padded rifle transport bag equipped with laser-cut MOLLE webbing and reinforced carry straps. Designed for safe and discreet transport of rifles and carbines for military and LE operators.",
    img: "/pp-29.webp",
    material: "1000D MULTICAM CORDURA NYLON",
    moq: "50 PCS",
    leadTime: "15 DAYS",
    features: [
      "Thick Foam Padded Rifle Protection",
      "Laser-Cut MOLLE Side Webbing",
      "Dual Reinforced Carry Handles & Shoulder Strap",
      "MultiCam Tactical Pattern Exterior"
    ]
  },
  {
    id: "mha-gen2-police-utility-gear-belt",
    name: "MHA Gen 2 Police Utility & Gear Belt",
    category: "ACCESSORIES & EQUIPMENT",
    tag: "DUTY BELT",
    desc: "Reinforced Gen 2 duty belt equipped with modular quick-access gear pouches for law enforcement and tactical security operators. Compatible with all standard police duty belt accessories.",
    img: "/pp-20.webp",
    material: "REINFORCED BALLISTIC NYLON WEBBING",
    moq: "100 PCS",
    leadTime: "12 DAYS",
    features: [
      "Gen 2 Modular Loop-Lining System",
      "Quick-Release Buckle with Load Distribution",
      "Compatible with MOLLE Pouch Attachments",
      "High-Tensile Non-Stretch Nylon Webbing"
    ]
  },
  {
    id: "mha-police-duty-belt",
    name: "MHA Police Duty Pouch Belt",
    category: "ACCESSORIES & EQUIPMENT",
    tag: "DUTY SYSTEM",
    desc: "Complete law enforcement duty belt system including integrated pouch holders, handcuff sleeve, radio mount, and utility tool compartments for full operational readiness.",
    img: "/pp-33.webp",
    material: "REINFORCED NYLON WEBBING",
    moq: "100 PCS",
    leadTime: "12 DAYS",
    features: [
      "Integrated Handcuff & Radio Holder Slots",
      "Modular Pouch & Tool Attachment System",
      "Anti-Sag Stiffener Inner Frame",
      "Hook-and-Loop Inner Belt Liner"
    ]
  },
  {
    id: "mha-full-body-riot-control-suit",
    name: "MHA Full Body Riot Control Suit",
    category: "ACCESSORIES & EQUIPMENT",
    tag: "RIOT CONTROL",
    desc: "Comprehensive tactical body protection system designed for law enforcement, featuring impact-resistant hard plates, trauma-dampening padding, and integrated joint guards for full-body riot protection.",
    img: "/riot-suit-removebg-preview.webp",
    material: "HIGH-IMPACT POLYCARBONATE / EVA FOAM",
    moq: "10 PCS",
    leadTime: "15 DAYS",
    features: [
      "Full-Body Impact-Resistant Plate Coverage",
      "EVA Trauma-Dampening Padding Layer",
      "Integrated Elbow & Knee Joint Guards",
      "Adjustable Strapping System for All Builds"
    ]
  },
  {
    id: "mha-shemagh",
    name: "MHA SHEMAGH",
    category: "ACCESSORIES & EQUIPMENT",
    tag: "FIELD ACCESSORY",
    desc: "Traditional desert operator shemagh in classic black and tan pattern. Provides climate control, sand and dust protection, and tactical concealment for military operators and field personnel worldwide.",
    img: "/pp-23.webp",
    material: "100% PREMIUM COTTON WEAVE",
    moq: "200 PCS",
    leadTime: "10 DAYS",
    features: [
      "Classic Black & Tan Tactical Pattern",
      "100% Breathable Premium Cotton",
      "Sand, Dust & Climate Protection",
      "Customizable Branding & Colors Available"
    ]
  },
  {
    id: "mha-camouflage-net-scrim-woodland",
    name: "MHA Camouflage Net Scrim – Woodland",
    category: "ACCESSORIES & EQUIPMENT",
    tag: "CONCEALMENT",
    desc: "Woodland camouflage scrim net scarf designed for tactical concealment and climate protection in forested environments. Used by military snipers, scouts, and field reconnaissance teams.",
    img: "/pp-26.webp",
    material: "POLY-COTTON MESH / JUTE BLEND",
    moq: "200 PCS",
    leadTime: "10 DAYS",
    features: [
      "Woodland Camo Concealment Pattern",
      "Breathable Poly-Cotton Mesh Base",
      "Lightweight & Packable Field Accessory",
      "Drapes Over Helmet, Rifle & Equipment"
    ]
  },
  {
    id: "mha-camouflage-net-scrim-sniper",
    name: "MHA Camouflage Net Scrim – Sniper Veil",
    category: "ACCESSORIES & EQUIPMENT",
    tag: "SNIPER VEIL",
    desc: "Woodland camo sniper concealment veil designed to drape over helmets or gear for maximum battlefield stealth. Essential equipment for military snipers, forward observers, and reconnaissance units.",
    img: "/pp-28.webp",
    material: "BREATHABLE COTTON MESH / SCRIM NETTING",
    moq: "200 PCS",
    leadTime: "10 DAYS",
    features: [
      "Full Helmet & Upper Body Drape Design",
      "Natural Fiber Jute Scrim for 3D Foliage Effect",
      "Ultra-Lightweight & Packable",
      "Custom Color & Pattern Options Available"
    ]
  }
];

export const ProductsPage = () => {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('ALL PRODUCTS');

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

  const categories = [
    'ALL PRODUCTS',
    'PLATE CARRIERS',
    'TACTICAL VESTS',
    'COMBAT CARRIERS',
    'BAGS & POUCHES',
    'ACCESSORIES & EQUIPMENT',
    'SECURITY & RESCUE'
  ];

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'ALL PRODUCTS') return PRODUCTS_LIST;
    return PRODUCTS_LIST.filter((product) => {
      const cat = product.category.toUpperCase();
      const name = product.name.toUpperCase();
      const selCat = activeCategory.toUpperCase();

      if (selCat === 'PLATE CARRIERS') {
        return name.includes('PLATE CARRIER');
      }
      if (selCat === 'TACTICAL VESTS') {
        return cat.includes('VEST') || name.includes('VEST');
      }
      if (selCat === 'COMBAT CARRIERS') {
        return cat.includes('COMBAT') || name.includes('COMBAT') || name.includes('PREDATOR') || name.includes('FUSION');
      }
      if (selCat === 'BAGS & POUCHES') {
        return cat.includes('BAGS') || cat.includes('POUCH');
      }
      if (selCat === 'ACCESSORIES & EQUIPMENT') {
        return cat.includes('ACCESSORIES') || cat.includes('EQUIPMENT');
      }
      if (selCat === 'SECURITY & RESCUE') {
        return cat.includes('SECURITY') || cat.includes('RESCUE') || name.includes('RESPONDER') || name.includes('SECURITY');
      }
      return true;
    });
  }, [activeCategory]);

  useSEO({
    title: 'Tactical Backpack Manufacturer | Tactical Vest Manufacturer | OEM Military Bags & Plate Carriers | MHA Industry',
    description: 'MHA Industry is a factory-direct tactical backpack manufacturer and tactical vest manufacturer supplying OEM plate carriers, military bags, IFAK pouches, combat vests, trauma backpacks, and law enforcement gear. MIL-SPEC manufacturing with 100% custom branding for US and global buyers.',
    keywords: [
      // Backpack Manufacturing Keywords
      'tactical backpack manufacturer',
      'military backpack manufacturer',
      'OEM tactical backpack supplier',
      'custom military backpack manufacturer',
      'tactical bag manufacturer',
      'military bag manufacturer',
      'tactical bag OEM supplier',
      'custom tactical bag manufacturer',
      'military tactical bag supplier',
      'MOLLE backpack manufacturer',
      'tactical assault pack manufacturer',
      'military rucksack manufacturer',
      'combat backpack manufacturer',
      'trauma bag manufacturer',
      'EMS backpack manufacturer',
      'medical backpack manufacturer',
      'paramedic bag manufacturer',
      'military gear bag supplier',
      'tactical duffel bag manufacturer',
      'deployment bag manufacturer',
      'police range bag manufacturer',
      'law enforcement bag supplier',
      'IFAK pouch manufacturer',
      'medical pouch manufacturer',
      'tactical pouch supplier',
      'MOLLE pouch manufacturer',
      'military utility pouch supplier',
      'custom tactical bag OEM',
      'wholesale tactical backpack manufacturer',
      'military backpack wholesale supplier',
      'bulk tactical bags manufacturer',
      'Pakistan tactical bag manufacturer',
      'Pakistan military bag supplier',
      'tactical gear bag exporter',
      // Vest Manufacturing Keywords
      'tactical vest manufacturer',
      'plate carrier manufacturer',
      'OEM tactical vest supplier',
      'custom tactical vest manufacturer',
      'military vest manufacturer',
      'combat vest manufacturer',
      'armor vest manufacturer',
      'body armor vest manufacturer',
      'law enforcement vest manufacturer',
      'police vest manufacturer',
      'tactical vest supplier USA',
      'plate carrier supplier',
      'modular plate carrier manufacturer',
      'laser cut plate carrier manufacturer',
      'ballistic plate carrier manufacturer',
      'MIL-SPEC plate carrier manufacturer',
      'combat plate carrier OEM',
      'tactical vest OEM manufacturer',
      'custom plate carrier manufacturer',
      'wholesale plate carrier supplier',
      'security vest manufacturer',
      'utility vest manufacturer',
      'duty vest manufacturer',
      'law enforcement vest supplier',
      'tactical chest rig manufacturer',
      'combat carrier system manufacturer',
      'private label tactical vest',
      'bulk plate carrier manufacturer',
      'Pakistan plate carrier manufacturer',
      'Pakistan tactical vest supplier',
      'tactical gear manufacturer USA',
      'military equipment manufacturer',
      'OEM tactical gear supplier'
    ].join(', '),
    canonical: 'https://mhaindustry.com/products',
    ogImage: '/hero-1.webp',
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "MHA Industry",
        "url": "https://mhaindustry.com",
        "description": "OEM tactical backpack manufacturer, tactical vest manufacturer, military bags supplier, and plate carrier manufacturer. Factory-direct MIL-SPEC manufacturing for defense buyers worldwide.",
        "areaServed": "Worldwide",
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Tactical Backpacks & Vests Manufacturing Catalogue",
          "itemListElement": [
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Tactical Backpack Manufacturing" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Military Bag Manufacturing" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Tactical Vest Manufacturing" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Plate Carrier Manufacturing" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "MOLLE Pouch Manufacturing" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Medical Bag Manufacturing" } }
          ]
        }
      },
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "OEM Tactical Backpack & Military Bag Manufacturing",
        "description": "Factory-direct tactical backpack manufacturer producing custom OEM military bags, trauma backpacks, IFAK pouches, police duty bags, and deployment duffel bags to MIL-SPEC standards.",
        "provider": {
          "@type": "Organization",
          "name": "MHA Industry",
          "url": "https://mhaindustry.com"
        },
        "areaServed": "Worldwide",
        "url": "https://mhaindustry.com/products"
      },
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "OEM Tactical Vest & Plate Carrier Manufacturing",
        "description": "Premier tactical vest manufacturer and plate carrier supplier. Producing OEM combat vests, modular plate carriers, armor vest systems, and law enforcement utility vests to strict MIL-SPEC requirements.",
        "provider": {
          "@type": "Organization",
          "name": "MHA Industry",
          "url": "https://mhaindustry.com"
        },
        "areaServed": "Worldwide",
        "url": "https://mhaindustry.com/products"
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://mhaindustry.com" },
          { "@type": "ListItem", "position": 2, "name": "Products", "item": "https://mhaindustry.com/products" }
        ]
      },
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "name": "MHA Industry Tactical Backpacks, Vests & Military Gear Catalogue",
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
            alt="Tactical Vests Background"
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
              TACTICAL VESTS &amp; <br />
              <span className="text-amber-fire drop-shadow-[0_0_25px_rgba(255,106,0,0.3)]">PLATE CARRIERS.</span>
            </h1>
            <p className="mt-8 max-w-3xl font-sans text-steel-gray text-base md:text-lg font-light leading-relaxed">
              Explore our organized product catalogue of high-performance tactical vests, plate carriers, combat carrier systems, and law enforcement utility vests. Built to strict MIL-SPEC guidelines with 100% OEM brand customization.
            </p>
          </SlideIn>

          <SlideIn from="bottom" delay={0.2}>
            <div className="mt-10 flex items-center gap-3 border-t border-white/5 pt-8 overflow-x-auto pb-2 max-w-full">
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`font-mono text-[9px] sm:text-[10px] px-5 py-2.5 border uppercase tracking-widest transition-all whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'border-amber-fire text-amber-fire bg-amber-fire/15 font-bold shadow-[0_0_20px_rgba(255,106,0,0.3)]'
                        : 'border-white/10 text-white/50 hover:border-amber-fire/40 hover:text-amber-fire bg-steel-dark/20'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </SlideIn>
        </div>
      </section>

      {/* Product Showcase Section (Alternating Left & Right Alignment) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 relative z-10 space-y-24 sm:space-y-32">
        {filteredProducts.map((product, index) => {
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

      {/* ─── SEO Content Section ─────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 pb-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 border-t border-white/5 pt-16">

          {/* Backpack / Bags Manufacturing */}
          <div className="space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl text-white-pure uppercase tracking-tight">
              TACTICAL BACKPACK &amp; BAG MANUFACTURER
            </h2>
            <p className="font-sans text-steel-gray text-sm leading-relaxed">
              MHA Industry is a leading <strong className="text-white/70">tactical backpack manufacturer</strong> and{' '}
              <strong className="text-white/70">military bag manufacturer</strong> producing fully customized OEM gear for
              defense contractors, law enforcement agencies, and wholesale distributors worldwide. Our factory produces
              MIL-SPEC military bags including{' '}
              <strong className="text-white/70">trauma backpacks</strong>,{' '}
              <strong className="text-white/70">MOLLE backpacks</strong>,{' '}
              <strong className="text-white/70">tactical assault packs</strong>,{' '}
              <strong className="text-white/70">police duty bags</strong>,{' '}
              <strong className="text-white/70">deployment duffel bags</strong>,{' '}
              <strong className="text-white/70">IFAK pouches</strong>, and{' '}
              <strong className="text-white/70">medical tactical bags</strong>.
            </p>
            <p className="font-sans text-steel-gray text-sm leading-relaxed">
              As a direct <strong className="text-white/70">OEM tactical bag supplier</strong>, we offer 100% private
              label branding, laser-cut MOLLE panel options, custom colorways, and low minimum order quantities for
              wholesale buyers. Whether you need a{' '}
              <strong className="text-white/70">custom military backpack manufacturer</strong> or a{' '}
              <strong className="text-white/70">bulk tactical bag supplier</strong>, MHA Industry delivers certified
              1000D Cordura quality directly from our Pakistan factory to US, EU, and global markets.
            </p>
            <div className="grid grid-cols-2 gap-2 pt-2">
              {[
                'Tactical Backpack Manufacturing',
                'Military Bag OEM Supplier',
                'MOLLE Backpack Manufacturer',
                'Trauma Bag Manufacturer',
                'Police Duty Bag Supplier',
                'Deployment Bag Manufacturer',
                'IFAK Pouch Manufacturer',
                'Medical Bag Manufacturing',
                'Tactical Duffel Bag Supplier',
                'Custom Bag Branding & Labeling'
              ].map(kw => (
                <span key={kw} className="font-mono text-[9px] text-amber-fire/60 uppercase tracking-wider border border-amber-fire/10 px-2 py-1 bg-amber-fire/5">{kw}</span>
              ))}
            </div>
          </div>

          {/* Vest / Plate Carrier Manufacturing */}
          <div className="space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl text-white-pure uppercase tracking-tight">
              TACTICAL VEST &amp; PLATE CARRIER MANUFACTURER
            </h2>
            <p className="font-sans text-steel-gray text-sm leading-relaxed">
              MHA Industry is a certified{' '}
              <strong className="text-white/70">tactical vest manufacturer</strong> and{' '}
              <strong className="text-white/70">plate carrier manufacturer</strong> supplying OEM combat vests and
              ballistic carrier systems to military, police, and private security forces across the USA, Europe, and
              the Middle East. Our product range includes{' '}
              <strong className="text-white/70">modular plate carriers</strong>,{' '}
              <strong className="text-white/70">laser-cut plate carriers</strong>,{' '}
              <strong className="text-white/70">combat carrier systems</strong>,{' '}
              <strong className="text-white/70">utility tactical vests</strong>, and{' '}
              <strong className="text-white/70">law enforcement duty vests</strong>.
            </p>
            <p className="font-sans text-steel-gray text-sm leading-relaxed">
              All vests and plate carriers are built to strict{' '}
              <strong className="text-white/70">MIL-SPEC standards</strong> using 1000D CORDURA nylon, YKK hardware,
              and heavy-duty MOLLE webbing. We offer{' '}
              <strong className="text-white/70">OEM tactical vest manufacturing</strong>,{' '}
              <strong className="text-white/70">private label plate carriers</strong>, and{' '}
              <strong className="text-white/70">wholesale armor vest supply</strong> with fast lead times and
              direct-from-factory pricing for bulk orders starting at 50 pieces.
            </p>
            <div className="grid grid-cols-2 gap-2 pt-2">
              {[
                'Tactical Vest Manufacturer',
                'Plate Carrier OEM Supplier',
                'Combat Vest Manufacturing',
                'Modular Plate Carrier Supplier',
                'Armor Vest Manufacturer',
                'Law Enforcement Vest Supplier',
                'MIL-SPEC Vest Manufacturing',
                'Laser-Cut Plate Carrier OEM',
                'Police Vest Manufacturer',
                'Private Label Plate Carriers'
              ].map(kw => (
                <span key={kw} className="font-mono text-[9px] text-amber-fire/60 uppercase tracking-wider border border-amber-fire/10 px-2 py-1 bg-amber-fire/5">{kw}</span>
              ))}
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};
