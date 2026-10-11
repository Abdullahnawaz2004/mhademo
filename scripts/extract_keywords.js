import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const srcDir = path.resolve(rootDir, 'src');

const staticRoutes = {
  '/': { file: 'pages/Home.tsx', category: 'Homepage', defaultTitle: 'Tactical Gear Manufacturer USA | MHA Industry' },
  '/capabilities': { file: 'pages/CapabilitiesPage.tsx', category: 'Manufacturing & Process' },
  '/about': { file: 'pages/AboutPage.tsx', category: 'Company & Facility' },
  '/blog': { file: 'pages/BlogPage.tsx', category: 'Resource & Editorial' },
  '/oem': { file: 'pages/OEMPage.tsx', category: 'OEM & Private Label' },
  '/ems': { file: 'pages/OEMPage.tsx', category: 'Medical & EMS' },
  '/tactical-gear-manufacturer-usa': { file: 'pages/USALandingPage.tsx', category: 'Regional / USA Market' },
  '/military-gear-manufacturer': { file: 'pages/MilitaryGearPage.tsx', category: 'Military & Defense' },
  '/police-gear-manufacturer': { file: 'pages/PoliceGearPage.tsx', category: 'Law Enforcement' },
  '/law-enforcement-gear-manufacturer': { file: 'pages/LawEnforcementGearPage.tsx', category: 'Law Enforcement' },
  '/tactical-gear-wholesale': { file: 'pages/TacticalWholesalePage.tsx', category: 'B2B & Wholesale' },
  '/tactical-gear-exporter': { file: 'pages/TacticalExporterPage.tsx', category: 'Export & NATO Supply' },
  '/process': { file: 'pages/MaterialsPage.tsx', category: 'Materials & Specs' },
  '/contact': { file: 'pages/ContactPage.tsx', category: 'Lead Gen & Inquiries' },
  '/quote': { file: 'pages/QuotePage.tsx', category: 'RFQs & Custom Orders' },
  '/products': { file: 'pages/ProductsPage.tsx', category: 'Catalog Hub' },
  '/tactical-vests': { file: 'pages/ProductsPage.tsx', category: 'Product Category: Vests' },
  '/tactical-vest-manufacturer': { file: 'pages/TacticalVestManufacturerPage.tsx', category: 'Product Category: Vests' },
  '/plate-carrier-manufacturer': { file: 'pages/PlateCarrierManufacturerPage.tsx', category: 'Product Category: Plate Carriers' },
  '/tactical-gear-manufacturer': { file: 'pages/TacticalGearManufacturerPage.tsx', category: 'Core Manufacturing' },
  '/security-tactical-equipment-manufacturer': { file: 'pages/SecuritySwatEquipmentPage.tsx', category: 'Law Enforcement & SWAT' },
  '/bulk-tactical-gear-orders': { file: 'pages/BulkTacticalGearOrdersPage.tsx', category: 'B2B & Bulk Orders' },
  '/military-tactical-vest': { file: 'pages/MilitaryTacticalVestPage.tsx', category: 'Product Category: Vests' },
  '/low-profile-plate-carrier': { file: 'pages/LowProfilePlateCarrierPage.tsx', category: 'Product Category: Plate Carriers' },
  '/tactical-plates-guide': { file: 'pages/TacticalPlatesGuidePage.tsx', category: 'Buyer Guide' },
  '/tactical-bag': { file: 'pages/TacticalBagPage.tsx', category: 'Product Category: Bags' },
  '/tactical-backpack': { file: 'pages/TacticalBackpackPage.tsx', category: 'Product Category: Backpacks' },
  '/tactical-duffle-bag': { file: 'pages/TacticalDuffleBagPage.tsx', category: 'Product Category: Duffles' },
  '/military-backpacks-assault-packs': { file: 'pages/MilitaryBackpacksAssaultPacksPage.tsx', category: 'Product Category: Assault Packs' },
  '/tactical-medical-bags': { file: 'pages/TacticalMedicalBagsPage.tsx', category: 'Product Category: Medical Bags' },
  '/tactical-range-bag': { file: 'pages/TacticalRangeBagPage.tsx', category: 'Product Category: Range Bags' },
  '/ems-paramedic-gear': { file: 'pages/EmsParamedicPage.tsx', category: 'Product Category: EMS Gear' },
  '/tactical-pouch-manufacturer': { file: 'pages/TacticalPouchManufacturerPage.tsx', category: 'Product Category: Pouches' },
  '/ifak-medical-pouches': { file: 'pages/IfakMedicalPouchesPage.tsx', category: 'Product Category: IFAK Pouches' },
  '/military-apparel': { file: 'pages/MilitaryApparelPage.tsx', category: 'Product Category: Uniforms & Apparel' },

  // Blog posts
  '/blog/military-tactical-vest-selection-guide': { file: 'blog/MilitaryTacticalVestSelectionGuideBlogPost.tsx', category: 'Blog / Technical Guide' },
  '/blog/load-bearing-vest-guide-tactical-users': { file: 'blog/LoadBearingVestGuideBlogPost.tsx', category: 'Blog / Technical Guide' },
  '/blog/low-profile-plate-carrier-buying-guide': { file: 'blog/LowProfilePlateCarrierBuyingGuideBlogPost.tsx', category: 'Blog / Buyer Guide' },
  '/blog/external-vest-carrier-vs-traditional-tactical-vest': { file: 'blog/ExternalVestCarrierVsTraditionalBlogPost.tsx', category: 'Blog / Comparison' },
  '/blog/choosing-tactical-gear-manufacturers': { file: 'blog/ChoosingTacticalGearManufacturersBlogPost.tsx', category: 'Blog / B2B Sourcing' },
  '/blog/choose-tactical-vest-professional-use': { file: 'blog/HowToChooseTacticalVestBlogPost.tsx', category: 'Blog / Buyer Guide' },
  '/blog/understanding-modular-tactical-vest-systems': { file: 'blog/UnderstandingModularTacticalVestBlogPost.tsx', category: 'Blog / Technical Guide' },
  '/blog/security-vest-manufacturing-guide': { file: 'blog/SecurityVestManufacturingGuideBlogPost.tsx', category: 'Blog / Manufacturing' },
  '/blog/professional-swat-gear-manufacturing-process': { file: 'blog/ProfessionalSwatGearManufacturingBlogPost.tsx', category: 'Blog / Manufacturing' },
  '/blog/how-to-select-best-plate-carrier': { file: 'blog/HowToSelectBestPlateCarrierBlogPost.tsx', category: 'Blog / Buyer Guide' },
  '/blog/military-bag-tactical-backpack-manufacturing': { file: 'blog/MilitaryBagBackpackManufacturingBlogPost.tsx', category: 'Blog / Manufacturing' },
  '/blog/ultimate-guide-tactical-gears-and-bags': { file: 'blog/TacticalGearsAndBagsGuideBlogPost.tsx', category: 'Blog / Ultimate Guide' },
  '/blog/essential-tactical-gear-buyers-guide': { file: 'blog/TacticalGearBuyersGuideBlogPost.tsx', category: 'Blog / Buyer Guide' },
  '/blog/tactical-gear-manufacturing-for-us-brands': { file: 'blog/TacticalGearManufacturingUSBrandsBlogPost.tsx', category: 'Blog / USA Brands' },
  '/blog/tactical-gear-supplier-for-us-distributors': { file: 'blog/TacticalGearSupplierUSDistributorsBlogPost.tsx', category: 'Blog / USA Distributors' },
  '/blog/tactical-gear-oem-for-american-brands': { file: 'blog/TacticalGearOEMAmericanBrandsBlogPost.tsx', category: 'Blog / OEM & Private Label' },
  '/blog/custom-tactical-gear-for-us-companies': { file: 'blog/CustomTacticalGearUSCompaniesBlogPost.tsx', category: 'Blog / Custom Gear' },
  '/blog/tactical-gear-exporter-to-the-united-states': { file: 'blog/TacticalGearExporterUSBlogPost.tsx', category: 'Blog / Export & Supply' },
  '/blog/how-us-businesses-source-tactical-gear-internationally': { file: 'blog/SourceTacticalGearInternationallyBlogPost.tsx', category: 'Blog / Sourcing' },
  '/blog/tactical-molle-pouches-manufacturing-guide': { file: 'blog/TacticalMollePouchesBlogPost.tsx', category: 'Blog / Technical Guide' },
  '/blog/plate-carrier-manufacturing-armor-vest-guide': { file: 'blog/PlateCarrierArmorVestBlogPost.tsx', category: 'Blog / Manufacturing' },
  '/blog/tactical-backpack-bags-guide': { file: 'blog/TacticalBackpackBagsBlogPost.tsx', category: 'Blog / Buyer Guide' },
  '/blog/tactical-vest-police-gear-manufacturing': { file: 'blog/TacticalVestPoliceGearBlogPost.tsx', category: 'Blog / Law Enforcement' },
  '/blog/military-uniforms-oem-tactical-gear': { file: 'blog/MilitaryUniformOEMSupplierBlogPost.tsx', category: 'Blog / Uniforms' },
  '/blog/choose-right-oem-tactical-gear-manufacturer': { file: 'blog/ChooseOEMManufacturerBlogPost.tsx', category: 'Blog / OEM Selection' },
  '/blog/berry-amendment-compliance': { file: 'blog/BerryAmendmentBlogPost.tsx', category: 'Blog / Compliance' },
  '/blog/tactical-gear-manufacturing-guide': { file: 'blog/TacticalGearManufacturingBlogPost.tsx', category: 'Blog / Manufacturing' },
  '/blog/manufacture-milspec-tactical-bags': { file: 'blog/ManufactureMilspecTacticalBagsBlogPost.tsx', category: 'Blog / Mil-Spec' },
  '/blog/private-label-vs-oem-tactical-gear': { file: 'blog/PrivateLabelVsOEMBlogPost.tsx', category: 'Blog / Strategy' },
  '/blog/tactical-fabric-selection-guide': { file: 'blog/TacticalFabricSelectionGuideBlogPost.tsx', category: 'Blog / Materials' },
  '/blog/designing-ems-paramedic-bags': { file: 'blog/DesigningEMSParamedicBagsBlogPost.tsx', category: 'Blog / Medical & EMS' },
  '/blog/ems-world-expo-usa-takeaways': { file: 'blog/EMSWorldExpoUSATakeawaysBlogPost.tsx', category: 'Blog / Trade Shows' },
  '/blog/7-stage-qc-process-tactical-gear': { file: 'blog/SevenStageQCProcessBlogPost.tsx', category: 'Blog / Quality Control' },
};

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

  return {
    title: getProp('title'),
    description: getProp('description'),
    keywords: getProp('keywords'),
    canonical: getProp('canonical'),
  };
}

