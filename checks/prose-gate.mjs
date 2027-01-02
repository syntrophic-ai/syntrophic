#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const root = process.argv[2] ? path.resolve(process.argv[2]) : process.cwd();

// Files whose explicit purpose is documenting rules, vocabulary boundaries, or retired/overturned history
const LAW_AND_MEMORY_EXEMPT = new Set([
  '04-REALITY-LAW.md',
  'VOCABULARY.md',
  'living/corrections/0001-inherited-overturned-claims.md',
  'living/declined/0001-retired-patterns.md',
]);

function walkMarkdown(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'internal' || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkMarkdown(full, out);
    else if (entry.isFile() && entry.name.endsWith('.md')) out.push(full);
  }
  return out;
}

const BANNED_MULTIPLIERS = /\b(?:2\.8x|1\.8x|1\.15x|25[–-]50[xX]|31M\s+participants)\b/i;

const BANNED_APOLOGY_OR_FEAR = [
  /nothing has run/i,
  /read this section before anything else here persuades you/i,
  /we have not yet proved anything of the kind/i,
  /no pretensions whatever to originate/i,
  /on thermodynamic suicide/i,
  /technology tends to betray the awareness/i,
];

const BANNED_OPERATIONAL_OVERCLAIMS = [
  /\bzones operational\b/i,
  /\bmarshall islands dao formed\b/i,
  /\bsmart contracts enforce allocation\b/i,
  /\bactive research trials?\b/i,
];

const HISTORICAL_ADR_FILES = new Set([
  'living/decisions/0001-founding-reconciliation.md',
  'living/decisions/0002-unified-monograph-and-ontological-primitives.md',
  'living/decisions/0003-three-ring-antifragile-evolutionary-ontology.md',
  'living/decisions/0004-reciprocal-ai-in-development-and-polymorphic-mechanisms.md',
  'living/decisions/0005-scale-matched-language-and-consequence-standing.md',
  'living/decisions/0006-syntrophic-name-and-machine-intelligence-terminology.md',
  'living/decisions/0007-genetic-expression-toolkit-and-societal-phenotypes.md',
  'living/decisions/0008-comprehensive-54-locus-toolkit-and-open-growth-protocol.md',
  'living/decisions/0009-full-spectrum-genetic-pool-and-cosmolocal-hope-sanctuaries.md',
]);

const BANNED_UK_SPELLING =
  /\b(?:inter-)?organisational\b|\bneighbourhoods?\b|\bneighbours?\b|\bneighbouring\b|\bhonour(?:s|ed|ing)?\b|\blabour\b|\b25-metre\b|\bmodelled\b|\bnormalised\b|\bspiralling\b|\brecognised\b|\blicences?\b/i;

const BANNED_RETIRED_PHRASES = [
  /\bzero-interest\b/i,
  /\bIron Collateral Firewall\b/i,
  /\bed25519-mock\b/i,
  /\b346 verified (?:local )?operators\b/i,
  /\b48 live coupling-discovery\b/i,
  /\bclosed beta\b/i,
  /\bOCEANVX\//i,
];

const errors = [];
const mdFiles = walkMarkdown(root).sort();

