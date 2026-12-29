<!--
provenance:
  source: core-vs-profile synthesis & Seam 5 amendment (living/decisions/0001, 0002)
  claim-status: proposal
  operational-status: specified
  pace-layer: 2-constitutional
  last-reviewed: 2026-12-29
-->

# 03 — Cross-System Intersections

Syntrophic is designed as a **lean constitutional monograph with modular domain specifications** (`domains/development`, `domains/legal`, `domains/finance`, `domains/mycelium`) that can graduate into independent production repositories once dedicated runtime infrastructure earns its own codebase.

If the constitutional core dictated wire schemas, programming languages, or one global legal wrapper, it would freeze evolution under **substrate gravity**. If domains shared nothing at all, they would splinter into incompatible silos. Syntrophic resolves this through **Core vs. Domain Separation** and **Five Minimal Intersection Seams**.

---

## 1. Core vs. Domain Modules & The One-Commitment Rule

1. **Core (`01`–`05` + `VOCABULARY.md`):** Defines *only* the shared compass (`01`), conceptual grammar (`02`), five boundary seams (`03`), reality-alignment law (`04`), biomimetic AI orientation (`05`), and stable Concept IDs (`VOCABULARY.md`). Strictly capped under `7,500` words with zero runtime dependencies, zero vendor lock-in, and zero premature wire schemas.
2. **Domain Specifications (`domains/*` & Future Runtime Repos):** Open ontological primitives, mathematical conservation invariants, pass/fail counterexample tables, and model legal templates live under [`domains/`](domains/README.md) in this monograph (`operational-status: specified`, CC BY-SA 4.0) — referencing Core concepts by stable ID (`SYN-001`..`SYN-028`) rather than duplicating Core prose. Standalone runtime repositories (such as `Syntrophic-AI` today, and future software engines) compose across these five seams without polluting open prose with toy code.
3. **One Irreducible Commitment per Domain:** Every pillar registered in [`ECOSYSTEM.yaml`](ECOSYSTEM.yaml) holds **one** clear, non-overlapping commitment and is forbidden from silently absorbing a sibling pillar's domain. When a venture spans land architecture, legal trusts, fractional finance, and AI coordination, it **composes** those domain pillars across their seams rather than collapsing them into a monolith.

---

## 2. The Five Minimal Intersection Seams

Independent Syntrophic implementations may use any technology stack, legal jurisdiction, or release cadence, provided that wherever two Syntrophic systems meet across a boundary, they honor these five conceptual seams:

### Seam 1 — Identity, Agency & The Agent Rule
- Distinguish participant category explicitly: `human individual`, `constituted organization / legal entity`, `software / AI participant`, and `stewarded ecological / place entity`.
- Separate **local identifiers** (scoped inside one trust ledger, community database, or local graph) from **cross-boundary resolvable identifiers** (such as legal registry numbers, cryptographic keys with pre-rotation, or federated domain identifiers).
- **The Agent Rule:** Automated or AI-generated proposals, text, and actions must always remain structurally distinguishable from human commitments, and software agents never hold unreviewable legal or civic personhood masquerading as human members.

### Seam 2 — Dual-Clock Append-Only Facts & Detached Provenance
- Cross-boundary state transitions and attestations are modeled as **append-only facts** recording: *who acted or issued*, *whom or what it concerns*, *what occurred*, *`wall_clock` (UTC)*, *`domain_clock` (legal/notarial date or ecological season, where applicable)*, and *disclosed-but-scoped visibility* (explicitly naming what was consented for disclosure so privacy is never confused with suppression).
- **Detached Envelope Rule:** Cryptographic signatures, notarial seals, and third-party witness attestations MUST wrap or reference canonical payload bytes from the **outside**—never embedding a signature field inside the payload object it signs.
- **Physical Witness & Third-Party Verifier Honesty:** Where physical goods, construction, or ecological care cross a boundary, interfaces record *who witnessed* the material handoff and allow downstream verifiers who were not party to the original exchange to audit provenance within consented bounds.

### Seam 3 — Multi-Capital Vector & Conservation / Non-Harm Invariants
- Any cross-repo impact, certification, or bioeconomic interface exchanges **multi-capital vectors** (anchored to the six-capital baseline in `02-GRAMMAR.md` §5) carrying explicit `scale`, `unit` (when absolute), and epistemic `basis` (`measured | estimated | self-reported | modeled`), preserving `absent ≠ 0` and `*not estimated*` dimensions.
- Financial and fractional-position interfaces enforce **strict conservation invariants** across transfers (distinguishing step-wise transfer conservation from lifecycle-close subscription rules).
- Land, settlement, and Zone interfaces enforce **non-averageable non-harm floors**: degrading watershed health, resident safety, or basic standing cannot be offset by surplus in another column.

### Seam 4 — Obligational State & Constituted Authority (The Arbiter Test, `SYN-028`)
- Whenever two or more parties enter binding shared obligations—fractional real-estate trusts, hospitality revenue-sharing, Community Land Trusts, cooperative credit pools, cross-parcel Return Agreements, or federated governance councils—any shared authority, fiduciary, or coordination body MUST pass the **Arbiter Test**:
  1. **Constituted:** Openly established or ratified by the participating/affected parties rather than imposed unilaterally by stealth or platform lock-in.
  2. **Scoped:** Restricted to enumerated mandates, dual-layer asset locks (protecting the Stewardship Root from Canopy speculation), and time-bounded offices—separating personal safety boundaries, operational execution, intergenerational memory, and independent dispute appeal.
  3. **Revocable & Exitable:** Subject to recall or exit through a clear, materially non-punitive path that does not require the arbiter's own cooperation to trigger.
- Systems cleanly distinguish **Descriptive Claims** (evaluated as *established / contested / falsified*) from **Institutional Acts** (grants, transfers, elections, recalls, certifications—evaluated as *valid / void* under constituted rules).

### Seam 5 — Formal Ontological Primitives, Falsifiable Invariants & Upward Reality Signals
*(Amended by [`living/decisions/0002`](living/decisions/0002-unified-monograph-and-ontological-primitives.md).)*
- Open domain specifications under [`domains/`](domains/README.md) publish **ontological primitives, explicit mathematical/conservation equations, statutory invariants, and static pass/fail counterexample tables** — keeping premature or mock runtime packages off the specification branch until dedicated production engines ship.
- Specification repositories verify prose, status, link, and Concept ID integrity with automated single-defect negative-mutation checks (`./checks/check.sh` and `node ./checks/test-gates.mjs`). Future production runtime repositories must add full two-sided executable conformance suites upon graduation.
- Whenever real-world pilots, legal review, financial modeling, ecological monitoring, or offline AI benchmarks expose friction or flaws in Core assumptions, stewards emit an upward **Algedonic Reality Signal** into [`living/reality-signals/`](living/reality-signals/TEMPLATE.md).

---

## 3. Graduating a Domain to an Independent Runtime Repository

A domain specification graduates from [`domains/`](domains/README.md) into a standalone public runtime repository only when **real production software, operational traffic, or legal execution** earns its own codebase and software license — never to create thin Markdown org-chart padding:

1. Maintain its **One Irreducible Commitment**, operational status (`specified`, `in-trial`, `exercised-method`, `observed-operation`), and Concept ID touchpoints in [`profiles/`](profiles/README.md) and [`ECOSYSTEM.yaml`](ECOSYSTEM.yaml).
2. Link back to `syntrophic` Concept IDs (`SYN-*`) instead of duplicating constitutional prose.
3. Ship verified executable conformance tests (never mock cryptographic stubs) before claiming `exercised-method` or higher.
