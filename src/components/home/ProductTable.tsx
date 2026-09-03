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
      id: "mha-phantom-plate-carrier",
      name: "MHA Phantom Plate Carrier",
      desc: "Advanced, low-profile armor carrier from a direct tactical vest manufacturer. Features heavy-duty load-bearing MOLLE webbing, quick-release buckles, and 3D mesh padding engineered for tactical equipment suppliers.",
      cat: "GEAR",
      img: "/n15.webp",
      material: "1000D CORDURA", moq: "50 PCS", lead: "14-21 DAYS"
    },
    {
      id: "mha-phantom-elite-plate-carrier",
      name: "MHA PHANTOM™ Elite Plate Carrier",
      desc: "Sleek, low-profile ballistic carrier crafted by a certified tactical vest manufacturer and custom tactical gear manufacturer for military and police gear buyers.",
      cat: "GEAR",
      img: "/pp-12-.webp",
      material: "KINETIC POLYMER", moq: "50 PCS", lead: "14-21 DAYS"
    },
    {
      id: "mha-predator-combat-carrier-system",
      name: "MHA PREDATOR™ Combat Carrier System",
      desc: "Heavy-duty tactical combat carrier system manufactured by a premier military gear manufacturer, offering modular MOLLE attachment options for law enforcement gear buyers.",
      cat: "GEAR",
      img: "/pp-13-.webp",
      material: "1000D CORDURA", moq: "50 PCS", lead: "10 DAYS"
    },
    {
      id: "mha-sentinel-modular-plate-carrier",
      name: "MHA SENTINEL™ Modular Plate Carrier",
      desc: "Premium modular plate carrier system designed by an experienced tactical equipment supplier for global tactical gear wholesale and private label tactical gear brands.",
      cat: "GEAR",
      img: "/pp-14-.webp",
      material: "TCCC GRADE", moq: "50 PCS", lead: "12 DAYS"
    },
    {
      id: "mha-fusion-woodland-digital-combat-carrier",
      name: "MHA FUSION™ Woodland Digital Combat Carrier",
      desc: "Heavy-duty combat vest in digital green camo with integrated mag pouches and quick-release modular attachment options.",
      cat: "GEAR",
      img: "/pp-17.webp",
      material: "1000D CORDURA", moq: "50 PCS", lead: "15 DAYS"
    },
    {
      id: "mha-first-responder-plate-carrier",
      name: "MHA FIRST RESPONDER Plate Carrier",
      desc: "High-visibility tactical plate carrier designed for emergency rescue operations, civilian defense, or tactical medics.",
      cat: "GEAR",
      img: "/pp-19.webp",
      material: "1000D CORDURA", moq: "50 PCS", lead: "14 DAYS"
    },
    {
      id: "mha-mission-ready-plate-carrier",
      name: "MHA Mission Ready Plate Carrier",
      desc: "Professional plate carrier in tactical coyote brown featuring integrated magazine pockets and heavy-duty load webbing.",
      cat: "GEAR",
      img: "/pp-21.webp",
      material: "1000D CORDURA", moq: "50 PCS", lead: "14 DAYS"
    },
    {
      id: "mha-modular-combat-plate-carrier",
      name: "MHA Modular Combat Plate Carrier",
      desc: "Sleek black combat plate carrier featuring advanced laser-cut MOLLE slots and quick-release tactical buckles.",
      cat: "GEAR",
      img: "/pp-27.webp",
      material: "1000D BALLISTIC NYLON", moq: "50 PCS", lead: "14 DAYS"
    },
    {
      id: "mha-defender-x-tactical-vest",
      name: "MHA Defender-X Tactical Vest",
      desc: "Modular, high-durability tactical vest designed to distribute heavy combat loads and accommodate ballistic plates.",
      cat: "GEAR",
      img: "/pp-10.jpeg",
      material: "1000D CORDURA", moq: "50 PCS", lead: "15 DAYS"
    },
    {
      id: "mha-tactical-duty-vest",
      name: "MHA Tactical Duty Vest",
      desc: "High-strength mesh combat vest equipped with multiple utility pockets, ammunition slots, and adjustable shoulder straps.",
      cat: "GEAR",
      img: "/pp-32-removebg-preview.webp",
      baseScale: 1.5,
      material: "REINFORCED BALLISTIC MESH", moq: "50 PCS", lead: "15 DAYS"
    },
    {
      id: "mha-shield-concealable-armor-vest",
      name: "MHA SHIELD™ Concealable Armor Vest",
      desc: "Ultra-lightweight concealable body armor vest carrier designed for executive protection, undercover law enforcement, and private security detail.",
      cat: "GEAR",
      img: "/pp-8-removebg-preview.webp",
      baseScale: 1.5,
      material: "RIPSTOP NYLON / HYPALON", moq: "50 PCS", lead: "12 DAYS"
    },
    {
      id: "mha-vanguard-tactical-chest-rig",
      name: "MHA Vanguard Tactical Chest Rig",
      desc: "Lightweight, high-capacity chest rig system with H-harness configuration, integrated magazine mag inserts, and rapid-detach utility buckles.",
      cat: "GEAR",
      img: "/c-888.webp",
      material: "500D CORDURA LAMINATE", moq: "50 PCS", lead: "10 DAYS"
    },
    {
      id: "mha-security-operations-vest",
      name: "MHA Security Operations Vest",
      desc: "Heavy-duty police & security utility vest featuring ID patch panels, radio holster, tactical belt loops, and high-tenacity reinforced stitching.",
      cat: "GEAR",
      img: "/pp-7-removebg-preview.webp",
      material: "1000D REINFORCED NYLON", moq: "50 PCS", lead: "14 DAYS"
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

