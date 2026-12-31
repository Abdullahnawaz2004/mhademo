import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { X, ChevronLeft, ChevronRight, ZoomIn, ArrowRight } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { PRODUCTS } from '../data/products';

type GalleryCategory = 'ALL' | 'GALLERY' | 'EXHIBITIONS' | 'PRODUCTION' | 'PRODUCTS';

interface GalleryItem {
  id: string;
  src: string;
  title: string;
  category: Exclude<GalleryCategory, 'ALL'>;
  caption: string;
  productId?: string;
}

const UPLOADED_GALLERY_COUNT = 37;

const UPLOADED_GALLERY_ITEMS: GalleryItem[] = Array.from({ length: UPLOADED_GALLERY_COUNT }, (_, i) => {
  const num = String(i + 1).padStart(2, '0');
  return {
    id: `gallery-${num}`,
    src: `/gallery/gallery-${num}.webp`,
    title: `MHA Gallery ${num}`,
    category: 'GALLERY',
    caption: 'Tactical gear manufacturing, product showcase, and export operations.',
  };
});

const STATIC_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'ex-1',
    src: '/ex-1.webp',
    title: 'EMS World Expo USA 2025',
    category: 'EXHIBITIONS',
    caption: 'MHA Industry booth showcasing tactical medical packs and EMS trauma kits.',
  },
  {
    id: 'ex-2',
    src: '/ex-2.webp',
    title: 'International Trade Exhibition',
    category: 'EXHIBITIONS',
    caption: 'Presenting custom OEM vests, carriers, and duty gear to global buyers.',
  },
  {
    id: 'ex-3',
    src: '/ex-3.webp',
    title: 'Live Product Showcase',
    category: 'EXHIBITIONS',
    caption: 'Hands-on inspection of tactical bags, pouches, and load-bearing systems.',
  },
  {
    id: 'shotshow',
    src: '/shotshowbanner.webp',
    title: 'SHOT Show 2027 Preview',
    category: 'EXHIBITIONS',
    caption: 'Upcoming global defense and tactical equipment exhibition presence.',
  },
  {
    id: 'hero-1',
    src: '/hero-1.webp',
    title: 'Tactical Gear Manufacturing',
    category: 'PRODUCTION',
    caption: 'Mil-spec cut-and-sew production built for defense and law enforcement contracts.',
  },
  {
    id: 'hero-2',
    src: '/hero-2.webp',
    title: 'Precision Plate Carrier Assembly',
    category: 'PRODUCTION',
    caption: 'Reinforced bar-tack stitching and laser-cut MOLLE platform integration.',
  },
  {
    id: 'hero-3',
    src: '/hero-3.webp',
    title: 'Field-Ready Tactical Systems',
    category: 'PRODUCTION',
    caption: 'Load-tested vests, rigs, and mission packs engineered for harsh environments.',
  },
  {
    id: 'hero-4',
    src: '/hero-4.webp',
    title: 'Export-Grade Quality Control',
    category: 'PRODUCTION',
    caption: 'Multi-stage inspection ensuring consistent sizing, seams, and hardware specs.',
  },
  {
    id: 'oem',
    src: '/oem-private-label.webp',
    title: 'OEM & Private Label Programs',
    category: 'PRODUCTION',
    caption: 'Custom branding, woven labels, colorways, and packaging for international brands.',
  },
  {
    id: 'camo',
    src: '/camouflage-options.webp',
    title: 'Camouflage & Material Options',
    category: 'PRODUCTION',
    caption: 'Cordura, ripstop, and mission-specific camouflage patterns available for bulk runs.',
  },
  {
    id: 'tailored',
    src: '/professional-tailored-designs.webp',
    title: 'Custom Pattern & Tech Pack Execution',
    category: 'PRODUCTION',
    caption: 'From CAD pattern development to approved golden samples and mass production.',
  },
];

const CATEGORIES: GalleryCategory[] = ['ALL', 'GALLERY', 'EXHIBITIONS', 'PRODUCTION', 'PRODUCTS'];

