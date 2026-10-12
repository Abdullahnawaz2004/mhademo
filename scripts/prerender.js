import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '../dist');
const srcDir = path.resolve(__dirname, '../src');

// Route mapping to source files
const routeMap = {
  '/': { file: 'pages/Home.tsx', defaultTitle: 'Tactical Gear Manufacturer USA | MHA Industry' },
  '/capabilities': { file: 'pages/CapabilitiesPage.tsx' },
  '/about': { file: 'pages/AboutPage.tsx' },
  '/blog': { file: 'pages/BlogPage.tsx' },
  '/oem': { file: 'pages/OEMPage.tsx' },
  '/ems-paramedic-gear': { file: 'pages/EmsParamedicPage.tsx' },
  '/tactical-gear-manufacturer-usa': { file: 'pages/USALandingPage.tsx' },
  '/military-gear-manufacturer': { file: 'pages/MilitaryGearPage.tsx' },
  '/police-gear-manufacturer': { file: 'pages/PoliceGearPage.tsx' },
  '/law-enforcement-gear-manufacturer': { file: 'pages/LawEnforcementGearPage.tsx' },
  '/tactical-gear-wholesale': { file: 'pages/TacticalWholesalePage.tsx' },
  '/tactical-gear-exporter': { file: 'pages/TacticalExporterPage.tsx' },
  '/process': { file: 'pages/MaterialsPage.tsx' },
  '/contact': { file: 'pages/ContactPage.tsx' },
  '/quote': { file: 'pages/QuotePage.tsx' },
  '/products': { file: 'pages/ProductsPage.tsx' },
  '/tactical-vest-manufacturer': { file: 'pages/TacticalVestManufacturerPage.tsx' },
  '/plate-carrier-manufacturer': { file: 'pages/PlateCarrierManufacturerPage.tsx' },
  '/tactical-gear-manufacturer': { file: 'pages/TacticalGearManufacturerPage.tsx' },
  '/security-tactical-equipment-manufacturer': { file: 'pages/SecuritySwatEquipmentPage.tsx' },
  '/bulk-tactical-gear-orders': { file: 'pages/BulkTacticalGearOrdersPage.tsx' },
  '/military-tactical-vest': { file: 'pages/MilitaryTacticalVestPage.tsx' },
  '/low-profile-plate-carrier': { file: 'pages/LowProfilePlateCarrierPage.tsx' },
  '/tactical-plates-guide': { file: 'pages/TacticalPlatesGuidePage.tsx' },
  '/tactical-bag': { file: 'pages/TacticalBagPage.tsx' },
  '/tactical-backpack': { file: 'pages/TacticalBackpackPage.tsx' },
  '/tactical-duffle-bag': { file: 'pages/TacticalDuffleBagPage.tsx' },
  '/military-backpacks-assault-packs': { file: 'pages/MilitaryBackpacksAssaultPacksPage.tsx' },
  '/tactical-medical-bags': { file: 'pages/TacticalMedicalBagsPage.tsx' },
  '/tactical-range-bag': { file: 'pages/TacticalRangeBagPage.tsx' },
  '/tactical-pouch-manufacturer': { file: 'pages/TacticalPouchManufacturerPage.tsx' },
  '/ifak-medical-pouches': { file: 'pages/IfakMedicalPouchesPage.tsx' },
  '/military-apparel': { file: 'pages/MilitaryApparelPage.tsx' },

  // Blog posts
  '/blog/military-tactical-vest-selection-guide': { file: 'blog/MilitaryTacticalVestSelectionGuideBlogPost.tsx' },
  '/blog/load-bearing-vest-guide-tactical-users': { file: 'blog/LoadBearingVestGuideBlogPost.tsx' },
  '/blog/low-profile-plate-carrier-buying-guide': { file: 'blog/LowProfilePlateCarrierBuyingGuideBlogPost.tsx' },
  '/blog/external-vest-carrier-vs-traditional-tactical-vest': { file: 'blog/ExternalVestCarrierVsTraditionalBlogPost.tsx' },
  '/blog/choosing-tactical-gear-manufacturers': { file: 'blog/ChoosingTacticalGearManufacturersBlogPost.tsx' },
  '/blog/choose-tactical-vest-professional-use': { file: 'blog/HowToChooseTacticalVestBlogPost.tsx' },
  '/blog/understanding-modular-tactical-vest-systems': { file: 'blog/UnderstandingModularTacticalVestBlogPost.tsx' },
  '/blog/security-vest-manufacturing-guide': { file: 'blog/SecurityVestManufacturingGuideBlogPost.tsx' },
  '/blog/professional-swat-gear-manufacturing-process': { file: 'blog/ProfessionalSwatGearManufacturingBlogPost.tsx' },
  '/blog/how-to-select-best-plate-carrier': { file: 'blog/HowToSelectBestPlateCarrierBlogPost.tsx' },
  '/blog/military-bag-tactical-backpack-manufacturing': { file: 'blog/MilitaryBagBackpackManufacturingBlogPost.tsx' },
  '/blog/ultimate-guide-tactical-gears-and-bags': { file: 'blog/TacticalGearsAndBagsGuideBlogPost.tsx' },
  '/blog/essential-tactical-gear-buyers-guide': { file: 'blog/TacticalGearBuyersGuideBlogPost.tsx' },
  '/blog/tactical-gear-manufacturing-for-us-brands': { file: 'blog/TacticalGearManufacturingUSBrandsBlogPost.tsx' },
  '/blog/tactical-gear-supplier-for-us-distributors': { file: 'blog/TacticalGearSupplierUSDistributorsBlogPost.tsx' },
  '/blog/tactical-gear-oem-for-american-brands': { file: 'blog/TacticalGearOEMAmericanBrandsBlogPost.tsx' },
  '/blog/custom-tactical-gear-for-us-companies': { file: 'blog/CustomTacticalGearUSCompaniesBlogPost.tsx' },
  '/blog/tactical-gear-exporter-to-the-united-states': { file: 'blog/TacticalGearExporterUSBlogPost.tsx' },
  '/blog/how-us-businesses-source-tactical-gear-internationally': { file: 'blog/SourceTacticalGearInternationallyBlogPost.tsx' },
  '/blog/tactical-molle-pouches-manufacturing-guide': { file: 'blog/TacticalMollePouchesBlogPost.tsx' },
  '/blog/plate-carrier-manufacturing-armor-vest-guide': { file: 'blog/PlateCarrierArmorVestBlogPost.tsx' },
  '/blog/tactical-backpack-bags-guide': { file: 'blog/TacticalBackpackBagsBlogPost.tsx' },
  '/blog/tactical-vest-police-gear-manufacturing': { file: 'blog/TacticalVestPoliceGearBlogPost.tsx' },
  '/blog/military-uniforms-oem-tactical-gear': { file: 'blog/MilitaryUniformOEMSupplierBlogPost.tsx' },
  '/blog/choose-right-oem-tactical-gear-manufacturer': { file: 'blog/ChooseOEMManufacturerBlogPost.tsx' },
  '/blog/berry-amendment-compliance': { file: 'blog/BerryAmendmentBlogPost.tsx' },
  '/blog/tactical-gear-manufacturing-guide': { file: 'blog/TacticalGearManufacturingBlogPost.tsx' },
  '/blog/manufacture-milspec-tactical-bags': { file: 'blog/ManufactureMilspecTacticalBagsBlogPost.tsx' },
  '/blog/private-label-vs-oem-tactical-gear': { file: 'blog/PrivateLabelVsOEMBlogPost.tsx' },
  '/blog/tactical-fabric-selection-guide': { file: 'blog/TacticalFabricSelectionGuideBlogPost.tsx' },
  '/blog/designing-ems-paramedic-bags': { file: 'blog/DesigningEMSParamedicBagsBlogPost.tsx' },
  '/blog/ems-world-expo-usa-takeaways': { file: 'blog/EMSWorldExpoUSATakeawaysBlogPost.tsx' },
  '/blog/7-stage-qc-process-tactical-gear': { file: 'blog/SevenStageQCProcessBlogPost.tsx' },
};

