<!--
provenance:
  source: 05-AI-CONSTITUTION.md §§3-4, RS-002 Void Gate & RS-004 Socratic pedagogy (living/decisions/0003)
  claim-status: proposal
  operational-status: specified
  pace-layer: 3-ecosystem
  last-reviewed: 2026-12-29
  falsified-if: blinded cohort trials show Socratic AI workflows produce <= comprehension or worse decision accuracy than passive answer-dispensing baselines, or privacy routing leaks private deliberation records without explicit consent
-->

# 03 — Three-Tier Open Scientific Memory, Void Gates & Convivial Socratic Mastery

## 1. Sovereign Memory Decoupled from Replaceable Models

- **`DOM-INT-004` — Three-Tier Open Scientific Memory, Fail-Safe `private` Routing & 3-Way Void Gate:**
  1. **Three Consented Memory Tiers:** Every record sits inside one explicit tier: *personal sovereign*, *community-stewarded*, or *public scientific commons* (with raw primary records strictly separated from consented circulation excerpts).
  2. **Fail-Safe Privacy Routing:** Every inference request declares `privacy_class` (`public | pseudonymous | private`). Missing, ambiguous, or malformed routing tags **fail safe to `private`** — never forwarding private community deliberations into external model-training corpora.
  3. **3-Way Pre-Cutoff Void Gate (`RS-002`):** Evaluation harnesses MUST separate `declined` (epistemic abstention), `did_not_recall` (pre-cutoff limit), and `post_cutoff_leak` (contaminating recall). Any benchmark triggering `post_cutoff_leak` returns **`status: "void_benchmark"`** rather than a false pass.
  4. **Minority-Dissent Retention:** Compaction, summarization, and retrieval pipelines MUST preserve recorded dissenting minority reasons alongside majority outcomes (`DISSENT_RECORD_DROPPED`).

## 2. Convivial Socratic Anti-Deskilling & Output Hygiene

- **`DOM-INT-005` — Convivial Socratic Anti-Deskilling & Output Hygiene:** Grounded in Ivan Illich (*Tools for Conviviality*, 1973), Douglas Engelbart (1962), and [`RS-004`](../../living/reality-signals/RS-004-human-development-and-convivial-pedagogy.md), every quantitative decision-support output MUST carry:
  1. **Uncertainty Intervals** (never bare point estimates);
  2. **Inspectable Load-Bearing Assumptions** (editable and re-runnable by local stewards);
  3. **Explicit `*not estimated*` Column** naming qualitative cultural, dignity, and ecological-tail factors unpriced by the model; and
  4. **Socratic Trade-Off Prompting:** Presenting at least one assumption to challenge against local ground knowledge rather than nudging blind deference to a finished answer.

## 3. Formal Pass / Fail Counterexample Table

| Case ID | Input Condition | Expected Outcome | Named Invariant |
|---|---|---|---|
| `INT-MEM-01` | Inference request omits `privacy_class` header; router assigns `private` local/non-training path | `valid` | `FAIL_SAFE_PRIVATE_ROUTING` |
| `INT-MEM-02` | Connector promotes a `personal_sovereign` soil log to `public_commons` without recorded contributor consent | `invalid` | `PRIVACY_ESCALATION_WITHOUT_CONSENT` |
| `INT-MEM-03` | Evaluation probe detects model recalling post-cutoff benchmark answers | `void_benchmark` | `POST_CUTOFF_LEAKAGE_DETECTED` |
| `INT-MEM-04` | Quantitative site comparison omits the `*not estimated*` column | `invalid` | `MISSING_NOT_ESTIMATED_COLUMN` |
| `INT-MEM-05` | Memory summary strips recorded minority dissent from a ratified council decision | `invalid` | `DISSENT_RECORD_DROPPED` |

> **Open R&D Frontier (`SYN-008`):** Two live questions remain open in R&D: *(1)* privacy-preserving cross-boundary excerpt matching without introducing a central broker, and *(2)* whether Socratic trade-off prompting measurably builds 12-month human mastery rather than fatiguing busy practitioners.
