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

export const Footer = ({ isPakistan = false, isUS = false }: { isPakistan?: boolean; isUS?: boolean }) => {
  return (
    <footer className="bg-forge-black pt-20 md:pt-32 pb-12 relative overflow-hidden border-t border-steel-gray/10">
      {/* Massive Watermark */}
      <div aria-hidden="true" className="absolute bottom-0 left-0 w-full text-[15vw] font-display text-white-pure opacity-[0.03] leading-none pointer-events-none select-none">
        MHA INDUSTRY
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">


        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-16">
          <div className="col-span-1 sm:col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center mb-8 group">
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
            </Link>
            <p className="font-sans text-steel-gray font-light text-base tracking-wide max-w-sm leading-relaxed mb-8">
              Leading Tactical Gear Manufacturer, Military Equipment Manufacturer &amp; Direct Factory Tactical Gear OEM Supplier.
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

          <div>
            <span className="font-mono text-xs text-amber-fire font-bold tracking-widest block mb-6 uppercase">NAVIGATE</span>
            <ul className="space-y-3 font-mono text-xs text-white-pure font-light tracking-widest">
              <li><Link to="/" className="hover:text-amber-fire transition-colors uppercase">HOME</Link></li>
              <li><Link to="/capabilities" className="hover:text-amber-fire transition-colors uppercase">CAPABILITIES</Link></li>
              <li><Link to="/products" className="hover:text-amber-fire transition-colors uppercase">PRODUCTS</Link></li>
              <li><Link to="/blog" className="hover:text-amber-fire transition-colors uppercase">BLOGS</Link></li>
              <li><Link to="/process" className="hover:text-amber-fire transition-colors uppercase">SERVICES</Link></li>
              <li><Link to="/quote" className="hover:text-amber-fire transition-colors uppercase">REQUEST A QUOTE</Link></li>
              <li><Link to="/contact" className="hover:text-amber-fire transition-colors uppercase">CONTACT</Link></li>
              <li><Link to="/about" className="hover:text-amber-fire transition-colors uppercase">ABOUT US</Link></li>
            </ul>
          </div>

          <div>
            <span className="font-mono text-xs text-amber-fire font-bold tracking-widest block mb-6 uppercase">TACTICAL BAGS &amp; PACKS</span>
            <ul className="space-y-3 font-mono text-xs text-steel-gray font-light tracking-widest">
              <li><Link to="/tactical-bag" className="hover:text-amber-fire transition-colors uppercase">TACTICAL BAGS</Link></li>
              <li><Link to="/tactical-backpack" className="hover:text-amber-fire transition-colors uppercase">TACTICAL BACKPACKS</Link></li>
              <li><Link to="/tactical-duffle-bag" className="hover:text-amber-fire transition-colors uppercase">TACTICAL DUFFLE BAGS</Link></li>
              <li><Link to="/military-backpacks-assault-packs" className="hover:text-amber-fire transition-colors uppercase">MILITARY ASSAULT PACKS</Link></li>
              <li><Link to="/tactical-medical-bags" className="hover:text-amber-fire transition-colors uppercase">TACTICAL MEDICAL BAGS</Link></li>
              <li><Link to="/tactical-range-bag" className="hover:text-amber-fire transition-colors uppercase">TACTICAL RANGE BAGS</Link></li>
            </ul>
          </div>

          <div>
            <span className="font-mono text-xs text-amber-fire font-bold tracking-widest block mb-6 uppercase">TACTICAL GEAR &amp; VESTS</span>
            <ul className="space-y-3 font-mono text-xs text-steel-gray font-light tracking-widest">
              <li><Link to="/tactical-vests" className="hover:text-amber-fire transition-colors uppercase">TACTICAL VESTS CATALOG</Link></li>
              <li><Link to="/military-tactical-vest" className="hover:text-amber-fire transition-colors uppercase">MILITARY TACTICAL VEST</Link></li>
              <li><Link to="/low-profile-plate-carrier" className="hover:text-amber-fire transition-colors uppercase">LOW PROFILE PLATE CARRIER</Link></li>
              <li><Link to="/tactical-plates-guide" className="hover:text-amber-fire transition-colors uppercase">TACTICAL PLATES GUIDE</Link></li>
              <li><Link to="/tactical-gear-manufacturer" className="hover:text-amber-fire transition-colors uppercase">TACTICAL GEAR MANUFACTURER</Link></li>
              <li><Link to="/tactical-vest-manufacturer" className="hover:text-amber-fire transition-colors uppercase">TACTICAL VEST MANUFACTURER</Link></li>
              <li><Link to="/plate-carrier-manufacturer" className="hover:text-amber-fire transition-colors uppercase">PLATE CARRIER MANUFACTURER</Link></li>
              <li><Link to="/security-tactical-equipment-manufacturer" className="hover:text-amber-fire transition-colors uppercase">SECURITY &amp; SWAT EQUIPMENT</Link></li>
              <li><Link to="/bulk-tactical-gear-orders" className="hover:text-amber-fire transition-colors uppercase">BULK TACTICAL GEAR ORDERS</Link></li>
            </ul>
          </div>

          <div>
            <span className="font-mono text-xs text-amber-fire font-bold tracking-widest block mb-6 uppercase">DEFENSE &amp; WHOLESALE</span>
            <ul className="space-y-3 font-mono text-xs text-steel-gray font-light tracking-widest">
              <li><Link to="/tactical-gear-manufacturer-usa" className="hover:text-amber-fire transition-colors uppercase">TACTICAL GEAR MANUFACTURER USA</Link></li>
              <li><Link to="/military-gear-manufacturer" className="hover:text-amber-fire transition-colors uppercase">MILITARY GEAR MANUFACTURER</Link></li>
              <li><Link to="/police-gear-manufacturer" className="hover:text-amber-fire transition-colors uppercase">POLICE GEAR MANUFACTURER</Link></li>
              <li><Link to="/law-enforcement-gear-manufacturer" className="hover:text-amber-fire transition-colors uppercase">LAW ENFORCEMENT GEAR</Link></li>
              <li><Link to="/tactical-gear-wholesale" className="hover:text-amber-fire transition-colors uppercase">TACTICAL GEAR WHOLESALE</Link></li>
              <li><Link to="/tactical-gear-exporter" className="hover:text-amber-fire transition-colors uppercase">TACTICAL GEAR EXPORTER</Link></li>
              <li><Link to="/oem" className="hover:text-amber-fire transition-colors uppercase">OEM TACTICAL GEAR PRODUCTION</Link></li>
              <li><Link to="/ems" className="hover:text-amber-fire transition-colors uppercase">EMS &amp; PARAMEDIC GEAR</Link></li>
            </ul>
          </div>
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
            <p className="font-mono text-[11px] text-steel-gray/80 uppercase tracking-wider leading-relaxed font-light">
              As an Original Equipment Manufacturer (OEM), we produce all goods strictly according to our clients' specifications, designs, and approvals. We do not hold liability for any copyright, trademark, or intellectual property infringements related to custom-manufactured products; all intellectual property compliance remains the sole responsibility of the customer. Clients must verify and secure all necessary rights and permissions before finalizing orders and production.
            </p>
          </div>
        </div>

        <div className="border-t border-steel-gray/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="font-mono text-[10px] text-steel-gray/80 uppercase tracking-widest">
            © MHA INDUSTRY {new Date().getFullYear()} — ALL RIGHTS RESERVED
          </p>
        </div>
      </div>
    </footer>
  );
};

