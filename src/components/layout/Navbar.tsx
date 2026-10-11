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
import { PREMIUM_EASE } from '../../utils/constants';
import { MagneticButton, TrustTicker } from '../../components/ui';


export const Navbar = ({ isPakistan = false }: { isPakistan?: boolean }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const lastY = useRef(0);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const latest = window.scrollY;

          // Show if scrolling up or at the very top
          if (latest < lastY.current || latest <= 20) {
            setIsVisible((prev) => (!prev ? true : prev));
          }
          // Hide if scrolling down more than 10px
          else if (latest > lastY.current + 10) {
            setIsVisible((prev) => (prev ? false : prev));
          }

          lastY.current = latest;
          const scrolled = latest > 50;
          setIsScrolled((prev) => (prev !== scrolled ? scrolled : prev));
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  // Memoized so the array reference is stable across re-renders
  const navItems = useMemo(() => {
    if (isPakistan) {
      return [
        { name: 'Home', path: '/' },
        { name: 'Contact', path: '#contact' },
      ];
    }
    return [
      { name: 'Home', path: 'https://www.mhaindustry.com/' },
      { name: 'Capabilities', path: '/capabilities' },
      { name: 'Products', path: 'https://www.mhaindustry.com/products' },
      { name: 'Services', path: '/process' },
      { name: 'Blogs', path: '/blog' },
      { name: 'OEM', path: '/oem' },
      { name: 'About', path: '/about' },
      { name: 'Contact', path: '/contact' },
    ];
  }, [isPakistan]);


  return (
    <motion.nav
      initial={{ y: 0 }}
      animate={{ y: isVisible ? 0 : -100 }}
      transition={{ duration: 0.5, ease: PREMIUM_EASE }}
      className={`fixed top-0 left-0 w-full z-[1000] transition-colors duration-500 ${isScrolled ? 'bg-forge-black border-b border-amber-fire/20' : 'bg-transparent'}`}
    >
      {/* Ticker - Only shows at the very top (pure CSS transition to prevent forced reflow) */}
      <div
        className={`overflow-hidden bg-amber-fire transition-all duration-400 ease-in-out ${
          isScrolled ? 'max-h-0 opacity-0 pointer-events-none' : 'max-h-12 opacity-100'
        }`}
      >
        <TrustTicker />
      </div>

      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <a href="https://www.mhaindustry.com/" className="flex items-center gap-4 group">
          <img
            src="/logo.webp"
            alt="MHA Industry Tactical Gear Manufacturer"
            width={196}
            height={48}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="h-12 w-auto object-contain group-hover:opacity-80 transition-opacity"
            style={{ imageRendering: 'auto' }}
          />
        </a>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-10">
          {navItems.map((item) => {
            const isHashLink = item.path.includes('#');
            const isAbsolute = item.path.startsWith('http');
            const pathToCheck = isAbsolute ? (item.name === 'Home' ? '/' : '/products') : item.path;
            const isActive = isHashLink
              ? (location.pathname === '/' && location.hash === item.path.substring(item.path.indexOf('#')))
              : (location.pathname === pathToCheck || (location.pathname === '/' && pathToCheck === '/'));

            if (isAbsolute) {
              return (
                <a
                  key={item.name}
                  href={item.path}
                  className={`font-sans text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-500 relative py-2 group ${isActive
                    ? 'text-amber-fire'
                    : 'text-steel-gray hover:text-white-pure'
                    }`}
                >
                  {item.name}
                  <motion.div
                    className="absolute bottom-0 left-0 h-[1.5px] bg-amber-fire"
                    initial={false}
                    animate={{
                      width: isActive ? '100%' : '0%',
                      opacity: isActive ? 1 : 0
                    }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  />
                  {!isActive && (
                    <div className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-white/20 group-hover:w-full transition-all duration-500" />
                  )}
                </a>
              );
            }

            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={(e) => { handleGlobalNavClick(e, item.path); setIsMenuOpen(false); }}
                className={`font-sans text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-500 relative py-2 group ${isActive
                  ? 'text-amber-fire'
                  : 'text-steel-gray hover:text-white-pure'
                  }`}
              >
                {item.name}
                {/* Underline Indicator */}
                <motion.div
                  className="absolute bottom-0 left-0 h-[1.5px] bg-amber-fire"
                  initial={false}
                  animate={{
                    width: isActive ? '100%' : '0%',
                    opacity: isActive ? 1 : 0
                  }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                />
                {/* Subtle Hover Underline */}
                {!isActive && (
                  <div className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-white/20 group-hover:w-full transition-all duration-500" />
                )}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-4">
          {!isPakistan && (
            <MagneticButton>
              <Link to="/quote" className="hidden sm:inline-flex btn-industrial px-6 py-2 text-sm">
                <span>GET QUOTE</span>
              </Link>
            </MagneticButton>
          )}

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden w-12 h-12 flex items-center justify-center text-amber-fire border border-amber-fire/20 rounded-full"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-forge-black border-b border-amber-fire/20 overflow-hidden"
          >
            <div className="flex flex-col p-8 gap-6">
              {navItems.map((item) => {
                const isHashLink = item.path.includes('#');
                const isAbsolute = item.path.startsWith('http');
                const pathToCheck = isAbsolute ? (item.name === 'Home' ? '/' : '/products') : item.path;
                const isActive = isHashLink
                  ? (location.pathname === '/' && location.hash === item.path.substring(item.path.indexOf('#')))
                  : (location.pathname === pathToCheck || (location.pathname === '/' && pathToCheck === '/'));

                if (isAbsolute) {
                  return (
                    <a
                      key={item.name}
                      href={item.path}
                      className={`font-display text-4xl transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${isActive ? 'text-amber-fire pl-4 border-l-2 border-amber-fire' : 'text-white-pure hover:text-amber-fire'
                        }`}
                    >
                      {item.name}
                    </a>
                  );
                }

                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={(e) => { handleGlobalNavClick(e, item.path); setIsMenuOpen(false); }}
                    className={`font-display text-4xl transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${isActive ? 'text-amber-fire pl-4 border-l-2 border-amber-fire' : 'text-white-pure hover:text-amber-fire'
                      }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
              {!isPakistan && (
                <Link to="/quote" className="btn-industrial text-center py-4 mt-4" onClick={() => setIsMenuOpen(false)}>
                  <span>GET QUOTE</span>
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

