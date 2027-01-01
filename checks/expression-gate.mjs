#!/usr/bin/env node
/**
 * expression-gate.mjs — Mechanical Validator for the Genetic Expression Toolkit
 *
 * Verifies expression/TRAITS.yaml (valid YAML 1.2 JSON-superset with leading # comments):
 * 1. Exactly >= 37 unique TRT-* loci and unique library_slug values
 * 2. Every locus documented in expression/02-canonical-trait-catalog.md
 * 3. Valid SYN-* (VOCABULARY.md) & DOM-* (domains/) bindings
 * 4. >= 2 country-agnostic alleles per locus
 * 5. Valid promoter references with zero circular dependency cycles
 * 6. Valid ecotype_receptors, excluded_ecotypes, and mediabook_chapters (1..22)
 * 7. Non-empty silencing_protocol (cooling_clock, unwind_steps, receipt_requirement)
 * 8. All 6 Reference Societal Phenotype Seeds satisfy promoter, ecotype, scale & allele rules
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.argv[2] ? path.resolve(process.argv[2]) : process.cwd();
const errors = [];

const traitsPath = path.join(root, 'expression', 'TRAITS.yaml');
if (!fs.existsSync(traitsPath)) {
  console.error('[EXPRESSION-MISSING] expression/TRAITS.yaml is missing');
  process.exit(1);
}

let data;
try {
  const raw = fs.readFileSync(traitsPath, 'utf8');
  const body = raw
    .split(/\r?\n/)
    .filter((l) => !l.trimStart().startsWith('#'))
    .join('\n')
    .trim();
  data = JSON.parse(body);
} catch (err) {
  console.error(`[EXPRESSION-PARSE] expression/TRAITS.yaml failed to parse: ${err.message}`);
  process.exit(1);
}

// Load valid SYN-* from VOCABULARY.md
const validSyn = new Set();
const vocabPath = path.join(root, 'VOCABULARY.md');
if (fs.existsSync(vocabPath)) {
  const vt = fs.readFileSync(vocabPath, 'utf8');
  for (const m of vt.matchAll(/^-\s+\*\*`(SYN-\d{3})`\s+—/gm)) validSyn.add(m[1]);
}

// Load valid DOM-* from domains/
const validDom = new Set();
function walkDom(dir) {
  if (!fs.existsSync(dir)) return;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walkDom(p);
    else if (e.isFile() && e.name.endsWith('.md')) {
      const txt = fs.readFileSync(p, 'utf8');
      for (const m of txt.matchAll(/^-\s+\*\*`(DOM-[A-Z]{2,8}-\d{3})`\s+—/gm)) validDom.add(m[1]);
    }
  }
}
walkDom(path.join(root, 'domains'));

const catalogPath = path.join(root, 'expression', '02-canonical-trait-catalog.md');
const catalogText = fs.existsSync(catalogPath) ? fs.readFileSync(catalogPath, 'utf8') : '';

const ecotypeIds = new Set((data.ecotypes || []).map((e) => e.id));
const scaleIds = new Set((data.scales || []).map((s) => s.id));
const traits = Array.isArray(data.traits) ? data.traits : [];
const seeds = Array.isArray(data.phenotype_seeds) ? data.phenotype_seeds : [];

if (traits.length < 37) {
  errors.push(`[EXPRESSION-COUNT] Expected >= 37 trait loci, found ${traits.length}`);
}

const byId = new Map();
const slugs = new Set();
const coveredChapters = new Set();

for (const t of traits) {
  if (!/^TRT-[A-Z]{2,8}-\d{3}$/.test(t.id || '')) {
    errors.push(`[EXPRESSION-ID] Invalid trait ID: ${t.id}`);
    continue;
  }
  if (byId.has(t.id)) errors.push(`[EXPRESSION-DUP-ID] Duplicate trait ID: ${t.id}`);
  byId.set(t.id, t);

  if (!t.library_slug || slugs.has(t.library_slug)) {
    errors.push(`[EXPRESSION-SLUG] Missing or duplicate library_slug on ${t.id}: ${t.library_slug}`);
  }
  slugs.add(t.library_slug);

  if (!catalogText.includes(`\`${t.id}\``)) {
    errors.push(`[EXPRESSION-CATALOG-DRIFT] ${t.id} missing from expression/02-canonical-trait-catalog.md`);
  }

  for (const g of t.conserved_genes || []) {
    if (!validSyn.has(g)) errors.push(`[EXPRESSION-BAD-SYN] ${t.id} references undefined ${g}`);
  }
  for (const d of t.domain_organs || []) {
    if (!validDom.has(d)) errors.push(`[EXPRESSION-BAD-DOM] ${t.id} references undefined ${d}`);
  }
  if (!scaleIds.has(t.min_scale)) {
    errors.push(`[EXPRESSION-SCALE] ${t.id} has invalid min_scale: ${t.min_scale}`);
  }
  if (!Array.isArray(t.alleles) || t.alleles.length < 2) {
    errors.push(`[EXPRESSION-ALLELES] ${t.id} must declare >= 2 country-agnostic alleles`);
  }
  if (!Array.isArray(t.ecotype_receptors) || t.ecotype_receptors.length === 0) {
    errors.push(`[EXPRESSION-ECOTYPE] ${t.id} must declare >= 1 ecotype_receptors`);
  } else {
    for (const ec of [...t.ecotype_receptors, ...(t.excluded_ecotypes || [])]) {
      if (!ecotypeIds.has(ec)) errors.push(`[EXPRESSION-ECOTYPE] ${t.id} uses unknown ecotype '${ec}'`);
    }
  }

  const sp = t.silencing_protocol;
  if (
    !sp ||
    typeof sp.cooling_clock !== 'string' ||
    !sp.cooling_clock.trim() ||
    !Array.isArray(sp.unwind_steps) ||
    sp.unwind_steps.length === 0 ||
    typeof sp.receipt_requirement !== 'string' ||
    !sp.receipt_requirement.trim()
  ) {
    errors.push(
      `[EXPRESSION-SILENCING-MISSING] ${t.id} must declare silencing_protocol with cooling_clock, unwind_steps, and receipt_requirement`
    );
  }

  if (!Array.isArray(t.mediabook_chapters) || t.mediabook_chapters.length === 0) {
    errors.push(`[EXPRESSION-CHAPTER] ${t.id} must link >= 1 Mediabook chapter`);
  } else {
    for (const ch of t.mediabook_chapters) {
      if (!Number.isInteger(ch) || ch < 1 || ch > 22) {
        errors.push(`[EXPRESSION-CHAPTER] ${t.id} invalid chapter ${ch}`);
      } else {
        coveredChapters.add(ch);
      }
    }
  }
}

for (let ch = 1; ch <= 22; ch++) {
  if (!coveredChapters.has(ch)) {
    errors.push(`[EXPRESSION-CHAPTER-GAP] Mediabook Chapter ${ch} has zero linked Expressible Traits`);
  }
}

// Validate promoter references and cycle detection
for (const t of traits) {
  for (const p of t.promoters || []) {
    if (!Array.isArray(p.any_of) || p.any_of.length === 0) {
      errors.push(`[EXPRESSION-PROMOTER-INVALID] ${t.id} has empty promoter any_of`);
      continue;
    }
    for (const req of p.any_of) {
      if (!byId.has(req)) {
        errors.push(`[EXPRESSION-PROMOTER-INVALID] ${t.id} promoter references undefined trait ${req}`);
      }
      if (req === t.id) {
        errors.push(`[EXPRESSION-PROMOTER-INVALID] ${t.id} cannot promote itself`);
      }
    }
  }
}

// Detect strict promoter cycles where every alternative path leads back to a node already in stack
const visiting = new Set();
const visited = new Set();
function hasCycle(id) {
  if (visiting.has(id)) return true;
  if (visited.has(id)) return false;
  visiting.add(id);
  const t = byId.get(id);
  if (t) {
    for (const p of t.promoters || []) {
      const validAlts = (p.any_of || []).filter((alt) => byId.has(alt));
      if (validAlts.length > 0 && validAlts.every((alt) => hasCycle(alt))) {
        return true;
      }
    }
  }
  visiting.delete(id);
  visited.add(id);
  return false;
}
for (const t of traits) {
  if (hasCycle(t.id)) {
    errors.push(`[EXPRESSION-PROMOTER-INVALID] Circular mandatory promoter cycle detected involving ${t.id}`);
  }
}

// Validate Reference Societal Phenotype Seeds
if (seeds.length < 6) {
  errors.push(`[EXPRESSION-SEED-INVALID] Expected >= 6 phenotype_seeds, found ${seeds.length}`);
}
for (const seed of seeds) {
  if (!ecotypeIds.has(seed.ecotype) || !scaleIds.has(seed.scale)) {
    errors.push(`[EXPRESSION-SEED-INVALID] Seed ${seed.id} has invalid ecotype or scale`);
    continue;
  }
  const active = new Set([...Object.keys(seed.expressed || {}), ...(seed.spores || [])]);
  let scale3Count = 0;
  for (const id of active) {
    const t = byId.get(id);
    if (!t) {
      errors.push(`[EXPRESSION-SEED-INVALID] Seed ${seed.id} references unknown trait ${id}`);
      continue;
    }
    if (t.min_scale === 'scale-3') scale3Count++;
    if ((t.excluded_ecotypes || []).includes(seed.ecotype) || !t.ecotype_receptors.includes(seed.ecotype)) {
      errors.push(`[EXPRESSION-SEED-INVALID] Seed ${seed.id} (${seed.ecotype}) conflicts with ecotype rules on ${id}`);
    }
    for (const p of t.promoters || []) {
      if (!(p.any_of || []).some((req) => active.has(req))) {
        errors.push(`[EXPRESSION-SEED-INVALID] Seed ${seed.id}: ${id} missing promoter (${p.any_of.join(' | ')})`);
      }
    }
    const selAllele = (seed.expressed || {})[id];
    if (selAllele && !(t.alleles || []).some((a) => a.id === selAllele)) {
      errors.push(`[EXPRESSION-SEED-INVALID] Seed ${seed.id}: ${id} selects unknown allele '${selAllele}'`);
    }
  }
  if (seed.scale === 'scale-1' && scale3Count > 2) {
    errors.push(`[EXPRESSION-SEED-INVALID] Seed ${seed.id} (scale-1) expresses ${scale3Count} scale-3 traits (> 2)`);
  }
}

if (errors.length > 0) {
  for (const err of errors) console.error(err);
  process.exit(1);
}

console.log(
  `expression-gate PASS: ${traits.length} Expressible Trait Loci, 22/22 Mediabook chapters, and ${seeds.length} Phenotype Seeds verified.`
);
