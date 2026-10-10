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
import { QuoteForm } from '../../components/modals';


export const QuoteDrawer = ({ isPakistan = false }: { isPakistan?: boolean }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const isOpen = searchParams.get('quote') === 'open';
  const productName = searchParams.get('product');
  const productImage = searchParams.get('image');

  if (isPakistan) return null;

  const closeDrawer = () => {
    const newParams = new URLSearchParams(searchParams);
    newParams.delete('quote');
    newParams.delete('product');
    newParams.delete('image');
    setSearchParams(newParams);
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
            className="fixed inset-0 bg-forge-black/80 backdrop-blur-md z-[2000] transform-gpu"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-xl bg-forge-black border-l border-white/5 z-[2100] overflow-y-auto"
          >
            {/* Header */}
            <div className="sticky top-0 z-30 bg-forge-black/90 backdrop-blur-md border-b border-white/5 p-8 flex items-center justify-between">
              <div>
                <span className="font-mono text-[10px] tracking-[0.4em] text-amber-fire uppercase block mb-1">Secure Protocol</span>
                <h2 className="text-3xl font-display text-white-pure tracking-tighter uppercase">Request <span className="text-amber-fire">Quote</span></h2>
              </div>
              <button
                onClick={closeDrawer}
                aria-label="Close quote drawer modal"
                className="p-3 border border-white/10 text-white/40 hover:text-amber-fire hover:border-amber-fire transition-all"
              >
                <X size={20} />
              </button>
            </div>

            {/* Content */}
            <div className="p-8">
              {/* Product Preview if available */}
              {productName && (
                <div className="mb-8 p-4 bg-steel-dark/50 border border-white/5 flex items-center gap-6 group">
                  <div className="w-24 h-24 bg-forge-black p-2 flex-shrink-0">
                    <img
                      src={productImage || '/placeholder.webp'}
                      alt={productName}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-mono text-[8px] text-amber-fire/60 uppercase tracking-widest mb-1">Inquiry for Product</span>
                    <h3 className="text-xl text-white-pure uppercase tracking-tight">{productName}</h3>
                    <div className="mt-2 h-[1px] w-12 bg-amber-fire/30 group-hover:w-full transition-all duration-700" />
                  </div>
                </div>
              )}

              <div className="mb-10 p-6 bg-amber-fire/5 border-l-2 border-amber-fire relative overflow-hidden">
                <div className="absolute top-0 right-0 p-2 opacity-[0.05] pointer-events-none">
                  <Shield size={100} />
                </div>
                <p className="font-mono text-[10px] leading-relaxed text-steel-gray uppercase tracking-widest">
                  Our engineering team reviews all specifications within 24 hours. Provide detailed metrics for accurate manufacturing estimates.
                </p>
              </div>

              <QuoteForm isDrawer={true} productName={productName || ""} />

              <div className="mt-12 pt-8 border-t border-white/5 text-center">
                <p className="font-mono text-[9px] text-white/20 uppercase tracking-[0.3em]">
                  MHA Industry · Manufacturing Excellence · ISO 9001 Certified
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

// ─── USA B2B LANDING PAGE ──────────────────────────────────────────────────────