for (const file of mdFiles) {
  const rel = path.relative(root, file).replace(/\\/g, '/');
  const raw = fs.readFileSync(file, 'utf8');
  const prose = raw.replace(/^<!--[\s\S]*?-->\s*/, '');

  if (!LAW_AND_MEMORY_EXEMPT.has(rel)) {
    // Arm 1: syntropic misuse outside allowed "syntropic agroforestry / agriculture / farming" or inline code
    const withoutInlineCode = prose.replace(/`[^`]*`/g, '');
    const syntropicMatches = withoutInlineCode.match(/\bsyntropic(?:\s+\w+)?/gi) || [];
    for (const phrase of syntropicMatches) {
      if (!/^syntropic\s+(?:agroforestry|agriculture|farming)$/i.test(phrase.trim())) {
        errors.push(`[PROSE-SYNTROPIC] ${rel}: disallowed 'syntropic' usage ("${phrase}") — use 'syntrophic' unless naming syntropic agroforestry`);
      }
    }

    // Arm 2: unmeasured multipliers & fabricated hype figures
    const mult = prose.match(BANNED_MULTIPLIERS);
    if (mult) {
      errors.push(`[PROSE-MULTIPLIER] ${rel}: banned unmeasured multiplier or fabricated stat ("${mult[0]}")`);
    }

    // Arm 3: fear/apology posture phrases
    for (const re of BANNED_APOLOGY_OR_FEAR) {
      const m = prose.match(re);
      if (m) {
        errors.push(`[PROSE-POSTURE] ${rel}: banned fear or apology phrase ("${m[0]}")`);
      }
    }
  }

  // Arm 4: present-tense operational overclaims barred everywhere outside overturned/declined records and historical ADRs
  if (!rel.startsWith('living/corrections/') && !rel.startsWith('living/declined/') && !HISTORICAL_ADR_FILES.has(rel)) {
    for (const re of BANNED_OPERATIONAL_OVERCLAIMS) {
      const m = prose.match(re);
      if (m) {
        errors.push(`[PROSE-OVERCLAIM] ${rel}: unverified present-tense operational claim ("${m[0]}")`);
      }
    }
  }

  // Arm 5: American English & retired-dogma guards across active prose (excluding immutable historical ADRs & overturned ledgers)
  if (!LAW_AND_MEMORY_EXEMPT.has(rel) && !HISTORICAL_ADR_FILES.has(rel)) {
    const uk = prose.match(BANNED_UK_SPELLING);
    if (uk) {
      errors.push(`[PROSE-US-ENGLISH] ${rel}: use American English instead of "${uk[0]}"`);
    }
    for (const re of BANNED_RETIRED_PHRASES) {
      const m = prose.match(re);
      if (m) {
        errors.push(`[PROSE-RETIRED] ${rel}: retired dogma or private slug ("${m[0]}")`);
      }
    }
  }

  // Arm 6: Brand & terminology discipline — 'Synome' (not 'Syntrophic <Pillar>' or 'Synome AI' / 'Syntrophic AI') and 'machine intelligence' (not 'AI' / 'artificial intelligence')
  if (
    !HISTORICAL_ADR_FILES.has(rel) &&
    rel !== 'living/decisions/0010-synome-name-and-domain-realignment.md' &&
    !rel.startsWith('living/corrections/') &&
    !rel.startsWith('living/declined/')
  ) {
    const cleaned = prose
      .replace(/https?:\/\/[^\s)'"`>\]]+/g, '')
      .replace(/05-AI-CONSTITUTION\.md/g, '')
      .replace(/profiles\/ai\.md/g, '')
      .replace(/syntrophic-ai\/[A-Za-z0-9._-]+/gi, '')
      .replace(/synome-org\/[A-Za-z0-9._-]+/gi, '')
      .replace(/Syntrophic-AI/g, '')
      .replace(/syntrophic\.ai(?:\/[^\s)'"`>\]]*)?/gi, '')
      .replace(/synome\.org(?:\/[^\s)'"`>\]]*)?/gi, '')
      .replace(/human-ai-collaboration/gi, '')
      .replace(/cooperatives-in-the-ai-age/gi, '')
      .replace(/cosmolocal-metabolism-and-the-ai-fork/gi, '');
    const exactSynAi = cleaned.match(/\b(?:Syntrophic|Synome)\s+AI\b/i);
    const exactLegacyBrand = cleaned.match(
      /\bSyntrophic\s+(?:Nucleus|Development|Legal|Finance|Intelligence|Zones|Ecosystem|Monograph|Threshold)\b/
    );
    const exactArtInt = cleaned.match(/\bartificial intelligence\b/i);
    const exactAi = cleaned.match(/\bAI\b/);
    const exactHousekeeping = cleaned.match(/\bhousekeeping\b/i);
    const hit = exactSynAi || exactLegacyBrand || exactArtInt || exactAi || exactHousekeeping;
    if (hit) {
      errors.push(
        `[PROSE-TERMINOLOGY] ${rel}: retired term "${hit[0]}" — use "Synome" (or "Synome Intelligence"), "machine intelligence", and "Conserved Genome"`
      );
    }
  }
}

if (errors.length > 0) {
  for (const err of errors) console.error(err);
  process.exit(1);
}

console.log(`prose-gate PASS: terminology, multiplier ban, techno-optimist posture, and operational-claim guards verified across ${mdFiles.length} files.`);
