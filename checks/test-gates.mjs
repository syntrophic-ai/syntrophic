#!/usr/bin/env node
/**
 * "Watched Red" Self-Test Suite for Syntrophic Central Repository Gates.
 * Principle: "A green you have not seen go red is unproven."
 * Copies the clean repo to an isolated temp workspace and injects 9 distinct
 * single-defect mutations, verifying that each gate fails specifically on its
 * intended defect class while the unmodified tree passes cleanly.
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const repoRoot = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');

function copyTree(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'internal' || entry.name === 'node_modules') continue;
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyTree(s, d);
    else fs.copyFileSync(s, d);
  }
}

function runGate(scriptName, targetDir) {
  return spawnSync('node', [path.join(repoRoot, 'checks', scriptName), targetDir], {
    encoding: 'utf8',
  });
}

const mutations = [
  {
    name: 'missing operational-status in frontmatter',
    gate: 'metadata-gate.mjs',
    expectedTag: '[METADATA-OPERATIONAL]',
    mutate(dir) {
      const p = path.join(dir, 'README.md');
      fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace(/operational-status:.*\n/, ''));
    },
  },
  {
    name: 'invalid claim-status value',
    gate: 'metadata-gate.mjs',
    expectedTag: '[METADATA-CLAIM]',
    mutate(dir) {
      const p = path.join(dir, '01-NUCLEUS.md');
      fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace('claim-status: proposal', 'claim-status: aspirational'));
    },
  },
  {
    name: 'Core Load exceeding 7,500-word budget',
    gate: 'metadata-gate.mjs',
    expectedTag: '[CORE-BUDGET]',
    mutate(dir) {
      const p = path.join(dir, '05-AI-CONSTITUTION.md');
      const extra = Array(6000).fill('overflow').join(' ');
      fs.appendFileSync(p, `\n\n${extra}\n`);
    },
  },
  {
    name: 'disallowed syntropic usage in active prose',
    gate: 'prose-gate.mjs',
    expectedTag: '[PROSE-SYNTROPIC]',
    mutate(dir) {
      fs.appendFileSync(path.join(dir, '01-NUCLEUS.md'), '\nWe design a syntropic protocol for finance.\n');
    },
  },
  {
    name: 'banned 2.8x unmeasured multiplier in active prose',
    gate: 'prose-gate.mjs',
    expectedTag: '[PROSE-MULTIPLIER]',
    mutate(dir) {
      fs.appendFileSync(path.join(dir, 'profiles/finance.md'), '\nThis delivers a 2.8x community return.\n');
    },
  },
  {
    name: 'banned defensive apology / technophobic phrase',
    gate: 'prose-gate.mjs',
    expectedTag: '[PROSE-POSTURE]',
    mutate(dir) {
      fs.appendFileSync(path.join(dir, 'README.md'), '\nNothing has run and you should not be persuaded.\n');
    },
  },
  {
    name: 'unverified present-tense operational overclaim',
    gate: 'prose-gate.mjs',
    expectedTag: '[PROSE-OVERCLAIM]',
    mutate(dir) {
      fs.appendFileSync(path.join(dir, 'profiles/legal.md'), '\n3 Zones Operational across Latin America.\n');
    },
  },
  {
    name: 'dangling undefined Concept ID SYN-999',
    gate: 'registry-gate.mjs',
    expectedTag: '[REGISTRY-CONCEPT-REF]',
    mutate(dir) {
      fs.appendFileSync(path.join(dir, '03-INTERSECTIONS.md'), '\nSee `SYN-999` for details.\n');
    },
  },
  {
    name: 'broken relative markdown link',
    gate: 'registry-gate.mjs',
    expectedTag: '[REGISTRY-LINK]',
    mutate(dir) {
      fs.appendFileSync(path.join(dir, 'README.md'), '\nSee [missing](profiles/does-not-exist.md).\n');
    },
  },
  {
    name: 'missing profile path in ECOSYSTEM.yaml',
    gate: 'registry-gate.mjs',
    expectedTag: '[REGISTRY-ECO-PROFILE-MISSING]',
    mutate(dir) {
      const p = path.join(dir, 'ECOSYSTEM.yaml');
      fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace('profiles/finance.md', 'profiles/ghost.md'));
    },
  },
];

let failures = 0;

// First assert clean baseline passes all 3 gates
for (const gate of ['metadata-gate.mjs', 'prose-gate.mjs', 'registry-gate.mjs']) {
  const res = runGate(gate, repoRoot);
  if (res.status !== 0) {
    console.error(`BASELINE FAIL on ${gate}:\n${res.stderr || res.stdout}`);
    process.exit(1);
  }
}

for (const m of mutations) {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'syntrophic-gate-test-'));
  try {
    copyTree(repoRoot, tmpDir);
    m.mutate(tmpDir);
    const res = runGate(m.gate, tmpDir);
    const output = `${res.stdout}\n${res.stderr}`;
    if (res.status === 0) {
      console.error(`WATCHED-RED FAIL: '${m.name}' (${m.gate}) unexpectedly PASSED (exit 0)!`);
      failures++;
    } else if (!output.includes(m.expectedTag)) {
      console.error(
        `WATCHED-RED WRONG REASON: '${m.name}' failed without expected tag ${m.expectedTag}.\nOutput:\n${output}`
      );
      failures++;
    } else {
      console.log(`WATCHED-RED OK: ${m.expectedTag} fired cleanly on '${m.name}'`);
    }
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

if (failures > 0) {
  console.error(`${failures} watched-red gate tests failed.`);
  process.exit(1);
}

console.log(`ALL ${mutations.length}/${mutations.length} WATCHED-RED MUTATION TESTS FIRED FOR THEIR EXACT NAMED DEFECTS.`);
