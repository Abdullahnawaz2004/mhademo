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
import { SlideIn, Counter } from '../components/ui';


export const AboutPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  useSEO({
    title: 'About MHA Industry | 30+ Years Tactical Gear Manufacturing Legacy',
    description: 'Founded in 1990, MHA Industry is a Sialkot-based tactical gear manufacturer with over 30 years of experience. Trusted by defense forces, law enforcement, and EMS professionals in 30+ countries worldwide.',
    keywords: 'about MHA Industry, tactical gear manufacturer history, Sialkot Pakistan manufacturer, Muhammad Hammad Arif, military gear company, defense equipment manufacturer, 30 years tactical manufacturing, EMS gear company, law enforcement equipment maker',
    canonical: 'https://www.mhaindustry.com/about',
    ogImage: '/hero-2.webp',

    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "About MHA Industry | 30+ Years Tactical Gear Manufacturing Legacy",
        "description": "Founded in 1990, MHA Industry is a Sialkot-based tactical gear manufacturer with over 30 years of experience. Trusted by defense forces, law enforcement, and EMS professionals in 30+ countries worldwide.",
        "provider": {
          "@type": "Organization",
          "name": "MHA Industry Tactical Gear Manufacturer",
          "url": "https://www.mhaindustry.com"
        },
        "areaServed": "Worldwide",
        "url": "https://www.mhaindustry.com/about"
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mhaindustry.com" },
          { "@type": "ListItem", "position": 2, "name": "About", "item": "https://www.mhaindustry.com/about" }
        ]
      }
    ],
  });

  const team = [
    { name: "Muhammad Arif", role: "Founder & Chairman", desc: "The visionary who established our foundation in 1990, specializing in premium glove manufacturing." },
    { name: "Muhammad Hammad Arif", role: "Owner", desc: "Leading the transition to tactical gear since 2010, focusing on precision R&D and global expansion." },
    { name: "Asif Raza", role: "Head of R&D / Production", desc: "The technical lead behind our pattern-making and stringent material testing protocols." },
    { name: "Muhammad Usman", role: "International Marketing Manager", desc: "Driving MHA's presence across 30+ countries through strategic international relations." },
    { name: "Muhammad Hamid Arif", role: "Director of International Relations", desc: "Spearheading global partnerships and international strategic operations for overseas defense markets." }
  ];

  return (
    <div className="bg-forge-black min-h-screen pt-20 pb-12 relative">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img src="/hero-2.webp" alt="Background" loading="lazy" decoding="async" className="w-full h-full object-cover max-sm:object-right opacity-[0.04] mix-blend-luminosity grayscale" />
        <div className="absolute inset-0 bg-gradient-to-b from-forge-black via-transparent to-forge-black opacity-90" />
      </div>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-10 md:py-16 relative z-10 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <SlideIn from="left">
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-display leading-[0.9] mb-12 uppercase tracking-tighter">
              TACTICAL <br /><span className="text-amber-fire drop-shadow-[0_0_40px_rgba(255,106,0,0.4)]">LEGACY.</span>
            </h1>
            <div className="space-y-8">
              <p className="font-mono text-white-pure font-bold text-sm md:text-lg tracking-widest uppercase leading-relaxed">
                From a specialized glove manufacturer in 1990 to a global defense production hub.
              </p>
              <div className="h-[1px] w-24 bg-amber-fire" />
              <p className="text-steel-gray text-lg leading-relaxed">
                Under the strategic leadership of our CEO, Muhammad Hammad Arif, we have pioneered the integration of traditional craftsmanship with cutting-edge manufacturing technologies. Since 2010, we have expanded our operational footprint to over 30 countries, delivering elite-level equipment that empowers defense and security professionals worldwide.
              </p>
            </div>
          </SlideIn>

          <SlideIn from="right" delay={0.2}>
            <div className="relative h-[600px] w-full rounded border border-white/10 group overflow-hidden">
              <img src="/aa-100.webp" alt="Tactical Manufacturing" className="w-full h-full object-cover grayscale opacity-80 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-forge-black to-transparent opacity-80" />

              {/* Stats Overlay */}
              <div className="absolute bottom-0 left-0 w-full p-8 grid grid-cols-2 gap-6 bg-forge-black/80 backdrop-blur-md border-t border-white/10">
                {[
                  { label: "YEARS EXP", val: "34", suffix: "+" },
                  { label: "COUNTRIES", val: "30", suffix: "+" },
                  { label: "EMPLOYEES", val: "250", suffix: "+" },
                  { label: "PRECISION", val: "99", suffix: "%" }
                ].map((stat, i) => (
                  <div key={i} className="relative group overflow-hidden">
                    <span className="text-4xl md:text-5xl font-display text-amber-fire mb-1 block flex items-end">
                      <Counter value={stat.val} />
                      <span className="text-2xl mb-1 ml-1">{stat.suffix}</span>
                    </span>
                    <p className="spec-label text-[10px] opacity-80">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </SlideIn>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="bg-steel-dark/30 py-24 border-y border-white/5 relative z-10 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12">
          <SlideIn from="left">
            <div className="p-12 border-l border-amber-fire bg-forge-black/80 h-full relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-fire/5 blur-3xl rounded-full group-hover:bg-amber-fire/20 transition-all duration-700" />
              <h3 className="text-4xl mb-8 font-display relative z-10">SUPERIOR PROTECTION</h3>
              <p className="text-steel-gray text-lg font-light leading-relaxed uppercase relative z-10">
                To deliver mission-critical gear that exceeds international standards, ensuring the safety and performance of those who serve in the most challenging environments.
              </p>
            </div>
          </SlideIn>
          <SlideIn from="right">
            <div className="p-12 border-l border-white/20 bg-forge-black/80 h-full relative overflow-hidden group">
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/5 blur-3xl rounded-full group-hover:bg-white/10 transition-all duration-700" />
              <h3 className="text-4xl mb-8 font-display relative z-10">GLOBAL BENCHMARK</h3>
              <p className="text-steel-gray text-lg font-light leading-relaxed uppercase relative z-10">
                To be the undisputed leader in tactical equipment manufacturing, recognized globally for innovation, reliability, and precision engineering.
              </p>
            </div>
          </SlideIn>
        </div>
      </section>

      {/* CEO Message / Commander's Briefing */}
      <section className="max-w-7xl mx-auto px-6 py-32 relative z-10 border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <SlideIn from="bottom">
            <div className="space-y-12">
              <div className="flex flex-col items-center text-center gap-6">
                <h3 className="text-4xl md:text-6xl font-display text-white-pure uppercase tracking-tighter leading-none">MESSAGE FROM <span className="text-amber-fire animate-glow">THE OWNER.</span></h3>
              </div>

              <div className="space-y-10">
                <div className="relative text-center md:text-left">
                  <span className="hidden md:block absolute -left-12 top-0 text-7xl font-display text-amber-fire/10 leading-none select-none">"</span>
                  <p className="text-white-pure text-xl md:text-2xl font-light leading-relaxed uppercase tracking-wide italic">
                    I, Muhammad Hammad Arif, Owner of MHA Industry, entered to this business field in 2010. I dedicated much of my early career to the product development department that includes enhancing my skills in draft design, pattern making and product stitching.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <p className="text-steel-gray text-sm md:text-base font-light leading-relaxed uppercase tracking-widest opacity-80">
                    This hands-on experience had been invaluable, allowing me to understand the intricacies of our products and communicate effectively with our customers to meet their exact needs. It also enabled me to guide our staff efficiently when they face challenges.
                  </p>
                  <p className="text-steel-gray text-sm md:text-base font-light leading-relaxed uppercase tracking-widest opacity-80">
                    After spending several years under my father’s supervision, I officially entered the marketing field in 2014 and started my own firm. With over 10 years of field experience, I now lead MHA Industry with complete focus on quality, innovation, and customer satisfaction.
                  </p>
                </div>

                <div className="p-10 bg-amber-fire/5 border border-amber-fire/20 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-2 opacity-5">
                    <Shield size={120} className="text-amber-fire" />
                  </div>
                  <p className="text-white-pure text-lg font-light leading-relaxed uppercase tracking-widest text-center relative z-10">
                    "Since our inception, we have concentrated on developing and producing superior quality tactical gear for <Link to="/military-gear-manufacturer" className="text-amber-fire hover:underline font-medium">military</Link>, <Link to="/police-gear-manufacturer" className="text-amber-fire hover:underline font-medium">police</Link>, law enforcement, airsoft, paintball, hunting, and the outdoor industry."
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <p className="text-steel-gray text-sm md:text-base font-light leading-relaxed uppercase tracking-widest opacity-80">
                    We are fully committed to comprehend and then meet the exact requirements of our valued clients, consistently exceeding their expectations. Our adherence to timely delivery schedules and competitive pricing has earned us a large and loyal client base worldwide.
                  </p>
                  <p className="text-steel-gray text-sm md:text-base font-light leading-relaxed uppercase tracking-widest opacity-80">
                    Customers find us easy to work with due to our understanding of industry terms, styles, and materials. Often, we can develop products using only photos, website links, and spec sheets, demonstrating our expertise and efficiency.
                  </p>
                </div>

                <div className="pt-16 border-t border-white/5">
                  <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="flex flex-col gap-2 text-center md:text-left">
                      <div className="font-display text-4xl text-white-pure uppercase tracking-tighter mb-1">MUHAMMAD HAMMAD ARIF</div>
                      <div className="font-mono text-xs text-amber-fire uppercase tracking-[0.3em]">OWNER, MHA Industry</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SlideIn>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="max-w-7xl mx-auto px-6 py-32 relative z-10">
        <SlideIn from="bottom">
          <div className="text-center mb-24">
            <h2 className="text-5xl md:text-7xl">LEADERSHIP <span className="text-amber-fire">TEAM.</span></h2>
          </div>
        </SlideIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {team.map((member, i) => (
            <SlideIn key={i} from="bottom" delay={i * 0.1}>
              <div className="group relative p-8 border border-white/5 bg-steel-dark/40 backdrop-blur-sm hover:border-amber-fire/30 transition-all duration-500 h-full flex flex-col justify-between">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 group-hover:text-amber-fire transition-all font-display text-6xl pointer-events-none select-none">
                  {`0${i + 1}`}
                </div>
                <div>
                  <h4 className="text-2xl mb-2 group-hover:text-amber-fire transition-colors relative z-10">{member.name}</h4>
                  <p className="spec-label text-amber-fire/60 mb-6 relative z-10">{member.role}</p>
                </div>
                <p className="text-sm text-steel-gray font-light leading-relaxed relative z-10 border-t border-white/10 pt-6 mt-auto">{member.desc}</p>
              </div>
            </SlideIn>
          ))}
        </div>
      </section>

      {/* Quality Control Section */}
      <section className="bg-blueprint-blue/10 py-32 overflow-hidden relative z-10 border-t border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(#ff730005_1px,transparent_1px)] [background-size:20px_20px]" />

        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <div className="flex flex-col items-center text-center">
            <SlideIn from="bottom">
              <div>
                <h2 className="text-5xl md:text-7xl mb-12 uppercase leading-tight">PRECISION <br />IS NOT <span className="text-white-pure animate-glow">OPTIONAL.</span></h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-6 text-left">
                  {[
                    "Stringent Material stress testing",
                    "Computerized Stitch density verification",
                    "Advanced CAD/CAM pattern accuracy",
                    "Final deployment-ready visual inspection"
                  ].map((qc, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <div className="w-2 h-2 bg-amber-fire rounded-full" />
                      <span className="font-mono text-sm tracking-widest text-steel-gray uppercase">{qc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </SlideIn>
          </div>
        </div>
      </section>
    </div>
  );
};

