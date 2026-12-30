<!--
provenance:
  source: 2026-12-29 Pilot Launch 1 topology consolidation & Seam 5 amendment (04-REALITY-LAW.md §4.1)
  claim-status: proposal
  operational-status: specified
  pace-layer: 3-ecosystem
  last-reviewed: 2026-12-29
-->

# 0002 — Unified Monograph Topology, Formal Ontological Primitives & Pilot Launch 1 Alignment

**Status:** Ratified (Founder, 2026-12-29)

## Context

Following the founding reconciliation in [`0001-founding-reconciliation.md`](0001-founding-reconciliation.md) and a two-round adversarial cross-repository audit across all seven repositories in the Syntrophic estate, four structural flaws emerged ahead of Pilot Launch 1:

1. **Premature repo fragmentation caused cross-repo drift.** Scattering ~35 pages of prose across five public repositories (`syntrophic`, `mycelium`, `syntrophic-development`, `syntrophic-legal`, `syntrophic-finance`) produced immediate split-brain contradictions: drifted founding press releases, mismatched licenses (`MIT` advertised vs. `Apache-2.0` on disk), incompatible operational-status taxonomies, mixed British and American spellings mid-document, and missing `RS-004` references.
2. **Toy `.mjs` packages violated `mycelium`'s own ADR-0005 precedent.** While `mycelium` already ratified a foundation-only `main` (*"park the mechanism, keep the language"*), the three December domain repos shipped 1,764 lines of in-memory `.mjs` object validators labeled `exercised-method` — including `ed25519-mock` string concatenation that verified zero cryptographic signatures and boolean-flag checks cosplaying statutory law.
3. **Internal offline benchmarks were overclaimed as external reality.** `RS-001` through `RS-003` carried `claim-status: established` and `operational-status: exercised-method` despite originating from internal synthetic/corpus/contract-schema fixtures, violating `04-REALITY-LAW.md`'s Anti-Echo Rule. Older specs also kept economic $\Delta G > 0$ metaphors, `0%` zero-interest dogma attributed inaccurately to Mondragón and WIR, universal `"Iron Collateral Firewall"` prohibitions without financing trade-offs, and a `2.35 m` street pinch narrower than standard `2.5–3.0 m` emergency vehicles.
4. **Duplicated literary manuscript.** `Syntrophic-Futures` maintained a separate 20-unit Markdown book parallel to the active 22-chapter **Syntrophic Digital Mediabook** inside `Syntrophic-AI`.

## Decisions Ratified

1. **Topology 1 — Single Canonical Public Monograph (`syntrophic-ai/syntrophic`):** Consolidate all open domain ontological primitives, formal mathematical/conservation equations, pass/fail counterexample tables, and model legal charter templates into [`domains/`](../../domains/README.md) (`development`, `legal`, `finance`, `mycelium`), all published under **CC BY-SA 4.0** at `operational-status: specified`. Dedicated production runtime infrastructure is built out separately from these primitives and will graduate into standalone software-licensed repositories only when real operational systems ship.
2. **Park, Don't Delete (Standalone Repos → `archival`):** Following `mycelium` ADR-0005, freeze the v0.1 `.mjs` code and tests in `syntrophic-development`, `syntrophic-legal`, and `syntrophic-finance` onto `realisation-v0-parked` branches and mark those repos, `mycelium`, and `Syntrophic-Futures` as `operational-status: archival` (private archival on GitHub). `Syntrophic-Futures` is superseded publicly by the 22-chapter **Syntrophic Digital Mediabook** on `Syntrophic-AI`.
3. **Seam 5 Amendment (`03-INTERSECTIONS.md` §2.5):** Replace the requirement for public runnable JavaScript reducers inside open prose repositories with **Formal Ontological Primitives, Falsifiable Invariants & Upward Reality Signals**: formal conservation equations, state-transition axioms, statutory invariants, static pass/fail counterexample tables, automated prose/parity gates (`checks/*.mjs`), and upward `RS-NNN` Reality Signals. What changes back? Seam 5 resumes runtime-conformance requirements once production implementations enter dedicated software repositories.
4. **Epistemic Reclassification & Anti-Echo Compliance:**
   - Reclassify [`RS-001`](../reality-signals/RS-001-fiduciary-dual-clock-and-detached-proof.md), [`RS-002`](../reality-signals/RS-002-connector-grounding-and-silence-gate.md), and [`RS-003`](../reality-signals/RS-003-coastal-hospitality-zero-custody-and-biosphere-locks.md) from `established` / `exercised-method` to `proposal` / `specified`, transparently disclosing them as offline internal synthetic, corpus, and contract-schema benchmarks with zero live custodial funds or live operator settlements.
   - Integrate [`RS-004`](../reality-signals/RS-004-human-development-and-convivial-pedagogy.md) across the whitepaper, press release, disturbance audit, and `Syntrophic-AI`.
   - Scrub private internal repository slugs (`OCEANVX/*`, `vision-workspace`) from active public registries, Reality Signals, and specs.
5. **Conceptual & Technical Corrections:**
   - Confine Gibbs free-energy notation ($\Delta G^{\circ\prime} > 0 \to \Delta G < 0$) strictly to microbial anaerobic chemistry; remove economic $\Delta G > 0$ claims.
   - Replace `0%` `"zero-interest"` dogma with **cost-covering federated mutual credit and cooperative credit** (principal plus transparent clearing, operating, and risk-reserve costs).
   - Replace universal `"Iron Collateral Firewall"` claims with **jurisdiction-adapted Stewardship Root risk isolation** paired with explicit collateral/borrowing trade-offs.
   - Reframe `VIS-001`..`VIS-003` street-reclamation plates as exploratory spatial cross-sections (never `"architectural proof"` or `"zero tunnel-scale capital cost"`), specify a **`>= 3.5 m` mountable emergency-vehicle clearway**, and disclose subterranean cistern excavation and sediment-maintenance trade-offs.
   - Align `SYN-016` (*Cultural Respect & Protection Before Reconciliation*) and `SYN-018` (*Belonging Survives Usefulness & Lifecycle Functional Roles*).
   - Standardize all active prose on **American English**.

## Consequences

- `01-NUCLEUS.md`..`05-AI-CONSTITUTION.md` remain strictly under the `7,500`-word Core Load budget; `domains/` sits at `pace-layer: 3-ecosystem` outside the Core Load ceiling.
- `profiles/{development,legal,finance,protocol}.md` become thin pointer briefs referencing `domains/*` so zero domain paragraphs are duplicated.
- `checks/prose-gate.mjs` and `checks/ecosystem-parity.mjs` gain automated American-English, retired-dogma, consolidated-domain, archival-sibling, and `Syntrophic-AI` parity guards.
- `0001-founding-reconciliation.md` remains untouched as a historical record; this ADR records the supersession openly.
