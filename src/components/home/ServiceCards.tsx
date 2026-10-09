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
import { SlideIn } from '../../components/ui';
import { CategoryEnquireModal } from '../../components/modals';


export const ServiceCards = ({ isPakistan = false }: { isPakistan?: boolean }) => {
  const [selectedCategory, setSelectedCategory] = useState<{ title: string; desc: string; bgImg: string } | null>(null);

  const services = [
    {
      title: "Tactical & Military Gear",
      desc: "High-performance tactical vests, plate carriers, tactical backpacks, and MOLLE pouches engineered for durability, ergonomics, and mission success by a trusted tactical gear manufacturer.",
      icon: <Crosshair size={40} />,
      bgImg: "/Tactical & Military Gear.webp"
    },
    {
      title: "Military Medical Gear",
      desc: "Precision-engineered EMS trauma kits, IFAK pouches, and medical holdalls built to withstand extreme conditions while ensuring rapid field accessibility.",
      icon: <HeartPulse size={40} />,
      bgImg: "/military-med-11.webp"
    },
    {
      title: "Police & Law Enforcement Gear",
      desc: "Specialized duty belts, holsters, and SWAT gear from a certified law enforcement gear manufacturer — combining advanced protection with maximum operational mobility.",
      icon: <Siren size={40} />,
      bgImg: "/c-888.webp"
    },
    {
      title: "Tactical Accessories",
      desc: "Essential combat support accessories including MOLLE pouches, headwear, and modular attachments — designed for climate protection and high operational readiness.",
      icon: <Backpack size={40} />,
      bgImg: "/headwear.webp"
    }
  ];

  const handleEnquireClick = (e: React.MouseEvent, service: { title: string; desc: string; bgImg: string }) => {
    if (isPakistan) {
      handleGlobalNavClick(e, '#contact');
    } else {
      setSelectedCategory(service);
    }
  };

  return (
    <section id="services" className="bg-steel-dark pt-24 pb-10 md:py-32 diagonal-cut-top diagonal-cut-bottom relative overflow-hidden">
      {/* Graphic Enhancement: Technical Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] [background-size:32px_32px] opacity-60" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center mb-12 md:mb-24 gap-8">
          <SlideIn from="bottom">
            <div className="pt-4 md:pt-0">
              <h2 className="text-4xl md:text-7xl leading-tight mb-6 md:mb-8">FEATURED <span className="text-amber-fire animate-glow">CATEGORIES.</span></h2>
              <p className="font-sans text-steel-gray text-base md:text-lg font-light leading-relaxed max-w-2xl mx-auto">
                All manufacturing is performed in-house using heavy-duty industrial machinery, ensuring zero-tolerance precision for defense, law enforcement, and medical forces.
              </p>
            </div>
          </SlideIn>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {services.map((service, i) => {
            const pageLinks = [
              { path: '/tactical-vest-manufacturer', label: 'Tactical Vests' },
              { path: '/tactical-medical-bags', label: 'Medical Bags' },
              { path: '/police-gear-manufacturer', label: 'Police Gear' },
              { path: '/tactical-backpack', label: 'Tactical Backpacks' }
            ];
            const activeLink = pageLinks[i];
            return (
              <SlideIn
                key={i}
                from={i % 2 === 0 ? "left" : "right"}
                delay={i * 0.15}
              >
                <motion.div
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="bg-forge-black border border-steel-gray/10 p-8 relative overflow-hidden group industrial-border h-full flex flex-col justify-between"
                >
                  {/* Background Image with dark overlay */}
                  <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                    <img
                      src={service.bgImg}
                      alt={service.title || "Tactical Category"}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover opacity-[0.45] group-hover:opacity-[0.75] group-hover:scale-110 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forge-black via-forge-black/75 to-forge-black/15" />
                  </div>

                  <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-10">
                    <div className="absolute top-[-50%] left-[-100%] w-[50%] h-[200%] bg-amber-fire/10 rotate-45 transition-transform duration-700 group-hover:translate-x-[500%]" />
                  </div>

                  <div className="relative z-20 h-full flex flex-col">
                    <div className="text-amber-fire mb-6 transform transition-transform group-hover:scale-125 group-hover:rotate-12 duration-500">
                      {service.icon}
                    </div>
                    <h3 className="text-2xl mb-4 tracking-tight group-hover:text-amber-fire transition-colors">{service.title}</h3>
                    <p className="font-sans text-steel-gray mb-6 text-sm font-light leading-relaxed">
                      {service.desc}
                    </p>
                    <div className="flex items-center justify-start gap-4 mt-auto pt-6 border-t border-white/5 w-full">
                      <button
                        type="button"
                        onClick={(e) => handleEnquireClick(e, service)}
                        className="shrink-0 h-8 group/btn flex items-center justify-center gap-1 font-mono text-[9px] uppercase tracking-wider bg-transparent text-amber-fire font-bold hover:text-white transition-all duration-300 rounded-none text-center cursor-pointer"
                      >
                        <span>ENQUIRE</span>
                        <ChevronRight size={12} className="group-hover/btn:translate-x-0.5 transition-transform flex-shrink-0" />
                      </button>
                      <span className="text-white/20">|</span>
                      <Link 
                        to={activeLink.path}
                        className="shrink-0 h-8 group/btn flex items-center justify-center gap-1 font-mono text-[9px] uppercase tracking-wider bg-transparent text-steel-gray font-bold hover:text-amber-fire transition-all duration-300 rounded-none text-center cursor-pointer"
                      >
                        <span>VIEW {activeLink.label}</span>
                        <ArrowRight size={12} className="group-hover/btn:translate-x-0.5 transition-transform flex-shrink-0" />
                      </Link>
                    </div>
                  </div>

                  <div className="absolute bottom-0 left-0 w-0 h-1 bg-amber-fire transition-all duration-500 group-hover:w-full shadow-[0_0_15px_rgba(255,106,0,0.8)] z-20" />
                </motion.div>
              </SlideIn>
            );
          })}
        </div>
      </div>

      {/* Category Enquire Pop-Up Modal - Only rendered outside Pakistan */}
      {!isPakistan && (
        <CategoryEnquireModal
          category={selectedCategory}
          onClose={() => setSelectedCategory(null)}
        />
      )}
    </section>
  );
};