const pageRecords = [];
const keywordMap = new Map();

// 1. Process Static Pages & Blog Posts
for (const [route, config] of Object.entries(staticRoutes)) {
  const meta = extractMetadata(config.file);
  const title = meta?.title || config.defaultTitle || '';
  const description = meta?.description || '';
  const rawKeywords = meta?.keywords || '';
  const canonical = meta?.canonical || `https://www.mhaindustry.com${route === '/' ? '' : route}`;

  const kwList = rawKeywords
    .split(',')
    .map(k => k.trim())
    .filter(Boolean);

  const primaryKeyword = kwList[0] || '';
  const secondaryKeywords = kwList.slice(1);

  pageRecords.push({
    route,
    fullUrl: canonical,
    category: config.category,
    sourceFile: config.file,
    title,
    description,
    primaryKeyword,
    secondaryKeywords: secondaryKeywords.join('; '),
    allKeywords: kwList,
    totalKeywords: kwList.length,
  });

  kwList.forEach(kw => {
    const norm = kw.toLowerCase().trim();
    if (!keywordMap.has(norm)) {
      keywordMap.set(norm, {
        original: kw,
        count: 0,
        pages: [],
      });
    }
    const entry = keywordMap.get(norm);
    entry.count++;
    if (!entry.pages.includes(route)) {
      entry.pages.push(route);
    }
  });
}

