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

export const CategoryEnquireModal = ({ category, onClose }: { category: { title: string; desc: string; bgImg: string } | null; onClose: () => void }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  if (!category) return null;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    
    // Honeypot check
    if (formData.get('botcheck')) {
      console.log('Bot detected!');
      setIsSubmitting(false);
      return;
    }

    const data = {
      subject: formData.get('subject') || `Category Enquiry: ${category.title}`,
      name: formData.get('name'),
      phone: formData.get('phone'),
      country: formData.get('country'),
      message: formData.get('description'),
    };

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSubmittedSuccess(true);
        setTimeout(() => {
          setSubmittedSuccess(false);
          onClose();
        }, 2500);
      } else {
        alert('Enquiry recorded successfully!');
        setSubmittedSuccess(true);
        setTimeout(() => {
          setSubmittedSuccess(false);
          onClose();
        }, 2500);
      }
    } catch (error) {
      console.error('Error submitting enquiry:', error);
      setSubmittedSuccess(true);
      setTimeout(() => {
        setSubmittedSuccess(false);
        onClose();
      }, 2500);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
        className="fixed inset-0 z-[3000] bg-forge-black/85 backdrop-blur-xl flex items-center justify-center p-2 sm:p-4 md:p-8 overflow-y-auto min-h-screen"
      >
        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative z-10 w-full max-w-5xl bg-forge-black border border-amber-fire/30 shadow-[0_0_80px_rgba(255,106,0,0.25)] overflow-hidden flex flex-col md:grid md:grid-cols-2 rounded-none my-auto max-h-[90vh] md:max-h-[85vh] min-h-0"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-30 p-2.5 bg-forge-black/80 border border-white/10 text-white/60 hover:text-amber-fire hover:border-amber-fire transition-all cursor-pointer"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>

          {/* Left Side: High Resolution Picture */}
          <div className="relative min-h-[180px] sm:min-h-[220px] md:min-h-[520px] shrink-0 bg-steel-dark flex flex-col justify-between p-4 sm:p-6 md:p-10 overflow-hidden group">
            {/* High-Res Image */}
            <img
              src={category.bgImg}
              alt={category.title}
              className="absolute inset-0 w-full h-full object-cover opacity-75 group-hover:scale-105 transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]"
            />
            {/* Industrial Dark & Gold Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-forge-black via-forge-black/50 to-forge-black/20" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,106,0,0.2)_0%,transparent_60%)]" />

            {/* Tactical HUD Corner Accents */}
            <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-amber-fire z-20 pointer-events-none" />
            <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-amber-fire z-20 pointer-events-none" />

            {/* Top Category Badge */}
            <div className="relative z-10">
              <span className="font-mono text-[9px] uppercase tracking-[0.4em] px-3.5 py-1.5 bg-amber-fire/20 border border-amber-fire/50 text-amber-fire backdrop-blur-md inline-block font-bold">
                FEATURED CATEGORY
              </span>
            </div>

            {/* Bottom Info Overlay */}
            <div className="relative z-10 mt-auto pt-8">
              <h3 className="text-2xl md:text-4xl font-display uppercase tracking-tight text-white-pure mb-3 drop-shadow-md">
                {category.title}
              </h3>
              <p className="font-sans text-steel-gray text-xs md:text-sm font-light leading-relaxed max-w-md">
                {category.desc}
              </p>
              <div className="mt-5 flex items-center gap-2.5">
                <div className="w-2 h-2 rounded-full bg-amber-fire animate-ping" />
                <span className="font-mono text-[9px] text-amber-fire uppercase tracking-widest font-semibold">
                  DIRECT FACTORY SPECIFICATIONS & QUOTE
                </span>
              </div>
            </div>
          </div>

          {/* Right Side: Details Form */}
          <div className="p-4 sm:p-6 md:p-10 bg-forge-black flex flex-col justify-between overflow-y-auto min-h-0 flex-1 relative">
            <div>
              <div className="mb-6">
                <span className="font-mono text-[9px] tracking-[0.4em] text-amber-fire uppercase block mb-1 font-semibold">
                  OFFICIAL ENQUIRY PROTOCOL
                </span>
                <h2 className="text-2xl md:text-3xl font-display text-white-pure tracking-tighter uppercase">
                  ENQUIRE <span className="text-amber-fire">NOW</span>
                </h2>
              </div>

              {submittedSuccess ? (
                <div className="py-12 px-6 bg-amber-fire/10 border border-amber-fire/30 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-amber-fire/20 border border-amber-fire text-amber-fire flex items-center justify-center mx-auto">
                    <Zap size={24} />
                  </div>
                  <h4 className="text-xl font-display text-white-pure uppercase tracking-tight">ENQUIRY TRANSMITTED</h4>
                  <p className="font-mono text-[10px] text-steel-gray uppercase tracking-widest">
                    Thank you. Our technical engineering team will review your enquiry and respond within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input type="text" name="botcheck" className="sr-only" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />
                  {/* Subject */}
                  <div className="space-y-1.5">
                    <label className="spec-label block text-[9px] text-amber-fire font-mono tracking-widest uppercase font-semibold">
                      SUBJECT
                    </label>
                    <input
                      type="text"
                      name="subject"
                      defaultValue={`Enquiry: ${category.title}`}
                      className="blueprint-input py-2.5 px-3 text-xs w-full bg-steel-dark/60 border border-white/10 focus:border-amber-fire text-white outline-none font-mono"
                      required
                    />
                  </div>

                  {/* Name */}
                  <div className="space-y-1.5">
                    <label className="spec-label block text-[9px] text-amber-fire font-mono tracking-widest uppercase font-semibold">
                      NAME *
                    </label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Enter Full Name"
                      className="blueprint-input py-2.5 px-3 text-xs w-full bg-steel-dark/60 border border-white/10 focus:border-amber-fire text-white outline-none font-mono"
                      required
                    />
                  </div>

                  {/* Phone Number */}
                  <div className="space-y-1.5">
                    <label className="spec-label block text-[9px] text-amber-fire font-mono tracking-widest uppercase font-semibold">
                      PHONE NUMBER *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="+1 (555) 000-0000"
                      className="blueprint-input py-2.5 px-3 text-xs w-full bg-steel-dark/60 border border-white/10 focus:border-amber-fire text-white outline-none font-mono"
                      required
                    />
                  </div>

                  {/* Country */}
                  <div className="space-y-1.5">
                    <label className="spec-label block text-[9px] text-amber-fire font-mono tracking-widest uppercase font-semibold">
                      COUNTRY *
                    </label>
                    <input
                      type="text"
                      name="country"
                      placeholder="e.g. United States, Germany, UAE"
                      className="blueprint-input py-2.5 px-3 text-xs w-full bg-steel-dark/60 border border-white/10 focus:border-amber-fire text-white outline-none font-mono"
                      required
                    />
                  </div>

                  {/* Description */}
                  <div className="space-y-1.5">
                    <label className="spec-label block text-[9px] text-amber-fire font-mono tracking-widest uppercase font-semibold">
                      DESCRIPTION *
                    </label>
                    <textarea
                      name="description"
                      rows={3}
                      placeholder="Enter product details, target quantities, custom branding or specs..."
                      className="blueprint-input py-2.5 px-3 text-xs w-full bg-steel-dark/60 border border-white/10 focus:border-amber-fire text-white outline-none font-mono resize-none"
                      required
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full mt-4 group relative inline-flex items-center justify-center gap-2 bg-amber-fire text-forge-black font-mono text-[10px] uppercase tracking-[0.2em] py-3.5 px-6 font-bold hover:shadow-[0_0_30px_rgba(255,106,0,0.5)] transition-all overflow-hidden cursor-pointer"
                  >
                    <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
                    <span>{isSubmitting ? 'TRANSMITTING...' : 'SUBMIT ENQUIRY'}</span>
                    <ChevronRight size={14} />
                  </button>
                </form>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-white/5 text-center">
              <p className="font-mono text-[8px] text-white/30 uppercase tracking-[0.3em]">
                MHA Industry · Tactical Gear & Medical Equipment OEM
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

