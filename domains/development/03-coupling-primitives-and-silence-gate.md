<!--
provenance:
  source: consolidated from syntrophic-development specs/03, RS-002 & cadence-buffer audit (living/decisions/0002, 0003)
  claim-status: proposal
  operational-status: specified
  pace-layer: 3-ecosystem
  last-reviewed: 2026-12-29
  falsified-if: seasonal cadence checks fail to reject unbuffered peak-mismatch waste-to-resource matches, or Instrumentation Quests generate higher false-positive couplings than pure silencing across >=2 pilot trials
-->

# 03 — Declarative Coupling Primitives, Seasonal Buffers & Two-State Silence Gate

## 1. Mechanisms as Declarative Data (`Seam 5`)

Coordination mechanisms are domain-neutral declarative records defining `id`, `version`, `touchesConcepts[]` (`SYN-*`), `requiredCapitals[]`, `nodeTypes[]`, `relationTypes[]`, `cadenceWindow`, and `silenceGate { minIndependentOrigins, minConfidenceLow }`.

| Mechanism ID | `requiredCapitals` | `silenceGate` Threshold | Purpose |
|---|---|---|---|
| `waste-to-resource-coupling` | `ecological`, `infrastructural` | `minIndependentOrigins >= 2`, `minConfidenceLow >= 0.70` | Match upstream residuals to downstream partners via `SYN-022` + seasonal buffer feasibility |
| `successional-stage-readiness` | `ecological`, `infrastructural`, `financial` | `minIndependentOrigins >= 2`, `minConfidenceLow >= 0.75` | Gate Stage A → B → C transitions on dry-year recharge and paid maintenance budgets |
| `pre-arrival-carrying-capacity` | `ecological`, `social` | `minIndependentOrigins >= 3`, `minConfidenceLow >= 0.80` | Pre-arrival marine/watershed permit, shift-cap, daylight cutoff, and curfew locks (`RS-003`) |

## 2. The Agent Rule (`Seam 1`) & Cadence-Buffer Feasibility (`SYN-026`)

- **`DOM-DEV-004` — Seasonal / Cadence Buffer Check:** Two partners whose residual supply peak and downstream demand peak occur on mismatched `domain_clock` seasons (e.g., autumn harvest prunings vs. spring mulch demand, episodic rain vs. dry-season irrigation) form a valid physical coupling **only** when `buffer_capacity >= cadence_gap_demand` (accounting for conversion and storage losses).
- Every participant declares `actor_kind` (`human_individual | constituted_organization | software_ai_participant | stewarded_ecological_entity`); machine intelligence-proposed couplings always carry `requires_human_ratification: true`.

## 3. Two-State Calibrated Silence Gate (`DOM-INT-003`, `RS-002`)

Aligned with [`../intelligence/02-calibrated-silence-gates-and-instrumentation-quests.md`](../intelligence/02-calibrated-silence-gates-and-instrumentation-quests.md):
- Any `k in requiredCapitals` marked `"not_estimated"` emits **`status: "instrumentation_quest"`** naming the minimum viable sensor or witness protocol to gather $k$ (never dead-end silence that rewards fabricated self-reports on Day 1!).
- Otherwise, `emit(c, M)` requires `independent_origins(c) >= M.minIndependentOrigins`, Plane A calibrated `c.confidence_low >= M.minConfidenceLow`, and zero breached living floors — failing evidence/confidence yields typed **`status: "silenced"`**; any breached floor yields **`rejected`** (`LIVING_FLOOR_BREACH`).

## 4. Formal Pass / Fail Counterexample Table

| Case ID | Input Condition | Expected Outcome | Named Invariant |
|---|---|---|---|
| `DEV-SG-01` | `pre-arrival-carrying-capacity`: 3 independent primary origins, calibrated `[0.84, 0.92]`, assessed & unbreached | `emitted` (`requires_human_ratification` if Machine Intelligence) | Silence Gate cleared |
| `DEV-SG-02` | Only 2 independent primary origins when `minIndependentOrigins = 3` | `silenced` | `INSUFFICIENT_EVIDENCE` |
| `DEV-SG-03` | Interval `[0.65, 0.95]` when `minConfidenceLow = 0.80` | `silenced` | `LOW_CONFIDENCE_BOUND` |
| `DEV-SG-04` | `ecological` marked `"not_estimated"` on a Day-1 parcel when in `requiredCapitals` | `instrumentation_quest` | `MISSING_CAPITAL_TRIAGE` |
| `DEV-SG-05` | `social.living_floor_breached = true` despite 5 origins and `[0.91, 0.96]` | `rejected` | `LIVING_FLOOR_BREACH` |
| `DEV-SG-06` | Sole authorizing actor is `software_ai_participant` | `proposal_only` | `SEAM1_AGENT_RULE` |
| `DEV-SG-07` | Autumn residual matched to spring demand with `buffer_capacity = 0` (`cadence_gap_demand > 0`) | `invalid` | `UNBUFFERABLE_CADENCE_MISMATCH` |
