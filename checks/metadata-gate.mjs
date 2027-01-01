#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const root = process.argv[2] ? path.resolve(process.argv[2]) : process.cwd();

const ALLOWED_CLAIM = new Set([
  'established',
  'contested',
  'inference',
  'analogy',
  'proposal',
  'speculation',
]);

const ALLOWED_OPERATIONAL = new Set([
  'observed-operation',
  'in-trial',
  'exercised-method',
  'in-development',
  'specified',
  'archival',
]);

const ALLOWED_PACE = new Set([
  '1-nucleus',
  '2-constitutional',
  '3-ecosystem',
  '4-living-signal',
]);

const CORE_FILES = [
  '01-NUCLEUS.md',
  '02-GRAMMAR.md',
  '03-INTERSECTIONS.md',
  '04-REALITY-LAW.md',
  '05-AI-CONSTITUTION.md',
];

const MAX_CORE_WORDS = 7500;

function walkMarkdown(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'internal' || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkMarkdown(full, out);
    else if (entry.isFile() && entry.name.endsWith('.md')) out.push(full);
  }
  return out;
}

const errors = [];
const mdFiles = walkMarkdown(root).sort();

for (const file of mdFiles) {
  const rel = path.relative(root, file);
  const text = fs.readFileSync(file, 'utf8');
  const match = text.match(/^<!--\s*\nprovenance:\s*\n([\s\S]*?)-->/);
  if (!match) {
    errors.push(`[METADATA-HEADER] ${rel}: missing leading <!-- provenance: ... --> block`);
    continue;
  }
  const block = match[1];
  const getField = (key) => {
    const m = block.match(new RegExp(`^\\s*${key}:\\s*(.+)$`, 'm'));
    return m ? m[1].trim() : null;
  };

  const source = getField('source');
  const claim = getField('claim-status');
  const operational = getField('operational-status');
  const pace = getField('pace-layer');
  const reviewed = getField('last-reviewed');

  if (!source) errors.push(`[METADATA-SOURCE] ${rel}: missing 'source'`);
  if (!claim || !ALLOWED_CLAIM.has(claim)) {
    errors.push(`[METADATA-CLAIM] ${rel}: invalid or missing 'claim-status' (${claim})`);
  }
  if (!operational || !ALLOWED_OPERATIONAL.has(operational)) {
    errors.push(`[METADATA-OPERATIONAL] ${rel}: invalid or missing 'operational-status' (${operational})`);
  }
  if (!pace || !ALLOWED_PACE.has(pace)) {
    errors.push(`[METADATA-PACE] ${rel}: invalid or missing 'pace-layer' (${pace})`);
  }
  if (!reviewed || !/^\d{4}-\d{2}-\d{2}$/.test(reviewed)) {
    errors.push(`[METADATA-DATE] ${rel}: invalid or missing 'last-reviewed' (${reviewed})`);
  }

  // Ring-2 Domain Organ & Epigenetic Expression specs require falsified-if: predicate
  const normRel = rel.replace(/\\/g, '/');
  if (/^domains\/[^/]+\/0\d-.*\.md$/.test(normRel) || /^expression\/0\d-.*\.md$/.test(normRel)) {
    const falsified = getField('falsified-if');
    if (!falsified) {
      errors.push(`[METADATA-FALSIFIER] ${rel}: specification must declare a non-empty 'falsified-if:' predicate`);
    }
  }

  // Ring-3 Frontier Spores require complete Skin-in-the-Game Spore Envelope
  if (/^living\/experiments\/EXP-.*\.md$/.test(normRel)) {
    const ring = getField('ring');
    const blastCap = getField('blast-radius-cap');
    const bond = getField('remediation-bond');
    const expires = getField('expires-on-domain-clock');
    const falsified = getField('falsified-if');
    if (ring !== '3-spore' || !blastCap || !bond || !expires || !/^\d{4}-\d{2}-\d{2}$/.test(expires) || !falsified) {
      errors.push(
        `[METADATA-SPORE-ENVELOPE] ${rel}: Ring-3 Spore requires ring: 3-spore, blast-radius-cap, remediation-bond, expires-on-domain-clock (YYYY-MM-DD), and falsified-if`
      );
    }
  }
}

let coreWords = 0;
for (const coreName of CORE_FILES) {
  const full = path.join(root, coreName);
  if (!fs.existsSync(full)) {
    errors.push(`[CORE-MISSING] ${coreName}: required core document missing`);
    continue;
  }
  const raw = fs.readFileSync(full, 'utf8');
  const stripped = raw.replace(/^<!--[\s\S]*?-->\s*/, '');
  const words = stripped.trim().split(/\s+/).filter(Boolean).length;
  coreWords += words;
}

if (coreWords > MAX_CORE_WORDS) {
  errors.push(`[CORE-BUDGET] Core Load is ${coreWords} words (exceeds ${MAX_CORE_WORDS}-word ceiling)`);
}

if (errors.length > 0) {
  for (const err of errors) console.error(err);
  process.exit(1);
}

console.log(`metadata-gate PASS: ${mdFiles.length} markdown files verified; Core Load = ${coreWords}/${MAX_CORE_WORDS} words.`);