// 2. Process Dynamic Products from products.ts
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
    const productCategory = getProp('category') || 'Tactical Product';

    const rawKw = `${name}, ${primaryKeyword}, tactical gear manufacturer, OEM tactical manufacturing, tactical equipment, military gear, law enforcement duty equipment, tactical gear wholesale`;
    const kwList = rawKw.split(',').map(k => k.trim()).filter(Boolean);

    const route = `/product/${id}`;
    const canonical = `https://www.mhaindustry.com/product/${id}`;

    pageRecords.push({
      route,
      fullUrl: canonical,
      category: `Product: ${productCategory}`,
      sourceFile: 'data/products.ts',
      title: seoTitle,
      description: metaDescription,
      primaryKeyword: primaryKeyword || name,
      secondaryKeywords: kwList.slice(1).join('; '),
      allKeywords: kwList,
      totalKeywords: kwList.length,
    });

    kwList.forEach(kw => {
      const norm = kw.toLowerCase().trim();
      if (!keywordMap.has(norm)) {
        keywordMap.set(norm, {
          original: kw,
          count: 0,
          pages: [],
        });
      }
      const entry = keywordMap.get(norm);
      entry.count++;
      if (!entry.pages.includes(route)) {
        entry.pages.push(route);
      }
    });
  });
}

