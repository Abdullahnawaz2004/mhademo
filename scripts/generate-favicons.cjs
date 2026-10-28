const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

async function generateAll() {
  const publicDir = path.resolve(__dirname, '../public');
  const logoWebpPath = path.join(publicDir, 'logo.webp');

  if (!fs.existsSync(logoWebpPath)) {
    throw new Error('public/logo.webp not found');
  }

  // 1. Generate public/logo.png for Schema.org and Knowledge Panels
  await sharp(logoWebpPath)
    .png({ quality: 100, compressionLevel: 9 })
    .toFile(path.join(publicDir, 'logo.png'));
  console.log('✓ Generated public/logo.png');

  // 2. Prepare the cropped "MHA" emblem part and the full "MHA TACTICAL" part
  // Row 10 to 141 is MHA emblem
  const mhaEmblem = await sharp(logoWebpPath)
    .extract({ left: 10, top: 10, width: 480, height: 132 })
    .toBuffer();

  const fullLogoTrimmed = await sharp(logoWebpPath)
    .trim()
    .toBuffer();

  // Create 512x512 Master Badge with Brand Dark Background #0D0D0D
  // Why #0D0D0D background?
  // 1. Matches site theme color (#0D0D0D).
  // 2. Protects the WHITE "H" from disappearing on Google Search's light mode background.
  // 3. Fits seamlessly inside Google's search circle/rounded favicon mask in dark mode.
  // 4. Provides maximum tactical contrast for the bright orange-amber M & A and crisp white H.

  // We will build Option 1: Bold MHA Monogram (optimized for 16px - 48px Google Search Favicons)
  const masterMHA512 = await sharp({
    create: {
      width: 512,
      height: 512,
      channels: 4,
      background: { r: 13, g: 13, b: 13, alpha: 1 }
    }
  })
  .composite([{
    input: await sharp(mhaEmblem).resize({ width: 420, height: 420, fit: 'inside' }).toBuffer(),
    gravity: 'center'
  }])
  .png()
  .toBuffer();

  // And Option 2: Full MHA Tactical Badge
  const masterFull512 = await sharp({
    create: {
      width: 512,
      height: 512,
      channels: 4,
      background: { r: 13, g: 13, b: 13, alpha: 1 }
    }
  })
  .composite([{
    input: await sharp(fullLogoTrimmed).resize({ width: 410, height: 410, fit: 'inside' }).toBuffer(),
    gravity: 'center'
  }])
  .png()
  .toBuffer();

  // Save the master files
  fs.writeFileSync(path.join(publicDir, 'favicon-512x512.png'), masterMHA512);
  fs.writeFileSync(path.join(publicDir, 'favicon-full-512x512.png'), masterFull512);

  // Generate Google-specific and browser-standard sizes:
  // Google recommends 48x48, 96x96, 144x144, 192x192
  const sizes = [
    { name: 'favicon-16x16.png', size: 16 },
    { name: 'favicon-32x32.png', size: 32 },
    { name: 'favicon-48x48.png', size: 48 },   // Primary for Google Search
    { name: 'favicon-96x96.png', size: 96 },   // High-DPI Google Search
    { name: 'favicon-144x144.png', size: 144 },
    { name: 'favicon-192x192.png', size: 192 }, // Android / PWA
    { name: 'apple-touch-icon.png', size: 180 }, // iOS Home screen
  ];

  for (const { name, size } of sizes) {
    await sharp(masterMHA512)
      .resize(size, size, { kernel: sharp.kernel.lanczos3 })
      .png()
      .toFile(path.join(publicDir, name));
    console.log(`✓ Generated public/${name} (${size}x${size})`);
  }

  // Generate multi-resolution ICO file (16, 32, 48)
  const p16 = await sharp(masterMHA512).resize(16, 16).png().toBuffer();
  const p32 = await sharp(masterMHA512).resize(32, 32).png().toBuffer();
  const p48 = await sharp(masterMHA512).resize(48, 48).png().toBuffer();

  const icoBuffer = buildIco([
    { width: 16, height: 16, data: p16 },
    { width: 32, height: 32, data: p32 },
    { width: 48, height: 48, data: p48 },
  ]);

  fs.writeFileSync(path.join(publicDir, 'favicon.ico'), icoBuffer);
  console.log('✓ Generated public/favicon.ico (multi-resolution 16, 32, 48)');

  // Generate site.webmanifest
  const manifest = {
    name: 'MHA Industry | Tactical Gear Manufacturer',
    short_name: 'MHA Industry',
    description: 'Tactical gear manufacturer and OEM supplier serving military, law enforcement, security and tactical markets.',
    icons: [
      {
        src: '/favicon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any maskable'
      },
      {
        src: '/favicon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any maskable'
      }
    ],
    start_url: '/',
    display: 'standalone',
    background_color: '#0d0d0d',
    theme_color: '#0d0d0d'
  };

  fs.writeFileSync(
    path.join(publicDir, 'site.webmanifest'),
    JSON.stringify(manifest, null, 2)
  );
  console.log('✓ Generated public/site.webmanifest');

  // Generate SVG version of favicon
  // Embedding high-res PNG into SVG gives perfect scaling across SVG-only consumers
  const base64Png = masterMHA512.toString('base64');
  const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="100%" height="100%">
  <rect width="512" height="512" rx="64" fill="#0d0d0d" />
  <image href="data:image/png;base64,${base64Png}" width="512" height="512" />
</svg>`;
  fs.writeFileSync(path.join(publicDir, 'favicon.svg'), svgContent);
  console.log('✓ Generated public/favicon.svg');

  // Generate Google Search Mockup image to visualize in Google Search
  await generateGoogleSnippetMockup(publicDir, masterMHA512);
  console.log('✓ Generated Google Search preview mockup');
}

/**
 * Packs PNG buffers into a standard ICO container
 */
function buildIco(images) {
  const count = images.length;
  const headerSize = 6;
  const dirEntrySize = 16;
  let offset = headerSize + dirEntrySize * count;

  const header = Buffer.alloc(headerSize);
  header.writeUInt16LE(0, 0); // Reserved
  header.writeUInt16LE(1, 2); // ICO type
  header.writeUInt16LE(count, 4); // Number of images

  const entries = [];
  const imageBuffers = [];

  for (const img of images) {
    const entry = Buffer.alloc(dirEntrySize);
    entry.writeUInt8(img.width >= 256 ? 0 : img.width, 0);
    entry.writeUInt8(img.height >= 256 ? 0 : img.height, 1);
    entry.writeUInt8(0, 2); // Colors (0 = no palette)
    entry.writeUInt8(0, 3); // Reserved
    entry.writeUInt16LE(1, 4); // Color planes
    entry.writeUInt16LE(32, 6); // Bits per pixel
    entry.writeUInt32LE(img.data.length, 8); // Size of image data
    entry.writeUInt32LE(offset, 12); // Offset
    entries.push(entry);
    imageBuffers.push(img.data);
    offset += img.data.length;
  }

  return Buffer.concat([header, ...entries, ...imageBuffers]);
}

/**
 * Generates an accurate Google Search snippet mockup image showing the brand icon in Google Search
 */
async function generateGoogleSnippetMockup(publicDir, icon512Buffer) {
  const icon36 = await sharp(icon512Buffer)
    .resize(36, 36)
    .png()
    .toBuffer();

  const mockupSvg = `
  <svg width="720" height="200" viewBox="0 0 720 200" xmlns="http://www.w3.org/2000/svg">
    <rect width="720" height="200" fill="#202124" />
    <text x="70" y="44" fill="#bdc1c6" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="500">MHA Industry</text>
    <text x="70" y="62" fill="#9aa0a6" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12">https://www.mhaindustry.com</text>
    <circle cx="682" cy="48" r="2" fill="#9aa0a6" />
    <circle cx="682" cy="54" r="2" fill="#9aa0a6" />
    <circle cx="682" cy="60" r="2" fill="#9aa0a6" />
    <text x="24" y="104" fill="#8ab4f8" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="20" font-weight="400">MHA Industry: Tactical Gear Manufacturer USA</text>
    <text x="24" y="138" fill="#bdc1c6" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="14">
      MHA Industry is a tactical gear manufacturer and OEM supplier serving military, law enforcement,
    </text>
    <text x="24" y="158" fill="#bdc1c6" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="14">
      security and tactical markets with custom bags, equipment and private-label manufacturing...
    </text>
  </svg>
  `;

  const bgBuffer = await sharp(Buffer.from(mockupSvg))
    .png()
    .toBuffer();

  await sharp(bgBuffer)
    .composite([{
      input: icon36,
      left: 24,
      top: 32
    }])
    .png()
    .toFile(path.join(publicDir, 'google-search-preview.png'));
}

generateAll().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});