export const GalleryPage = () => {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('ALL');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useSEO({
    title: 'Gallery | Tactical Gear, Exhibitions & OEM Production | MHA Industry',
    description:
      'Explore MHA Industry’s gallery of tactical gear manufacturing, international exhibitions, EMS World Expo highlights, and custom OEM plate carriers, vests, and bags.',
    keywords:
      'tactical gear gallery, MHA Industry exhibitions, EMS World Expo USA, tactical gear manufacturing photos, OEM plate carrier gallery, military gear factory images',
    canonical: 'https://www.mhaindustry.com/gallery',
    ogImage: '/ex-1.webp',
  });

  const galleryItems = useMemo<GalleryItem[]>(() => {
    const productItems: GalleryItem[] = PRODUCTS.slice(0, 12).map((product) => ({
      id: `product-${product.id}`,
      src: product.img,
      title: product.name,
      category: 'PRODUCTS',
      caption: product.shortDesc || product.category,
      productId: product.id,
    }));
    return [...UPLOADED_GALLERY_ITEMS, ...STATIC_GALLERY_ITEMS, ...productItems];
  }, []);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'ALL') return galleryItems;
    return galleryItems.filter((item) => item.category === activeCategory);
  }, [activeCategory, galleryItems]);

  const handleClose = useCallback(() => setSelectedIndex(null), []);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, handleClose, handlePrev, handleNext]);

  const selectedItem = selectedIndex !== null ? filteredItems[selectedIndex] : null;

  return (
    <div className="bg-forge-black min-h-screen pt-36 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-14 border-b border-white/10 pb-10">
          <span className="spec-label block mb-4 tracking-[0.35em]">
            VISUAL ARCHIVE // GLOBAL OPERATIONS
          </span>
          <h1 className="text-5xl md:text-7xl font-display text-white-pure tracking-tight uppercase mb-6">
            MHA <span className="text-amber-fire text-glow">GALLERY.</span>
          </h1>
          <p className="text-steel-gray text-base md:text-lg max-w-2xl leading-relaxed">
            Inside our tactical gear production lines, international defense and EMS exhibitions,
            and flagship OEM equipment built for global brands and agencies.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-3 mb-12">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => {
                  setActiveCategory(category);
                  setSelectedIndex(null);
                }}
                className={`px-5 py-2.5 font-mono text-xs uppercase tracking-[0.2em] border transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-amber-fire text-forge-black border-amber-fire font-bold'
                    : 'bg-transparent text-steel-gray border-white/15 hover:border-amber-fire/60 hover:text-white-pure'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              aria-label={`Open gallery image ${idx + 1}`}
              className="group relative text-left bg-steel-dark/40 border border-white/10 hover:border-amber-fire/50 overflow-hidden transition-all duration-500 cursor-pointer focus:outline-none focus:border-amber-fire"
            >
              <div
                className={`relative aspect-[4/3] w-full overflow-hidden flex items-center justify-center ${
                  item.category === 'PRODUCTS' ? 'bg-forge-black/80 p-6' : 'bg-forge-black'
                }`}
              >
                {item.category === 'PRODUCTS' && (
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,115,0,0.14)_0%,transparent_70%)] pointer-events-none" />
                )}
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className={`relative z-10 w-full h-full transition-transform duration-700 ease-out group-hover:scale-105 ${
                    item.category === 'PRODUCTS' ? 'object-contain' : 'object-cover'
                  }`}
                />
                <div className="absolute inset-0 z-20 bg-forge-black/0 group-hover:bg-forge-black/40 transition-colors duration-300 flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-11 h-11 rounded-full bg-amber-fire text-forge-black flex items-center justify-center">
                    <ZoomIn size={20} />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-20 p-8 md:p-12 border border-amber-fire/25 bg-steel-dark/40 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <span className="spec-label block mb-2 tracking-[0.3em]">CUSTOM MANUFACTURING</span>
            <h2 className="font-display text-3xl md:text-4xl text-white-pure uppercase tracking-wide">
              READY TO BUILD YOUR LINE?
            </h2>
            <p className="text-steel-gray mt-2 max-w-xl text-sm md:text-base">
              Request our full product catalogue or send your tech pack for an OEM quotation.
            </p>
          </div>
          <Link to="/quote" className="btn-industrial shrink-0">
            <span className="inline-flex items-center gap-2">
              REQUEST QUOTE <ArrowRight size={18} />
            </span>
          </Link>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedItem && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-[2000] bg-forge-black/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          onClick={handleClose}
        >
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close image preview"
            className="absolute top-5 right-5 z-10 w-11 h-11 rounded-full border border-white/20 bg-forge-black/80 text-white-pure hover:border-amber-fire hover:text-amber-fire flex items-center justify-center transition-colors cursor-pointer"
          >
            <X size={22} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            aria-label="Previous image"
            className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full border border-white/20 bg-forge-black/80 text-white-pure hover:border-amber-fire hover:text-amber-fire flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft size={24} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            aria-label="Next image"
            className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full border border-white/20 bg-forge-black/80 text-white-pure hover:border-amber-fire hover:text-amber-fire flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight size={24} />
          </button>

          <div
            className="max-w-5xl w-full flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full max-h-[72vh] flex items-center justify-center bg-steel-dark/40 border border-white/10 p-3 md:p-6">
              <img
                src={selectedItem.src}
                alt={selectedItem.title}
                className="max-h-[65vh] w-auto object-contain"
              />
            </div>

            <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-1">
              <span className="font-mono text-[10px] text-amber-fire uppercase tracking-widest">
                {selectedIndex + 1} / {filteredItems.length}
              </span>
              {selectedItem.productId && (
                <Link
                  to={`/product/${selectedItem.productId}`}
                  onClick={handleClose}
                  className="btn-outline text-sm py-2 px-5 shrink-0 inline-flex items-center gap-2"
                >
                  VIEW SPECS <ArrowRight size={16} />
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