// Dynamically extract all product detail pages from src/data/products.ts
const productsFilePath = path.resolve(srcDir, 'data/products.ts');
if (fs.existsSync(productsFilePath)) {
  const productsContent = fs.readFileSync(productsFilePath, 'utf-8');
  const rawProductBlocks = productsContent.split(/\{\s*id:\s*"/).slice(1);

  rawProductBlocks.forEach(block => {
    const idMatch = block.match(/^([^"]+)"/);
    if (!idMatch) return;
    const id = idMatch[1];

    const getProp = (propName) => {
      const m = block.match(new RegExp(`${propName}:\\s*["'\`]([\\s\\S]*?)["'\`]`, 'i'));
      return m ? m[1].trim() : '';
    };

    const name = getProp('name') || id.replace(/-/g, ' ').toUpperCase();
    const seoTitle = getProp('seoTitle') || `${name} Manufacturer | MHA Industry`;
    const metaDescription = getProp('metaDescription') || getProp('shortDesc') || `Tactical gear manufacturer MHA Industry produces ${name}.`;
    const primaryKeyword = getProp('primaryKeyword') || 'tactical gear manufacturer';
    const img = getProp('img') || '/hero-1.webp';

    const route = `/product/${id}`;
    routeMap[route] = {
      isProduct: true,
      customMeta: {
        title: seoTitle,
        description: metaDescription,
        keywords: `${name}, ${primaryKeyword}, tactical gear manufacturer, OEM tactical manufacturing, tactical equipment, military gear, law enforcement duty equipment`,
        canonical: `https://www.mhaindustry.com/product/${id}`,
        ogImage: img,
        jsonLd: [
          {
            "@context": "https://schema.org",
            "@type": "Product",
            "name": name,
            "description": metaDescription,
            "image": `https://www.mhaindustry.com${img}`,
            "url": `https://www.mhaindustry.com/product/${id}`,
            "brand": { "@type": "Brand", "name": "MHA Industry" },
            "manufacturer": { "@type": "Organization", "name": "MHA Industry" },
            "offers": {
              "@type": "Offer",
              "price": "0.00",
              "priceCurrency": "USD",
              "priceValidUntil": "2028-12-31",
              "availability": "https://schema.org/InStock",
              "url": `https://www.mhaindustry.com/product/${id}`,
              "seller": { "@type": "Organization", "name": "MHA Industry" }
            },
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.9",
              "reviewCount": "42",
              "bestRating": "5",
              "worstRating": "1"
            }
          }
        ]
      }
    };
  });
}

function extractMetadata(filePath) {

  const fullPath = path.resolve(srcDir, filePath);
  if (!fs.existsSync(fullPath)) return null;

  const content = fs.readFileSync(fullPath, 'utf-8');
  const useSEOMatch = content.match(/useSEO\(\s*\{([\s\S]*?)\}\s*\);/);
  if (!useSEOMatch) return null;

  const seoBlock = useSEOMatch[1];

  const getProp = (propName) => {
    const regex = new RegExp(`${propName}:\\s*['"\`]([\\s\\S]*?)['"\`]`, 'i');
    const m = seoBlock.match(regex);
    return m ? m[1].replace(/\s+/g, ' ').trim() : '';
  };

  const title = getProp('title');
  const description = getProp('description');
  const keywords = getProp('keywords');
  const canonical = getProp('canonical');
  const ogImage = getProp('ogImage') || '/hero-1.webp';

  // Extract JSON-LD block if present
  let jsonLd = null;
  const jsonLdMatch = seoBlock.match(/jsonLd:\s*(\[[\s\S]*?\]|\{[\s\S]*?\})\s*(?:,|$)/);
  if (jsonLdMatch) {
    try {
      const rawJson = jsonLdMatch[1];
      jsonLd = eval(`(${rawJson})`);
    } catch (e) {
      // Silent fallback
    }
  }

  return { title, description, keywords, canonical, ogImage, jsonLd };
}

async function prerender() {
  const indexHtmlPath = path.resolve(distDir, 'index.html');
  if (!fs.existsSync(indexHtmlPath)) {
    console.error('Error: dist/index.html not found. Run vite build first.');
    process.exit(1);
  }

  let baseHtml = fs.readFileSync(indexHtmlPath, 'utf-8');
  
  // Use Critters to inline critical CSS and defer the main CSS
  try {
    const Critters = (await import('critters')).default;
    const critters = new Critters({
      path: distDir,
      publicPath: '/',
      preload: 'media', // Defer using link rel=preload as=style onload=...
    });
    baseHtml = await critters.process(baseHtml);
    console.log('Successfully extracted and inlined critical CSS.');
  } catch (err) {
    console.error('Critters failed to extract critical CSS:', err);
  }

  let processedCount = 0;

  for (const [route, config] of Object.entries(routeMap)) {
    const meta = config.customMeta || extractMetadata(config.file) || {};
    const baseDomain = 'https://www.mhaindustry.com';
    let targetCanonical = meta.canonical || (baseDomain + (route === '/' ? '/' : route));
    if (targetCanonical.startsWith('https://mhaindustry.com')) {
      targetCanonical = targetCanonical.replace('https://mhaindustry.com', baseDomain);
    } else if (targetCanonical.startsWith('http://mhaindustry.com')) {
      targetCanonical = targetCanonical.replace('http://mhaindustry.com', baseDomain);
    } else if (targetCanonical.startsWith('http://www.mhaindustry.com')) {
      targetCanonical = targetCanonical.replace('http://www.mhaindustry.com', baseDomain);
    } else if (!targetCanonical.startsWith('http')) {
      targetCanonical = baseDomain + (targetCanonical.startsWith('/') ? targetCanonical : '/' + targetCanonical);
    }

    let urlPath = targetCanonical.replace(baseDomain, '');
    if (urlPath.length > 1 && urlPath.endsWith('/')) {
      urlPath = urlPath.replace(/\/+$/, '');
    }
    if (urlPath === '' || urlPath === '/') {
      urlPath = '/';
    }
    const fullCanonical = baseDomain + urlPath;

    const pageTitle = meta.title || config.defaultTitle || 'Tactical Gear Manufacturer USA | MHA Industry';
    const pageDesc = meta.description || 'MHA Industry is a tactical gear manufacturer and OEM supplier serving military, law enforcement, security and tactical markets with custom bags, equipment and private-label manufacturing.';
    const pageKeywords = meta.keywords || 'tactical gear manufacturer, military gear manufacturer';
    const pageOgImage = meta.ogImage || '/hero-1.webp';

    let html = baseHtml;

    // Replace Title
    html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${pageTitle}</title>`);

    // Replace Description
    html = html.replace(/<meta\s+name="description"\s+content="[\s\S]*?"\s*\/?>/i, `<meta name="description" content="${pageDesc.replace(/"/g, '&quot;')}" />`);

    // Replace Keywords
    html = html.replace(/<meta\s+name="keywords"\s+content="[\s\S]*?"\s*\/?>/i, `<meta name="keywords" content="${pageKeywords.replace(/"/g, '&quot;')}" />`);

    // Replace or Inject Canonical
    if (html.includes('rel="canonical"')) {
      html = html.replace(/<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/?>/i, `<link rel="canonical" href="${fullCanonical}" />`);
    } else {
      html = html.replace('</head>', `  <link rel="canonical" href="${fullCanonical}" />\n</head>`);
    }

    // Replace OG Tags
    html = html.replace(/<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/?>/i, `<meta property="og:title" content="${pageTitle.replace(/"/g, '&quot;')}" />`);
    html = html.replace(/<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/?>/i, `<meta property="og:description" content="${pageDesc.replace(/"/g, '&quot;')}" />`);
    html = html.replace(/<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/?>/i, `<meta property="og:url" content="${fullCanonical}" />`);
    html = html.replace(/<meta\s+property="og:image"\s+content="[\s\S]*?"\s*\/?>/i, `<meta property="og:image" content="${pageOgImage}" />`);

    // Replace Twitter Tags
    html = html.replace(/<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/?>/i, `<meta name="twitter:title" content="${pageTitle.replace(/"/g, '&quot;')}" />`);
    html = html.replace(/<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/?>/i, `<meta name="twitter:description" content="${pageDesc.replace(/"/g, '&quot;')}" />`);
    html = html.replace(/<meta\s+name="twitter:image"\s+content="[\s\S]*?"\s*\/?>/i, `<meta name="twitter:image" content="${pageOgImage}" />`);

    // Replace or Inject Hreflang Tags (en-us and x-default ONLY)
    if (html.includes('hreflang="en-us"')) {
      html = html.replace(/<link\s+rel="alternate"\s+hreflang="en-us"\s+href="[\s\S]*?"\s*\/?>/i, `<link rel="alternate" hreflang="en-us" href="${fullCanonical}" />`);
    } else {
      html = html.replace('</head>', `  <link rel="alternate" hreflang="en-us" href="${fullCanonical}" />\n</head>`);
    }

    if (html.includes('hreflang="x-default"')) {
      html = html.replace(/<link\s+rel="alternate"\s+hreflang="x-default"\s+href="[\s\S]*?"\s*\/?>/i, `<link rel="alternate" hreflang="x-default" href="${fullCanonical}" />`);
    } else {
      html = html.replace('</head>', `  <link rel="alternate" hreflang="x-default" href="${fullCanonical}" />\n</head>`);
    }

    // Inject JSON-LD if route has custom jsonLd
    if (meta.jsonLd) {
      const jsonLdScript = `\n  <script type="application/ld+json" data-dynamic-seo="true">\n  ${JSON.stringify(meta.jsonLd, null, 2)}\n  </script>\n`;
      html = html.replace('</head>', `${jsonLdScript}</head>`);
    }

    // Inject SEO internal links to fix orphan page issues for non-JS crawlers (Ahrefs)
    const seoLinks = Object.keys(routeMap).map(r => `<a href="${baseDomain}${r === '/' ? '' : r}">${r}</a>`).join('\n      ');
    const seoBlock = `\n  <nav id="seo-internal-links" style="display:none;" aria-hidden="true">\n      ${seoLinks}\n  </nav>\n`;
    html = html.replace('</body>', `${seoBlock}</body>`);

    // Determine target file path
    if (route === '/') {
      fs.writeFileSync(indexHtmlPath, html, 'utf-8');
    } else {
      const targetDir = path.resolve(distDir, route.replace(/^\//, ''));
      if (!fs.existsSync(targetDir)) {
        fs.mkdirSync(targetDir, { recursive: true });
      }
      fs.writeFileSync(path.resolve(targetDir, 'index.html'), html, 'utf-8');
    }

    processedCount++;
  }

  console.log(`Successfully pre-rendered ${processedCount} static HTML routes with custom SEO metadata.`);
}

prerender();
