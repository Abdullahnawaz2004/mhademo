import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { handleGlobalNavClick } from '../../utils/navigation';
import { TrustTicker } from '../ui/TrustTicker';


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
    <nav
      className={`fixed top-0 left-0 w-full z-[1000] transform-gpu transition-all duration-500 ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      } ${isScrolled ? 'bg-forge-black border-b border-amber-fire/20' : 'bg-transparent'}`}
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
                  {/* Underline Indicator - Pure CSS Transform for zero layout reflow */}
                  <div
                    className={`absolute bottom-0 left-0 w-full h-[1.5px] bg-amber-fire origin-left transition-all duration-500 ${
                      isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                    }`}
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
                {/* Underline Indicator - Pure CSS Transform for zero layout reflow */}
                <div
                  className={`absolute bottom-0 left-0 w-full h-[1.5px] bg-amber-fire origin-left transition-all duration-500 ${
                    isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                  }`}
                />
                {/* Subtle Hover Underline */}
                {!isActive && (
                  <div className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-white/20 group-hover:w-full transition-all duration-500" />
                )}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          {!isPakistan && (
            <Link
              to="?quote=open"
              className="hidden sm:inline-flex btn-industrial px-6 py-2 text-sm"
            >
              <span>GET QUOTE</span>
            </Link>
          )}

          {/* WhatsApp Logo Button - Right Corner Top (Official App Icon Style) */}
          <a
            href="https://wa.me/923206358849"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp (+92 320 635 8849)"
            title="Chat on WhatsApp: +92 320 635 8849"
            className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 transition-transform duration-300 hover:scale-110 drop-shadow-[0_2px_8px_rgba(37,211,102,0.4)] hover:drop-shadow-[0_4px_16px_rgba(37,211,102,0.7)] group cursor-pointer"
          >
            <svg
              viewBox="0 0 44 44"
              width="100%"
              height="100%"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full"
            >
              <defs>
                <linearGradient id="waAppBadgeGrad" x1="22" y1="0" x2="22" y2="44" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#35E877" />
                  <stop offset="100%" stopColor="#1EBD5A" />
                </linearGradient>
              </defs>
              {/* Green Squircle App Icon Badge */}
              <rect width="44" height="44" rx="10" fill="url(#waAppBadgeGrad)" />
              {/* White Speech Bubble & Phone Handset */}
              <path
                fill="#FFFFFF"
                d="M22 8.5c-7.45 0-13.5 6.05-13.5 13.5 0 2.6.76 5.08 2.16 7.13L9 35.5l6.53-1.71c1.97 1.18 4.23 1.83 6.47 1.83 7.45 0 13.5-6.05 13.5-13.5S29.45 8.5 22 8.5zm0 24.67c-2.07 0-4.1-.56-5.87-1.63l-.42-.25-4.36 1.14 1.16-4.25-.28-.44c-1.29-1.94-1.98-4.22-1.98-6.57 0-6.27 5.1-11.37 11.37-11.37 6.27 0 11.37 5.1 11.37 11.37 0 6.27-5.1 11.37-11.37 11.37zm6.23-8.52c-.34-.17-2.01-.99-2.32-1.1-.31-.11-.54-.17-.77.17-.23.34-.88 1.1-1.08 1.33-.2.23-.4.26-.74.09-.34-.17-1.44-.53-2.74-1.69-1.01-.9-1.69-2.01-1.89-2.35-.2-.34-.02-.52.15-.69.15-.15.34-.4.51-.6.17-.2.23-.34.34-.57.11-.23.06-.43-.03-.6-.09-.17-.77-1.85-1.05-2.54-.28-.67-.56-.58-.77-.59l-.66-.01c-.23 0-.6.09-.91.43-.31.34-1.2 1.17-1.2 2.86s1.23 3.31 1.4 3.54c.17.23 2.42 3.7 5.86 5.18.82.35 1.46.56 1.96.72.82.26 1.57.22 2.16.14.66-.1 2.01-.82 2.3-1.62.28-.8.28-1.48.2-1.62-.09-.15-.31-.23-.65-.4z"
              />
            </svg>
          </a>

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

      {/* Mobile Menu Overlay - Pure CSS transition */}
      <div
        className={`lg:hidden bg-forge-black border-b border-amber-fire/20 overflow-hidden transition-all duration-300 ease-in-out ${
          isMenuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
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
                  className={`font-display text-4xl transition-all duration-500 ${isActive ? 'text-amber-fire pl-4 border-l-2 border-amber-fire' : 'text-white-pure hover:text-amber-fire'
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
                className={`font-display text-4xl transition-all duration-500 ${isActive ? 'text-amber-fire pl-4 border-l-2 border-amber-fire' : 'text-white-pure hover:text-amber-fire'
                  }`}
              >
                {item.name}
              </Link>
            );
          })}
          <a
            href="https://wa.me/923206358849"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 py-3 border border-[#25D366]/40 bg-[#25D366]/10 text-[#25D366] font-mono text-sm tracking-widest uppercase hover:bg-[#25D366] hover:text-forge-black transition-all group"
            onClick={() => setIsMenuOpen(false)}
          >
            <div className="w-6 h-6 flex-shrink-0">
              <svg viewBox="0 0 44 44" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="44" height="44" rx="10" fill="#25D366" />
                <path
                  fill="#FFFFFF"
                  d="M22 8.5c-7.45 0-13.5 6.05-13.5 13.5 0 2.6.76 5.08 2.16 7.13L9 35.5l6.53-1.71c1.97 1.18 4.23 1.83 6.47 1.83 7.45 0 13.5-6.05 13.5-13.5S29.45 8.5 22 8.5zm0 24.67c-2.07 0-4.1-.56-5.87-1.63l-.42-.25-4.36 1.14 1.16-4.25-.28-.44c-1.29-1.94-1.98-4.22-1.98-6.57 0-6.27 5.1-11.37 11.37-11.37 6.27 0 11.37 5.1 11.37 11.37 0 6.27-5.1 11.37-11.37 11.37zm6.23-8.52c-.34-.17-2.01-.99-2.32-1.1-.31-.11-.54-.17-.77.17-.23.34-.88 1.1-1.08 1.33-.2.23-.4.26-.74.09-.34-.17-1.44-.53-2.74-1.69-1.01-.9-1.69-2.01-1.89-2.35-.2-.34-.02-.52.15-.69.15-.15.34-.4.51-.6.17-.2.23-.34.34-.57.11-.23.06-.43-.03-.6-.09-.17-.77-1.85-1.05-2.54-.28-.67-.56-.58-.77-.59l-.66-.01c-.23 0-.6.09-.91.43-.31.34-1.2 1.17-1.2 2.86s1.23 3.31 1.4 3.54c.17.23 2.42 3.7 5.86 5.18.82.35 1.46.56 1.96.72.82.26 1.57.22 2.16.14.66-.1 2.01-.82 2.3-1.62.28-.8.28-1.48.2-1.62-.09-.15-.31-.23-.65-.4z"
                />
              </svg>
            </div>
            <span>CHAT ON WHATSAPP</span>
          </a>
          {!isPakistan && (
            <Link
              to="?quote=open"
              className="btn-industrial text-center py-4 mt-2"
              onClick={() => setIsMenuOpen(false)}
            >
              <span>GET QUOTE</span>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

