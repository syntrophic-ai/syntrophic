#!/usr/bin/env node
/**
 * ecosystem-parity.mjs — Unified Monograph & Ecosystem Parity Auditor
 *
 * Verifies:
 * 1. All 4 consolidated domain specification modules exist under domains/.
 * 2. When sibling repositories are checked out alongside `syntrophic` (or via
 *    `--siblings-dir <dir>`), verifies archived standalone repos declare
 *    `operational-status: archival` in README.md.
 * 3. When Syntrophic-AI is present, verifies status, repoUrl, Reality Signal
 *    (RS-001..RS-004), Six-Capital, and press-release content parity.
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

// 1. Consolidated domains/ inside this monograph (6 Ring-2 Domain Organs)
for (const domainId of ['development', 'legal', 'finance', 'mycelium', 'intelligence', 'societies']) {
  const domainReadme = path.join(root, 'domains', domainId, 'README.md');
  if (!fs.existsSync(domainReadme)) {
    errors.push(`[PARITY-DOMAIN-MISSING] domains/${domainId}/README.md is missing`);
  }
}

// 2. Archived standalone repos must declare operational-status: archival
const ARCHIVED_SIBLINGS = [
  'syntrophic-development',
  'syntrophic-legal',
  'syntrophic-finance',
  'mycelium',
  'Syntrophic-Futures',
];

for (const repoName of ARCHIVED_SIBLINGS) {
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
    if (!/operational-status:\s*archival\b/.test(readme)) {
      errors.push(
        `[PARITY-ARCHIVAL-STATUS] ${repoName}/README.md: archived standalone repo must declare 'operational-status: archival'`
      );
    }
    if (!readme.includes('synome-org/synome') && !readme.includes('syntrophic-ai/syntrophic')) {
      errors.push(
        `[PARITY-UPSTREAM-LINK] ${repoName}/README.md: missing pointer link to synome-org/synome (or legacy syntrophic-ai/syntrophic)`
      );
    }
  }
}

// 3. Deep content parity checks on Syntrophic-AI when present
const saiDir = path.join(siblingsDir, 'Syntrophic-AI');
if (!fs.existsSync(saiDir)) {
  skipped.push('Syntrophic-AI');
} else {
  checked.push('Syntrophic-AI');

  const pillarsPath = path.join(saiDir, 'src', 'lib', 'pillars.ts');
  if (fs.existsSync(pillarsPath)) {
    const pillarsText = fs.readFileSync(pillarsPath, 'utf8');
    for (const id of ['nucleus', 'development', 'legal', 'finance', 'ai', 'mycelium']) {
      const m = pillarsText.match(new RegExp(`\\n  ${id}:\\s*\\{[\\s\\S]*?\\n  \\},`));
      if (!m) {
        errors.push(`[PARITY-PILLAR-MODEL] Syntrophic-AI/src/lib/pillars.ts: missing pillar '${id}'`);
        continue;
      }
      const block = m[0];
      const expectedStatus = id === 'ai' ? 'in-development' : 'specified';
      if (!new RegExp(`status:\\s*'${expectedStatus}'`).test(block)) {
        errors.push(
          `[PARITY-PILLAR-STATUS] Syntrophic-AI/src/lib/pillars.ts: pillar '${id}' must have status '${expectedStatus}'`
        );
      }
      if (!/repoUrl:\s*'https:\/\/github\.com\/(?:synome-org\/synome|syntrophic-ai\/syntrophic)/.test(block)) {
        errors.push(
          `[PARITY-PILLAR-URL] Syntrophic-AI/src/lib/pillars.ts: pillar '${id}' repoUrl must point under github.com/synome-org/synome or legacy github.com/syntrophic-ai/syntrophic`
        );
      }
      if (/repoSlug:\s*'syntrophic-ai\/Syntrophic-AI'/.test(block)) {
        errors.push(
          `[PARITY-PRIVATE-SLUG] Syntrophic-AI/src/lib/pillars.ts: pillar '${id}' must not expose private repoSlug 'syntrophic-ai/Syntrophic-AI'`
        );
      }
    }
  }

  // Verify blog.ts metadata and speedbump dispatch parity
  const blogTsPath = path.join(saiDir, 'src', 'lib', 'blog.ts');
  if (fs.existsSync(blogTsPath)) {
    const blogTxt = fs.readFileSync(blogTsPath, 'utf8');
    if (/Four Foundational Domain Kernels|five open-source repositories/i.test(blogTxt)) {
      errors.push(
        '[PARITY-BLOG-META] Syntrophic-AI/src/lib/blog.ts: contains stale multi-repo / Four Foundational Domain Kernels copy'
      );
    }
  }

  const roadsPostPath = path.join(saiDir, 'public', 'posts', 'speedbump-economics-and-syntrophic-roads.md');
  if (fs.existsSync(roadsPostPath)) {
    const roadsTxt = fs.readFileSync(roadsPostPath, 'utf8');
    if (/2\.35\s*m\b/.test(roadsTxt)) {
      errors.push(
        '[PARITY-STREET-CLEARWAY] Syntrophic-AI/public/posts/speedbump-economics-and-syntrophic-roads.md: contains retired 2.35 m boulder pinch instead of >= 3.5 m emergency clearway'
      );
    }
  }

  // Verify RS-001..RS-004 parity in src/nucleus/data.ts
  const nucleusDataPath = path.join(saiDir, 'src', 'nucleus', 'data.ts');
  if (fs.existsSync(nucleusDataPath)) {
    const nd = fs.readFileSync(nucleusDataPath, 'utf8');
    for (const rs of ['RS-001', 'RS-002', 'RS-003', 'RS-004']) {
      if (!nd.includes(`id: "${rs}"`)) {
        errors.push(`[PARITY-REALITY-SIGNALS] Syntrophic-AI/src/nucleus/data.ts: missing ${rs}`);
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

  // Verify Nucleus Whitepaper & Founding Press Release content hygiene
  const wpData = path.join(saiDir, 'src', 'whitepaper', 'nucleus-data.ts');
  const prPost = path.join(saiDir, 'public', 'posts', 'open-sourcing-the-syntrophic-nucleus.md');
  if (!fs.existsSync(wpData) || !fs.existsSync(prPost)) {
    errors.push(
      '[PARITY-WHITEPAPER-SURFACE] Syntrophic-AI: missing src/whitepaper/nucleus-data.ts or public/posts/open-sourcing-the-syntrophic-nucleus.md'
    );
  } else {
    const pr = fs.readFileSync(prPost, 'utf8');
    if (/\bMIT\b/.test(pr) || /Open Simulation Prototype/i.test(pr)) {
      errors.push(
        '[PARITY-PRESS-RELEASE] Syntrophic-AI/public/posts/open-sourcing-the-syntrophic-nucleus.md: contains stale MIT license or Open Simulation Prototype claim'
      );
    }
  }

  // Verify country-neutrality across core normative docs and web surfaces
  const countryNeutralChecks = [
    path.join(root, '01-NUCLEUS.md'),
    path.join(root, 'domains', 'legal', '01-four-role-legal-stack.md'),
    path.join(root, 'papers', 'synome-nucleus-whitepaper.md'),
    path.join(saiDir, 'src', 'syntrophic-legal', 'data.ts'),
    path.join(saiDir, 'src', 'whitepaper', 'nucleus-data.ts'),
  ];
  for (const nf of countryNeutralChecks) {
    if (!fs.existsSync(nf)) continue;
    const nt = fs.readFileSync(nf, 'utf8');
    if (/\bfideicomisos?\b/i.test(nt) || /Mexican Fideicomiso/i.test(nt)) {
      errors.push(
        `[PARITY-COUNTRY-NEUTRAL] ${path.relative(siblingsDir, nf)}: normative surface must remain country-agnostic (found fideicomiso reference)`
      );
    }
  }
}

// 4. Genetic Expression Toolkit parity with syntrophic-astro (when present)
const astroDir = path.join(siblingsDir, 'syntrophic-astro');
const traitsYamlPath = path.join(root, 'expression', 'TRAITS.yaml');
if (!fs.existsSync(astroDir)) {
  skipped.push('syntrophic-astro');
} else if (fs.existsSync(traitsYamlPath)) {
  checked.push('syntrophic-astro');
  const rawYaml = fs.readFileSync(traitsYamlPath, 'utf8');
  const body = rawYaml
    .split(/\r?\n/)
    .filter((l) => !l.trimStart().startsWith('#'))
    .join('\n')
    .trim();
  const traitsData = JSON.parse(body);
  const astroTraitsPath = path.join(astroDir, 'src', 'data', 'library', 'traits.ts');
  const astroZonesPath = path.join(astroDir, 'src', 'data', 'library', 'zones.ts');
  if (!fs.existsSync(astroTraitsPath) || !fs.existsSync(astroZonesPath)) {
    errors.push('[PARITY-ASTRO-TRAITS] syntrophic-astro missing src/data/library/traits.ts or zones.ts');
  } else {
    const at = fs.readFileSync(astroTraitsPath, 'utf8');
    const az = fs.readFileSync(astroZonesPath, 'utf8');
    for (const t of traitsData.traits || []) {
      if (!at.includes(`"${t.id}"`)) {
        errors.push(`[PARITY-ASTRO-TRAITS] syntrophic-astro/src/data/library/traits.ts missing ${t.id}`);
      }
      if (!az.includes(`"slug": "${t.library_slug}"`)) {
        errors.push(`[PARITY-ASTRO-TRAITS] syntrophic-astro/src/data/library/zones.ts missing slug '${t.library_slug}'`);
      }
    }
  }
}

if (errors.length > 0) {
  for (const err of errors) console.error(err);
  process.exit(1);
}

const skipNote = skipped.length > 0 ? ` (skipped absent siblings: ${skipped.join(', ')})` : '';
console.log(
  `ecosystem-parity PASS: ${checked.length} sibling repositories verified in unified-monograph parity${skipNote}.`
);
