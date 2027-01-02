#!/usr/bin/env node
// ╔══════════════════════════════════════════════════════╗
//  Run this after adding photos to any Highlights/ folder:
//    node build-highlights.js
//
//  It scans every subfolder in Highlights/ and auto-builds
//  highlights.json — filenames inside don't matter at all!
// ╚══════════════════════════════════════════════════════╝

const fs   = require('fs');
const path = require('path');

const HIGHLIGHTS_DIR = path.join(__dirname, 'Highlights');
const OUTPUT_FILE    = path.join(__dirname, 'highlights.json');
const SUPPORTED      = ['.jpg', '.jpeg', '.png', '.gif', '.webp'];

const folders = fs.readdirSync(HIGHLIGHTS_DIR, { withFileTypes: true })
  .filter(d => d.isDirectory())
  .map(d => d.name);

const result = folders.map(folder => {
  const photos = fs.readdirSync(path.join(HIGHLIGHTS_DIR, folder))
    .filter(f => SUPPORTED.includes(path.extname(f).toLowerCase()))
    .sort();
  return { folder, photos };
}).filter(h => h.photos.length > 0);

fs.writeFileSync(OUTPUT_FILE, JSON.stringify(result, null, 2));

console.log(`✓ Done! ${result.length} highlight(s):`);
result.forEach(h => console.log(`  • ${h.folder}/ — ${h.photos.length} photo(s)`));
