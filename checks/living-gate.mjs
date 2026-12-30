#!/usr/bin/env node
/**
 * living-gate.mjs — Mechanical Enforcement of the Living Feedback Loop (04-REALITY-LAW.md §§3-4)
 *
 * Enforces:
 * 1. Six-Month Scheduled Disturbance Audit cadence & overdue check ([LIVING-ECO-SCHEDULE], [LIVING-AUDIT-FILE], [LIVING-AUDIT-OVERDUE])
 * 2. Algedonic Reality-Signal metadata completeness ([LIVING-SIGNAL-SCHEMA])
 * 3. 1-Signal Acute Falsification / Harm Constitutional Escalation ([LIVING-ACUTE-UNANSWERED])
 * 4. 3-Signal Persistent Friction Constitutional Escalation ([LIVING-3SIGNAL-ESCALATION])
 */
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
let root = process.cwd();
let asOfStr = process.env.SYNTROPHIC_AS_OF_DATE || new Date().toISOString().slice(0, 10);

for (let i = 0; i < args.length; i++) {
  if (args[i] === '--as-of' && args[i + 1]) {
    asOfStr = args[i + 1];
    i++;
  } else if (!args[i].startsWith('--')) {
    root = path.resolve(args[i]);
  }
}

function parseIsoDate(s) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
  const ms = Date.parse(`${s}T00:00:00Z`);
  return Number.isNaN(ms) ? null : ms;
}

const errors = [];
const asOfMs = parseIsoDate(asOfStr);
if (asOfMs === null) {
  console.error(`[LIVING-DATE] Invalid --as-of date: ${asOfStr}`);
  process.exit(1);
}

// 1. Verify Disturbance Audit schedule in ECOSYSTEM.yaml & living/audits/
const ecoPath = path.join(root, 'ECOSYSTEM.yaml');
let cadenceDays = 183;
let nextAuditStr = null;
let ecoReviewedStr = null;

if (!fs.existsSync(ecoPath)) {
  errors.push('[LIVING-ECO-SCHEDULE] ECOSYSTEM.yaml is missing');
} else {
  const eco = fs.readFileSync(ecoPath, 'utf8');
  const revM = eco.match(/^last_reviewed:\s*"(\d{4}-\d{2}-\d{2})"/m);
  const nextM = eco.match(/^next_disturbance_audit:\s*"(\d{4}-\d{2}-\d{2})"/m);
  const cadM = eco.match(/^disturbance_audit_cadence_days:\s*(\d+)/m);

  if (!revM || !nextM || !cadM) {
    errors.push(
      '[LIVING-ECO-SCHEDULE] ECOSYSTEM.yaml must declare last_reviewed, next_disturbance_audit, and disturbance_audit_cadence_days'
    );
  } else {
    ecoReviewedStr = revM[1];
    nextAuditStr = nextM[1];
    cadenceDays = Number(cadM[1]);

    const revMs = parseIsoDate(ecoReviewedStr);
    const nextMs = parseIsoDate(nextAuditStr);
    const maxGapMs = cadenceDays * 86400000;

    if (nextMs - revMs > maxGapMs) {
      errors.push(
        `[LIVING-ECO-SCHEDULE] next_disturbance_audit (${nextAuditStr}) exceeds ${cadenceDays}-day cadence from last_reviewed (${ecoReviewedStr})`
      );
    }
    if (asOfMs > nextMs || asOfMs - revMs > maxGapMs) {
      errors.push(
        `[LIVING-AUDIT-OVERDUE] Scheduled Disturbance Audit (${nextAuditStr}) is overdue as of ${asOfStr}; execute audit in living/audits/ and refresh review dates`
      );
    }
  }
}

