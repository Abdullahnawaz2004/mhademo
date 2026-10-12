import React from 'react';
import { SlideIn } from '../ui/SectionReveal';
import { Counter } from '../ui/Counter';

export const StatsForge = () => {
  const stats = [
    { label: "WORKING SPACE AREA", value: "5,574", suffix: "" },
    { label: "SATISFIED CUSTOMERS", value: "2,000", suffix: " +" },
    { label: "MINIMUM ORDER QUANTITY", value: "50", suffix: " PCS" },
    { label: "LEAD TIME", value: "7-21", suffix: " DAYS" },
  ];

  return (
    <section id="capabilities" className="bg-forge-black relative z-20 border-t border-amber-fire/20 diagonal-cut-bottom py-10 md:py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-12 sm:gap-8">
        {stats.map((stat, i) => (
          <SlideIn key={i} from={i % 2 === 0 ? "left" : "right"} delay={i * 0.1}>
            <div className="text-center group py-4 transition-all duration-500 transform-gpu">
              <div className="font-display text-5xl md:text-6xl lg:text-7xl text-amber-fire mb-3 flex items-center justify-center animate-glow">
                <Counter value={stat.value} />
                <span className="text-3xl ml-1">{stat.suffix}</span>
              </div>
              <span className="font-mono text-[10px] tracking-[0.3em] text-steel-gray uppercase font-medium">{stat.label}</span>
            </div>
          </SlideIn>
        ))}
      </div>
    </section>
  );
};







