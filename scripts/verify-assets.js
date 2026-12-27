const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const requiredFiles = [
  'docs/north-america-messaging-evaluation.md',
  'designs/svg/lid-concept-01-enso-spiral.svg',
  'designs/svg/lid-concept-02-hanko-minimal.svg',
  'designs/svg/lid-concept-03-kodo-crest.svg',
  'designs/svg/base-label-na-compliance.svg',
  'designs/svg/rect-box-label-150x45.svg',
  'designs/svg/card-usage-guide-140x85.svg',
  'designs/svg/card-welcome-sample-140x85.svg',
  'docs/marketing-campaign-4p.md',
  'docs/marketing-5-tier-framework.md',
  'docs/social-media-strategy.md',
  'docs/product-leaflet.md',
  'designs/brand/marvins-incense-logo.jpg',
  'store/index.html',
  'preview/index.html',
  'preview/leaflet-trifold-letter.html',
  'index.html'
];

let failed = false;
function assert(cond, msg) {
  if (!cond) {
    console.error('FAIL:', msg);
    failed = true;
  } else {
    console.log('PASS:', msg);
  }
}

for (const rel of requiredFiles) {
  const full = path.join(root, rel);
  assert(fs.existsSync(full), `File exists: ${rel}`);
}

const roundSvgFiles = [
  'designs/svg/lid-concept-01-enso-spiral.svg',
  'designs/svg/lid-concept-02-hanko-minimal.svg',
  'designs/svg/lid-concept-03-kodo-crest.svg',
  'designs/svg/base-label-na-compliance.svg'
];
for (const rel of roundSvgFiles) {
  const content = fs.readFileSync(path.join(root, rel), 'utf8');
  assert(content.includes('width="66mm"') && content.includes('height="66mm"'), `${rel} has 66mm x 66mm physical dimensions`);
  assert(content.includes('viewBox="0 0 66 66"'), `${rel} has viewBox="0 0 66 66"`);
}

const allSvgFiles = requiredFiles.filter((f) => f.endsWith('.svg'));
for (const rel of allSvgFiles) {
  const content = fs.readFileSync(path.join(root, rel), 'utf8');
  assert(content.includes('id="layer-background"'), `${rel} has layer-background`);
  assert(content.includes('id="layer-artwork"'), `${rel} has layer-artwork`);
  assert(content.includes('id="layer-typography"'), `${rel} has layer-typography`);
  assert(content.includes('id="layer-dieline"'), `${rel} has layer-dieline`);
  assert(content.includes('data-role="brand-name"'), `${rel} has data-role="brand-name"`);
  assert(!/essential\s*oil/i.test(content), `${rel} excludes essential oil bottle references`);
  assert(!/aquilaria/i.test(content), `${rel} excludes Aquilaria / agarwood claims`);
  assert(!/\boud\b/i.test(content), `${rel} excludes Oud claims`);
  assert(!/zencue/i.test(content), `${rel} has zero remaining ZenCue references`);
  assert(!/zenlo/i.test(content), `${rel} has zero remaining Zenlo references`);
}

const evalDoc = fs.readFileSync(path.join(root, 'docs/north-america-messaging-evaluation.md'), 'utf8');
for (const section of ['Terminology Audit', 'Slow Ritual & Clean Burn', 'Copywriting Bank', 'Compliance Checklist']) {
  assert(evalDoc.includes(section), `Evaluation doc contains section: ${section}`);
}

const previewHtml = fs.readFileSync(path.join(root, 'preview/index.html'), 'utf8');
assert(previewHtml.includes('id="brandInput"') && previewHtml.includes('export-btn'), 'preview/index.html has interactive controls');
assert(previewHtml.includes('data-tab="tab-social"'), 'preview/index.html includes Social Media Strategy tab');
assert(previewHtml.includes('rect-box-label-150x45.svg'), 'preview/index.html embeds Square Box SVG');
assert(!/zencue/i.test(previewHtml), 'preview/index.html has zero remaining ZenCue references');
assert(!/zenlo/i.test(previewHtml), 'preview/index.html has zero remaining Zenlo references');
assert(previewHtml.includes('marvins-incense-logo.jpg'), 'preview/index.html embeds official Marvin\'s Incense logo');

const storeHtml = fs.readFileSync(path.join(root, 'store/index.html'), 'utf8');
assert(storeHtml.includes('"@type": "Product"') && storeHtml.includes('"@type": "FAQPage"'), 'store/index.html includes Product & FAQPage JSON-LD');
assert(!storeHtml.includes('preview/index.html'), 'store/index.html has no link to internal preview hub');
assert(!/zencue/i.test(storeHtml), 'store/index.html has zero remaining ZenCue references');
assert(!/zenlo/i.test(storeHtml), 'store/index.html has zero remaining Zenlo references');
assert(storeHtml.includes('marvins-incense-logo.jpg'), 'store/index.html embeds official Marvin\'s Incense logo');
assert(storeHtml.includes('id="botanical-benefits"'), 'store/index.html includes Natural Botanical benefits section');
assert(/ultra-slim/i.test(storeHtml), 'store/index.html highlights ultra-slim coreless stick advantage');
assert(storeHtml.includes('Festive') && storeHtml.includes('Cafe') && storeHtml.includes('Zen'), 'store/index.html features 3 scents: Festive, Cafe, Zen');
assert(storeHtml.includes('Square Box') && storeHtml.includes('30 min'), 'store/index.html features Square Box (~20 sticks, ~30 min burn)');
assert(!/aquilaria/i.test(storeHtml.split('id="journal"')[0]), 'store/index.html has zero Aquilaria / agarwood ingredient claims');

const leafletHtml = fs.readFileSync(path.join(root, 'preview/leaflet-trifold-letter.html'), 'utf8');
assert(leafletHtml.includes('Festive') && leafletHtml.includes('Cafe') && leafletHtml.includes('Zen'), 'leaflet-trifold-letter.html features 3 scents: Festive, Cafe, Zen');
assert(leafletHtml.includes('Square Box') && leafletHtml.includes('~20'), 'leaflet-trifold-letter.html features Square Box (~20 sticks)');
assert(!/aquilaria/i.test(leafletHtml), 'leaflet-trifold-letter.html has zero Aquilaria / agarwood claims');

if (failed) {
  process.exit(1);
}
console.log('ALL STATIC VERIFICATIONS PASSED.');
