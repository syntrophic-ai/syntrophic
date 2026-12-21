#!/usr/bin/env node
/**
 * ecosystem-parity.mjs — Cross-Repository Constellation Parity Auditor
 *
 * When sibling Syntrophic repositories are checked out alongside `syntrophic`
 * (or passed via `--siblings-dir <dir>`), mechanically verifies that all active
 * repositories remain aligned with the central constitutional nucleus and
 * Nucleus Whitepaper. In isolated single-repo CI environments where sibling
 * checkouts are absent, reports skipped external siblings transparently.
 */
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
let root = process.cwd();
let siblingsDir = null;

for (let i = 0; i < args.length; i++) {
  if (args[i] === '--siblings-dir' && args[i + 1]) {
    siblingsDir = path.resolve(args[i + 1]);
    i++;
  } else if (!args[i].startsWith('--')) {
    root = path.resolve(args[i]);
  }
}

if (!siblingsDir) {
  siblingsDir = path.dirname(root);
}

const errors = [];
const checked = [];
const skipped = [];

const UPSTREAM_REPOS = [
  'syntrophic-development',
  'syntrophic-legal',
  'syntrophic-finance',
  'mycelium',
  'Syntrophic-Futures',
  'Syntrophic-AI',
];

for (const repoName of UPSTREAM_REPOS) {
  const repoDir = path.join(siblingsDir, repoName);
  if (!fs.existsSync(repoDir)) {
    skipped.push(repoName);
    continue;
  }
  checked.push(repoName);

  const readmePath = path.join(repoDir, 'README.md');
  if (!fs.existsSync(readmePath)) {
    errors.push(`[PARITY-README-MISSING] ${repoName}: missing root README.md`);
  } else {
    const readme = fs.readFileSync(readmePath, 'utf8');
    if (!readme.includes('syntrophic-ai/syntrophic')) {
      errors.push(
        `[PARITY-UPSTREAM-LINK] ${repoName}/README.md: missing upstream link to syntrophic-ai/syntrophic`
      );
    }
    if (!readme.includes('syntrophic-nucleus-whitepaper.md')) {
      errors.push(
        `[PARITY-WHITEPAPER-LINK] ${repoName}/README.md: missing link to papers/syntrophic-nucleus-whitepaper.md`
      );
    }
  }
}

// Deep checks on Syntrophic-AI when present
const saiDir = path.join(siblingsDir, 'Syntrophic-AI');
if (fs.existsSync(saiDir)) {
  const pillarsPath = path.join(saiDir, 'src', 'lib', 'pillars.ts');
  if (fs.existsSync(pillarsPath)) {
    const pillarsText = fs.readFileSync(pillarsPath, 'utf8');
    for (const id of ['nucleus', 'development', 'legal', 'finance', 'ai', 'mycelium']) {
      if (!new RegExp(`\\b${id}:\\s*\\{`).test(pillarsText)) {
        errors.push(
          `[PARITY-PILLAR-MODEL] Syntrophic-AI/src/lib/pillars.ts: missing Constellation pillar '${id}'`
        );
      }
    }
  }

  // Verify Six-Capital upgrade in src/wealth/
  const wealthDir = path.join(saiDir, 'src', 'wealth');
  if (fs.existsSync(wealthDir)) {
    const walk = (d, out = []) => {
      for (const e of fs.readdirSync(d, { withFileTypes: true })) {
        const f = path.join(d, e.name);
        if (e.isDirectory()) walk(f, out);
        else if (/\.(?:jsx?|tsx?)$/.test(e.name)) out.push(f);
      }
      return out;
    };
    for (const wf of walk(wealthDir)) {
      const txt = fs.readFileSync(wf, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '');
      if (/\bfive capitals\b/i.test(txt)) {
        errors.push(
          `[PARITY-SIX-CAPITALS] Syntrophic-AI/${path.relative(saiDir, wf)}: contains retired 'Five Capitals' prose instead of Six-Capital Vector (SYN-025)`
        );
      }
    }
  }

  // Verify Dual-Tab Nucleus Whitepaper & Founding Press Release exist
  const wpData = path.join(saiDir, 'src', 'whitepaper', 'nucleus-data.ts');
  const prPost = path.join(saiDir, 'public', 'posts', 'open-sourcing-the-syntrophic-nucleus.md');
  if (!fs.existsSync(wpData) || !fs.existsSync(prPost)) {
    errors.push(
      '[PARITY-WHITEPAPER-SURFACE] Syntrophic-AI: missing src/whitepaper/nucleus-data.ts or public/posts/open-sourcing-the-syntrophic-nucleus.md'
    );
  }
}

if (errors.length > 0) {
  for (const err of errors) console.error(err);
  process.exit(1);
}

const skipNote = skipped.length > 0 ? ` (skipped absent siblings: ${skipped.join(', ')})` : '';
console.log(
  `ecosystem-parity PASS: ${checked.length} sibling repositories verified in singular-vision parity${skipNote}.`
);
