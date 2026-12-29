<!--
provenance:
  source: consolidated from syntrophic-development specs/03 & mechanisms schemas (living/decisions/0002)
  claim-status: proposal
  operational-status: specified
  pace-layer: 3-ecosystem
  last-reviewed: 2026-12-29
-->

# 03 — Declarative Coupling Primitives & The Silence Gate

## 1. Mechanisms as Declarative Data (`Seam 5`)

Earlier archived iterations coupled coordination rules to a third-party agent-office fork ([`../../living/declined/0001-retired-patterns.md`](../../living/declined/0001-retired-patterns.md)). In this specification, coordination mechanisms are **domain-neutral declarative records** defining `id`, `version`, `touchesConcepts[]` (`SYN-*`), `requiredCapitals[]`, `nodeTypes[]`, `relationTypes[]`, and `silenceGate { minEvidenceRefs, minConfidenceLow }`.

Three canonical mechanism families illustrate the pattern:

| Mechanism ID | `requiredCapitals` | `silenceGate` Threshold | Purpose |
|---|---|---|---|
| `waste-to-resource-coupling` | `ecological`, `infrastructural` | `minEvidenceRefs >= 2`, `minConfidenceLow >= 0.70` | Match upstream residuals to downstream partners via `SYN-022` Impossible-Alone Test |
| `successional-stage-readiness` | `ecological`, `infrastructural`, `financial` | `minEvidenceRefs >= 2`, `minConfidenceLow >= 0.75` | Gate Stage A $\to$ B $\to$ C transitions on dry-year recharge and paid maintenance budgets |
| `pre-arrival-carrying-capacity` | `ecological`, `social` | `minEvidenceRefs >= 3`, `minConfidenceLow >= 0.80` | Pre-arrival marine/watershed permit, shift-cap, daylight cutoff, and curfew locks (`RS-003`) |

## 2. The Agent Rule (`Seam 1`)

Every participant node declares `actor_kind` from the canonical four-category set (`03-INTERSECTIONS.md` §2):
`human_individual` · `constituted_organization` · `software_ai_participant` · `stewarded_ecological_entity`.

Candidate couplings proposed by `software_ai_participant` carry `requires_human_ratification: true` automatically and can never execute unilaterally as binding obligational acts.

## 3. Formal Silence-Gate Condition (`RS-002`, `05-AI-CONSTITUTION.md` §1.4)

Offline internal coupling benchmarks ([`RS-002`](../../living/reality-signals/RS-002-connector-grounding-and-silence-gate.md)) showed that matching systems flood human stewards with weak suggestions whenever two nodes merely share vocabulary. Every candidate coupling $c$ under mechanism $M$ MUST satisfy:

$$\text{emit}(c, M) \iff |\text{evidence\_refs}(c)| \ge M.\text{minEvidenceRefs} \;\land\; c.\text{confidence\_low} \ge M.\text{minConfidenceLow} \;\land\; \forall k \in M.\text{requiredCapitals}:\; \text{assessed}(k) \land \neg\text{breached}(k)$$

Where:
- Confidence is always stated as an interval `[confidence_low, confidence_high]`, never a false point probability.
- Failing evidence count, lower-bound confidence, or missing a required capital yields typed **`status: "silenced"`** (a successful, honest abstention carrying full `considered` audit metadata).
- Any assessed capital with `living_floor_breached: true` rejects clearance outright (`LIVING_FLOOR_BREACH`).

## 4. Formal Pass / Fail Counterexample Table

| Case ID | Input Condition | Expected Outcome | Named Invariant |
|---|---|---|---|
| `DEV-SG-01` | `pre-arrival-carrying-capacity`: 3 permit/curfew refs, `[0.84, 0.92]`, `ecological` & `social` assessed, zero floor breaches | `emitted` (`requires_human_ratification` if AI-proposed) | Silence Gate cleared |
| `DEV-SG-02` | Only 2 evidence refs when `minEvidenceRefs = 3` | `silenced` | `INSUFFICIENT_EVIDENCE` |
| `DEV-SG-03` | Interval `[0.65, 0.95]` when `minConfidenceLow = 0.80` (high upper bound masks wide uncertainty) | `silenced` | `LOW_CONFIDENCE_BOUND` |
| `DEV-SG-04` | `ecological` marked `"not_estimated"` when in `requiredCapitals` | `silenced` | `MISSING_REQUIRED_CAPITAL` |
| `DEV-SG-05` | `social.living_floor_breached = true` (e.g., curfew violation) despite 5 refs and `[0.91, 0.96]` | `rejected` | `LIVING_FLOOR_BREACH` |
| `DEV-SG-06` | Coupling proposal whose sole authorizing actor is `software_ai_participant` | `proposal_only` (non-binding) | `SEAM1_AGENT_RULE` |
