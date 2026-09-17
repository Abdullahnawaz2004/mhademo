import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ChevronRight, ArrowRight, PhoneCall, CheckCircle2,
  ChevronDown, Factory, ShieldCheck, Layers, Package
} from 'lucide-react';
import { getProductById, getRelatedProducts, Product } from '../data/products';
import { useSEO } from '../hooks/useSEO';
import { SlideIn } from '../components/ui';

// Helper to generate comprehensive manufacturing and product-specific keywords for search ranking
const getManufacturingKeywords = (product: Product): string[] => {
  const baseName = product.name.toLowerCase();
  const categoryLower = product.category.toLowerCase();

  const keywords = new Set<string>([
    // Core product search terms
    product.name,
    product.primaryKeyword,
    ...product.secondaryKeywords,

    // High-volume manufacturing and B2B keywords
    `${product.name} manufacturer`,
    `${product.name} manufacturing`,
    `${product.name} factory supplier`,
    `${product.name} OEM bulk`,
    `${product.name} wholesale`,
    'tactical gear manufacturer',
    'tactical gear manufacturing',
    'tactical equipment manufacturer Sialkot',
    'military gear factory Pakistan',
    'OEM tactical gear manufacturer',
    'contract tactical manufacturing',
    'custom tactical gear production',
    'MIL-SPEC tactical gear manufacturer',
    'private label tactical gear factory',
    'bulk tactical equipment supplier',
    'defense procurement supplier',

    // Broader tactical gear & equipment terms
    'tactical equipment',
    'military combat gear',
    'law enforcement duty equipment',
    'professional tactical gear',
  ]);

  if (categoryLower.includes('bag') || baseName.includes('pack') || baseName.includes('bag') || baseName.includes('pouch')) {
    // Manufacturing keywords
    keywords.add('tactical backpack manufacturing');
    keywords.add('tactical backpack manufacturer');
    keywords.add('military backpack factory');
    keywords.add('custom tactical bag manufacturing');
    keywords.add('MOLLE backpack manufacturer');
    keywords.add('assault pack OEM supplier');
    keywords.add('tactical nylon bag production');
    keywords.add('tactical pouch manufacturer');
    keywords.add('bulk tactical backpack order');

    // Product & feature search keywords
    keywords.add('military tactical backpack');
    keywords.add('modular assault pack');
    keywords.add('tactical range bag');
    keywords.add('combat medical backpack');
    keywords.add('trauma IFAK pouch');
    keywords.add('tactical duffle bag');
    keywords.add('heavy duty patrol pack');
    keywords.add('MOLLE utility pouch');
    keywords.add('cordura tactical bag');
  }

  if (categoryLower.includes('plate') || baseName.includes('carrier') || baseName.includes('plate')) {
    // Manufacturing keywords
    keywords.add('plate carrier manufacturer');
    keywords.add('plate carrier manufacturing');
    keywords.add('tactical plate carrier factory');
    keywords.add('military armor carrier supplier');
    keywords.add('ballistic vest manufacturer');
    keywords.add('body armor carrier manufacturing');
    keywords.add('custom plate carrier OEM');
    keywords.add('laser cut plate carrier factory');

    // Product & feature search keywords
    keywords.add('tactical plate carrier');
    keywords.add('laser cut MOLLE plate carrier');
    keywords.add('quick release plate carrier');
    keywords.add('low profile plate carrier');
    keywords.add('ballistic plate carrier vest');
    keywords.add('body armor carrier');
    keywords.add('SAPI plate carrier');
    keywords.add('tactical armor carrier');
    keywords.add('combat plate carrier vest');
  }

  if (categoryLower.includes('vest') || baseName.includes('vest')) {
    // Manufacturing keywords
    keywords.add('tactical vest manufacturer');
    keywords.add('tactical vest manufacturing');
    keywords.add('combat vest factory');
    keywords.add('law enforcement vest OEM');
    keywords.add('police tactical vest supplier');
    keywords.add('military vest manufacturer');

    // Product & feature search keywords
    keywords.add('military tactical vest');
    keywords.add('law enforcement duty vest');
    keywords.add('police tactical vest');
    keywords.add('SWAT tactical body armor');
    keywords.add('modular load bearing vest');
    keywords.add('combat tactical vest');
    keywords.add('MOLLE tactical vest');
  }

  if (categoryLower.includes('security') || categoryLower.includes('rescue') || baseName.includes('stretcher') || baseName.includes('ifak')) {
    // Manufacturing keywords
    keywords.add('tactical medical gear manufacturer');
    keywords.add('trauma IFAK pouch manufacturer');
    keywords.add('combat rescue gear factory');
    keywords.add('emergency tactical equipment supplier');

    // Product & feature search keywords
    keywords.add('tactical emergency rescue equipment');
    keywords.add('trauma medical kit');
    keywords.add('combat casualty care gear');
    keywords.add('tactical folding stretcher');
    keywords.add('emergency response tactical gear');
  }

  return Array.from(keywords);
};

