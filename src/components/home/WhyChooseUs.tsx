import React from 'react';
import { Link } from 'react-router-dom';
import { PenTool, Cpu, Shield, FileText, Layers, Globe, ArrowRight } from 'lucide-react';
import { SlideIn } from '../ui/SectionReveal';


export const WhyChooseUs = () => {
  const points = [
    {
      title: "Professional Design Services",
      desc: "Our expert design team is available to support your needs with precision and creativity.",
      icon: <PenTool size={24} />,
      bgImg: "/why-choose-us/design-services.webp",
      link: "/oem",
      linkText: "Explore OEM Design"
    },
    {
      title: "In-House Production",
      desc: "MHA Tactical in-house production ensures top-tier tactical and military gear, crafted with precision and advanced technology. Our commitment to quality guarantees gear that meets the toughest industry standards.",
      icon: <Cpu size={24} />,
      bgImg: "/why-choose-us/in-house-production.webp",
      link: "/capabilities",
      linkText: "View Capabilities"
    },
    {
      title: "Metal Hardware",
      desc: "A wide array of clips, fasteners, and buckles engineered for durability in extreme conditions.",
      icon: <Shield size={24} />,
      bgImg: "/why-choose-us/metal-hardware.webp"
    },
    {
      title: "Submit Your Draft",
      desc: "We provide optimal solutions tailored to your requirements. Share your vision and we'll build it.",
      icon: <FileText size={24} />,
      bgImg: "/why-choose-us/submit-draft.webp",
      link: "/quote",
      linkText: "Submit Tech Pack"
    },
    {
      title: "Premium Materials",
      desc: "High-quality, durable materials for top-tier tactical and OEM products, ensuring long-lasting performance.",
      icon: <Layers size={24} />,
      bgImg: "/why-choose-us/premium-materials.webp",
      link: "/process",
      linkText: "Material Specs"
    },
    {
      title: "Global Logistics",
      desc: "Efficient shipping and delivery systems to ensure your gear reaches you wherever the mission is.",
      icon: <Globe size={24} />,
      bgImg: "/why-choose-us/global-logistics.webp",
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
              WHY CHOOSE <span className="text-amber-fire text-glow">MHA INDUSTRY?</span>
            </h2>
            <div className="h-[2px] w-24 bg-amber-fire mx-auto mb-8" />
            <p className="font-sans text-steel-gray text-lg max-w-2xl font-light leading-relaxed mb-6">
              With extensive manufacturing experience and a commitment to quality, we deliver dependable tactical equipment and customized manufacturing solutions tailored to your business requirements.
            </p>
          </SlideIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {points.map((point, i) => (
            <SlideIn key={i} from="bottom" delay={i * 0.1} className="h-full">
              <div className="group h-full p-8 md:p-10 bg-forge-black border border-white/5 hover:border-amber-fire/40 transition-all duration-500 relative overflow-hidden industrial-border">
                {/* Background Image with dark readability overlay */}
                <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                  <img
                    src={point.bgImg}
                    alt={point.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover opacity-[0.38] group-hover:opacity-[0.65] group-hover:scale-110 transition-all duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forge-black via-forge-black/75 to-forge-black/35" />
                </div>

                {/* Hover Glow */}
                <div className="absolute -inset-1 bg-gradient-to-br from-amber-fire/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-[1] pointer-events-none" />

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

