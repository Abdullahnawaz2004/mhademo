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
import { QuoteForm } from '../components/modals';


export const QuotePage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  useSEO({
    title: 'Request a Quote | Tactical Gear Wholesale & OEM Manufacturing | MHA Industry',
    description: 'Request a factory-direct quote from MHA Industry — premier tactical gear OEM manufacturer, private label tactical gear provider, and custom tactical gear manufacturer for global clients.',
    keywords: 'tactical gear manufacturer, tactical gear manufacturer USA, tactical gear OEM manufacturer, tactical gear supplier, military gear manufacturer, military equipment manufacturer, tactical equipment supplier, tactical gear wholesale, private label tactical gear, custom tactical gear manufacturer, tactical bags manufacturer, tactical vest manufacturer, military uniform manufacturer, police gear manufacturer, law enforcement gear manufacturer, tactical pouch manufacturer, tactical backpack manufacturer, MOLLE pouch manufacturer, Sialkot tactical exporter',
    canonical: 'https://www.mhaindustry.com/quote',
    ogImage: '/hero-1.webp',
  
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Request a Quote | Tactical Gear Wholesale & OEM Manufacturing | MHA Industry",
        "description": "Request a factory-direct quote from MHA Industry — premier tactical gear OEM manufacturer, private label tactical gear provider, and custom tactical gear manufacturer for global clients.",
        "provider": {
          "@type": "Organization",
          "name": "MHA Industry Tactical Gear Manufacturer",
          "url": "https://www.mhaindustry.com"
        },
        "areaServed": "Worldwide",
        "url": "https://www.mhaindustry.com/quote"
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mhaindustry.com" },
          { "@type": "ListItem", "position": 2, "name": "Quote", "item": "https://www.mhaindustry.com/quote" }
        ]
      }
    ],
  });
  const [searchParams] = useSearchParams();
  const productName = searchParams.get('product');
  const productImage = searchParams.get('image');

  return (
    <div className="bg-forge-black min-h-screen pt-20">
      <section className="relative overflow-hidden py-24">
        {/* Background elements */}
        <div className="absolute inset-0 z-0">
          <img src={productImage || "/hero-4.webp"} className="w-full h-full object-cover opacity-10 grayscale" alt="Background" />
          <div className="absolute inset-0 bg-gradient-to-b from-forge-black via-transparent to-forge-black" />
        </div>

        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center mb-16">
          <SlideIn from="bottom">
            <h1 className="text-5xl md:text-8xl font-display uppercase tracking-tighter mb-6 leading-tight">
              {productName ? <>INQUIRY FOR <span className="text-amber-fire">{productName}</span></> : <>REQUEST A <span className="text-amber-fire">QUOTE.</span></>}
            </h1>
            <p className="font-sans text-steel-gray text-lg md:text-xl font-light uppercase tracking-widest max-w-2xl mx-auto">
              Provide your project specifications below. Our engineering team will review your requirements and provide a detailed manufacturing estimate.
            </p>
          </SlideIn>
        </div>

        <div className="max-w-4xl mx-auto px-6 relative z-20">
          <SlideIn from="bottom" delay={0.2}>
            <QuoteForm productName={productName || ""} />
          </SlideIn>
        </div>
      </section>
    </div>
  );
};