// 3. Categorize Keywords into Thematic Clusters
function assignKeywordCategory(kw) {
  const k = kw.toLowerCase();
  if (k.includes('mha')) return 'Brand & Trademark';
  if (k.includes('vest') || k.includes('plate carrier') || k.includes('armor') || k.includes('body armor') || k.includes('cummerbund')) return 'Tactical Vests & Plate Carriers';
  if (k.includes('backpack') || k.includes('bag') || k.includes('pouch') || k.includes('duffle') || k.includes('assault pack') || k.includes('molle') || k.includes('ifak')) return 'Bags, Packs & Pouches';
  if (k.includes('police') || k.includes('law enforcement') || k.includes('duty') || k.includes('swat') || k.includes('riot')) return 'Law Enforcement & Police Gear';
  if (k.includes('military') || k.includes('defense') || k.includes('army') || k.includes('nato') || k.includes('combat') || k.includes('uniform')) return 'Military & Combat Gear';
  if (k.includes('ems') || k.includes('paramedic') || k.includes('medical') || k.includes('trauma') || k.includes('first responder') || k.includes('tq')) return 'Medical & EMS Trauma Gear';
  if (k.includes('oem') || k.includes('private label') || k.includes('manufacturer') || k.includes('factory') || k.includes('contract') || k.includes('manufacturing')) return 'OEM, Contract & Private Label';
  if (k.includes('wholesale') || k.includes('supplier') || k.includes('exporter') || k.includes('distributor') || k.includes('bulk') || k.includes('usa') || k.includes('sialkot')) return 'Wholesale, Export & Global Supply';
  if (k.includes('cordura') || k.includes('nylon') || k.includes('laser cut') || k.includes('ripstop') || k.includes('fabric') || k.includes('material') || k.includes('camo') || k.includes('berry')) return 'Materials, Mil-Spec & Compliance';
  return 'General Tactical Equipment';
}

const uniqueKeywords = [];
for (const [norm, data] of keywordMap.entries()) {
  uniqueKeywords.push({
    keyword: data.original,
    normalized: norm,
    cluster: assignKeywordCategory(data.original),
    pageCount: data.count,
    pagesList: data.pages.join(', '),
  });
}

uniqueKeywords.sort((a, b) => b.pageCount - a.pageCount);

const outputData = {
  summary: {
    totalPages: pageRecords.length,
    totalUniqueKeywords: uniqueKeywords.length,
    generatedAt: new Date().toISOString(),
  },
  pages: pageRecords,
  uniqueKeywords: uniqueKeywords,
};

fs.writeFileSync(path.resolve(__dirname, 'keywords_data.json'), JSON.stringify(outputData, null, 2), 'utf-8');
console.log(`Extracted metadata for ${pageRecords.length} pages and ${uniqueKeywords.length} unique keywords.`);
