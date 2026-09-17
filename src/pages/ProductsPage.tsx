import React, { useState, useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Shield, ArrowRight, CheckCircle2, ChevronRight, Package, Truck, Clock, Layers,
  Search, X, SlidersHorizontal, ChevronLeft, FileText, PhoneCall, Filter, Factory, Crosshair
} from 'lucide-react';
import { PRODUCTS, Product, CATEGORIES } from '../data/products';
import { useSEO } from '../hooks/useSEO';
import { SlideIn } from '../components/ui';
import { CategoryEnquireModal } from '../components/modals';

// Real application domains mapped directly from product applications
const APPLICATION_DOMAINS = [
  'ALL APPLICATIONS',
  'Military & Combat Operations',
  'Law Enforcement & SWAT',
  'Combat Medical & Trauma Care',
  'Security & Active Protection',
  'Sniper & Tactical Concealment',
] as const;

// Real material types found in the product database
const MATERIAL_TYPES = [
  'ALL MATERIALS',
  '1000D Cordura Nylon',
  '500D Cordura / Ripstop',
  'Ballistic Nylon',
  'Breathable Cotton Mesh / Scrim',
] as const;

export const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');

  const [activeCategory, setActiveCategory] = useState<string>(() => {
    if (categoryParam && CATEGORIES.includes(categoryParam as any)) {
      return categoryParam;
    }
    return 'ALL PRODUCTS';
  });

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedApplication, setSelectedApplication] = useState<string>('ALL APPLICATIONS');
  const [selectedMaterial, setSelectedMaterial] = useState<string>('ALL MATERIALS');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Sync category param if URL changes
  useEffect(() => {
    if (categoryParam && CATEGORIES.includes(categoryParam as any)) {
      setActiveCategory(categoryParam);
    } else if (!categoryParam) {
      setActiveCategory('ALL PRODUCTS');
    }
  }, [categoryParam]);

  // When category changes via UI tab, update URL query param
  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    const newParams = new URLSearchParams(searchParams);
    if (cat === 'ALL PRODUCTS') {
      newParams.delete('category');
    } else {
      newParams.set('category', cat);
    }
    setSearchParams(newParams, { replace: true });
  };

  // Reset all active filters
  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedApplication('ALL APPLICATIONS');
    setSelectedMaterial('ALL MATERIALS');
    handleCategoryChange('ALL PRODUCTS');
  };

  // Smooth scroll to catalog from Hero CTA
  const scrollToCatalog = () => {
    const catalogEl = document.getElementById('catalog-grid');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Open the global OEM Quote Drawer
  const openQuoteDrawer = () => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set('quote', 'open');
    setSearchParams(newParams);
  };

  // Filter products by category, search query, application, and material
  const filteredProducts = useMemo(() => {
    let list = PRODUCTS;

    // Category filter
    if (activeCategory !== 'ALL PRODUCTS') {
      list = list.filter((product) => product.category === activeCategory);
    }

    // Application filter
    if (selectedApplication !== 'ALL APPLICATIONS') {
      if (selectedApplication === 'Military & Combat Operations') {
        list = list.filter((p) =>
          p.category === 'PLATE CARRIERS' ||
          p.category === 'COMBAT CARRIERS' ||
          p.applications.some((app) => /military|combat|reconnaissance/i.test(app))
        );
      } else if (selectedApplication === 'Law Enforcement & SWAT') {
        list = list.filter((p) =>
          p.category === 'TACTICAL VESTS' ||
          p.applications.some((app) => /swat|police|law enforcement|patrol/i.test(app))
        );
      } else if (selectedApplication === 'Combat Medical & Trauma Care') {
        list = list.filter((p) =>
          p.id.includes('medic') ||
          p.id.includes('trauma') ||
          p.id.includes('ifak') ||
          p.id.includes('stretcher') ||
          p.id.includes('tq')
        );
      } else if (selectedApplication === 'Security & Active Protection') {
        list = list.filter((p) =>
          p.category === 'SECURITY & RESCUE' ||
          p.applications.some((app) => /security|protection|riot/i.test(app))
        );
      } else if (selectedApplication === 'Sniper & Tactical Concealment') {
        list = list.filter((p) =>
          p.id.includes('camo') ||
          p.id.includes('shemagh') ||
          p.id.includes('sniper')
        );
      }
    }

    // Material filter
    if (selectedMaterial !== 'ALL MATERIALS') {
      if (selectedMaterial === '1000D Cordura Nylon') {
        list = list.filter((p) => /1000D/i.test(p.material));
      } else if (selectedMaterial === '500D Cordura / Ripstop') {
        list = list.filter((p) => /500D|ripstop/i.test(p.material));
      } else if (selectedMaterial === 'Ballistic Nylon') {
        list = list.filter((p) => /ballistic/i.test(p.material));
      } else if (selectedMaterial === 'Breathable Cotton Mesh / Scrim') {
        list = list.filter((p) => /mesh|cotton|scrim|jute/i.test(p.material));
      }
    }

    // Free-text search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter((p) =>
        p.name.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.material.toLowerCase().includes(q) ||
        p.tag.toLowerCase().includes(q) ||
        p.primaryKeyword.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.secondaryKeywords?.some((k) => k.toLowerCase().includes(q)) ||
        p.features?.some((f) => f.toLowerCase().includes(q)) ||
        p.applications?.some((a) => a.toLowerCase().includes(q))
      );
    }

    return list;
  }, [activeCategory, searchQuery, selectedApplication, selectedMaterial]);

  // Determine if non-default filtering is active (for SEO noindex handling)
  const isFilteringActive = Boolean(
    searchQuery.trim() ||
    selectedApplication !== 'ALL APPLICATIONS' ||
    selectedMaterial !== 'ALL MATERIALS' ||
    activeCategory !== 'ALL PRODUCTS'
  );

  // Technical SEO configuration
  useSEO({
    title: activeCategory !== 'ALL PRODUCTS'
      ? `${activeCategory} Manufacturer & OEM Supplier | MHA Industry`
      : 'Tactical Gear & Military Equipment Manufacturer | B2B OEM Catalog | MHA Industry',
    description: activeCategory !== 'ALL PRODUCTS'
      ? `Factory-direct ${activeCategory.toLowerCase()} manufacturer and custom OEM supplier. MIL-SPEC production, wholesale volumes, and custom branding from Sialkot, Pakistan.`
      : 'MHA Industry is a premier tactical gear and military equipment manufacturer. Explore our factory-direct catalog of plate carriers, tactical vests, combat backpacks, trauma IFAK pouches, and police duty equipment for OEM, private label, and custom manufacturing requirements.',
    keywords: [
      // Manufacturing keywords (retained 100%)
      'tactical gear manufacturer',
      'tactical gear manufacturing',
      'tactical backpack manufacturing',
      'tactical backpack manufacturer',
      'plate carrier manufacturer',
      'plate carrier manufacturing',
      'tactical vest manufacturer',
      'tactical vest manufacturing',
      'military equipment manufacturer',
      'tactical gear OEM manufacturer',
      'custom tactical gear factory',
      'IFAK pouch manufacturer',
      'law enforcement gear manufacturer',
      'police gear supplier',
      'tactical equipment factory Pakistan',
      'wholesale military gear supplier',
      'contract tactical gear manufacturing',
      'MIL-SPEC tactical gear factory',
      'private label tactical gear manufacturing',
      'tactical gear factory Sialkot',

      // Product, gear & duty search terms
      'tactical plate carriers',
      'tactical combat vests',
      'military tactical backpacks',
      'modular assault packs',
      'trauma IFAK pouches',
      'laser cut MOLLE gear',
      'law enforcement duty gear',
      'military combat equipment',
      'police tactical gear',
      'ballistic plate carrier vests',
      'tactical range bags',
      'tactical duffle bags'
    ].join(', '),
    canonical: 'https://www.mhaindustry.com/products',
    ogImage: '/hero-1.webp',
    noIndex: isFilteringActive, // Prevent indexing thousands of filter combinations
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "name": "Tactical Gear & Military Equipment Manufacturer Catalog",
        "description": "Comprehensive B2B manufacturing catalog of tactical body armor carriers, modular combat vests, tactical backpacks, trauma IFAKs, and duty accessories manufactured by MHA Industry.",
        "url": "https://www.mhaindustry.com/products",
        "provider": {
          "@type": "Organization",
          "name": "MHA Industry",
          "url": "https://www.mhaindustry.com",
          "logo": "https://www.mhaindustry.com/logo.png",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Sialkot",
            "addressRegion": "Punjab",
            "addressCountry": "PK"
          }
        }
      },
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "OEM Tactical Gear & Equipment Contract Manufacturing",
        "serviceType": "Tactical Gear Contract Manufacturing",
        "provider": {
          "@type": "Organization",
          "name": "MHA Industry",
          "url": "https://www.mhaindustry.com"
        },
        "areaServed": "Worldwide",
        "description": "Contract manufacturing, OEM/ODM development, private labeling, and bulk production of tactical backpacks, ballistic plate carriers, and military gear in Sialkot, Pakistan."
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mhaindustry.com" },
          { "@type": "ListItem", "position": 2, "name": "Products", "item": "https://www.mhaindustry.com/products" }
        ]
      },
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "name": "MHA Industry Tactical Products Catalog",
        "numberOfItems": PRODUCTS.length,
        "itemListElement": PRODUCTS.map((prod, index) => ({
          "@type": "ListItem",
          "position": index + 1,
          "name": prod.name,
          "url": `https://www.mhaindustry.com/product/${prod.id}`,
          "image": `https://www.mhaindustry.com${prod.img}`,
          "description": prod.shortDesc
        }))
      }
    ]
  });

  return (
    <div className="bg-forge-black min-h-screen pt-20 pb-20 relative overflow-hidden text-white-pure">
      {/* Background Accent Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff05_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      {/* 1. Page Hero: Requested Exact H1 & B2B Manufacturer Positioning */}
      <header className="relative overflow-hidden pt-14 pb-20 border-b border-white/10">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src="/hero-1.webp"
            alt="MHA Industry Tactical Gear Manufacturing Facility"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover max-sm:object-right opacity-[0.06] mix-blend-luminosity grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-forge-black via-transparent to-forge-black opacity-90" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <SlideIn from="left">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[2px] w-6 bg-amber-fire" />
              <span className="font-mono text-[10px] tracking-[0.4em] text-amber-fire uppercase font-bold">
                FACTORY-DIRECT B2B MANUFACTURING CATALOG · SIALKOT, PAKISTAN
              </span>
            </div>

            {/* Requested Exact H1 */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-display leading-[0.92] uppercase tracking-tight text-white-pure max-w-5xl">
              Tactical Gear &amp; <br />
              <span className="text-amber-fire drop-shadow-[0_0_30px_rgba(255,106,0,0.3)]">
                Military Equipment
              </span>{' '}
              Manufacturer
            </h1>

            {/* Supporting Text for B2B OEM / Private Label Requirements */}
            <p className="mt-8 max-w-3xl font-sans text-steel-gray text-base md:text-lg font-light leading-relaxed">
              MHA Industry is a specialized direct factory manufacturer of tactical, military, law-enforcement, medical/rescue, and related equipment for OEM, private-label, and custom contract manufacturing requirements. We partner directly with defense contractors, procurement agencies, tactical brand owners, and international wholesalers to deliver certified MIL-SPEC combat gear engineered to precise technical specifications.
            </p>

            {/* Primary & Secondary Hero CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={openQuoteDrawer}
                className="inline-flex items-center justify-center gap-3 font-mono text-xs uppercase tracking-widest text-forge-black bg-amber-fire hover:bg-amber-400 font-bold px-8 py-4 transition-all duration-300 shadow-[0_0_25px_rgba(255,106,0,0.25)] hover:shadow-[0_0_35px_rgba(255,106,0,0.45)] cursor-pointer"
              >
                REQUEST A QUOTE <ArrowRight size={15} />
              </button>

              <button
                type="button"
                onClick={scrollToCatalog}
                className="inline-flex items-center justify-center gap-2 font-mono text-xs uppercase tracking-widest text-white-pure hover:text-amber-fire border border-white/20 hover:border-amber-fire/60 px-7 py-4 transition-colors bg-steel-dark/40 cursor-pointer font-bold"
              >
                <Crosshair size={14} className="text-amber-fire" /> EXPLORE PRODUCTS ({PRODUCTS.length})
              </button>
            </div>
          </SlideIn>

          {/* Quick Capability Metrics */}
          <div className="mt-12 pt-8 border-t border-white/5 grid grid-cols-2 sm:grid-cols-4 gap-6 font-mono text-xs">
            <div>
              <span className="text-white/40 block text-[10px] uppercase tracking-wider mb-1">STANDARD MOQ</span>
              <span className="text-amber-fire font-bold text-sm">50 - 100 PCS</span>
            </div>
            <div>
              <span className="text-white/40 block text-[10px] uppercase tracking-wider mb-1">PROTOTYPING</span>
              <span className="text-white-pure font-bold text-sm">5 - 7 BUSINESS DAYS</span>
            </div>
            <div>
              <span className="text-white/40 block text-[10px] uppercase tracking-wider mb-1">RAW MATERIALS</span>
              <span className="text-white-pure font-bold text-sm">1000D / 500D CORDURA</span>
            </div>
            <div>
              <span className="text-white/40 block text-[10px] uppercase tracking-wider mb-1">EXPORT CAPABILITY</span>
              <span className="text-white-pure font-bold text-sm">USA, EU &amp; GLOBAL DDP</span>
            </div>
          </div>
        </div>
      </header>

      {/* 2. B2B Filtering & Search Controls */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-8 relative z-10" id="catalog-grid">
        <div className="p-4 sm:p-5 bg-steel-dark/20 border border-white/10 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-center">

            {/* Search Input */}
            <div className="relative">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search catalog..."
                aria-label="Search products"
                className="w-full bg-forge-black/60 border border-white/10 pl-10 pr-10 py-2.5 font-mono text-xs text-white-pure placeholder-white/40 focus:outline-none focus:border-amber-fire transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Category Filter */}
            <div className="relative">
              <select
                value={activeCategory}
                onChange={(e) => handleCategoryChange(e.target.value)}
                aria-label="Filter by product category"
                className="w-full bg-forge-black/60 border border-white/10 px-3.5 py-2.5 font-mono text-xs text-white-pure focus:outline-none focus:border-amber-fire transition-colors cursor-pointer appearance-none uppercase"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat} className="bg-steel-dark text-white-pure">
                    {cat}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-white/40">
                ▼
              </div>
            </div>

            {/* Application Domain Filter */}
            <div>
              <div className="relative">
                <select
                  value={selectedApplication}
                  onChange={(e) => setSelectedApplication(e.target.value)}
                  aria-label="Filter by operational application"
                  className="w-full bg-forge-black/60 border border-white/10 px-3.5 py-2.5 font-mono text-xs text-white-pure focus:outline-none focus:border-amber-fire transition-colors cursor-pointer appearance-none uppercase"
                >
                  {APPLICATION_DOMAINS.map((app) => (
                    <option key={app} value={app} className="bg-steel-dark text-white-pure">
                      {app}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-white/40">
                  ▼
                </div>
              </div>
            </div>

            {/* Material Filter */}
            <div>
              <div className="relative">
                <select
                  value={selectedMaterial}
                  onChange={(e) => setSelectedMaterial(e.target.value)}
                  aria-label="Filter by raw material"
                  className="w-full bg-forge-black/60 border border-white/10 px-3.5 py-2.5 font-mono text-xs text-white-pure focus:outline-none focus:border-amber-fire transition-colors cursor-pointer appearance-none uppercase"
                >
                  {MATERIAL_TYPES.map((mat) => (
                    <option key={mat} value={mat} className="bg-steel-dark text-white-pure">
                      {mat}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-white/40">
                  ▼
                </div>
              </div>
            </div>

          </div>

          {/* Results Summary & Reset Filter Trigger */}
          <div className="flex items-center justify-between flex-wrap gap-2 pt-2 border-t border-white/5 font-mono text-xs text-steel-gray">
            <div className="flex items-center gap-2 flex-wrap">
              <span>
                SHOWING <strong className="text-amber-fire">{filteredProducts.length}</strong> PRODUCTS
              </span>
              {activeCategory !== 'ALL PRODUCTS' && (
                <span className="text-white/40">
                  · CATEGORY: <strong className="text-white-pure">{activeCategory}</strong>
                </span>
              )}
              {selectedApplication !== 'ALL APPLICATIONS' && (
                <span className="text-white/40">
                  · APPLICATION: <strong className="text-white-pure">{selectedApplication}</strong>
                </span>
              )}
              {selectedMaterial !== 'ALL MATERIALS' && (
                <span className="text-white/40">
                  · MATERIAL: <strong className="text-white-pure">{selectedMaterial}</strong>
                </span>
              )}
            </div>

            {(activeCategory !== 'ALL PRODUCTS' ||
              searchQuery.trim() ||
              selectedApplication !== 'ALL APPLICATIONS' ||
              selectedMaterial !== 'ALL MATERIALS') && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="text-amber-fire hover:text-white underline font-bold transition-colors cursor-pointer"
              >
                RESET ALL FILTERS
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 3. Product Showcase (Alternating Left & Right Layout in Exact Order) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 relative z-10 space-y-16 sm:space-y-24">
        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center border border-white/10 bg-steel-dark/10">
            <Package size={40} className="mx-auto text-amber-fire/50 mb-4" />
            <h2 className="font-display text-2xl text-white-pure uppercase tracking-wide mb-2">
              NO PRODUCTS FOUND
            </h2>
            <p className="font-sans text-steel-gray text-sm max-w-md mx-auto mb-6">
              No tactical platforms match your current filter parameters. Try broadening your criteria or reset filters to browse the complete manufacturing catalog.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="font-mono text-xs uppercase tracking-widest text-forge-black bg-amber-fire px-6 py-3 font-bold cursor-pointer hover:bg-amber-400 transition-colors"
            >
              RESET ALL FILTERS
            </button>
          </div>
        ) : (
          filteredProducts.map((product, index) => {
            const originalIndex = PRODUCTS.findIndex((p) => p.id === product.id);
            const numIndex = (originalIndex >= 0 ? originalIndex : index) + 1;
            const displayNum = String(numIndex).padStart(2, '0');
            const specId = `MHA-PRD-${displayNum}`;
            const isEven = index % 2 === 0;

            return (
              <div
                key={product.id}
                id={product.id}
                className="scroll-mt-28"
              >
                <SlideIn from={isEven ? "left" : "right"}>
                  <div className="group relative p-6 sm:p-10 border border-white/10 bg-steel-dark/20 backdrop-blur-md hover:border-amber-fire/40 transition-all duration-500 overflow-hidden">
                    
                    {/* Corner Accent Markers */}
                    <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-amber-fire" />
                    <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-amber-fire" />
                    <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-amber-fire" />
                    <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-amber-fire" />

                    {/* Index Watermark */}
                    <div className="absolute top-4 right-6 font-display text-7xl sm:text-8xl text-white-pure/5 pointer-events-none select-none font-bold">
                      {displayNum}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center">

                      {/* Image Column */}
                      <div className={`lg:col-span-6 flex justify-center items-center ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                        <div className="relative w-full max-w-lg aspect-square p-6 sm:p-8 bg-forge-black/60 border border-white/5 flex items-center justify-center overflow-hidden group/img">
                          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,106,0,0.15)_0%,transparent_70%)] opacity-50 group-hover/img:opacity-100 transition-opacity duration-700 pointer-events-none" />
                          <Link
                            to={`/product/${product.id}`}
                            className="w-full h-full flex items-center justify-center"
                            aria-label={`View ${product.name} specifications`}
                          >
                            <img
                              src={product.img}
                              alt={product.altText || product.name}
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-contain filter drop-shadow-[0_10px_25px_rgba(0,0,0,0.8)] group-hover/img:scale-105 transition-transform duration-700 ease-out"
                            />
                          </Link>
                          <span className="absolute top-4 left-4 font-mono text-[9px] px-3 py-1 bg-amber-fire/20 border border-amber-fire/40 text-amber-fire uppercase tracking-widest font-bold">
                            {product.tag || 'OEM PRODUCTION'}
                          </span>
                        </div>
                      </div>

                      {/* Content Column */}
                      <div className={`lg:col-span-6 flex flex-col justify-center ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                        <div className="flex items-center gap-3 mb-4 flex-wrap">
                          <span className="font-mono text-[10px] text-amber-fire uppercase tracking-[0.3em] font-bold">
                            {product.category}
                          </span>
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-fire" />
                          <span className="font-mono text-[10px] text-white/40 uppercase tracking-widest">
                            SPEC ID: {specId}
                          </span>
                        </div>

                        <h2 className="font-display text-3xl sm:text-4xl text-white-pure uppercase leading-tight mb-4 group-hover:text-amber-fire transition-colors duration-300">
                          <Link to={`/product/${product.id}`} className="hover:text-amber-fire transition-colors">
                            {product.name}
                          </Link>
                        </h2>

                        <p className="font-sans text-steel-gray text-sm md:text-base font-light leading-relaxed mb-6">
                          {product.shortDesc || product.fullDesc}
                        </p>

                        {/* Key Features */}
                        <div className="mb-6 space-y-2.5 border-t border-white/10 pt-5">
                          {(product.features && product.features.length > 0 ? product.features.slice(0, 4) : [
                            'MIL-SPEC heavy duty tactical construction',
                            'Precision laser-cut MOLLE attachment matrix',
                            'High-tensile reinforced stitching at all stress points',
                            'Full OEM/ODM production with custom spec configurations'
                          ]).map((feat, fIdx) => (
                            <div key={fIdx} className="flex items-center gap-3 font-mono text-xs text-white/80">
                              <div className="w-3.5 h-3.5 rounded-full border border-amber-fire flex items-center justify-center shrink-0">
                                <div className="w-1.5 h-1.5 rounded-full bg-amber-fire" />
                              </div>
                              <span>{feat}</span>
                            </div>
                          ))}
                        </div>

                        {/* Specification Badges */}
                        <div className="grid grid-cols-3 gap-3 mb-8 p-4 bg-forge-black/40 border border-white/5 font-mono text-[10px]">
                          <div>
                            <span className="text-white/40 block mb-1 uppercase tracking-wider">MATERIAL</span>
                            <span className="text-amber-fire font-bold block truncate">{product.material}</span>
                          </div>
                          <div>
                            <span className="text-white/40 block mb-1 uppercase tracking-wider">MIN ORDER</span>
                            <span className="text-white-pure font-bold block">{product.moq}</span>
                          </div>
                          <div>
                            <span className="text-white/40 block mb-1 uppercase tracking-wider">LEAD TIME</span>
                            <span className="text-white-pure font-bold block">{product.leadTime}</span>
                          </div>
                        </div>

                        {/* Buttons */}
                        <div className="flex items-center gap-3 flex-wrap">
                          <Link
                            to={`/quote?product=${encodeURIComponent(product.name)}`}
                            className="inline-flex items-center justify-center gap-3 font-mono text-xs uppercase tracking-widest text-forge-black bg-amber-fire hover:bg-amber-400 font-bold px-6 py-4 transition-all duration-300 shadow-[0_0_20px_rgba(255,106,0,0.2)] hover:shadow-[0_0_30px_rgba(255,106,0,0.4)] cursor-pointer w-full sm:w-fit"
                          >
                            ENQUIRE FOR BULK OEM ORDER <ArrowRight size={16} />
                          </Link>
                          <Link
                            to={`/product/${product.id}`}
                            className="inline-flex items-center justify-center gap-2 font-mono text-xs uppercase tracking-widest text-white-pure hover:text-amber-fire border border-white/20 hover:border-amber-fire/60 px-6 py-4 transition-colors bg-steel-dark/40 font-bold cursor-pointer w-full sm:w-fit"
                          >
                            VIEW PRODUCT <ArrowRight size={14} />
                          </Link>
                        </div>
                      </div>

                    </div>
                  </div>
                </SlideIn>
              </div>
            );
          })
        )}
      </section>

      {/* 6. Semantic B2B Manufacturing SEO Authority Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-12 relative z-10 border-t border-white/10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* Column 1: Tactical Plate Carrier & Vest Manufacturing */}
          <div className="space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl text-white-pure uppercase tracking-tight">
              Tactical Vest &amp; Plate Carrier Manufacturer
            </h2>
            <p className="font-sans text-steel-gray text-sm leading-relaxed font-light">
              As a direct factory <strong className="text-white/80">tactical vest manufacturer</strong> and{' '}
              <strong className="text-white/80">plate carrier manufacturer</strong> based in Sialkot, Pakistan, MHA Industry delivers certified MIL-SPEC ballistic carriers, combat armor systems, and law enforcement patrol vests to defense agencies, brand partners, and wholesale distributors worldwide. Every platform is precision-stitched using authentic 1000D and 500D Cordura nylon with reinforced bar-tacks on all load-bearing MOLLE channels.
            </p>
            <p className="font-sans text-steel-gray text-sm leading-relaxed font-light">
              We specialize in <strong className="text-white/80">OEM tactical vest manufacturing</strong> and private label brand development. Whether you require custom laser-cut laminate configurations, quick-release emergency egress hardware, or specialized cummerbund side-plate carriers, our engineering workshop translates your technical blueprints into battle-ready production.
            </p>
            <div className="pt-2 flex flex-wrap gap-2">
              <Link to="/plate-carrier-manufacturer" className="font-mono text-[10px] text-amber-fire uppercase tracking-wider border border-amber-fire/20 px-3 py-1.5 bg-amber-fire/5 hover:bg-amber-fire/15">
                Explore Plate Carriers →
              </Link>
              <Link to="/oem" className="font-mono text-[10px] text-amber-fire uppercase tracking-wider border border-amber-fire/20 px-3 py-1.5 bg-amber-fire/5 hover:bg-amber-fire/15">
                OEM Defense Capabilities →
              </Link>
              <Link to="/tactical-gear-manufacturer-usa" className="font-mono text-[10px] text-amber-fire uppercase tracking-wider border border-amber-fire/20 px-3 py-1.5 bg-amber-fire/5 hover:bg-amber-fire/15">
                US Defense Supply →
              </Link>
            </div>
          </div>

          {/* Column 2: Tactical Backpack & Military Bag Manufacturing */}
          <div className="space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl text-white-pure uppercase tracking-tight">
              Tactical Backpack &amp; Military Bag Manufacturer
            </h2>
            <p className="font-sans text-steel-gray text-sm leading-relaxed font-light">
              MHA Industry is recognized internationally as an expert{' '}
              <strong className="text-white/80">tactical backpack manufacturer</strong> and{' '}
              <strong className="text-white/80">military bag supplier</strong>. Our dedicated luggage manufacturing line produces field-proven trauma medical backpacks, deployment duffel bags, police range bags, patrol duty organizers, and Individual First Aid Kit (IFAK) pouches.
            </p>
            <p className="font-sans text-steel-gray text-sm leading-relaxed font-light">
              Equipped with heavy-duty automated CNC stitching, laser fabric cutters, and strict 7-stage quality control inspections, our factory guarantees zero-defect manufacturing. We accommodate low minimum order quantities starting at 50 to 100 units with fast sample turnaround times and comprehensive export documentation.
            </p>
            <div className="pt-2 flex flex-wrap gap-2">
              <Link to="/tactical-bag" className="font-mono text-[10px] text-amber-fire uppercase tracking-wider border border-amber-fire/20 px-3 py-1.5 bg-amber-fire/5 hover:bg-amber-fire/15">
                Explore Bags &amp; Pouches →
              </Link>
              <Link to="/process" className="font-mono text-[10px] text-amber-fire uppercase tracking-wider border border-amber-fire/20 px-3 py-1.5 bg-amber-fire/5 hover:bg-amber-fire/15">
                Materials &amp; Cordura Tech →
              </Link>
              <Link to="/quote" className="font-mono text-[10px] text-amber-fire uppercase tracking-wider border border-amber-fire/20 px-3 py-1.5 bg-amber-fire/5 hover:bg-amber-fire/15">
                Request Contract Quote →
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* Quick Enquire Modal */}
      {selectedProduct && (
        <CategoryEnquireModal
          category={{
            title: selectedProduct.name,
            desc: `Wholesale OEM inquiry for ${selectedProduct.name} (${selectedProduct.material} / MOQ: ${selectedProduct.moq})`,
            bgImg: selectedProduct.img
          }}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
};