const auditsDir = path.join(root, 'living', 'audits');
if (!fs.existsSync(auditsDir)) {
  errors.push('[LIVING-AUDIT-FILE] living/audits/ directory is missing');
} else if (nextAuditStr) {
  const auditFiles = fs.readdirSync(auditsDir).filter((f) => f.endsWith('.md'));
  const matching = auditFiles.some((f) => {
    const content = fs.readFileSync(path.join(auditsDir, f), 'utf8');
    return f.includes(nextAuditStr) || content.includes(nextAuditStr);
  });
  if (!matching) {
    errors.push(
      `[LIVING-AUDIT-FILE] No Disturbance Audit dossier in living/audits/ matches next_disturbance_audit (${nextAuditStr})`
    );
  }
}

// 2. Collect all Ring-2 counterexample Case IDs in domains/**/*.md for CRISPR Antibody Ratchet
const definedCaseIds = new Set();
const domainsRoot = path.join(root, 'domains');
function walkDomains(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkDomains(full);
    else if (entry.isFile() && entry.name.endsWith('.md')) {
      const txt = fs.readFileSync(full, 'utf8');
      const matches = txt.match(/\b(?:DEV|LEG|FIN|MYC|INT|SOC)-[A-Z]+-\d{2}\b/g) || [];
      for (const cid of matches) definedCaseIds.add(cid);
    }
  }
}
walkDomains(domainsRoot);

// 3. Parse Algedonic Reality Signals & enforce 1-Signal Acute, CRISPR Antibody & 3-Signal Escalation Rules
const signalsDir = path.join(root, 'living', 'reality-signals');
const ALLOWED_COLLISIONS = new Set([
  'falsified-claim',
  'broken-seam',
  'unexpected-harm',
  'legal-constraint',
  'market-viability',
  'validated-refinement',
]);
const ACUTE_COLLISIONS = new Set(['falsified-claim', 'unexpected-harm']);

let signalCount = 0;
const unansweredFrictionByConcept = new Map();

