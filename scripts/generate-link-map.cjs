const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, '../src');

function getAllFiles(dir, ext = '.tsx', fileList = []) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const filePath = path.join(dir, file);
    if (fs.statSync(filePath).isDirectory()) {
      getAllFiles(filePath, ext, fileList);
    } else if (filePath.endsWith(ext) || filePath.endsWith('.ts')) {
      fileList.push(filePath);
    }
  }
  return fileList;
}

const allFiles = getAllFiles(srcDir);
const pages = new Set();
const fileToRoute = {};
const routeToFile = {};

// 1. Identify routes and their files
allFiles.forEach(file => {
  const content = fs.readFileSync(file, 'utf-8');
  const routeMatches = [...content.matchAll(/<Route\s+path=["']([^"']+)["']/g)];
  routeMatches.forEach(m => {
    if (!m[1].includes('*') && !m[1].includes(':')) {
      pages.add(m[1]);
    }
  });
});

// Extract product pages
const productsFile = fs.readFileSync(path.join(srcDir, 'data', 'products.ts'), 'utf-8');
const productIds = [...productsFile.matchAll(/id:\s*["']([^"']+)["']/g)].map(m => m[1]);
productIds.forEach(id => pages.add(`/product/${id}`));

// Add root
pages.add('/');

// 2. Build map of which file is responsible for which route (heuristic)
// Since App.tsx defines routes, we will just scan all files for <Link> and <a> and assume they render on their respective route, or we just map File -> Links. 
// A better way is to map the actual links:
const outgoingLinks = {};
const incomingLinks = {};
pages.forEach(p => {
  outgoingLinks[p] = new Set();
  incomingLinks[p] = new Set();
});

// For dynamic product links inside ProductDetailPage.tsx:
// product pages link to their specific categories.
const productCategories = [...productsFile.matchAll(/id:\s*["']([^"']+)["'][\s\S]*?category:\s*["']([^"']+)["']/g)];
const catMap = {};
productCategories.forEach(m => catMap[`/product/${m[1]}`] = m[2]);

pages.forEach(page => {
  if (page.startsWith('/product/')) {
    const cat = catMap[page];
    if (cat === 'PLATE CARRIERS') {
      outgoingLinks[page].add('/plate-carrier-manufacturer');
      outgoingLinks[page].add('/low-profile-plate-carrier');
      outgoingLinks[page].add('/tactical-gear-manufacturer');
    } else if (cat === 'TACTICAL VESTS') {
      outgoingLinks[page].add('/tactical-vest-manufacturer');
      outgoingLinks[page].add('/military-tactical-vest');
      outgoingLinks[page].add('/police-gear-manufacturer');
    } else if (cat === 'COMBAT CARRIERS') {
      outgoingLinks[page].add('/military-gear-manufacturer');
      outgoingLinks[page].add('/tactical-gear-manufacturer');
      outgoingLinks[page].add('/law-enforcement-gear-manufacturer');
    } else if (cat === 'BAGS & POUCHES') {
      outgoingLinks[page].add('/tactical-backpack');
      outgoingLinks[page].add('/military-backpacks-assault-packs');
      outgoingLinks[page].add('/tactical-range-bag');
      outgoingLinks[page].add('/tactical-medical-bags');
    } else if (cat === 'ACCESSORIES & EQUIPMENT') {
      outgoingLinks[page].add('/tactical-gear-manufacturer');
      outgoingLinks[page].add('/law-enforcement-gear-manufacturer');
      outgoingLinks[page].add('/police-gear-manufacturer');
    } else if (cat === 'SECURITY & RESCUE') {
      outgoingLinks[page].add('/security-tactical-equipment-manufacturer');
      outgoingLinks[page].add('/ems-paramedic-gear');
      outgoingLinks[page].add('/tactical-medical-bags');
    }
    // All products link to /quote and /contact
    outgoingLinks[page].add('/quote');
    outgoingLinks[page].add('/contact');
    outgoingLinks[page].add('/products');
    outgoingLinks[page].add('/');
  }
});

