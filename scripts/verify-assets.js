const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const requiredFiles = [
  'docs/north-america-messaging-evaluation.md',
  'designs/svg/lid-concept-01-enso-spiral.svg',
  'designs/svg/lid-concept-02-hanko-minimal.svg',
  'designs/svg/lid-concept-03-kodo-crest.svg',
  'designs/svg/base-label-na-compliance.svg',
  'preview/index.html',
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

const svgFiles = requiredFiles.filter((f) => f.endsWith('.svg'));
for (const rel of svgFiles) {
  const content = fs.readFileSync(path.join(root, rel), 'utf8');
  assert(content.includes('width="66mm"') && content.includes('height="66mm"'), `${rel} has 66mm x 66mm physical dimensions`);
  assert(content.includes('viewBox="0 0 66 66"'), `${rel} has viewBox="0 0 66 66"`);
  assert(content.includes('id="layer-background"'), `${rel} has layer-background`);
  assert(content.includes('id="layer-artwork"'), `${rel} has layer-artwork`);
  assert(content.includes('id="layer-typography"'), `${rel} has layer-typography`);
  assert(content.includes('id="layer-dieline"'), `${rel} has layer-dieline`);
  assert(content.includes('data-role="brand-name"'), `${rel} has data-role="brand-name"`);
  assert(!/essential\s*oil/i.test(content), `${rel} excludes essential oil bottle references`);
}

const evalDoc = fs.readFileSync(path.join(root, 'docs/north-america-messaging-evaluation.md'), 'utf8');
for (const section of ['Terminology Audit', 'Slow Ritual & Clean Burn', 'Copywriting Bank', 'Compliance Checklist']) {
  assert(evalDoc.includes(section), `Evaluation doc contains section: ${section}`);
}

const previewHtml = fs.readFileSync(path.join(root, 'preview/index.html'), 'utf8');
assert(previewHtml.includes('id="brandInput"') && previewHtml.includes('export-btn'), 'preview/index.html has interactive controls');

if (failed) {
  process.exit(1);
}
console.log('ALL STATIC VERIFICATIONS PASSED.');
