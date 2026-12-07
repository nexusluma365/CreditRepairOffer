const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');

const publicFiles = [
  'index.html',
  '_headers',
  '_redirects',
  'favicon.svg',
  'site.webmanifest',
  'Credit repairkit.png',
  'credit-repair-negative-items.mp4',
  'credit-repair-negative-items-poster.jpg',
  'Credit repair playbook.png',
  'New Update on product image transparent.png',
  'product-bundle-popout-transparent-ai.png',
  '20 credit dispute letters (1).png',
  'credit-template-preview.webp',
  'credit-template-preview-transparent.webp',
  'product-mockup-hero.webp',
  'nexus-credit-dispute-letter-shortcut.webp',
  'robots.txt',
  'sitemap.xml'
];

// Folders copied whole. Files or folders starting with "_" (templates, drafts)
// and Markdown notes are skipped so they never go live.
const publicDirs = ['guides', 'affiliate-offer-pmpq4kvnvp', 'affiliate-cb-nkjh9ugiwt'];

function shouldPublish(name) {
  return !name.startsWith('_') && !name.startsWith('.') && !name.endsWith('.md');
}

function copyDir(sourceDir, targetDir) {
  let count = 0;
  fs.mkdirSync(targetDir, { recursive: true });
  for (const entry of fs.readdirSync(sourceDir, { withFileTypes: true })) {
    if (!shouldPublish(entry.name)) continue;
    const source = path.join(sourceDir, entry.name);
    const target = path.join(targetDir, entry.name);
    if (entry.isDirectory()) {
      count += copyDir(source, target);
    } else {
      fs.copyFileSync(source, target);
      count += 1;
    }
  }
  return count;
}

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

for (const file of publicFiles) {
  const source = path.join(root, file);
  if (!fs.existsSync(source)) {
    throw new Error(`Missing public asset: ${file}`);
  }

  fs.copyFileSync(source, path.join(dist, file));
}

let dirFileCount = 0;
for (const dir of publicDirs) {
  const source = path.join(root, dir);
  if (!fs.existsSync(source)) {
    throw new Error(`Missing public folder: ${dir}`);
  }
  dirFileCount += copyDir(source, path.join(dist, dir));
}

console.log(`Built ${publicFiles.length + dirFileCount} public files into dist/`);