if (fs.existsSync(signalsDir)) {
  const sigFiles = fs
    .readdirSync(signalsDir)
    .filter((f) => /^RS-\d{3}-.*\.md$/.test(f))
    .sort();

  for (const fname of sigFiles) {
    signalCount++;
    const full = path.join(signalsDir, fname);
    const rel = `living/reality-signals/${fname}`;
    const text = fs.readFileSync(full, 'utf8');

    const getBullet = (label) => {
      const re = new RegExp(`^-\\s+\\*\\*${label}:\\*\\*\\s*(.+)$`, 'm');
      const m = text.match(re);
      return m ? m[1].trim() : null;
    };

    const dateLine = getBullet('Date');
    const originLine = getBullet('Origin Repo / Field Site');
    const targetsLine = getBullet('Target Concept IDs / Seams');
    const collisionLine = getBullet('Collision Type');
    const dispLine = getBullet('Recommended Disposition');

    if (!dateLine || !originLine || !targetsLine || !collisionLine || !dispLine) {
      errors.push(
        `[LIVING-SIGNAL-SCHEMA] ${rel}: missing one or more required metadata bullets (Date, Origin Repo / Field Site, Target Concept IDs / Seams, Collision Type, Recommended Disposition)`
      );
      continue;
    }

    const collisionToken = (collisionLine.match(/`([^`]+)`/) || [null, collisionLine])[1].trim();
    if (!ALLOWED_COLLISIONS.has(collisionToken)) {
      errors.push(`[LIVING-SIGNAL-SCHEMA] ${rel}: unrecognized Collision Type '${collisionToken}'`);
      continue;
    }

    // Check whether signal cites an existing constitutional decision ADR or correction ledger entry
    const linkMatches = [...text.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)].map((m) => m[1].split('#')[0]);
    const hasAnsweringDecisionOrCorrection = linkMatches.some((target) => {
      if (target.startsWith('http://') || target.startsWith('https://') || !target) return false;
      const resolved = path.resolve(path.dirname(full), target);
      const relResolved = path.relative(root, resolved).replace(/\\/g, '/');
      return (
        fs.existsSync(resolved) &&
        (relResolved.startsWith('living/decisions/') || relResolved.startsWith('living/corrections/'))
      );
    });

    // 1-Signal Acute Rule (04-REALITY-LAW.md §3.2)
    if (ACUTE_COLLISIONS.has(collisionToken) && !hasAnsweringDecisionOrCorrection) {
      errors.push(
        `[LIVING-ACUTE-UNANSWERED] ${rel}: acute Collision Type '${collisionToken}' requires an immediate answering ADR in living/decisions/ or overturned record in living/corrections/`
      );
    }

    // CRISPR Counterexample Antibody Ratchet (04-REALITY-LAW.md §3.2)
    if (collisionToken !== 'validated-refinement' && hasAnsweringDecisionOrCorrection) {
      const citedCases = text.match(/\b(?:DEV|LEG|FIN|MYC|INT|SOC)-[A-Z]+-\d{2}\b/g) || [];
      const hasValidAntibody = citedCases.some((cid) => definedCaseIds.has(cid));
      if (!hasValidAntibody) {
        errors.push(
          `[LIVING-MISSING-ANTIBODY] ${rel}: answered non-refinement signal must cite a valid counterexample Case ID in domains/ (CRISPR Antibody Ratchet)`
        );
      }
    }

    // 3-Signal Persistent Friction Escalation Rule (04-REALITY-LAW.md §3.2)
    if (collisionToken !== 'validated-refinement' && !hasAnsweringDecisionOrCorrection) {
      const targetIds = [...new Set(targetsLine.match(/\bSYN-\d{3}\b/g) || [])];
      for (const id of targetIds) {
        if (!unansweredFrictionByConcept.has(id)) unansweredFrictionByConcept.set(id, []);
        unansweredFrictionByConcept.get(id).push(fname);
      }
    }
  }
}

for (const [conceptId, files] of unansweredFrictionByConcept.entries()) {
  if (files.length >= 3) {
    errors.push(
      `[LIVING-3SIGNAL-ESCALATION] ${conceptId} has ${files.length} unanswered friction signals (${files.join(', ')}); 04-REALITY-LAW.md §3.2 mandates a Constitutional Review ADR in living/decisions/`
    );
  }
}

// 4. Two-Audit (366-Day) Via Negativa Spore Senescence (living/experiments/EXP-*.md)
const expDir = path.join(root, 'living', 'experiments');
if (fs.existsSync(expDir)) {
  const expFiles = fs.readdirSync(expDir).filter((f) => /^EXP-.*\.md$/.test(f)).sort();
  for (const ef of expFiles) {
    const txt = fs.readFileSync(path.join(expDir, ef), 'utf8');
    const prov = txt.match(/^<!--\s*\nprovenance:\s*\n([\s\S]*?)-->/);
    if (!prov) continue;
    const block = prov[1];
    const getF = (k) => {
      const m = block.match(new RegExp(`^\\s*${k}:\\s*(.+)$`, 'm'));
      return m ? m[1].trim() : null;
    };
    const op = getF('operational-status');
    if (op === 'archival') continue;
    const expStr = getF('expires-on-domain-clock');
    const revStr = getF('last-reviewed');
    const expMs = expStr ? parseIsoDate(expStr) : null;
    const revMs = revStr ? parseIsoDate(revStr) : null;
    const maxStaleMs = 2 * cadenceDays * 86400000;
    if ((expMs !== null && asOfMs > expMs) || (revMs !== null && asOfMs - revMs > maxStaleMs)) {
      errors.push(
        `[LIVING-SPORE-EXPIRED] living/experiments/${ef}: Ring-3 Spore expired (${expStr}) or untouched past 2 Disturbance Audits (${2 * cadenceDays}d) as of ${asOfStr}; renew on evidence or compost to archival`
      );
    }
  }
}

if (errors.length > 0) {
  for (const err of errors) console.error(err);
  process.exit(1);
}

console.log(
  `living-gate PASS: ${signalCount} Reality Signals verified, escalation thresholds clear, and Disturbance Audit (${nextAuditStr}) active as of ${asOfStr}.`
);
