const fs = require('fs');
const path = require('path');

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
const results = [];

for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  
  // Matches `description: '...'` or `description: "..."`
  // We'll use a regex that handles both JSON-LD and useSEO, but mainly we want useSEO.
  const descriptionRegex = /description\s*:\s*(['"`])(.*?)\1/g;
  let match;
  while ((match = descriptionRegex.exec(content)) !== null) {
    const desc = match[2];
    if (desc.length > 187) {
      results.push({
        file: file.replace(srcDir, ''),
        length: desc.length,
        desc: desc
      });
    }
  }
}

console.log(JSON.stringify(results, null, 2));
