import React, { useState, useEffect, useRef, FormEvent, useCallback, useMemo, memo } from 'react';
import { Link, NavLink, useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence, useInView, animate, useMotionValue, useScroll, useMotionValueEvent } from 'motion/react';
import {
  Shield, MapPin, Mail, Phone, Globe, Menu, X, ChevronRight, ChevronLeft, Settings,
  Truck, Zap, Instagram, Facebook, Twitter, Linkedin, Plus, Search, ArrowRight, Factory,
  Target, Box, Activity, Grid, PenTool, Cpu, FileText, Layers, Tag, FlaskConical,
  Crosshair, HeartPulse, Siren, Backpack
} from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { handleGlobalNavClick } from '../utils/navigation';
import { SlideIn } from '../components/ui';


export const BlogPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  useSEO({
    title: 'Blogs & Insights | Tactical Gear Industry News | MHA Industry',
    description: 'Read the latest insights, manufacturing guides, and industry news from MHA Industry — your trusted tactical gear and military equipment manufacturer.',
    keywords: 'tactical gear blog, military equipment news, OEM manufacturing insights, EMS gear guide, tactical industry blog, law enforcement gear news',
    canonical: 'https://www.mhaindustry.com/blog',
    ogImage: '/hero-1.webp',

    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Blogs & Insights | Tactical Gear Industry News | MHA Industry",
        "description": "Read the latest insights, manufacturing guides, and industry news from MHA Industry — your trusted tactical gear and military equipment manufacturer.",
        "provider": {
          "@type": "Organization",
          "name": "MHA Industry Tactical Gear Manufacturer",
          "url": "https://www.mhaindustry.com"
        },
        "areaServed": "Worldwide",
        "url": "https://www.mhaindustry.com/blog"
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mhaindustry.com" },
          { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://www.mhaindustry.com/blog" }
        ]
      }
    ],
  });

  const blogs = [
    {
      id: 201,
      tag: 'TACTICAL GEAR GUIDES',
      date: 'MAR 2026',
      title: 'Complete Guide To Military Tactical Vest Selection',
      excerpt: 'Comprehensive operational guide analyzing how to select the ideal military tactical vest based on threat profile, load bearing capacity, and armor integration.',
      img: '/police.webp',
      readTime: '10 MIN READ',
      link: '/blog/military-tactical-vest-selection-guide',
      featured: true,
    },
    {
      id: 202,
      tag: 'TACTICAL GEAR GUIDES',
      date: 'MAR 2026',
      title: 'Load Bearing Vest Guide For Tactical Users',
      excerpt: 'Mastering load carriage mechanics, equipment hierarchy, and weight redistribution to eliminate musculoskeletal fatigue with a load bearing vest.',
      img: '/hero-1.webp',
      readTime: '9 MIN READ',
      link: '/blog/load-bearing-vest-guide-tactical-users',
    },
    {
      id: 203,
      tag: 'TACTICAL GEAR GUIDES',
      date: 'MAR 2026',
      title: 'Low Profile Plate Carrier Buying Guide',
      excerpt: 'A comprehensive tactical buyer’s guide breaking down low profile plate carrier features, sizing rules, slick cummerbunds, and modular placards.',
      img: '/aa-100.webp',
      readTime: '8 MIN READ',
      link: '/blog/low-profile-plate-carrier-buying-guide',
    },
    {
      id: 204,
      tag: 'TACTICAL GEAR GUIDES',
      date: 'MAR 2026',
      title: 'External Vest Carrier vs Traditional Tactical Vest',
      excerpt: 'Comparing modern external vest carrier and outer vest carrier systems with traditional tactical vests for duty ergonomics and armor deployment.',
      img: '/police.webp',
      readTime: '9 MIN READ',
      link: '/blog/external-vest-carrier-vs-traditional-tactical-vest',
    },
    {
      id: 205,
      tag: 'TACTICAL GEAR GUIDES',
      date: 'MAR 2026',
      title: 'Complete Guide To Tactical Plates And Plate Carrier Systems',
      excerpt: 'Essential technical handbook explaining tactical plates, ltc plates, ceramic ballistic materials, and plate carrier compatibility for defense personnel.',
      img: '/c-888.webp',
      readTime: '12 MIN READ',
      link: '/tactical-plates-guide',
    },
    {
      id: 206,
      tag: 'TACTICAL GEAR GUIDES',
      date: 'MAR 2026',
      title: 'Tactical Medical Bags Guide: Field Trauma Organization & IFAK Systems',
      excerpt: 'Operational handbook exploring tactical medical bags, rip-away IFAK pouches, clamshell deployment workstations, and trauma supply hierarchy.',
      img: '/military-med-11.webp',
      readTime: '14 MIN READ',
      link: '/tactical-medical-bags',
    },
    {
      id: 207,
      tag: 'TACTICAL GEAR GUIDES',
      date: 'MAR 2026',
      title: 'How to Choose Tactical Bags: Sling, Chest, Crossbody & Messenger Guide',
      excerpt: 'Evaluating tactical bag formats for everyday carry (EDC), rapid equipment indexing, ambidextrous ergonomics, and field modularity.',
      img: '/backpack.webp',
      readTime: '10 MIN READ',
      link: '/tactical-bag',
    },
    {
      id: 208,
      tag: 'TACTICAL GEAR GUIDES',
      date: 'MAR 2026',
      title: 'Tactical Backpack & MOLLE Pack Organization Guide',
      excerpt: 'Engineering guide covering heavy-duty backpack materials, PALS/MOLLE grids, ergonomic weight transfer, and choosing backpack capacities from 20L to 70L.',
      img: '/backpack.webp',
      readTime: '11 MIN READ',
      link: '/tactical-backpack',
    },
    {
      id: 209,
      tag: 'TACTICAL GEAR GUIDES',
      date: 'MAR 2026',
      title: 'Tactical Duffle Bag & Heavy Gear Deployment Guide',
      excerpt: 'Comparing deployment loadout duffels, wrap-around continuous webbing, rolling squad luggage styles, and high-capacity gear transit bags.',
      img: '/duffel-bag.webp',
      readTime: '9 MIN READ',
      link: '/tactical-duffle-bag',
    },
    {
      id: 210,
      tag: 'TACTICAL GEAR GUIDES',
      date: 'MAR 2026',
      title: 'Military Backpacks & Tactical Assault Packs Guide',
      excerpt: 'A technical analysis of combat assault packs, 3-day patrol rucks, military load carriage principles, and quick-release egress systems.',
      img: '/Tactical & Military Gear.webp',
      readTime: '10 MIN READ',
      link: '/military-backpacks-assault-packs',
    },
    {
      id: 211,
      tag: 'TACTICAL GEAR GUIDES',
      date: 'MAR 2026',
      title: 'Tactical Range Bag Guide: Firearm, Ammunition & Gear Organization',
      excerpt: 'Structuring shooting range equipment: padded handgun sleeves, magazine retention rows, fold-down cleaning stations, and rigid base panels.',
      img: '/duffel-bag.webp',
      readTime: '8 MIN READ',
      link: '/tactical-range-bag',
    },
    {
      id: 101,
      tag: 'TACTICAL GEAR GUIDE',
      date: 'SEP 2026',
      title: 'Complete Guide To Choosing Tactical Gear Manufacturers',
      excerpt: 'Essential criteria and technical benchmarks for selecting direct factory tactical gear manufacturers to produce combat-ready tactical gears.',
      img: '/hero-1.webp',
      readTime: '11 MIN READ',
      link: '/blog/choosing-tactical-gear-manufacturers',
    },
    {
      id: 102,
      tag: 'VEST ERGONOMICS',
      date: 'SEP 2026',
      title: 'How To Choose A Tactical Vest For Professional Use',
      excerpt: 'Comprehensive operational guide evaluating anatomical fit, ballistic plate carriage, cummerbund geometry, and ergonomics when selecting a tactical vest for men.',
      img: '/police.webp',
      readTime: '10 MIN READ',
      link: '/blog/choose-tactical-vest-professional-use',
      featured: true,
    },
    {
      id: 103,
      tag: 'MODULAR SYSTEMS',
      date: 'SEP 2026',
      title: 'Understanding Modular Tactical Vest Systems',
      excerpt: 'Comprehensive engineering overview of modular tactical vest systems, examining laser-cut laminate grids, quick-attach placards, and cummerbund load distribution.',
      img: '/pp-12.webp',
      readTime: '9 MIN READ',
      link: '/blog/understanding-modular-tactical-vest-systems',
    },
    {
      id: 104,
      tag: 'SECURITY & GUARD',
      date: 'SEP 2026',
      title: 'Security Vest Manufacturing Guide',
      excerpt: 'In-depth industrial guide detailing security vest manufacturing standards, reflective certification, body camera integrations, and private label guard apparel.',
      img: '/c-888.webp',
      readTime: '10 MIN READ',
      link: '/blog/security-vest-manufacturing-guide',
    },
    {
      id: 105,
      tag: 'SWAT EQUIPMENT',
      date: 'SEP 2026',
      title: 'Professional SWAT Gear Manufacturing Process',
      excerpt: 'Technical analysis of the manufacturing processes behind heavy-duty SWAT gear, tactical entry armor, breaching packs, and high-risk law enforcement equipment.',
      img: '/police.webp',
      readTime: '11 MIN READ',
      link: '/blog/professional-swat-gear-manufacturing-process',
    },
    {
      id: 106,
      tag: 'ARMOR CARRIERS',
      date: 'SEP 2026',
      title: 'How To Select The Best Plate Carrier',
      excerpt: 'Comprehensive educational analysis examining ballistic plate sizing, cut ergonomics, cummerbund stabilization, and textile durability when selecting the best plate carrier.',
      img: '/pp-12-.webp',
      readTime: '11 MIN READ',
      link: '/blog/how-to-select-best-plate-carrier',
    },
    {
      id: 28,
      tag: 'FLAGSHIP GUIDE',
      date: 'SEP 2026',
      title: 'The Ultimate Guide to Tactical Gears & Tactical Bags: Engineering, Materials & OEM Sourcing',
      excerpt: 'Comprehensive manufacturer guide on tactical gears, tactical bags, 3-day assault packs, EMS trauma bags, plate carriers, and modular MOLLE pouches by MHA Industry.',
      img: '/pp-2.webp',
      readTime: '15 MIN READ',
      link: '/blog/ultimate-guide-tactical-gears-and-bags',
      featured: true,
    },
    {
      id: 29,
      tag: 'BAGS & BACKPACKS',
      date: 'SEP 2026',
      title: 'Military Bag & Tactical Backpack Manufacturing: OEM Guide to Materials, MOLLE Systems & Custom Branding',
      excerpt: 'A factory-direct OEM guide to military bag and tactical backpack manufacturing — covering 1000D Cordura materials, laser-cut MOLLE panels, trauma bag construction, IFAK pouches, police duty bags, deployment duffels, and private label branding for wholesale buyers.',
      img: '/backpack.webp',
      readTime: '14 MIN READ',
      link: '/blog/military-bag-tactical-backpack-manufacturing',
      featured: true,
    },
    {
      id: 26,
      tag: 'MOLLE & POUCHES',
      date: 'SEP 2026',
      title: 'Tactical MOLLE Pouches & Load-Bearing Systems: OEM Manufacturing, Laser-Cut Technology & Cordura Fabric Standards',
      excerpt: 'Detailed OEM manufacturing guide for tactical MOLLE pouches — exploring laser-cut laminate technology, 1000D/500D CORDURA nylon, PALS webbing standards, automated bar-tacking, and custom pouch manufacturing for defense brands.',
      img: '/hero-3.webp',
      readTime: '12 MIN READ',
      link: '/blog/tactical-molle-pouches-manufacturing-guide',
      featured: true,
    },
    {
      id: 27,
      tag: 'ARMOR & VESTS',
      date: 'SEP 2026',
      title: 'Plate Carrier Manufacturing & Ballistic Armor Vest Supplier Guide: Materials, Quick-Release Hardware & OEM Sourcing',
      excerpt: 'Comprehensive manufacturing guide for tactical plate carriers and SWAT body armor vests — covering ESAPI plate pocket sizing, 3D ventilation mesh, ROC quick-release hardware, 1000D CORDURA, and OEM sourcing for defense brands.',
      img: '/police.webp',
      readTime: '14 MIN READ',
      link: '/blog/plate-carrier-manufacturing-armor-vest-guide',
    },
    {
      id: 20,
      tag: 'U.S. BRANDS',
      date: 'AUG 2026',
      title: 'Tactical Gear Manufacturing for U.S. Brands: Production Workflows, Quality Standards & Brand Scaling',
      excerpt: 'Discover how U.S. tactical gear brands build scalable, high-quality product lines through direct OEM factory partnerships — covering production workflows, material standards, MOQ, pricing, and brand-building.',
      img: '/hero-1.webp',
      readTime: '14 MIN READ',
      link: '/blog/tactical-gear-manufacturing-for-us-brands',
    },
    {
      id: 21,
      tag: 'DISTRIBUTION',
      date: 'AUG 2026',
      title: 'Tactical Gear Supplier for U.S. Distributors: Factory-Direct Sourcing, Margins & Private Labeling',
      excerpt: 'How U.S. tactical gear distributors find, qualify, and build long-term supply relationships with factory-direct overseas manufacturers to eliminate middlemen, improve margins, and build private-label product lines.',
      img: '/backpack.webp',
      readTime: '13 MIN READ',
      link: '/blog/tactical-gear-supplier-for-us-distributors',
    },
    {
      id: 22,
      tag: 'OEM MANUFACTURING',
      date: 'AUG 2026',
      title: 'Tactical Gear OEM for American Brands: End-to-End Production, IP Protection & Material Standards',
      excerpt: 'The definitive guide to OEM tactical gear manufacturing for American brands — covering what OEM really means, the end-to-end production process, IP protection, material standards, and launching a product line.',
      img: '/c-888.webp',
      readTime: '15 MIN READ',
      link: '/blog/tactical-gear-oem-for-american-brands',
    },
    {
      id: 23,
      tag: 'CUSTOM MANUFACTURING',
      date: 'AUG 2026',
      title: 'Custom Tactical Gear for U.S. Companies: Design Briefs, Specs, Branding & Agency Sourcing',
      excerpt: 'How U.S. brands, law enforcement agencies, defense contractors, and government suppliers commission custom tactical gear manufactured to exact specifications — from design brief to production-ready product.',
      img: '/pp-2.jpeg',
      readTime: '14 MIN READ',
      link: '/blog/custom-tactical-gear-for-us-companies',
    },
    {
      id: 24,
      tag: 'EXPORT & IMPORT',
      date: 'AUG 2026',
      title: 'Tactical Gear Exporter to the United States: Shipping, Export Docs, Duties & Customs Clearance',
      excerpt: 'How MHA Industry exports tactical and military gear from Sialkot, Pakistan to U.S. buyers — covering the complete export-import process, documentation requirements, shipping methods, and U.S. customs clearance.',
      img: '/hero-4.webp',
      readTime: '13 MIN READ',
      link: '/blog/tactical-gear-exporter-to-the-united-states',
    },
    {
      id: 25,
      tag: 'GLOBAL SOURCING',
      date: 'AUG 2026',
      title: 'How U.S. Businesses Can Source Tactical Gear Internationally: Factory Vetting, QC & Order Management',
      excerpt: 'A practical, comprehensive guide to international tactical gear sourcing for U.S. companies — covering factory discovery, quality evaluation, order management, import logistics, and building long-term supply relationships.',
      img: '/c-55.webp',
      readTime: '15 MIN READ',
      link: '/blog/how-us-businesses-source-tactical-gear-internationally',
    },
    {
      id: 10,
      tag: 'BACKPACKS & BAGS',
      date: 'AUG 2026',
      title: 'Sourcing Tactical Backpacks & Bags: A Manufacturer’s Guide to Fabrics, MOLLE Systems & OEM Customization',
      excerpt: 'Discover how a leading tactical backpack manufacturer and tactical bags manufacturer engineers load-bearing assault packs, medical holdalls, and MOLLE pouch attachments for tactical gear wholesale and private label brands.',
      img: '/backpack.webp',
      readTime: '9 MIN READ',
      link: '/blog/tactical-backpack-bags-guide',
    },
    {
      id: 11,
      tag: 'LAW ENFORCEMENT',
      date: 'AUG 2026',
      title: 'Engineering Ballistic Plate Carriers & SWAT Vests: Standards for Law Enforcement Gear Manufacturers',
      excerpt: 'An in-depth technical analysis from an experienced tactical vest manufacturer and police gear manufacturer on designing heavy-duty SWAT duty vests, law enforcement gear, and custom tactical gear for mission-critical operations.',
      img: '/police.webp',
      readTime: '11 MIN READ',
      link: '/blog/tactical-vest-police-gear-manufacturing',
    },
    {
      id: 12,
      tag: 'MILITARY UNIFORMS',
      date: 'AUG 2026',
      title: 'Military Uniform Manufacturing & Global Sourcing: How OEM Suppliers Deliver US & NATO Standard Apparel',
      excerpt: 'Learn how a certified military uniform manufacturer and military gear manufacturer produces NYCO ripstop combat uniforms, tactical trousers, and defense gear for tactical gear OEM manufacturer and tactical gear manufacturer USA partners.',
      img: '/military-uniform.webp',
      readTime: '10 MIN READ',
      link: '/blog/military-uniforms-oem-tactical-gear',
    },
    {
      id: 0,
      tag: 'TACTICAL GEAR GUIDE',
      date: 'AUG 2026',
      title: 'Essential Tactical Gear Buyer’s Guide 2026: Materials, MOLLE & Load-Bearing Standards',
      excerpt: 'A comprehensive buyer’s guide to modern tactical gear — exploring essential assault backpacks, plate carriers, MOLLE pouches, combat uniforms, EMS trauma bags, and how 1000D CORDURA fabric defines military equipment standards.',
      img: '/c-888.webp',
      readTime: '10 MIN READ',
      link: '/blog/essential-tactical-gear-buyers-guide',
    },
    {
      id: 1,
      tag: 'OEM & PRIVATE LABEL',
      date: 'AUG 2026',
      title: 'How to Choose the Right OEM Manufacturer for Your Tactical Gear Brand',
      excerpt: 'Essential strategic guide for tactical gear brand owners, defense contractors, and distributors on evaluating OEM factories — covering 1000D CORDURA materials, MOLLE precision sewing, MOQs, quality control, R&D sampling, and export compliance.',
      img: '/pp-2.jpeg',
      readTime: '11 MIN READ',
      link: '/blog/choose-right-oem-tactical-gear-manufacturer',
    },
    {
      id: 1,
      tag: 'US COMPLIANCE',
      date: 'JUL 2025',
      title: 'Berry Amendment Compliance: What US Government Buyers Need to Know About Overseas Tactical Gear Suppliers',
      excerpt: 'A comprehensive guide for DoD contracting officers, federal buyers, and prime contractors on navigating Berry Amendment requirements when sourcing specialized tactical gear from overseas OEM manufacturers.',
      img: '/hero-1.webp',
      readTime: '12 MIN READ',
      link: '/blog/berry-amendment-compliance',
    },
    {
      id: 1,
      tag: 'MANUFACTURING',
      date: 'JUL 2025',
      title: 'The Complete Guide to Tactical Gear Manufacturing: Standards, Materials & Global Sourcing',
      excerpt: 'A deep dive into how world-class tactical and military gear is engineered, tested, and manufactured — covering 1000D CORDURA, MOLLE systems, NIJ/NATO standards, OEM processes, and sourcing for US & European markets.',
      img: '/c-55.webp',
      readTime: '14 MIN READ',
      link: '/blog/tactical-gear-manufacturing-guide',
    },
    {
      id: 4,
      tag: 'MANUFACTURING',
      date: 'JUN 2025',
      title: 'How We Manufacture MIL-SPEC Tactical Bags from Raw Material to Finished Product',
      excerpt: 'An inside look at our end-to-end production workflow — from 1000D Cordura selection and precision laser cutting to MOLLE integration and multi-stage quality inspection.',
      img: '/pp-1.jpeg',
      readTime: '5 MIN READ',
      link: '/blog/manufacture-milspec-tactical-bags',
    },
    {
      id: 5,
      tag: 'OEM INSIGHTS',
      date: 'MAY 2025',
      title: 'Private Label vs OEM: What Every Tactical Brand Needs to Know Before Manufacturing',
      excerpt: 'Choosing between OEM and private label manufacturing can define your brand\'s growth trajectory. We break down the key differences, cost implications, and strategic considerations.',
      img: '/pp-2.jpeg',
      readTime: '7 MIN READ',
      link: '/blog/private-label-vs-oem-tactical-gear',
    },
    {
      id: 6,
      tag: 'MATERIALS',
      date: 'APR 2025',
      title: 'Cordura vs Ripstop vs Oxford: The Ultimate Guide to Tactical Fabric Selection',
      excerpt: 'Not all tactical fabrics are created equal. We compare the three most popular base materials used in military and law enforcement gear production.',
      img: '/pp-3.jpeg',
      readTime: '6 MIN READ',
      link: '/blog/tactical-fabric-selection-guide',
    },
    {
      id: 7,
      tag: 'EMS GEAR',
      date: 'MAR 2025',
      title: 'Designing EMS Bags That Save Lives: Key Features Every Paramedic Bag Must Have',
      excerpt: 'Speed, organization, and durability are non-negotiable in EMS operations. Here\'s a deep-dive into what separates a professional paramedic bag from the rest.',
      img: '/pp-4.jpeg',
      readTime: '5 MIN READ',
      link: '/blog/designing-ems-paramedic-bags',
    },
    {
      id: 8,
      tag: 'INDUSTRY NEWS',
      date: 'FEB 2025',
      title: 'MHA Industry at EMS World Expo USA 2025: Key Takeaways',
      excerpt: 'We joined thousands of emergency medical professionals in Las Vegas. Here\'s what we learned about the evolving needs of first responders globally.',
      img: '/pp-5.jpeg',
      readTime: '4 MIN READ',
      link: '/blog/ems-world-expo-usa-takeaways',
    },
    {
      id: 9,
      tag: 'QUALITY CONTROL',
      date: 'JAN 2025',
      title: 'Our 7-Stage QC Process: Why Every MHA Product Passes International Standards',
      excerpt: 'Quality is not a checkpoint — it\'s embedded in every stage of our production. From pattern grading to stress testing, we explain how we maintain zero-defect output.',
      img: '/pp-6.jpeg',
      readTime: '6 MIN READ',
      link: '/blog/7-stage-qc-process-tactical-gear',
    },
  ];

  const categories = [
    'ALL',
    'TACTICAL GEAR GUIDES',
    'TACTICAL GEAR MANUFACTURING GUIDES',
    'MOLLE & TACTICAL GEAR',
    'ARMOR & VESTS',
    'OEM & PRIVATE LABEL',
    'U.S. MARKET & COMPLIANCE',
    'MATERIALS & QUALITY'
  ];

  const filteredBlogs = useMemo(() => {
    if (selectedCategory === 'ALL') return blogs;
    return blogs.filter((blog) => {
      const tag = blog.tag.toUpperCase();
      const title = blog.title.toUpperCase();
      const cat = selectedCategory.toUpperCase();

      if (cat === 'TACTICAL GEAR GUIDES') {
        return (
          tag === 'TACTICAL GEAR GUIDES' ||
          tag.includes('TACTICAL GEAR GUIDE') ||
          title.includes('MILITARY TACTICAL VEST') ||
          title.includes('LOAD BEARING VEST') ||
          title.includes('LOW PROFILE PLATE CARRIER') ||
          title.includes('EXTERNAL VEST CARRIER') ||
          title.includes('TACTICAL PLATES')
        );
      }

      if (cat === 'TACTICAL GEAR MANUFACTURING GUIDES') {
        return (
          tag.includes('TACTICAL GEAR GUIDE') ||
          tag.includes('VEST ERGONOMICS') ||
          tag.includes('MODULAR SYSTEMS') ||
          tag.includes('SECURITY & GUARD') ||
          tag.includes('SWAT EQUIPMENT') ||
          tag.includes('ARMOR CARRIERS') ||
          tag.includes('FLAGSHIP GUIDE') ||
          tag.includes('MANUFACTURING') ||
          title.includes('CHOOSING TACTICAL GEAR') ||
          title.includes('CHOOSE A TACTICAL VEST') ||
          title.includes('MODULAR TACTICAL VEST') ||
          title.includes('SECURITY VEST') ||
          title.includes('SWAT GEAR') ||
          title.includes('BEST PLATE CARRIER')
        );
      }

      if (cat === 'MOLLE & TACTICAL GEAR') {
        return (
          tag.includes('MOLLE') ||
          tag.includes('BACKPACKS') ||
          tag.includes('UNIFORMS') ||
          tag.includes('EMS') ||
          title.includes('MOLLE') ||
          title.includes('BACKPACK') ||
          title.includes('BAGS') ||
          title.includes('UNIFORM')
        );
      }

      if (cat === 'ARMOR & VESTS') {
        return (
          tag.includes('ARMOR') ||
          tag.includes('VEST') ||
          tag.includes('LAW ENFORCEMENT') ||
          title.includes('PLATE CARRIER') ||
          title.includes('VEST') ||
          title.includes('BALLISTIC') ||
          title.includes('SWAT')
        );
      }

      if (cat === 'OEM & PRIVATE LABEL') {
        return (
          tag.includes('OEM') ||
          tag.includes('PRIVATE LABEL') ||
          tag.includes('CUSTOM') ||
          tag.includes('TACTICAL GEAR GUIDE') ||
          title.includes('OEM') ||
          title.includes('PRIVATE LABEL') ||
          title.includes('CUSTOM') ||
          title.includes("BUYER'S GUIDE")
        );
      }

      if (cat === 'U.S. MARKET & COMPLIANCE') {
        return (
          tag.includes('U.S.') ||
          tag.includes('DISTRIBUTION') ||
          tag.includes('COMPLIANCE') ||
          tag.includes('EXPORT') ||
          tag.includes('GLOBAL') ||
          title.includes('U.S.') ||
          title.includes('AMERICAN') ||
          title.includes('UNITED STATES') ||
          title.includes('BERRY AMENDMENT') ||
          title.includes('EXPORTER') ||
          title.includes('DISTRIBUTOR') ||
          title.includes('SOURCING')
        );
      }

      if (cat === 'MATERIALS & QUALITY') {
        return (
          tag.includes('MATERIALS') ||
          tag.includes('QUALITY') ||
          tag.includes('NEWS') ||
          title.includes('FABRIC') ||
          title.includes('QC') ||
          title.includes('CORDURA') ||
          title.includes('EXPO') ||
          title.includes('QUALITY')
        );
      }

      return tag === cat;
    });
  }, [selectedCategory, blogs]);

  const featuredPost = filteredBlogs[0];
  const gridPosts = filteredBlogs.slice(1);

  return (
    <div className="bg-forge-black min-h-screen pt-20 pb-12 relative">

      {/* Background Hero */}
      <section className="relative overflow-hidden pt-16 pb-28 border-b border-white/5">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img src="/hero-4.webp" alt="Blog Background" className="w-full h-full object-cover max-sm:object-right opacity-[0.08] mix-blend-luminosity grayscale" />
          <div className="absolute inset-0 bg-gradient-to-b from-forge-black via-transparent to-forge-black opacity-90" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <SlideIn from="left">
            <span className="font-mono text-[10px] tracking-[0.5em] text-amber-fire uppercase mb-6 block">MHA INDUSTRY · INSIGHTS &amp; UPDATES</span>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-display leading-[0.9] uppercase tracking-tighter text-white-pure">
              TACTICAL <span className="text-amber-fire drop-shadow-[0_0_15px_rgba(255,106,0,0.2)]">INTEL.</span>
            </h1>
            <p className="mt-8 max-w-3xl font-sans text-steel-gray text-base md:text-lg font-light leading-relaxed">
              Industry insights, manufacturing guides, and gear intelligence from MHA Industry — your front-line partner in tactical equipment manufacturing.
            </p>
          </SlideIn>
          <SlideIn from="bottom" delay={0.2}>
            <div className="mt-10 flex items-center gap-3 border-t border-white/5 pt-8 overflow-x-auto pb-2 max-w-full">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`font-mono text-[9px] px-4 py-2 border uppercase tracking-widest transition-all whitespace-nowrap cursor-pointer ${isActive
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

      {/* Blog Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 relative z-10">

        {/* Featured Post */}
        {featuredPost && (
          <SlideIn from="bottom">
            <div className="mb-12 group relative border border-white/5 hover:border-amber-fire/30 transition-all duration-700 overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="relative h-80 lg:h-auto overflow-hidden">
                  <img src={featuredPost.img} alt={featuredPost.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 opacity-70 group-hover:opacity-100" />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-forge-black/80 lg:block hidden" />
                  <div className="absolute inset-0 bg-gradient-to-t from-forge-black/80 to-transparent lg:hidden" />
                  <div className="absolute top-4 left-4">
                    <span className="font-mono text-[8px] px-3 py-1.5 bg-amber-fire text-forge-black uppercase tracking-widest font-black">NEW · FEATURED</span>
                  </div>
                </div>
                <div className="flex flex-col justify-center p-8 md:p-12 bg-steel-dark/20">
                  <div className="flex flex-wrap items-center gap-4 mb-6">
                    <span className="font-mono text-[9px] px-3 py-1 bg-amber-fire text-forge-black uppercase tracking-widest font-black">{featuredPost.tag}</span>
                    <span className="font-mono text-[9px] text-white/30 uppercase tracking-widest">{featuredPost.date}</span>
                    <span className="font-mono text-[9px] text-white/20 uppercase tracking-widest">{featuredPost.readTime}</span>
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl lg:text-4xl text-white-pure uppercase leading-tight mb-6 group-hover:text-amber-fire transition-colors duration-500">{featuredPost.title}</h2>
                  <p className="font-sans text-steel-gray text-sm leading-relaxed mb-8">{featuredPost.excerpt}</p>
                  <Link to={featuredPost.link || '#'} className="inline-flex items-center gap-2 font-mono text-[10px] text-amber-fire uppercase tracking-widest border border-amber-fire/30 px-5 py-3 w-fit hover:bg-amber-fire hover:text-forge-black transition-all group/read">
                    READ FULL ARTICLE <ChevronRight size={12} className="group-hover/read:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-amber-fire group-hover:w-full transition-all duration-700" />
            </div>
          </SlideIn>
        )}

        {/* Grid Posts */}
        {gridPosts.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {gridPosts.map((post, i) => {
              const CardWrapper = ({ children }: { children: React.ReactNode }) =>
                post.link ? (
                  <Link to={post.link} className="group relative border border-white/5 hover:border-amber-fire/30 transition-all duration-700 overflow-hidden flex flex-col h-full bg-steel-dark/10 hover:bg-steel-dark/20">
                    {children}
                  </Link>
                ) : (
                  <div className="group relative border border-white/5 hover:border-amber-fire/30 transition-all duration-700 overflow-hidden flex flex-col h-full bg-steel-dark/10 hover:bg-steel-dark/20">
                    {children}
                  </div>
                );

              return (
                <SlideIn key={post.id} from="bottom" delay={i * 0.03}>
                  <CardWrapper>
                    {/* Image */}
                    <div className="relative h-52 overflow-hidden">
                      <img
                        src={post.img}
                        alt={post.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 opacity-60 group-hover:opacity-90"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-steel-dark via-transparent to-transparent" />
                      <span className="absolute top-4 left-4 font-mono text-[8px] px-3 py-1.5 bg-amber-fire text-forge-black uppercase tracking-widest font-black">{post.tag}</span>
                    </div>

                    {/* Content */}
                    <div className="flex flex-col flex-1 p-6">
                      <div className="flex items-center gap-4 mb-4">
                        <span className="font-mono text-[9px] text-white/30 uppercase tracking-widest">{post.date}</span>
                        <div className="w-1 h-1 bg-white/10 rounded-full" />
                        <span className="font-mono text-[9px] text-white/20 uppercase tracking-widest">{post.readTime}</span>
                      </div>
                      <h3 className="font-display text-lg md:text-xl text-white-pure uppercase leading-tight mb-4 group-hover:text-amber-fire transition-colors duration-500 flex-1">{post.title}</h3>
                      <p className="font-sans text-steel-gray text-xs leading-relaxed mb-6 line-clamp-2">{post.excerpt}</p>
                      {post.link ? (
                        <span className="inline-flex items-center gap-2 font-mono text-[10px] text-amber-fire uppercase tracking-widest group-hover:gap-4 transition-all">
                          READ ARTICLE <ChevronRight size={10} className="group-hover:translate-x-1 transition-transform" />
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-2 font-mono text-[10px] text-white/30 uppercase tracking-widest cursor-default">
                          COMING SOON <ChevronRight size={10} />
                        </span>
                      )}
                    </div>
                    <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-amber-fire group-hover:w-full transition-all duration-700" />
                  </CardWrapper>
                </SlideIn>
              );
            })}
          </div>
        )}

        {/* Subscribe / Stay Updated */}
        <SlideIn from="bottom">
          <div className="mt-24 p-12 md:p-20 border border-white/5 bg-steel-dark/10 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-amber-fire/30" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-amber-fire/30" />
            <span className="font-mono text-[10px] tracking-[0.4em] text-amber-fire uppercase block mb-4">Stay in the Loop</span>
            <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tighter text-white-pure mb-6">
              MORE <span className="text-amber-fire">CONTENT INCOMING.</span>
            </h2>
            <p className="text-steel-gray font-sans text-base md:text-lg font-light leading-relaxed max-w-2xl mx-auto mb-10 uppercase tracking-wide">
              We are actively building our knowledge base. Detailed articles on tactical manufacturing, material science, and OEM strategies are in development.
            </p>
            <Link to="/contact" className="group relative inline-flex items-center gap-4 bg-amber-fire text-forge-black font-mono text-sm uppercase tracking-[0.2em] px-10 py-4 font-bold hover:shadow-[0_0_40px_rgba(255,106,0,0.4)] transition-all overflow-hidden">
              <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
              GET IN TOUCH
              <ChevronRight size={18} />
            </Link>
          </div>
        </SlideIn>
      </section>
    </div>
  );
};