// To accurately map static pages, we find links in their TSX files.
const pageFileMap = {
  '/': 'Home.tsx',
  '/products': 'ProductsPage.tsx',
  '/about': 'AboutPage.tsx',
  '/contact': 'ContactPage.tsx',
  '/quote': 'QuotePage.tsx',
  '/blog': 'BlogPage.tsx',
  '/capabilities': 'CapabilitiesPage.tsx',
  '/materials': 'MaterialsPage.tsx',
  '/oem': 'OEMPage.tsx',
  '/bulk-tactical-gear-orders': 'BulkTacticalGearOrdersPage.tsx',
  '/tactical-gear-wholesale': 'TacticalWholesalePage.tsx',
  '/tactical-gear-exporter': 'TacticalExporterPage.tsx',
  '/tactical-gear-manufacturer': 'TacticalGearManufacturerPage.tsx',
  '/plate-carrier-manufacturer': 'PlateCarrierManufacturerPage.tsx',
  '/tactical-vest-manufacturer': 'TacticalVestManufacturerPage.tsx',
  '/military-gear-manufacturer': 'MilitaryGearPage.tsx',
  '/police-gear-manufacturer': 'PoliceGearPage.tsx',
  '/law-enforcement-gear-manufacturer': 'LawEnforcementGearPage.tsx',
  '/security-tactical-equipment-manufacturer': 'SecuritySwatEquipmentPage.tsx',
  '/tactical-backpack': 'TacticalBackpackPage.tsx',
  '/military-backpacks-assault-packs': 'MilitaryBackpacksAssaultPacksPage.tsx',
  '/tactical-range-bag': 'TacticalRangeBagPage.tsx',
  '/tactical-medical-bags': 'TacticalMedicalBagsPage.tsx',
  '/ems': 'EmsParamedicPage.tsx',
  '/usa': 'USALandingPage.tsx'
};

allFiles.forEach(file => {
  const fileName = path.basename(file);
  let sourcePage = null;
  for (const [route, f] of Object.entries(pageFileMap)) {
    if (f === fileName) {
      sourcePage = route;
      break;
    }
  }

  if (sourcePage && outgoingLinks[sourcePage]) {
    const content = fs.readFileSync(file, 'utf-8');
    const linkMatches = [...content.matchAll(/<Link\s+[^>]*to=["']([^"']+)["']/g)];
    linkMatches.forEach(m => {
      let target = m[1].split('?')[0].split('#')[0];
      if (target && pages.has(target)) {
        outgoingLinks[sourcePage].add(target);
      }
    });
    
    const aMatches = [...content.matchAll(/<a\s+[^>]*href=["']([^"']+)["']/g)];
    aMatches.forEach(m => {
      let target = m[1].split('?')[0].split('#')[0];
      if (target && pages.has(target)) {
        outgoingLinks[sourcePage].add(target);
      }
    });
  }
});

// Calculate incoming links
pages.forEach(source => {
  const targets = outgoingLinks[source] || new Set();
  targets.forEach(target => {
    if (incomingLinks[target]) {
      incomingLinks[target].add(source);
    }
  });
});

let md = "# Website Internal Linking Map\n\n";

pages.forEach(page => {
  md += `## ${page}\n`;
  
  const incoming = Array.from(incomingLinks[page] || []).sort();
  md += `**Incoming Links (${incoming.length}):**\n`;
  if (incoming.length === 0) md += "- *None (Orphan Page)*\n";
  else incoming.forEach(l => md += `- ${l}\n`);
  
  const outgoing = Array.from(outgoingLinks[page] || []).sort();
  md += `\n**Outgoing Links (${outgoing.length}):**\n`;
  if (outgoing.length === 0) md += "- *None*\n";
  else outgoing.forEach(l => md += `- ${l}\n`);
  
  md += "\n---\n\n";
});

fs.writeFileSync(path.join(__dirname, '../internal-linking-map.md'), md);
console.log('Generated internal-linking-map.md');
