import React, { useState, useEffect, useRef, FormEvent, useCallback, useMemo, memo } from 'react';
import { Link, NavLink, useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence, useInView, animate, useMotionValue, useScroll, useMotionValueEvent } from 'motion/react';
import {
  Shield, MapPin, Mail, Phone, Globe, Menu, X, ChevronRight, ChevronLeft, ChevronDown, Settings,
  Truck, Zap, Instagram, Facebook, Twitter, Linkedin, Plus, Search, ArrowRight, Factory,
  Target, Box, Activity, Grid, PenTool, Cpu, FileText, Layers, Tag, FlaskConical,
  Crosshair, HeartPulse, Siren, Backpack
} from 'lucide-react';
import { useSEO } from '../../hooks/useSEO';
import { handleGlobalNavClick } from '../../utils/navigation';

export const Footer = ({ isPakistan = false, isUS = false }: { isPakistan?: boolean; isUS?: boolean }) => {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    bags: false,
    gear: false,
    defense: false,
  });

  const toggleSection = (section: string) => {
    setOpenSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  return (
    <footer className="bg-forge-black pt-20 md:pt-32 pb-12 relative overflow-hidden border-t border-steel-gray/10">
      {/* Massive Watermark */}
      <div aria-hidden="true" className="absolute bottom-0 left-0 w-full text-[15vw] font-display text-white-pure opacity-[0.03] leading-none pointer-events-none select-none hidden md:block" style={{ contentVisibility: 'hidden' }}>
        MHA INDUSTRY
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">


        <div className={`grid grid-cols-1 sm:grid-cols-2 ${isPakistan ? 'lg:grid-cols-5' : 'lg:grid-cols-5'} gap-8 mb-16`}>
          <div className="col-span-1 sm:col-span-2 lg:col-span-1">
            <a href="https://www.mhaindustry.com/" className="flex items-center mb-8 group">
              <img
                src="/logo.webp"
                alt="MHA Industry Tactical Gear Manufacturer Sialkot Pakistan"
                width={320}
                height={80}
                loading="lazy"
                decoding="async"
                className="h-20 w-auto object-contain opacity-90 group-hover:opacity-100 transition-opacity"
                style={{ imageRendering: 'auto' }}
              />
            </a>
            <p className="font-sans text-slate-300 font-normal text-base tracking-wide max-w-sm leading-relaxed mb-8">
              Customer satisfaction is our priority. We deliver quality with Economy.
            </p>
            <div className="flex gap-4">
              <a href={"https://www.facebook.com/share/18yAc7sx7x/?mibextid=wwXIfr"} target="_blank" rel="noopener noreferrer" aria-label="Follow MHA Industry on Facebook" className="w-10 h-10 border border-steel-gray/20 flex items-center justify-center text-steel-gray hover:border-amber-fire hover:text-amber-fire transition-all">
                <Facebook size={18} />
              </a>
              <a href={"https://www.instagram.com/mha_tactical?igsh=MTcxajZoa3dqdG9uNg%3D%3D&utm_source=qr"} target="_blank" rel="noopener noreferrer" aria-label="Follow MHA Industry on Instagram" className="w-10 h-10 border border-steel-gray/20 flex items-center justify-center text-steel-gray hover:border-amber-fire hover:text-amber-fire transition-all">
                <Instagram size={18} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Follow MHA Industry on X (Twitter)" className="w-10 h-10 border border-steel-gray/20 flex items-center justify-center text-steel-gray hover:border-amber-fire hover:text-amber-fire transition-all">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="Follow MHA Industry on LinkedIn" className="w-10 h-10 border border-steel-gray/20 flex items-center justify-center text-steel-gray hover:border-amber-fire hover:text-amber-fire transition-all">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div className="lg:col-start-5">
            <span className="font-mono text-xs text-amber-fire font-bold tracking-widest block mb-6 uppercase">NAVIGATE</span>
            <ul className="space-y-3 font-mono text-xs text-white-pure font-light tracking-widest">
              <li><a href="https://www.mhaindustry.com/" className="hover:text-amber-fire transition-colors uppercase">HOME</a></li>
              {!isPakistan && (
                <>
                  <li><Link to="/capabilities" className="hover:text-amber-fire transition-colors uppercase">CAPABILITIES</Link></li>
                  <li><a href="https://www.mhaindustry.com/products" className="hover:text-amber-fire transition-colors uppercase">PRODUCTS</a></li>
                  <li><Link to="/blog" className="hover:text-amber-fire transition-colors uppercase">BLOGS</Link></li>
                  <li><Link to="/process" className="hover:text-amber-fire transition-colors uppercase">SERVICES</Link></li>
                  <li><Link to="/quote" className="hover:text-amber-fire transition-colors uppercase">REQUEST A QUOTE</Link></li>
                </>
              )}
              <li><Link to="/contact" className="hover:text-amber-fire transition-colors uppercase">CONTACT</Link></li>
              {!isPakistan && (
                <li><Link to="/about" className="hover:text-amber-fire transition-colors uppercase">ABOUT US</Link></li>
              )}
            </ul>
          </div>

          {!isPakistan && (
            <div className="sr-only">
              <div>
                <button
                  onClick={() => toggleSection('bags')}
                  className="w-full flex items-center justify-between text-left mb-6 focus:outline-none group cursor-pointer"
                  aria-expanded={openSections.bags}
                >
                  <span className="font-mono text-xs text-amber-fire font-bold tracking-widest uppercase group-hover:text-white transition-colors">
                    TACTICAL BAGS &amp; PACKS
                  </span>
                  <ChevronDown
                    size={16}
                    className={`text-amber-fire transition-transform duration-300 ${openSections.bags ? 'rotate-180' : 'rotate-0'}`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {openSections.bags && (
                    <motion.ul
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden space-y-3 font-mono text-xs text-steel-gray font-light tracking-widest"
                    >
                      <li><Link to="/tactical-bag" className="hover:text-amber-fire transition-colors uppercase block">TACTICAL BAGS</Link></li>
                      <li><Link to="/tactical-backpack" className="hover:text-amber-fire transition-colors uppercase block">TACTICAL BACKPACKS</Link></li>
                      <li><Link to="/tactical-duffle-bag" className="hover:text-amber-fire transition-colors uppercase block">TACTICAL DUFFLE BAGS</Link></li>
                      <li><Link to="/military-backpacks-assault-packs" className="hover:text-amber-fire transition-colors uppercase block">MILITARY ASSAULT PACKS</Link></li>
                      <li><Link to="/tactical-medical-bags" className="hover:text-amber-fire transition-colors uppercase block">TACTICAL MEDICAL BAGS</Link></li>
                      <li className="sr-only"><Link to="/ifak-medical-pouches" className="hover:text-amber-fire transition-colors uppercase block">IFAK MEDICAL POUCHES</Link></li>
                      <li><Link to="/tactical-range-bag" className="hover:text-amber-fire transition-colors uppercase block">TACTICAL RANGE BAGS</Link></li>
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>

              <div>
                <button
                  onClick={() => toggleSection('gear')}
                  className="w-full flex items-center justify-between text-left mb-6 focus:outline-none group cursor-pointer"
                  aria-expanded={openSections.gear}
                >
                  <span className="font-mono text-xs text-amber-fire font-bold tracking-widest uppercase group-hover:text-white transition-colors">
                    TACTICAL GEAR &amp; VESTS
                  </span>
                  <ChevronDown
                    size={16}
                    className={`text-amber-fire transition-transform duration-300 ${openSections.gear ? 'rotate-180' : 'rotate-0'}`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {openSections.gear && (
                    <motion.ul
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden space-y-3 font-mono text-xs text-steel-gray font-light tracking-widest"
                    >
                      <li><Link to="/tactical-vest-manufacturer" className="hover:text-amber-fire transition-colors uppercase block">TACTICAL VESTS CATALOG</Link></li>
                      <li><Link to="/military-tactical-vest" className="hover:text-amber-fire transition-colors uppercase block">MILITARY TACTICAL VEST</Link></li>
                      <li className="sr-only"><Link to="/low-profile-plate-carrier" className="hover:text-amber-fire transition-colors uppercase block">LOW PROFILE PLATE CARRIER</Link></li>
                      <li className="sr-only"><Link to="/tactical-plates-guide" className="hover:text-amber-fire transition-colors uppercase block">TACTICAL PLATES GUIDE</Link></li>
                      <li><Link to="/tactical-gear-manufacturer" className="hover:text-amber-fire transition-colors uppercase block">TACTICAL GEAR MANUFACTURER</Link></li>
                      <li><Link to="/tactical-vest-manufacturer" className="hover:text-amber-fire transition-colors uppercase block">TACTICAL VEST MANUFACTURER</Link></li>
                      <li><Link to="/plate-carrier-manufacturer" className="hover:text-amber-fire transition-colors uppercase block">PLATE CARRIER MANUFACTURER</Link></li>
                      <li className="sr-only"><Link to="/tactical-pouch-manufacturer" className="hover:text-amber-fire transition-colors uppercase block">TACTICAL POUCH MANUFACTURER</Link></li>
                      <li className="sr-only"><Link to="/security-tactical-equipment-manufacturer" className="hover:text-amber-fire transition-colors uppercase block">SECURITY &amp; SWAT EQUIPMENT</Link></li>
                      <li className="sr-only"><Link to="/bulk-tactical-gear-orders" className="hover:text-amber-fire transition-colors uppercase block">BULK TACTICAL GEAR ORDERS</Link></li>
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>

              <div>
                <button
                  onClick={() => toggleSection('defense')}
                  className="w-full flex items-center justify-between text-left mb-6 focus:outline-none group cursor-pointer"
                  aria-expanded={openSections.defense}
                >
                  <span className="font-mono text-xs text-amber-fire font-bold tracking-widest uppercase group-hover:text-white transition-colors">
                    DEFENSE &amp; WHOLESALE
                  </span>
                  <ChevronDown
                    size={16}
                    className={`text-amber-fire transition-transform duration-300 ${openSections.defense ? 'rotate-180' : 'rotate-0'}`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {openSections.defense && (
                    <motion.ul
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden space-y-3 font-mono text-xs text-steel-gray font-light tracking-widest"
                    >
                      <li><Link to="/tactical-gear-manufacturer-usa" className="hover:text-amber-fire transition-colors uppercase block">TACTICAL GEAR MANUFACTURER USA</Link></li>
                      <li><Link to="/military-gear-manufacturer" className="hover:text-amber-fire transition-colors uppercase block">MILITARY GEAR MANUFACTURER</Link></li>
                      <li><Link to="/police-gear-manufacturer" className="hover:text-amber-fire transition-colors uppercase block">POLICE GEAR MANUFACTURER</Link></li>
                      <li><Link to="/law-enforcement-gear-manufacturer" className="hover:text-amber-fire transition-colors uppercase block">LAW ENFORCEMENT GEAR</Link></li>
                      <li className="sr-only"><Link to="/military-apparel" className="hover:text-amber-fire transition-colors uppercase block">MILITARY APPAREL</Link></li>
                      <li className="sr-only"><Link to="/tactical-gear-wholesale" className="hover:text-amber-fire transition-colors uppercase block">TACTICAL GEAR WHOLESALE</Link></li>
                      <li className="sr-only"><Link to="/tactical-gear-exporter" className="hover:text-amber-fire transition-colors uppercase block">TACTICAL GEAR EXPORTER</Link></li>
                      <li><Link to="/oem" className="hover:text-amber-fire transition-colors uppercase block">OEM TACTICAL GEAR PRODUCTION</Link></li>
                      <li><Link to="/ems-paramedic-gear" className="hover:text-amber-fire transition-colors uppercase block">TACTICAL MEDICAL GEAR MANUFACTURER</Link></li>
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>
            </div>
          )}
        </div>

        {/* OEM & IP Disclaimer — static, centered, at bottom */}
        <div className="border-t border-steel-gray/10 pt-10 mb-8">
          <div className="max-w-4xl mx-auto text-center px-4 py-6 border border-amber-fire/20 bg-steel-dark/20">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Shield size={14} className="text-amber-fire shrink-0" />
              <span className="font-mono text-[11px] text-amber-fire uppercase tracking-[0.3em] font-bold">
                OEM &amp; INTELLECTUAL PROPERTY DISCLAIMER
              </span>
            </div>
            <p className="font-mono text-[11px] text-slate-200 uppercase tracking-wider leading-relaxed font-light">
              As an Original Equipment Manufacturer (OEM), we produce all goods strictly according to our clients' specifications, designs, and approvals. We do not hold liability for any copyright, trademark, or intellectual property infringements related to custom-manufactured products; all intellectual property compliance remains the sole responsibility of the customer. Clients must verify and secure all necessary rights and permissions before finalizing orders and production.
            </p>
          </div>
        </div>

        <div className="border-t border-steel-gray/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="font-mono text-[11px] text-slate-300 uppercase tracking-widest">
            © MHA INDUSTRY {new Date().getFullYear()} — ALL RIGHTS RESERVED
          </p>
        </div>
      </div>
    </footer>
  );
};

