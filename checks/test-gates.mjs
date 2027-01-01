#!/usr/bin/env node
/**
 * "Watched Red" Self-Test Suite for Syntrophic Central Repository Gates.
 * Principle: "A green you have not seen go red is unproven."
 * Copies the clean repo to an isolated temp workspace and injects 22 distinct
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

function runGate(scriptName, targetDir, extraArgs = []) {
  return spawnSync('node', [path.join(repoRoot, 'checks', scriptName), targetDir, ...extraArgs], {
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
  {
    name: 'overdue 6-month Disturbance Audit window',
    gate: 'living-gate.mjs',
    extraArgs: ['--as-of', '2027-07-01'],
    expectedTag: '[LIVING-AUDIT-OVERDUE]',
    mutate() {},
  },
  {
    name: 'unanswered acute falsification / harm Reality Signal',
    gate: 'living-gate.mjs',
    expectedTag: '[LIVING-ACUTE-UNANSWERED]',
    mutate(dir) {
      const sig = `<!--
provenance:
  source: mutation test fixture
  claim-status: established
  operational-status: exercised-method
  pace-layer: 4-living-signal
  last-reviewed: 2026-12-20
-->

# RS-901 — Acute Harm Test Signal

- **Date:** 2026-12-20
- **Origin Repo / Field Site:** \`test-fixture\`
- **Target Concept IDs / Seams:** \`SYN-011\`
- **Collision Type:** \`unexpected-harm\`
- **Recommended Disposition:** \`open-constitutional-adr\`
`;
      fs.writeFileSync(path.join(dir, 'living/reality-signals/RS-901-acute-test.md'), sig);
    },
  },
  {
    name: '3 unanswered friction Reality Signals against same Concept ID',
    gate: 'living-gate.mjs',
    expectedTag: '[LIVING-3SIGNAL-ESCALATION]',
    mutate(dir) {
      for (const n of ['911', '912', '913']) {
        const sig = `<!--
provenance:
  source: mutation test fixture ${n}
  claim-status: established
  operational-status: exercised-method
  pace-layer: 4-living-signal
  last-reviewed: 2026-12-20
-->

# RS-${n} — Friction Signal ${n}

- **Date:** 2026-12-20
- **Origin Repo / Field Site:** \`pilot-${n}\`
- **Target Concept IDs / Seams:** \`SYN-012\`
- **Collision Type:** \`legal-constraint\`
- **Recommended Disposition:** \`log-tension\`
`;
        fs.writeFileSync(path.join(dir, `living/reality-signals/RS-${n}-friction.md`), sig);
      }
    },
  },
  {
    name: 'archived sibling repository missing operational-status: archival',
    gate: 'ecosystem-parity.mjs',
    expectedTag: '[PARITY-ARCHIVAL-STATUS]',
    mutate(dir) {
      const fakeSiblings = path.join(dir, '_fake_siblings');
      const fakeDev = path.join(fakeSiblings, 'syntrophic-development');
      fs.mkdirSync(fakeDev, { recursive: true });
      fs.writeFileSync(
        path.join(fakeDev, 'README.md'),
        '# syntrophic-development\n\n<!--\nprovenance:\n  operational-status: exercised-method\n-->\n\nSee syntrophic-ai/syntrophic.\n'
      );
      this.extraArgs = ['--siblings-dir', fakeSiblings];
    },
  },
  {
    name: 'Core Concept ID count exceeding 28-gene Compression-by-Subsumption cap',
    gate: 'registry-gate.mjs',
    expectedTag: '[REGISTRY-CORE-CAP]',
    mutate(dir) {
      fs.appendFileSync(path.join(dir, 'VOCABULARY.md'), '\n- **`SYN-029` — Extra Gene:** Overflow.\n');
    },
  },
  {
    name: 'undefined scoped Ring-2 ID DOM-INT-999',
    gate: 'registry-gate.mjs',
    expectedTag: '[REGISTRY-SCOPED-REF]',
    mutate(dir) {
      fs.appendFileSync(path.join(dir, 'domains/intelligence/README.md'), '\nSee `DOM-INT-999`.\n');
    },
  },
  {
    name: 'Ring-2 domain spec missing falsified-if predicate',
    gate: 'metadata-gate.mjs',
    expectedTag: '[METADATA-FALSIFIER]',
    mutate(dir) {
      const p = path.join(dir, 'domains/intelligence/01-viability-kernels-and-hormetic-probing.md');
      fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace(/\s*falsified-if:.*\n/, '\n'));
    },
  },
  {
    name: 'Ring-3 Spore missing remediation-bond in envelope',
    gate: 'metadata-gate.mjs',
    expectedTag: '[METADATA-SPORE-ENVELOPE]',
    mutate(dir) {
      const p = path.join(dir, 'living/experiments/EXP-DEV-001-seed-calculator-parcel-kit.md');
      fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace(/\s*remediation-bond:.*\n/, '\n'));
    },
  },
  {
    name: 'answered non-refinement signal missing CRISPR counterexample Case ID',
    gate: 'living-gate.mjs',
    expectedTag: '[LIVING-MISSING-ANTIBODY]',
    mutate(dir) {
      const sig = `<!--
provenance:
  source: mutation test fixture
  claim-status: established
  operational-status: specified
  pace-layer: 4-living-signal
  last-reviewed: 2026-12-29
-->

# RS-920 — Answered Broken Seam Without Antibody

- **Date:** 2026-12-29
- **Origin Repo / Field Site:** \`test-fixture\`
- **Target Concept IDs / Seams:** \`SYN-023\`
- **Collision Type:** \`broken-seam\`
- **Recommended Disposition:** \`amend-profile\` (answered by [ADR-0003](../decisions/0003-three-ring-antifragile-evolutionary-ontology.md))
`;
      fs.writeFileSync(path.join(dir, 'living/reality-signals/RS-920-no-antibody.md'), sig);
    },
  },
  {
    name: 'expired Ring-3 Spore past expires-on-domain-clock',
    gate: 'living-gate.mjs',
    expectedTag: '[LIVING-SPORE-EXPIRED]',
    mutate(dir) {
      const p = path.join(dir, 'living/experiments/EXP-DEV-001-seed-calculator-parcel-kit.md');
      fs.writeFileSync(
        p,
        fs.readFileSync(p, 'utf8').replace(/expires-on-domain-clock:\s*\d{4}-\d{2}-\d{2}/, 'expires-on-domain-clock: 2026-01-01')
      );
    },
  },
  {
    name: 'unverified active research trial claim in active domain prose',
    gate: 'prose-gate.mjs',
    expectedTag: '[PROSE-OVERCLAIM]',
    mutate(dir) {
      const p = path.join(dir, 'domains/intelligence/README.md');
      fs.appendFileSync(p, '\nOur engine operates an active research trial today.\n');
    },
  },
  {
    name: 'retired Syntrophic AI / AI terminology in active core prose',
    gate: 'prose-gate.mjs',
    expectedTag: '[PROSE-TERMINOLOGY]',
    mutate(dir) {
      const p = path.join(dir, '01-NUCLEUS.md');
      fs.appendFileSync(p, '\nSyntrophic AI uses AI models today.\n');
    },
  },
  {
    name: 'expression grammar spec missing falsified-if predicate',
    gate: 'metadata-gate.mjs',
    expectedTag: '[METADATA-FALSIFIER]',
    mutate(dir) {
      const p = path.join(dir, 'expression/01-epigenetic-expression-and-regulatory-grammar.md');
      fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace(/\s*falsified-if:.*\n/, '\n'));
    },
  },
  {
    name: 'dangling undefined trait ID TRT-GOV-999',
    gate: 'registry-gate.mjs',
    expectedTag: '[REGISTRY-SCOPED-REF]',
    mutate(dir) {
      fs.appendFileSync(path.join(dir, 'expression/README.md'), '\nSee `TRT-GOV-999`.\n');
    },
  },
  {
    name: 'circular or missing promoter in expression/TRAITS.yaml',
    gate: 'expression-gate.mjs',
    expectedTag: '[EXPRESSION-PROMOTER-INVALID]',
    mutate(dir) {
      const p = path.join(dir, 'expression/TRAITS.yaml');
      const raw = fs.readFileSync(p, 'utf8');
      const lines = raw.split(/\r?\n/);
      const hdr = lines.filter((l) => l.trimStart().startsWith('#')).join('\n');
      const body = JSON.parse(lines.filter((l) => !l.trimStart().startsWith('#')).join('\n'));
      body.traits[0].promoters = [{ any_of: [body.traits[0].id], reason: 'self cycle' }];
      fs.writeFileSync(p, hdr + '\n' + JSON.stringify(body, null, 2) + '\n');
    },
  },
  {
    name: 'trait missing silencing_protocol unwind in expression/TRAITS.yaml',
    gate: 'expression-gate.mjs',
    expectedTag: '[EXPRESSION-SILENCING-MISSING]',
    mutate(dir) {
      const p = path.join(dir, 'expression/TRAITS.yaml');
      const raw = fs.readFileSync(p, 'utf8');
      const lines = raw.split(/\r?\n/);
      const hdr = lines.filter((l) => l.trimStart().startsWith('#')).join('\n');
      const body = JSON.parse(lines.filter((l) => !l.trimStart().startsWith('#')).join('\n'));
      delete body.traits[0].silencing_protocol;
      fs.writeFileSync(p, hdr + '\n' + JSON.stringify(body, null, 2) + '\n');
    },
  },
  {
    name: 'candidate trait spore missing falsified_if in expression/proposals/',
    gate: 'expression-gate.mjs',
    expectedTag: '[EXPRESSION-CANDIDATE-INVALID]',
    mutate(dir) {
      const p = path.join(dir, 'expression/proposals/TRT-CAND-001-mycelial-biopackaging-loop.yaml');
      const raw = fs.readFileSync(p, 'utf8');
      const lines = raw.split(/\r?\n/);
      const hdr = lines.filter((l) => l.trimStart().startsWith('#')).join('\n');
      const body = JSON.parse(lines.filter((l) => !l.trimStart().startsWith('#')).join('\n'));
      delete body.falsified_if;
      fs.writeFileSync(p, hdr + '\n' + JSON.stringify(body, null, 2) + '\n');
    },
  },
];

let failures = 0;

// First assert clean baseline passes all 5 gates
for (const gate of [
  'metadata-gate.mjs',
  'prose-gate.mjs',
  'registry-gate.mjs',
  'expression-gate.mjs',
  'living-gate.mjs',
  'ecosystem-parity.mjs',
]) {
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
    const res = runGate(m.gate, tmpDir, m.extraArgs || []);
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
