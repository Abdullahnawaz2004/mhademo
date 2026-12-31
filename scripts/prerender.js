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
  '/gallery': { file: 'pages/GalleryPage.tsx' },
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
  '/police-gloves-manufacturer': { file: 'pages/PoliceGlovesPage.tsx' },
  '/tactical-gloves-manufacturer': { file: 'pages/TacticalGlovesPage.tsx' },
  '/military-gloves-manufacturer': { file: 'pages/MilitaryGlovesPage.tsx' },
  '/pilot-gloves-manufacturer': { file: 'pages/PilotGlovesPage.tsx' },
  '/dress-gloves-manufacturer': { file: 'pages/DressGlovesPage.tsx' },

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
  let keywords = getProp('keywords');
  if (!keywords) {
    const kwVarMatch = seoBlock.match(/keywords:\s*([\s\S]*?)(?:\.join\s*\([^)]*\)|,\s*(?:canonical|ogImage|jsonLd)|\n\s*(?:canonical|ogImage|jsonLd))/);
    if (kwVarMatch) {
      try {
        const kgPath = path.resolve(srcDir, 'seo/keywordGroups.ts');
        if (fs.existsSync(kgPath)) {
          const kgContent = fs.readFileSync(kgPath, 'utf-8');
          const foundKeywords = [];
          const varNames = kwVarMatch[1].match(/[a-zA-Z0-9_]+/g) || [];
          for (const vName of varNames) {
            const arrMatch = kgContent.match(new RegExp(`export const ${vName}\\s*=\\s*\\[([\\s\\S]*?)\\];`));
            if (arrMatch) {
              const items = arrMatch[1].match(/['"`](.*?)['"`]/g) || [];
              items.forEach(it => foundKeywords.push(it.replace(/['"`]/g, '')));
            }
          }
          if (foundKeywords.length > 0) {
            keywords = Array.from(new Set(foundKeywords)).join(', ');
          }
        }
      } catch (e) {}
    }
  }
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

    // Replace or Inject Keywords
    if (html.includes('name="keywords"')) {
      html = html.replace(/<meta\s+name="keywords"\s+content="[\s\S]*?"\s*\/?>/i, `<meta name="keywords" content="${pageKeywords.replace(/"/g, '&quot;')}" />`);
    } else {
      html = html.replace('</head>', `  <meta name="keywords" content="${pageKeywords.replace(/"/g, '&quot;')}" />\n</head>`);
    }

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

    // Route-specific static HTML and LCP image discovery for EMS page
    if (route === '/ems-paramedic-gear') {
      // Remove unrelated hero image preloads from template and inject genuine LCP image preload
      html = html.replace(/<link\s+rel="preload"\s+as="image"\s+href="\/oem-private-label[^>]*>\s*/gi, '');
      html = html.replace(
        '</head>',
        '  <link rel="preload" as="image" href="/ems-trauma-kits.webp" type="image/webp" fetchpriority="high" />\n</head>'
      );

      // Pre-render static hero section ensuring LCP image is discoverable in initial HTML
      const emsStaticContent = `
      <main>
        <section>
          <div>
            <img
              src="/ems-trauma-kits.webp"
              alt="EMS Medical Bag Manufacturer &amp; Paramedic Gear OEM Supplier"
              loading="eager"
              fetchpriority="high"
            />
          </div>
          <h1>Tactical Medical Bag Manufacturer &amp; Paramedic Gear OEM Supplier</h1>
          <p>Direct factory manufacturer of EMS medical bags, paramedic trauma backpacks, modular IFAK pouches, and tactical first aid gear for ambulance fleets, emergency services, and defense contractors worldwide.</p>
        </section>
      </main>
      `;
      html = html.replace(/<main>[\s\S]*?<\/main>/, emsStaticContent);
    }

    // Route-specific static HTML and schema enhancement for LBV blog post
    if (route === '/blog/load-bearing-vest-guide-tactical-users') {
      // Remove duplicate conflicting global FAQPage and BreadcrumbList from base template
      html = html.replace(/,\s*\{\s*"@context":\s*"https:\/\/schema\.org",\s*"@type":\s*"FAQPage"[\s\S]*?\n\s*\}\s*,\s*\{\s*"@context":\s*"https:\/\/schema\.org",\s*"@type":\s*"BreadcrumbList"[\s\S]*?\n\s*\}/, '');

      // Replace generic fallback <main> with full pre-rendered Load Bearing Vest Guide static content for bots
      const lbvStaticArticle = `
      <main>
        <article>
          <header>
            <p>TACTICAL GEAR GUIDES // ERGONOMIC ENGINEERING</p>
            <h1>Load Bearing Vest Guide For Tactical Users: Mechanics, Ergonomics &amp; Setup</h1>
            <p>An in-depth tactical handbook exploring spinal weight offloading, clinical biomechanics, 3-tier MOLLE zonal configuration, and mission loadouts for military, SWAT, and patrol operators.</p>
            <p>Published by MHA Tactical Advisory &amp; Engineering Group | 12 Min Read | Reviewed March 2026</p>
          </header>

          <section>
            <h2>1. The Biomechanics of Weight Distribution: The 60/40 Rule</h2>
            <p>Carrying 25 to 45 pounds of duty equipment across high-tempo urban patrols, multi-day military maneuvers, or tactical perimeter enforcement poses an immense physical toll. When all that mass hangs exclusively from a traditional duty belt, the pelvic crest absorbs continuous downward shear pressure, inevitably triggering musculoskeletal fatigue and chronic spinal injury.</p>
            <p>This pelvic tilt exerts severe compressive load on the L4-L5 and L5-S1 lumbar vertebrae. In an optimized tactical setup, 50% to 60% of total mission weight is anchored onto the load bearing vest, transferring vertical force through the trapezius ridge, clavicle yoke, and thoracic rib cage. The remaining 40% to 50% stays on the battle belt, maintaining a low center of gravity while freeing the hips and sciatic nerve channels from concentrated downward torque.</p>
          </section>

          <section>
            <h2>2. Clinical Ergonomic &amp; Law Enforcement Studies</h2>
            <p>Independent field studies conducted across North American law enforcement agencies, including evaluations by clinical ergonomic researchers and the Mayo Clinic Health System, evaluated officers wearing traditional duty belts versus ergonomic load-bearing vests, demonstrating a 52% reduction in lower back pain frequency and a 38% increase in range of motion and seated cruiser comfort.</p>
          </section>

          <section>
            <h2>3. LBV vs. Plate Carrier vs. Chest Rig vs. External Carrier</h2>
            <p>A tactical load bearing vest provides maximum carriage capacity and weight dispersion across the torso and cummerbund, accommodating Level IIIA soft armor inserts. In contrast, plate carriers focus on hard ballistic rifle plates (Level III/IV) for direct action, while chest rigs prioritize non-ballistic lightweight ammunition carriage.</p>
          </section>

          <section>
            <h2>4. The Three-Tier Zonal Layout Architecture</h2>
            <p><strong>Tier 1 (Immediate Action Zone):</strong> Primary rifle magazine pouches mounted on the non-dominant ribline for speed reloads, centerline combat tourniquet, and Push-To-Talk radio button.</p>
            <p><strong>Tier 2 (Tactical Control &amp; Trauma Zone):</strong> Modular tear-away IFAK medical trauma kit mounted on the support flank, protected tactical radio chassis, and flex-cuff retention pouches.</p>
            <p><strong>Tier 3 (Sustainment &amp; Utility Zone):</strong> Low-profile 1.5L-2.0L hydration bladder, admin pouch, and 150kg-rated extraction drag handle.</p>
          </section>

          <section>
            <h2>5. Critical Pouch Placement &amp; Balance Protocol</h2>
            <p>Preserve the primary weapon cheek-weld and shoulder pocket, enforce lateral weight symmetry between left and right cummerbunds to avoid spinal torque, and maintain single-stack front magazine profiles to preserve a low prone silhouette.</p>
          </section>

          <section>
            <h2>6. Sizing, Ride Height &amp; Dynamic Fit Checklist</h2>
            <p>Ensure upper panel placement sits two finger-widths beneath the suprasternal notch, verify 1.5 to 2.5 inches of duty belt clearance when seated, ensure 2-3 inches of cummerbund expansion for deep breathing, and confirm low-profile shoulder stack with assault rucksacks.</p>
          </section>

          <section>
            <h2>7. Mil-Spec Materials, Laminates &amp; Thermal Management</h2>
            <p>Engineered using 500D and 1000D genuine CORDURA nylon, laser-cut composite laminates, 3D spacer mesh micro-corridors for continuous convective airflow, and NIR (Near-Infrared) signature compliance for night vision suppression.</p>
          </section>

          <section>
            <h2>8. Mission-Specific Tactical Loadout Presets</h2>
            <p><strong>Preset A (Metropolitan Patrol):</strong> 16 lbs rig with soft armor, dual pistol mags, radio, and centerline tourniquet.</p>
            <p><strong>Preset B (SWAT / Dynamic Entry):</strong> 28 lbs rig with Level IV plates, triple single-stack rifle mags, and tear-away IFAK.</p>
            <p><strong>Preset C (Military Field Recon):</strong> 24 lbs rig with 4 rifle mags, 2L hydration, compass admin caddy, and NIR camouflage matrix.</p>
          </section>

          <section>
            <h2>9. Tactical Operator Frequently Asked Questions</h2>
            <h3>What is the primary objective of a tactical load bearing vest (LBV)?</h3>
            <p>A tactical load bearing vest transfers concentrated equipment weight from the duty belt and lumbar spine directly onto the trapezius, clavicle, and thoracic cage, eliminating localized pelvic pressure and reducing fatigue.</p>
            <h3>Can a load bearing vest hold ballistic armor plates?</h3>
            <p>Yes. Modern hybrid load bearing vests integrate internal armor pockets accommodating soft Level IIIA ballistic inserts as well as front and rear rifle-rated hard armor plates.</p>
            <h3>What is the 60/40 weight distribution rule in tactical gear setup?</h3>
            <p>Between 50% and 60% of an operator's mission hardware weight should be distributed across the upper torso via the load bearing vest, leaving no more than 40% on the duty belt.</p>
          </section>
        </article>
      </main>
      `;

      html = html.replace(/<main>[\s\S]*?<\/main>/, lbvStaticArticle);
    }

    // Route-specific static HTML and schema enhancement for External Vest Carrier vs Traditional blog post
    if (route === '/blog/external-vest-carrier-vs-traditional-tactical-vest') {
      // Remove duplicate conflicting global FAQPage and BreadcrumbList from base template
      html = html.replace(/,\s*\{\s*"@context":\s*"https:\/\/schema\.org",\s*"@type":\s*"FAQPage"[\s\S]*?\n\s*\}\s*,\s*\{\s*"@context":\s*"https:\/\/schema\.org",\s*"@type":\s*"BreadcrumbList"[\s\S]*?\n\s*\}/, '');

      // Replace generic fallback <main> with full pre-rendered External Vest Carrier vs Traditional static content for bots
      const externalVestStaticArticle = `
      <main>
        <article>
          <header>
            <p>TACTICAL GEAR GUIDES // PATROL &amp; DEFENSE SYSTEMS</p>
            <h1>External Vest Carrier vs Traditional Tactical Vest: Ergonomics, Safety &amp; Deployment</h1>
            <p>A comprehensive systems comparison analyzing police duty belt weight offloading, officer spinal health, public perception, weapon retention dynamics, and armor escalation capabilities.</p>
            <p>Published by MHA Tactical Advisory &amp; Engineering Group | 14 Min Read | Updated March 2026</p>
          </header>

          <section>
            <h2>1. The Modern Shift: Why Law Enforcement Is Leaving Under-Shirt Armor</h2>
            <p>For more than half a century, standard law enforcement doctrine mandated that body armor remain completely concealed beneath a uniform shirt, while 20 to 35 pounds of duty hardware hung from a duty belt. Today, agencies are transitioning to external vest carriers to eliminate chronic pelvic compression, spinal lordosis, and sciatic nerve trauma caused by 12-hour patrol car shifts.</p>
          </section>

          <section>
            <h2>2. Defining The Platforms: External Carrier vs. Outer Carrier vs. Tactical Vest</h2>
            <p><strong>Outer Uniform Carrier (Class A/B):</strong> Specifically tailored with false buttons, sewn creases, and badge tabs to replicate a traditional uniform shirt while housing soft armor panels.</p>
            <p><strong>Overt External Carrier (MOLLE/LBV):</strong> Patrol-focused outer carrier with laser-cut or micro-PALS webbing allowing direct carriage of radios, tourniquets, and handcuffs off the hips.</p>
            <p><strong>Traditional Tactical Vest / Plate Carrier:</strong> Heavy-duty 500D/1000D Cordura military chassis designed for direct action, SWAT entries, hard Level III/IV rifle plates, and heavy ammunition loads.</p>
          </section>

          <section>
            <h2>3. Biomechanical Health &amp; Back Pain Mitigation</h2>
            <p>When an officer sits in a cruiser wearing a loaded duty belt, rear-mounted gear levers the lower spine away from the seatback. In landmark clinical studies conducted with the University of Wisconsin and Eau Claire Police Department, transitioning duty gear to an external vest carrier resulted in a 52% reduction in daily lower-back discomfort and fewer orthopedic workers' compensation claims.</p>
          </section>

          <section>
            <h2>4. Head-to-Head Comparison Matrix</h2>
            <p>External patrol carriers provide soft armor (Level IIIA) plus 10x12 rifle plate pockets, offloading 50% to 60% of belt weight to the torso, offering superior thermal regulation and rapid station doffing without projecting a militarized SWAT image.</p>
          </section>

          <section>
            <h2>5. Officer Safety, Weapon Retention &amp; Suspect Grab Hazards</h2>
            <p>Modern external carriers eliminate external grab points using low-profile laser-cut laminates without loose webbing loops. They maintain high-cut lateral waist clearance to ensure an unobstructed handgun draw path and include breakaway shoulder hardware.</p>
          </section>

          <section>
            <h2>6. Public Perception &amp; The Militarization Balance</h2>
            <p>Outer uniform carriers styled in exact departmental colors (Navy, Blue, Green, Tan) preserve a community-friendly law enforcement appearance while providing full ergonomic relief for patrol officers.</p>
          </section>

          <section>
            <h2>7. Thermal Comfort, Heat Stress &amp; Ballistic Armor Hygiene</h2>
            <p>External carriers can be quickly unzipped or removed during administrative station work, preventing heat exhaustion and protecting soft ballistic panels from corrosive body sweat and acidic salts.</p>
          </section>

          <section>
            <h2>8. Active Shooter Escalation &amp; Rifle Plate Up-Armoring</h2>
            <p>Integrated internal plate pockets allow patrol officers to slide in 10x12 standalone ceramic rifle plates (Level III or IV) within seconds during high-threat active shooter calls.</p>
          </section>

          <section>
            <h2>9. Departmental Procurement &amp; Specification Checklist</h2>
            <p>Ensure precise soft armor transfer templates, UV-resistant 500D nylon or Teflon-coated poly-cotton fabrics, 3D antimicrobial spacer mesh lining, and Mil-Spec VT-295 bonded nylon stitching.</p>
          </section>

          <section>
            <h2>10. Frequently Asked Questions (FAQ)</h2>
            <h3>What is the primary difference between an external vest carrier and a traditional tactical vest?</h3>
            <p>An external vest carrier is designed for daily law enforcement patrol, housing soft Level IIIA ballistic panels while styled to match departmental uniforms and migrating 10-18 lbs of equipment off the duty belt. A traditional tactical vest or plate carrier is an overt, heavy-duty military chassis designed for direct action combat and hard rifle armor plates.</p>
            <h3>Why are police departments transitioning to external vest carriers?</h3>
            <p>To prevent chronic lower-back, hip, and sciatic nerve injuries, improve thermal ventilation, and allow rapid doffing during administrative shifts.</p>
            <h3>What is the difference between an external vest carrier and an outer vest carrier?</h3>
            <p>An outer vest carrier specifically replicates the look of a traditional Class A or B uniform shirt with false buttons and epaulets, while an external vest carrier can encompass overt tactical platforms with exposed laser-cut MOLLE webbing.</p>
          </section>
        </article>
      </main>
      `;

      html = html.replace(/<main>[\s\S]*?<\/main>/, externalVestStaticArticle);
    }

    // Inject SEO internal links to fix orphan page issues for non-JS crawlers (Ahrefs)
    const seoLinks = Object.keys(routeMap).map(r => `<a href="${baseDomain}${r === '/' ? '' : r}">${r}</a>`).join('\n      ');
    const seoBlock = `\n  <nav id="seo-internal-links" style="display:none;" aria-hidden="true">\n      ${seoLinks}\n  </nav>\n`;
    html = html.replace('</body>', `${seoBlock}</body>`);

    // Determine target file path
    if (route === '/') {
      fs.writeFileSync(indexHtmlPath, html, 'utf-8');
    } else {
      const cleanRoute = route.replace(/^\//, '');
      const targetDir = path.resolve(distDir, cleanRoute);
      if (!fs.existsSync(targetDir)) {
        fs.mkdirSync(targetDir, { recursive: true });
      }
      fs.writeFileSync(path.resolve(targetDir, 'index.html'), html, 'utf-8');

      // Also generate clean route .html file (e.g., dist/ems-paramedic-gear.html) for static cleanUrls routing
      const cleanHtmlPath = path.resolve(distDir, `${cleanRoute}.html`);
      const cleanParentDir = path.dirname(cleanHtmlPath);
      if (!fs.existsSync(cleanParentDir)) {
        fs.mkdirSync(cleanParentDir, { recursive: true });
      }
      fs.writeFileSync(cleanHtmlPath, html, 'utf-8');
    }

    processedCount++;
  }

  console.log(`Successfully pre-rendered ${processedCount} static HTML routes with custom SEO metadata.`);
}

prerender();
