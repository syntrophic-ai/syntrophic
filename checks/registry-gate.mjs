#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const root = process.argv[2] ? path.resolve(process.argv[2]) : process.cwd();
const errors = [];

// 1. Parse canonical Concept IDs from VOCABULARY.md
const vocabPath = path.join(root, 'VOCABULARY.md');
const definedConcepts = new Set();
if (!fs.existsSync(vocabPath)) {
  errors.push('[REGISTRY-VOCAB] VOCABULARY.md is missing');
} else {
  const vocabText = fs.readFileSync(vocabPath, 'utf8');
  const defRegex = /^-\s+\*\*`(SYN-\d{3})`\s+—/gm;
  let m;
  while ((m = defRegex.exec(vocabText)) !== null) {
    if (definedConcepts.has(m[1])) {
      errors.push(`[REGISTRY-VOCAB-DUP] Duplicate Concept ID definition: ${m[1]}`);
    }
    definedConcepts.add(m[1]);
  }
  if (definedConcepts.size === 0) {
    errors.push('[REGISTRY-VOCAB-EMPTY] Zero Concept IDs found in VOCABULARY.md');
  }
}

const MAX_CORE_CONCEPTS = 28;
if (definedConcepts.size > MAX_CORE_CONCEPTS) {
  errors.push(
    `[REGISTRY-CORE-CAP] VOCABULARY.md defines ${definedConcepts.size} Core SYN-* IDs (exceeds ${MAX_CORE_CONCEPTS}-gene Compression-by-Subsumption cap)`
  );
}

// 2. Walk markdown & yaml; collect scoped DOM-* / EXP-* definitions first
function walkFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'internal' || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, out);
    else if (entry.isFile() && (entry.name.endsWith('.md') || entry.name.endsWith('.yaml'))) out.push(full);
  }
  return out;
}

const allFiles = walkFiles(root).sort();
const definedScoped = new Set();

for (const file of allFiles) {
  const rel = path.relative(root, file).replace(/\\/g, '/');
  if (path.basename(file) === 'TEMPLATE.md') continue;
  const text = fs.readFileSync(file, 'utf8');

  if (rel.startsWith('domains/') && file.endsWith('.md')) {
    const domRe = /^-\s+\*\*`(DOM-[A-Z]{2,8}-\d{3})`\s+—/gm;
    let dm;
    while ((dm = domRe.exec(text)) !== null) {
      if (definedScoped.has(dm[1])) {
        errors.push(`[REGISTRY-SCOPED-DUP] ${rel}: duplicate scoped ID definition ${dm[1]}`);
      }
      definedScoped.add(dm[1]);
    }
  }

  if (rel.startsWith('expression/proposals/TRT-CAND-') && file.endsWith('.yaml')) {
    const body = text.split(/\r?\n/).filter((l) => !l.trimStart().startsWith('#')).join('\n').trim();
    try {
      const cand = JSON.parse(body);
      if (cand.id) {
        if (definedScoped.has(cand.id)) {
          errors.push(`[REGISTRY-SCOPED-DUP] ${rel}: duplicate candidate ID definition ${cand.id}`);
        }
        definedScoped.add(cand.id);
      }
    } catch {
      // Parsed strictly by expression-gate.mjs
    }
  }

  if (rel.startsWith('expression/') && file.endsWith('.md')) {
    const trtRe = /^-\s+\*\*`(TRT-[A-Z]{2,8}-\d{3})`\s+—/gm;
    let tm;
    while ((tm = trtRe.exec(text)) !== null) {
      if (definedScoped.has(tm[1])) {
        errors.push(`[REGISTRY-SCOPED-DUP] ${rel}: duplicate scoped ID definition ${tm[1]}`);
      }
      definedScoped.add(tm[1]);
    }
  }

  if (rel.startsWith('living/experiments/EXP-') && file.endsWith('.md')) {
    const expRe = /^(?:#\s+(EXP-[A-Z]{2,8}-\d{3})\s+—|-\s+\*\*`(EXP-[A-Z]{2,8}-\d{3})`\s+—)/gm;
    let em;
    while ((em = expRe.exec(text)) !== null) {
      const id = em[1] || em[2];
      if (definedScoped.has(id)) {
        errors.push(`[REGISTRY-SCOPED-DUP] ${rel}: duplicate scoped ID definition ${id}`);
      }
      definedScoped.add(id);
    }
  }
}

// 3. Check Concept ID + scoped ID citations and relative markdown links
for (const file of allFiles) {
  const rel = path.relative(root, file).replace(/\\/g, '/');
  const text = fs.readFileSync(file, 'utf8');

  // Concept ID check
  const idMatches = text.match(/\bSYN-\d{3}\b/g) || [];
  for (const id of idMatches) {
    if (!definedConcepts.has(id)) {
      errors.push(`[REGISTRY-CONCEPT-REF] ${rel}: references undefined Concept ID ${id}`);
    }
  }

  // Scoped Ring-2 / Expression / Ring-3 ID check (skip TEMPLATE.md placeholders)
  if (
    path.basename(file) !== 'TEMPLATE.md' &&
    path.basename(file) !== 'TEMPLATE-trait-proposal.yaml' &&
    !rel.startsWith('expression/templates/')
  ) {
    const scopedMatches = text.match(/\b(?:DOM|EXP|TRT)-(?:CAND|[A-Z]{2,8})-\d{3}\b/g) || [];
    for (const sid of scopedMatches) {
      if (!definedScoped.has(sid)) {
        errors.push(`[REGISTRY-SCOPED-REF] ${rel}: references undefined scoped ID ${sid}`);
      }
    }
  }

  // Relative link check for markdown files (skip fenced code blocks in TEMPLATE.md)
  if (file.endsWith('.md')) {
    const withoutFences = text.replace(/```[\s\S]*?```/g, '');
    const linkRegex = /\[[^\]]+\]\(([^)]+)\)/g;
    let lm;
    while ((lm = linkRegex.exec(withoutFences)) !== null) {
      const target = lm[1].trim();
      if (
        target.startsWith('http://') ||
        target.startsWith('https://') ||
        target.startsWith('mailto:') ||
        target.startsWith('#')
      ) {
        continue;
      }
      const cleanPath = target.split('#')[0];
      if (!cleanPath) continue;
      const resolved = path.resolve(path.dirname(file), cleanPath);
      if (!fs.existsSync(resolved)) {
        errors.push(`[REGISTRY-LINK] ${rel}: broken relative link -> ${target}`);
      }
    }
  }
}

