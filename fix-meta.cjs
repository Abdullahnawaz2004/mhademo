const fs = require('fs');
const path = require('path');

const filesToFix = [
  "src\\pages\\AboutPage.tsx",
  "src\\pages\\CapabilitiesPage.tsx",
  "src\\pages\\ContactPage.tsx",
  "src\\pages\\MaterialsPage.tsx",
  "src\\pages\\OEMPage.tsx",
  "src\\data\\blogPosts.ts"
];

const srcDir = path.join(__dirname, 'src');

function findFiles(dir, fileList = []) {
  if (!fs.existsSync(dir)) return fileList;
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const filePath = path.join(dir, file);
    if (fs.statSync(filePath).isDirectory()) {
      findFiles(filePath, fileList);
    } else if (filePath.endsWith('.tsx') || filePath.endsWith('.ts')) {
      fileList.push(filePath);
    }
  }
  return fileList;
}

const files = findFiles(srcDir);

function shortenText(text, maxLength) {
  if (text.length <= maxLength) return text;
  let truncated = text.substring(0, maxLength);
  const lastSpace = truncated.lastIndexOf(' ');
  if (lastSpace > 0) {
    truncated = truncated.substring(0, lastSpace);
  }
  return truncated.replace(/[.,:;\\-]$/, '') + '...';
}

let modifiedCount = 0;

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  let modified = false;
  
  const descriptionRegex = /description\s*:\s*(['"`])(.*?)\1/g;
  content = content.replace(descriptionRegex, (match, quote, desc) => {
    if (desc.length > 187) {
      modified = true;
      const shortened = shortenText(desc, 155);
      return `description: ${quote}${shortened}${quote}`;
    }
    return match;
  });
  
  if (modified) {
    fs.writeFileSync(file, content, 'utf8');
    modifiedCount++;
    console.log(`Updated: ${file}`);
  }
}

console.log(`Finished updating ${modifiedCount} files.`);
