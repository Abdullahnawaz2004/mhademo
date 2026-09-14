import React, { useState, useMemo } from 'react';
import { SlideIn, RevolvingStrip } from '../../components/ui';
import { PRODUCTS } from '../../data/products';

export const ProductTable = () => {
  const [activeMainIndex, setActiveMainIndex] = useState(0);

  const productItems = useMemo(() => {
    return PRODUCTS.map((p) => {
      let baseScale = 1;
      if (p.id === 'mha-tactical-duty-vest') baseScale = 1.5;
      else if (p.id === 'mha-core-utility-pouch') baseScale = 1.5;
      else if (p.id === 'mha-responder-tq-pouch') baseScale = 1.3;
      else if (p.id === 'mha-rapid-aid-ifak-pouch') baseScale = 1.3;
      else if (p.id === 'mha-security-operations-vest') baseScale = 1.2;

      return {
        id: p.id,
        name: p.name,
        desc: p.shortDesc,
        cat: p.category,
        img: p.img,
        material: p.material,
        moq: p.moq,
        lead: p.leadTime,
        baseScale,
      };
    });
  }, []);

  return (
    <>
      <section id="products" className="bg-forge-black relative z-20 py-10 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">

          {/* Header */}
          <div className="mb-16 border-b border-white/5 pb-8 flex items-center justify-between flex-wrap gap-4">
            <SlideIn from="left">
              <div className="flex items-center gap-4">
                <div className="h-8 w-[2px] bg-amber-fire hidden sm:block" />
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display text-white-pure tracking-tight whitespace-nowrap uppercase">
                  CUSTOM TACTICAL BAGS &amp; <span className="text-amber-fire animate-glow">EQUIPMENT.</span>
                </h2>
              </div>
            </SlideIn>
          </div>

          <RevolvingStrip
            items={productItems}
            activeIndex={activeMainIndex}
            setActiveIndex={setActiveMainIndex}
            titlePrefix="VIEW PRODUCT DETAILS →"
          />
        </div>

      </section>
    </>
  );
};