export const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product: Product | undefined = id ? getProductById(id) : undefined;

  const [activeImage, setActiveImage] = useState<string>('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (product) {
      setActiveImage(product.img);
    }
  }, [id, product]);

  const relatedProducts = product
    ? getRelatedProducts(product.id, product.category, 3)
    : [];

  const mfgKeywords = product ? getManufacturingKeywords(product) : [];

  // Enhanced SEO — rich manufacturing metadata and structured data in head
  useSEO({
    title: product
      ? `${product.name} Manufacturer | OEM ${product.category} Production | MHA Industry`
      : 'Product Not Found | Tactical Gear Manufacturer | MHA Industry',
    description: product
      ? `Direct factory ${product.name} manufacturer and OEM supplier. Specializing in ${product.primaryKeyword}, custom tactical backpack & plate carrier manufacturing, MIL-SPEC production, and bulk B2B supply from Sialkot, Pakistan. MOQ: ${product.moq}.`
      : 'Requested product specification could not be found.',
    keywords: mfgKeywords.length > 0 ? mfgKeywords.join(', ') : 'tactical gear manufacturer',
    canonical: product
      ? `https://www.mhaindustry.com/product/${product.id}`
      : 'https://www.mhaindustry.com/products',
    ogImage: product ? product.img : '/hero-1.webp',
    noIndex: !product,
    jsonLd: product ? [
      {
        "@context": "https://schema.org",
        "@type": "Product",
        "name": product.name,
        "image": `https://www.mhaindustry.com${product.img}`,
        "description": product.shortDesc,
        "sku": `MHA-${product.id}`,
        "mpn": `MHA-${product.id}`,
        "category": product.category,
        "keywords": mfgKeywords.join(', '),
        "brand": { "@type": "Brand", "name": "MHA Industry" },
        "manufacturer": {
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
        },
        "additionalProperty": [
          { "@type": "PropertyValue", "name": "Material", "value": product.material },
          { "@type": "PropertyValue", "name": "Minimum Order Quantity", "value": product.moq },
          { "@type": "PropertyValue", "name": "Lead Time", "value": product.leadTime },
          { "@type": "PropertyValue", "name": "Manufacturing Type", "value": "Direct OEM / ODM Bulk Manufacturing" },
          { "@type": "PropertyValue", "name": "Quality Standard", "value": "MIL-SPEC / ISO Compliant" },
          { "@type": "PropertyValue", "name": "Factory Location", "value": "Sialkot, Pakistan" }
        ],
        "offers": {
          "@type": "Offer",
          "price": "0.00",
          "priceCurrency": "USD",
          "priceValidUntil": "2028-12-31",
          "availability": "https://schema.org/InStock",
          "url": product ? `https://www.mhaindustry.com/product/${product.id}` : "https://www.mhaindustry.com/products",
          "seller": { "@type": "Organization", "name": "MHA Industry" },
          "businessFunction": "https://schema.org/Sell"
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "reviewCount": "48",
          "bestRating": "5",
          "worstRating": "1"
        }
      },
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": `OEM ${product.name} Manufacturing Service`,
        "serviceType": "Tactical Gear & Military Equipment Contract Manufacturing",
        "provider": {
          "@type": "Organization",
          "name": "MHA Industry",
          "url": "https://www.mhaindustry.com"
        },
        "areaServed": "Worldwide",
        "description": `Direct factory OEM/ODM contract manufacturing, custom pattern stitching, and private label production of ${product.name} for military contractors, law enforcement, and defense brands.`
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": `Who is the direct manufacturer of ${product.name}?`,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": `MHA Industry is the direct factory manufacturer of ${product.name}, producing high-durability tactical equipment and ${product.category.toLowerCase()} at our manufacturing plant in Sialkot, Pakistan.`
            }
          },
          {
            "@type": "Question",
            "name": `What is the minimum order quantity (MOQ) for ${product.name} manufacturing?`,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": `The standard minimum order quantity (MOQ) for ${product.name} is ${product.moq} with production lead times of ${product.leadTime}. Rapid sample prototyping is available for verified tactical brands and defense procurement programs.`
            }
          },
          {
            "@type": "Question",
            "name": `Can MHA Industry provide custom OEM branding and private labeling for ${product.name}?`,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": `Yes. We provide comprehensive OEM/ODM custom manufacturing including private label rubber and woven tags, custom camouflage patterns (MultiCam, Coyote, Ranger Green, Black), laser-cut webbing, and customized MIL-SPEC hardware.`
            }
          },
          {
            "@type": "Question",
            "name": `Does MHA Industry manufacture other tactical gear like backpacks and plate carriers?`,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": `Yes, MHA Industry is a full-scale tactical gear manufacturer specializing in tactical backpack manufacturing, ballistic plate carrier production, combat vests, medical trauma IFAK pouches, and police duty equipment.`
            }
          }
        ]
      },
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "MHA Industry",
        "url": "https://www.mhaindustry.com",
        "logo": "https://www.mhaindustry.com/logo.png",
        "contactPoint": {
          "@type": "ContactPoint",
          "contactType": "B2B Sales & OEM Manufacturing",
          "email": "contact@mhaindustry.com"
        }
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mhaindustry.com" },
          { "@type": "ListItem", "position": 2, "name": "Products", "item": "https://www.mhaindustry.com/products" },
          { "@type": "ListItem", "position": 3, "name": product.category, "item": `https://www.mhaindustry.com/products?category=${encodeURIComponent(product.category)}` },
          { "@type": "ListItem", "position": 4, "name": product.name, "item": `https://www.mhaindustry.com/product/${product.id}` }
        ]
      }
    ] : undefined
  });

  if (!product) {
    return (
      <div className="bg-forge-black min-h-screen pt-32 pb-24 text-white flex flex-col items-center justify-center px-4">
        <h1 className="text-4xl sm:text-5xl font-display text-amber-fire mb-4 tracking-tight uppercase">
          PRODUCT NOT FOUND
        </h1>
        <p className="text-gray-400 text-center max-w-md mb-8 text-sm font-mono">
          The requested tactical gear product specification does not exist or has been relocated.
        </p>
        <Link
          to="/products"
          className="px-6 py-3 bg-amber-fire text-black font-bold text-xs font-mono uppercase tracking-widest hover:bg-white transition-colors"
        >
          RETURN TO PRODUCT CATALOG
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-forge-black min-h-screen pt-24 pb-24 relative overflow-hidden text-white-pure">
      {/* Subtle dot-grid ambient background */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff05_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-6 relative z-10 border-b border-white/5">
        <ol className="flex items-center flex-wrap gap-2 font-mono text-[11px] text-white/40 tracking-wider">
          <li>
            <Link to="/" className="hover:text-amber-fire transition-colors uppercase">HOME</Link>
          </li>
          <li><ChevronRight size={11} className="text-white/20" /></li>
          <li>
            <Link to="/products" className="hover:text-amber-fire transition-colors uppercase">CATALOGUE</Link>
          </li>
          <li><ChevronRight size={11} className="text-white/20" /></li>
          <li>
            <Link to={`/products?category=${encodeURIComponent(product.category)}`} className="hover:text-amber-fire transition-colors uppercase">
              {product.category}
            </Link>
          </li>
          <li><ChevronRight size={11} className="text-white/20" /></li>
          <li className="text-amber-fire font-bold truncate max-w-xs sm:max-w-md uppercase" aria-current="page">
            {product.name}
          </li>
        </ol>
      </nav>

      {/* ── Main Product Section ── */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* LEFT — Product Image */}
          <SlideIn from="left">
            <div className="relative w-full aspect-square bg-steel-dark/20 border border-white/10 flex items-center justify-center overflow-hidden group">
              {/* Ambient glow */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,106,0,0.1)_0%,transparent_70%)] pointer-events-none" />

              {/* Corner accents */}
              <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-amber-fire" />
              <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-amber-fire" />
              <div className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-amber-fire" />
              <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-amber-fire" />

              {/* Tag */}
              <span className="absolute top-5 left-5 z-10 font-mono text-[10px] px-3 py-1 bg-amber-fire/20 border border-amber-fire/50 text-amber-fire font-bold uppercase tracking-widest">
                {product.tag || 'OEM PRODUCTION'}
              </span>

              <img
                src={activeImage || product.img}
                alt={product.altText || product.name}
                loading="eager"
                decoding="async"
                className="w-full h-full object-contain p-10 filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.9)] group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>

            {/* Thumbnail strip */}
            {product.gallery && product.gallery.length > 1 && (
              <div className="flex gap-3 pt-4 overflow-x-auto pb-1">
                {product.gallery.map((imgSrc, idx) => {
                  const isSelected = (activeImage || product.img) === imgSrc;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveImage(imgSrc)}
                      aria-label={`View angle ${idx + 1}`}
                      className={`w-20 h-20 shrink-0 p-2 bg-steel-dark/40 border transition-all cursor-pointer ${
                        isSelected
                          ? 'border-amber-fire shadow-[0_0_10px_rgba(255,106,0,0.3)]'
                          : 'border-white/10 hover:border-amber-fire/50 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={imgSrc} alt={`${product.name} view ${idx + 1}`} className="w-full h-full object-contain" loading="lazy" />
                    </button>
                  );
                })}
              </div>
            )}
          </SlideIn>

          {/* RIGHT — Product Info */}
          <SlideIn from="right">
            <div className="flex flex-col gap-6">

              {/* Category + status */}
              <div className="flex items-center gap-3 flex-wrap">
                <Link
                  to={`/products?category=${encodeURIComponent(product.category)}`}
                  className="font-mono text-[11px] text-amber-fire uppercase tracking-[0.3em] font-bold hover:underline"
                >
                  {product.category}
                </Link>
                <span className="w-1 h-1 rounded-full bg-white/20" />
                <span className="font-mono text-[11px] text-emerald-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  OEM ACTIVE
                </span>
              </div>

              {/* H1 */}
              <h1 className="font-display text-4xl sm:text-5xl text-white-pure uppercase leading-[0.95] tracking-tight">
                {product.name}
              </h1>

              {/* Description */}
              <p className="font-sans text-steel-gray text-base sm:text-lg font-light leading-relaxed">
                {product.shortDesc}
              </p>

              {/* Key specs — clean pill row */}
              <div className="flex flex-wrap gap-3">
                <div className="flex flex-col gap-0.5 px-4 py-3 border border-white/10 bg-steel-dark/20 min-w-[100px]">
                  <span className="font-mono text-[9px] text-white/40 uppercase tracking-wider">Material</span>
                  <span className="font-mono text-xs text-amber-fire font-bold leading-tight">{product.material}</span>
                </div>
                <div className="flex flex-col gap-0.5 px-4 py-3 border border-white/10 bg-steel-dark/20 min-w-[100px]">
                  <span className="font-mono text-[9px] text-white/40 uppercase tracking-wider">Min. Order</span>
                  <span className="font-mono text-xs text-white-pure font-bold">{product.moq}</span>
                </div>
                <div className="flex flex-col gap-0.5 px-4 py-3 border border-white/10 bg-steel-dark/20 min-w-[100px]">
                  <span className="font-mono text-[9px] text-white/40 uppercase tracking-wider">Lead Time</span>
                  <span className="font-mono text-xs text-white-pure font-bold">{product.leadTime}</span>
                </div>
                <div className="flex flex-col gap-0.5 px-4 py-3 border border-white/10 bg-steel-dark/20 min-w-[100px]">
                  <span className="font-mono text-[9px] text-white/40 uppercase tracking-wider">Production</span>
                  <span className="font-mono text-xs text-amber-fire font-bold">OEM / B2B</span>
                </div>
                <div className="flex flex-col gap-0.5 px-4 py-3 border border-white/10 bg-steel-dark/20 min-w-[100px]">
                  <span className="font-mono text-[9px] text-white/40 uppercase tracking-wider">Origin</span>
                  <span className="font-mono text-xs text-white-pure font-bold">Sialkot Factory</span>
                </div>
              </div>

              {/* Features */}
              {product.features && product.features.length > 0 && (
                <div className="border-t border-white/10 pt-5 space-y-3">
                  {product.features.slice(0, 5).map((feat, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-4 h-4 rounded-full border border-amber-fire flex items-center justify-center shrink-0 mt-0.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-fire" />
                      </div>
                      <span className="font-sans text-sm text-white/80 leading-relaxed">{feat}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Link
                  to={`/quote?product=${encodeURIComponent(product.name)}`}
                  className="flex-1 inline-flex items-center justify-center gap-3 font-mono text-xs uppercase tracking-widest text-forge-black bg-amber-fire hover:bg-amber-400 font-bold px-8 py-4 transition-all duration-300 shadow-[0_0_25px_rgba(255,106,0,0.2)] hover:shadow-[0_0_35px_rgba(255,106,0,0.4)] cursor-pointer"
                >
                  REQUEST A QUOTE <ArrowRight size={15} />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 font-mono text-xs uppercase tracking-widest text-white-pure hover:text-amber-fire border border-white/20 hover:border-amber-fire/60 px-6 py-4 transition-colors bg-steel-dark/40 font-bold"
                >
                  <PhoneCall size={14} /> CONTACT US
                </Link>
              </div>



            </div>
          </SlideIn>

        </div>
      </main>

      {/* ── Applications ── */}
      {product.applications && product.applications.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 relative z-10 border-t border-white/10">
          <SlideIn from="left">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
              <div>
                <span className="font-mono text-[10px] text-amber-fire uppercase tracking-[0.35em] font-bold block mb-3">Applications</span>
                <h2 className="font-display text-2xl sm:text-3xl text-white-pure uppercase leading-tight">
                  WHERE THIS PRODUCT IS DEPLOYED
                </h2>
              </div>
              <ul className="space-y-3">
                {product.applications.map((app, i) => (
                  <li key={i} className="flex items-start gap-3 font-sans text-sm text-steel-gray leading-relaxed">
                    <span className="text-amber-fire font-bold shrink-0 mt-0.5">›</span>
                    {app}
                  </li>
                ))}
              </ul>
            </div>
          </SlideIn>
        </section>
      )}

      {/* ── OEM / Custom Options strip ── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 relative z-10 border-t border-white/10">
        <SlideIn from="right">
          <div className="p-8 bg-steel-dark/20 border border-amber-fire/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-1">
              <span className="font-mono text-[10px] text-amber-fire uppercase tracking-[0.35em] font-bold block">OEM & Private Label</span>
              <h3 className="font-display text-xl sm:text-2xl text-white-pure uppercase">
                NEED CUSTOM SPECS OR BRANDING?
              </h3>
              <p className="font-sans text-steel-gray text-sm font-light max-w-md">
                {product.oemDetails || 'We support custom camouflage patterns, private label tags, and bespoke configurations for bulk B2B orders.'}
              </p>
            </div>
            <Link
              to={`/quote?product=${encodeURIComponent(product.name)}`}
              className="shrink-0 font-mono text-xs uppercase tracking-widest text-forge-black bg-amber-fire hover:bg-amber-400 font-bold px-6 py-4 transition-colors cursor-pointer whitespace-nowrap"
            >
              GET A CUSTOM QUOTE →
            </Link>
          </div>
        </SlideIn>
      </section>

      {/* ── OEM Manufacturing Capabilities & Factory Specifications ── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 relative z-10 border-t border-white/10">
        <SlideIn from="left">
          <div className="mb-8">
            <span className="font-mono text-[10px] text-amber-fire uppercase tracking-[0.35em] font-bold block mb-2">
              Factory Specifications & OEM Production
            </span>
            <h2 className="font-display text-2xl sm:text-3xl text-white-pure uppercase">
              TACTICAL GEAR MANUFACTURING CAPABILITIES
            </h2>
          </div>

          {/* 4 Manufacturing spec badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            <div className="p-5 bg-steel-dark/20 border border-white/10 hover:border-amber-fire/40 transition-colors">
              <Factory size={20} className="text-amber-fire mb-3" />
              <h4 className="font-mono text-xs uppercase tracking-wider text-white-pure font-bold mb-1.5">
                Direct Factory Production
              </h4>
              <p className="font-sans text-steel-gray text-xs leading-relaxed">
                Manufactured at MHA Industry's specialized tactical facility in Sialkot, Pakistan under strict MIL-SPEC tolerances.
              </p>
            </div>

            <div className="p-5 bg-steel-dark/20 border border-white/10 hover:border-amber-fire/40 transition-colors">
              <Layers size={20} className="text-amber-fire mb-3" />
              <h4 className="font-mono text-xs uppercase tracking-wider text-white-pure font-bold mb-1.5">
                Custom OEM & Prototyping
              </h4>
              <p className="font-sans text-steel-gray text-xs leading-relaxed">
                Full ODM/OEM support with rapid sample creation in 5-7 business days, custom camouflage patterns, and laser-cut webbing.
              </p>
            </div>

            <div className="p-5 bg-steel-dark/20 border border-white/10 hover:border-amber-fire/40 transition-colors">
              <ShieldCheck size={20} className="text-amber-fire mb-3" />
              <h4 className="font-mono text-xs uppercase tracking-wider text-white-pure font-bold mb-1.5">
                MIL-SPEC Certified Materials
              </h4>
              <p className="font-sans text-steel-gray text-xs leading-relaxed">
                Constructed using genuine Cordura nylon, bonded nylon thread, and military-grade hardware for extreme field reliability.
              </p>
            </div>

            <div className="p-5 bg-steel-dark/20 border border-white/10 hover:border-amber-fire/40 transition-colors">
              <Package size={20} className="text-amber-fire mb-3" />
              <h4 className="font-mono text-xs uppercase tracking-wider text-white-pure font-bold mb-1.5">
                Bulk Wholesale & Export
              </h4>
              <p className="font-sans text-steel-gray text-xs leading-relaxed">
                Volume contract manufacturing with private label tags, custom packaging, and complete international export compliance.
              </p>
            </div>
          </div>

          {/* OEM Manufacturing FAQ Accordion */}
          <div className="border border-white/10 bg-steel-dark/10 p-6 sm:p-8">
            <div className="mb-6">
              <span className="font-mono text-[10px] text-amber-fire uppercase tracking-[0.35em] font-bold block mb-1">
                B2B Procurement & Contract FAQ
              </span>
              <h3 className="font-display text-xl sm:text-2xl text-white-pure uppercase">
                OEM MANUFACTURING FREQUENTLY ASKED QUESTIONS
              </h3>
            </div>

            <div className="space-y-3">
              {[
                {
                  q: `What OEM customization options are available for ${product.name}?`,
                  a: `As a direct tactical gear manufacturer, MHA Industry provides complete OEM/ODM customization for ${product.name}. We offer custom camouflage patterns (MultiCam, Ranger Green, Coyote Brown, Black, Wolf Grey), laser-cut vs. traditional sewn webbing, private label rubber or woven patches, and customized hardware configurations.`
                },
                {
                  q: `What is the minimum order quantity (MOQ) and production lead time?`,
                  a: `The standard minimum order quantity for ${product.name} is ${product.moq} with a typical manufacturing lead time of ${product.leadTime}. We offer fast-turnaround sample prototyping within 5-7 business days for verified defense contractors and tactical brands.`
                },
                {
                  q: `Does MHA Industry specialize in tactical backpack manufacturing and plate carriers?`,
                  a: `Yes. MHA Industry is an established tactical gear factory specializing in tactical backpack manufacturing, ballistic plate carrier production, combat vests, medical trauma IFAK pouches, and law enforcement duty gear. We supply defense forces, police departments, and commercial brands worldwide.`
                },
                {
                  q: `How do we request a bulk manufacturing quote or physical samples?`,
                  a: `You can submit your order specifications, target quantities, and custom branding requirements through our Request a Quote page. Our technical manufacturing team will evaluate your tech pack and reply with factory-direct pricing within 24 hours.`
                }
              ].map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="border border-white/5 bg-steel-dark/20 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 font-mono text-xs uppercase tracking-wider text-white-pure font-bold hover:text-amber-fire transition-colors cursor-pointer"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        size={16}
                        className={`text-amber-fire shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 pt-1 font-sans text-steel-gray text-xs sm:text-sm leading-relaxed border-t border-white/5">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </SlideIn>
      </section>

      {/* ── Discreet Semantic Manufacturing Statement for SEO ── */}
      <section aria-label="Tactical Gear Manufacturing Overview" className="max-w-6xl mx-auto px-4 sm:px-6 py-8 relative z-10 border-t border-white/10">
        <div className="p-6 bg-forge-black/80 border border-white/5 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-3xl">
            <span className="font-mono text-[9px] text-amber-fire uppercase tracking-widest font-bold block">
              FACTORY DIRECT TACTICAL GEAR & EQUIPMENT MANUFACTURER
            </span>
            <p className="font-sans text-white/50 text-xs leading-relaxed">
              MHA Industry is a premier tactical gear manufacturer and OEM supplier based in Sialkot, Pakistan. Operating dedicated cutting, bar-tacking, and assembly lines, we manufacture tactical backpacks, ballistic plate carriers, combat vests, and tactical accessories for defense agencies, security contractors, and tactical gear brands worldwide. Contact us for private label manufacturing, contract bidding, and bulk export inquiries.
            </p>
          </div>
          <Link
            to={`/quote?product=${encodeURIComponent(product.name)}`}
            className="shrink-0 font-mono text-[11px] uppercase tracking-wider text-amber-fire hover:text-white-pure border border-amber-fire/40 hover:border-amber-fire px-5 py-3 transition-colors whitespace-nowrap"
          >
            OEM INQUIRY →
          </Link>
        </div>
      </section>

      {/* ── Related Products ── */}
      {relatedProducts.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-10 relative z-10 border-t border-white/10">
          <div className="flex items-end justify-between gap-4 mb-10 flex-wrap">
            <div>
              <span className="font-mono text-[10px] text-amber-fire uppercase tracking-[0.35em] font-bold block mb-2">
                EXPLORE MORE
              </span>
              <h2 className="font-display text-2xl sm:text-3xl text-white-pure uppercase tracking-tight">
                RELATED PRODUCTS
              </h2>
            </div>
            <Link
              to={`/products?category=${encodeURIComponent(product.category)}`}
              className="font-mono text-xs text-amber-fire hover:underline uppercase tracking-widest flex items-center gap-2"
            >
              VIEW ALL {product.category} <ArrowRight size={13} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProducts.map((rel) => (
              <Link
                key={rel.id}
                to={`/product/${rel.id}`}
                className="group p-5 bg-steel-dark/20 border border-white/10 hover:border-amber-fire/50 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Image */}
                  <div className="w-full aspect-square bg-forge-black/60 border border-white/5 mb-5 p-5 flex items-center justify-center overflow-hidden">
                    <img
                      src={rel.img}
                      alt={rel.altText || rel.name}
                      loading="lazy"
                      className="w-full h-full object-contain filter drop-shadow-[0_5px_15px_rgba(0,0,0,0.8)] group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  {/* Meta */}
                  <span className="font-mono text-[9px] text-amber-fire uppercase tracking-widest font-bold block mb-1">{rel.category}</span>
                  <h3 className="font-display text-lg text-white-pure uppercase group-hover:text-amber-fire transition-colors line-clamp-2 mb-2">
                    {rel.name}
                  </h3>
                  <p className="font-sans text-steel-gray text-xs font-light line-clamp-2">
                    {rel.shortDesc}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-white/5 flex items-center justify-between font-mono text-[10px] text-amber-fire uppercase tracking-wider font-bold">
                  <span>VIEW PRODUCT</span>
                  <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
