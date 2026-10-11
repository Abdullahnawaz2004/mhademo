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
import { ImportantNotice } from '../components/modals';
import { LazySection } from '../components/ui';
import { Hero, StatsForge, WhyChooseUs, ServiceCards, ProductTable, MaterialsTech, Exhibitions, ExhibitionShowcase, StrategicCapabilities, CoreTechnologies, ViewCatalogue, ContactSection as Contact } from '../components/home';


export const Home = ({ isPakistan = false }: { isPakistan?: boolean }) => {
  useSEO({
    title: 'Tactical Gear Manufacturer USA | MHA Industry',
    description: 'MHA Industry is a tactical gear manufacturer and OEM supplier serving military, law enforcement, security and tactical markets with custom bags, equipment and private-label manufacturing.',
    keywords: 'tactical gear manufacturer, tactical gear manufacturer USA, tactical gear OEM manufacturer, tactical gear supplier, military gear manufacturer, military equipment manufacturer, tactical equipment supplier, tactical gear wholesale, private label tactical gear, custom tactical gear manufacturer, tactical bags manufacturer, tactical vest manufacturer, military uniform manufacturer, police gear manufacturer, law enforcement gear manufacturer, tactical pouch manufacturer, tactical backpack manufacturer, MOLLE pouch manufacturer, Sialkot tactical exporter',
    canonical: 'https://www.mhaindustry.com/',
    ogImage: '/og-logo.webp',
  });

  return (
    <>
      <Hero isPakistan={isPakistan} />
      <StatsForge />

      <LazySection minHeight="500px" id="why-choose-us">
        <WhyChooseUs />
      </LazySection>

      <LazySection minHeight="600px" id="services">
        <ServiceCards isPakistan={isPakistan} />
      </LazySection>

      {!isPakistan && (
        <LazySection minHeight="700px" id="products">
          <ProductTable />
        </LazySection>
      )}

      {!isPakistan && (
        <LazySection minHeight="400px" id="catalogue">
          <ViewCatalogue />
        </LazySection>
      )}

      <LazySection minHeight="600px" id="capabilities-specialized">
        <StrategicCapabilities />
      </LazySection>

      <LazySection minHeight="500px" id="core-technologies">
        <CoreTechnologies />
      </LazySection>

      <LazySection minHeight="400px" id="materials-technologies">
        <MaterialsTech />
      </LazySection>

      <LazySection minHeight="400px" id="exhibitions">
        <Exhibitions />
      </LazySection>

      <LazySection minHeight="500px" id="exhibition-showcase">
        <ExhibitionShowcase />
      </LazySection>

      <LazySection minHeight="600px" id="contact">
        <Contact isPakistan={isPakistan} />
      </LazySection>

      <ImportantNotice />
    </>
  );
};