// 3. Structural validation of ECOSYSTEM.yaml
const ecoPath = path.join(root, 'ECOSYSTEM.yaml');
if (!fs.existsSync(ecoPath)) {
  errors.push('[REGISTRY-ECO] ECOSYSTEM.yaml is missing');
} else {
  const ecoText = fs.readFileSync(ecoPath, 'utf8');
  for (const requiredKey of ['schema_version:', 'nucleus:', 'genetic_toolkit:', 'domain_pillars:', 'historical_lineage:']) {
    if (!ecoText.includes(requiredKey)) {
      errors.push(`[REGISTRY-ECO-KEY] ECOSYSTEM.yaml missing top-level section '${requiredKey}'`);
    }
  }
  const profileMatches = [...ecoText.matchAll(/^\s*profile:\s*"([^"]+)"/gm)];
  if (profileMatches.length === 0) {
    errors.push('[REGISTRY-ECO-PROFILES] ECOSYSTEM.yaml declares zero domain profile paths');
  }
  for (const pm of profileMatches) {
    const profPath = path.join(root, pm[1]);
    if (!fs.existsSync(profPath)) {
      errors.push(`[REGISTRY-ECO-PROFILE-MISSING] ECOSYSTEM.yaml references missing profile '${pm[1]}'`);
    }
  }
  const statusMatches = [...ecoText.matchAll(/^\s*operational_status:\s*"([^"]+)"/gm)];
  const allowedOp = new Set(['observed-operation', 'in-trial', 'exercised-method', 'in-development', 'specified', 'archival']);
  for (const sm of statusMatches) {
    if (!allowedOp.has(sm[1])) {
      errors.push(`[REGISTRY-ECO-STATUS] ECOSYSTEM.yaml contains invalid operational_status '${sm[1]}'`);
    }
  }
}

if (errors.length > 0) {
  for (const err of errors) console.error(err);
  process.exit(1);
}

console.log(`registry-gate PASS: ${definedConcepts.size} Concept IDs, all cross-file links, and ECOSYSTEM.yaml profile bindings verified.`);
