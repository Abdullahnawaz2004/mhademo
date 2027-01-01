import React from 'react';
import { SlideIn } from '../ui/SectionReveal';


export const ImportantNotice = () => {
  return (
    <section className="bg-forge-black py-24 border-t border-white/5 relative overflow-hidden">
      {/* Decorative tactical background elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.02] pointer-events-none">
        <div className="absolute top-10 left-10 w-20 h-20 border-l border-t border-white" />
        <div className="absolute bottom-10 right-10 w-20 h-20 border-r border-b border-white" />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <SlideIn from="bottom">
          <div className="flex flex-col items-center mb-12">
            <h2 className="text-white-pure font-display text-3xl uppercase tracking-tighter">Manufacturing Notice</h2>
          </div>

          <div className="relative p-12 bg-steel-dark/10 border border-white/5 backdrop-blur-sm">
            {/* Technical markers in corners */}
            <div className="absolute -top-1 -left-1 w-6 h-6 border-t-2 border-l-2 border-amber-fire" />
            <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-2 border-r-2 border-amber-fire" />

            <div className="absolute top-2 right-4 font-mono text-[8px] text-white/20 uppercase tracking-widest">

            </div>

            <p className="font-sans text-white/60 text-sm md:text-base leading-relaxed text-center uppercase tracking-widest font-light">
              MHA INDUSTRY operates exclusively as a custom manufacturer, producing goods according to customer-provided
              specifications, designs, and private-label requirements. We do not market or sell proprietary designs or
              branded products. All website images are for illustrative purposes only and represent our manufacturing
              capabilities, workmanship, and product range. Customers are solely responsible for ensuring that all
              submitted designs, specifications, trademarks, logos, and products do not infringe third-party intellectual
              property rights. MHA INDUSTRY reserves the right to refuse, suspend, or discontinue any order involving
              potential intellectual property infringement or related legal concerns.
            </p>
          </div>
        </SlideIn>
      </div>
    </section>
  );
};

