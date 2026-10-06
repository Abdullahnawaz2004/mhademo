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
const links = {};
const pages = new Set();

// Extract products
const productsFile = fs.readFileSync(path.join(srcDir, 'data', 'products.ts'), 'utf-8');
const productIds = [...productsFile.matchAll(/id:\s*["']([^"']+)["']/g)].map(m => m[1]);
productIds.forEach(id => pages.add(`/product/${id}`));

allFiles.forEach(file => {
  const content = fs.readFileSync(file, 'utf-8');
  
  // Find route definitions
  const routeMatches = [...content.matchAll(/<Route\s+path=["']([^"']+)["']/g)];
  routeMatches.forEach(m => {
    if (!m[1].includes('*') && !m[1].includes(':')) {
      pages.add(m[1]);
    }
  });

  // Find links
  const linkMatches = [...content.matchAll(/<Link\s+[^>]*to=["']([^"']+)["']/g)];
  linkMatches.forEach(m => {
    let target = m[1].split('?')[0].split('#')[0];
    if (!links[target]) links[target] = 0;
    links[target]++;
  });
  
  const aMatches = [...content.matchAll(/<a\s+[^>]*href=["']([^"']+)["']/g)];
  aMatches.forEach(m => {
    let target = m[1].split('?')[0].split('#')[0];
    if (target.startsWith('/')) {
      if (!links[target]) links[target] = 0;
      links[target]++;
    }
  });
});

console.log("=== SEO ORPHAN PAGE REPORT ===");
let orphanCount = 0;
pages.forEach(page => {
  const inlinks = links[page] || 0;
  if (inlinks === 0) {
    console.log(`ORPHAN PAGE: ${page}`);
    orphanCount++;
  }
});
console.log(`\nTotal Pages Found: ${pages.size}`);
console.log(`Total Orphan Pages: ${orphanCount}`);
