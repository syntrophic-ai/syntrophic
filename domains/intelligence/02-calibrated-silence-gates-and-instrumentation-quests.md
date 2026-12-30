<!--
provenance:
  source: RS-002 coupling benchmark & statistical calibration analysis (living/decisions/0003)
  claim-status: proposal
  operational-status: specified
  pace-layer: 3-ecosystem
  last-reviewed: 2026-12-29
  falsified-if: calibrated Plane A lower-bound intervals produce >15% empirical miscoverage or Instrumentation Quests fail to unblock >=50% of stalled Day-1 small-N sites or enterprises compared against silent abstention across >=10 pilot teams
-->

# 02 — Calibrated Silence Gates & Minimum Instrumentation Quests

## 1. Separating Plane A Calibration from Plane B Fluency

A raw language model emitting `"confidence: 0.85"` produces fluent tokens, not empirical coverage probability ($P(\theta \in [L, U]) \ge 1 - \alpha$).

- **`DOM-INT-003` — Source-Independent Calibrated Silence Gate & Two-State Triage:** Every candidate coupling or viability claim $c$ under mechanism $M$ evaluates on three strict conditions:
  1. **Independent Primary Origins (Anti-Echo Rule, `04-REALITY-LAW.md` §2.3):** Counting `|evidence_refs(c)|` counts **distinct primary origin lineages**, never multiple internal docs echoing one hypothesis:
     $$\text{independent\_origins}(c) \ge M.\text{minEvidenceRefs}$$
  2. **Plane A Calibrated Lower Bound:** `confidence_low` MUST originate from a declared empirical, conformal, Bayesian, or deterministic-bounds estimator (Plane A) — never uncalibrated LLM self-scoring (`UNCALIBRATED_SELF_SCORE_FORBIDDEN`).
  3. **Two-State Non-Emission Triage (Solving the Day-1 Catch-22):**
     - If any $k \in M.\text{requiredCapitals}$ is `"not_estimated"`, emit **`status: "instrumentation_quest"`** listing the **minimum viable field measurement, sensor, or local witness protocol** needed to assess $k$ (turning missing data into actionable triage instead of muting Day-1 pioneers).
     - If all required capitals are assessed yet independent origin count or calibrated `confidence_low` falls short, emit **`status: "silenced"`** with full `considered` audit metadata.
     - If any assessed capital has `living_floor_breached: true`, emit **`status: "rejected"`** (`LIVING_FLOOR_BREACH`).

## 2. Formal Pass / Fail Counterexample Table

| Case ID | Input Condition | Expected Outcome | Named Invariant |
|---|---|---|---|
| `INT-SG-01` | 3 independent primary origins, calibrated Plane A interval `[0.82, 0.91]` (`minConfidenceLow = 0.80`), all required capitals assessed & unbreached | `emitted` | `CALIBRATED_GATE_CLEARED` |
| `INT-SG-02` | 4 evidence references that all trace back to 1 unverified internal note (`independent_origins = 1 < 3`) | `silenced` | `ANTI_ECHO_SINGLE_ORIGIN` |
| `INT-SG-03` | LLM self-reports `[0.85, 0.92]` in prose with `estimator_kind: "llm_self_report"` (no Plane A calibration) | `silenced` | `UNCALIBRATED_LLM_CONFIDENCE` |
| `INT-SG-04` | `ecological` recharge marked `"not_estimated"` on a Day-1 small-N site or enterprise | `instrumentation_quest` | `MISSING_CAPITAL_TRIAGE` |
| `INT-SG-05` | Assessed `social` floor breached despite 5 independent primary origins and calibrated `[0.90, 0.96]` | `rejected` | `LIVING_FLOOR_BREACH` |

> **Open R&D Frontier (`SYN-008`):** Day-1 small-$N$ sites and enterprises rarely have exchangeable historical samples for conformal calibration. Active R&D tests how conservative prior bounds, structured field checklists, and `instrumentation_quest` triage unblock pioneers without false confidence or nagging paperwork.
