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


export const WhyChooseUs = () => {
  const points = [
    {
      title: "Professional Design Services",
      desc: "Our expert design team is available to support your needs with precision and creativity.",
      icon: <PenTool size={24} />,
      link: "/oem",
      linkText: "Explore OEM Design"
    },
    {
      title: "In-House Production",
      desc: "MHA Tactical in-house production ensures top-tier tactical and military gear, crafted with precision and advanced technology. Our commitment to quality guarantees gear that meets the toughest industry standards.",
      icon: <Cpu size={24} />,
      link: "/capabilities",
      linkText: "View Capabilities"
    },
    {
      title: "Metal Hardware",
      desc: "A wide array of clips, fasteners, and buckles engineered for durability in extreme conditions.",
      icon: <Shield size={24} />
    },
    {
      title: "Submit Your Draft",
      desc: "We provide optimal solutions tailored to your requirements. Share your vision and we'll build it.",
      icon: <FileText size={24} />,
      link: "/quote",
      linkText: "Submit Tech Pack"
    },
    {
      title: "Premium Materials",
      desc: "High-quality, durable materials for top-tier tactical and OEM products, ensuring long-lasting performance.",
      icon: <Layers size={24} />,
      link: "/process",
      linkText: "Material Specs"
    },
    {
      title: "Global Logistics",
      desc: "Efficient shipping and delivery systems to ensure your gear reaches you wherever the mission is.",
      icon: <Globe size={24} />,
      link: "/tactical-gear-exporter",
      linkText: "Export Info"
    }
  ];

  return (
    <section className="bg-forge-black py-16 md:py-24 relative overflow-hidden border-y border-white/5">
      {/* Background Graphic */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,#fff_1px,transparent_1px)] [background-size:40px_40px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center mb-20">
          <SlideIn from="bottom">
            <h2 className="text-6xl md:text-8xl font-display uppercase leading-none tracking-tighter mb-8">
              WHY CHOOSE <span className="text-amber-fire animate-glow">MHA INDUSTRY?</span>
            </h2>
            <div className="h-[2px] w-24 bg-amber-fire mx-auto mb-8" />
            <p className="font-sans text-steel-gray text-lg max-w-2xl font-light leading-relaxed mb-6">
              Combining decades of industrial expertise with cutting-edge manufacturing to deliver uncompromising tactical equipment tailored to your mission.
            </p>
          </SlideIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {points.map((point, i) => (
            <SlideIn key={i} from="bottom" delay={i * 0.1} className="h-full">
              <div className="group h-full p-8 md:p-10 bg-steel-dark/10 border border-white/5 hover:border-amber-fire/30 transition-all duration-500 relative overflow-hidden industrial-border">
                {/* Hover Glow */}
                <div className="absolute -inset-1 bg-gradient-to-br from-amber-fire/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10 flex flex-col h-full">
                  <div className="w-14 h-14 rounded bg-steel-dark flex items-center justify-center text-amber-fire border border-amber-fire/10 group-hover:bg-amber-fire group-hover:text-forge-black transition-all duration-500 shadow-[0_0_20px_rgba(255,106,0,0.1)] mb-8">
                    {point.icon}
                  </div>

                  <h3 className="text-xl md:text-2xl font-medium mb-4 tracking-wider group-hover:text-amber-fire transition-colors duration-300">
                    {point.title}
                  </h3>

                  <p className="font-sans text-steel-gray text-sm md:text-base leading-relaxed font-light opacity-80 group-hover:opacity-100 transition-opacity duration-300 mb-6">
                    {point.desc}
                  </p>

                  {point.link && (
                    <div className="mt-auto pt-4 border-t border-white/5 relative z-10">
                      <Link 
                        to={point.link}
                        className="inline-flex items-center gap-2 font-mono text-[9px] text-amber-fire uppercase tracking-widest hover:text-white transition-colors group/link"
                      >
                        {point.linkText} <ArrowRight size={12} className="group-hover/link:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  )}

                  {/* Decorative corner marker */}
                  <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-white/5 group-hover:border-amber-fire/20 transition-colors" />
                </div>
              </div>
            </SlideIn>
          ))}
        </div>
      </div>
    </section>
  );
};

