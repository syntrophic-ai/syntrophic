<!--
provenance:
  source: core-vs-profile synthesis across 21-repo forensic audit (living/decisions/0001)
  claim-status: proposal
  operational-status: specified
  pace-layer: 2-constitutional
  last-reviewed: 2026-12-20
-->

# 03 — Cross-System Intersections

Syntrophic is designed to grow as an ecosystem of **independent repositories and real-world institutions**—`syntrophic-development`, `syntrophic-legal`, `syntrophic-finance`, `syntrophic-ai`, `mycelium`, `Syntrophic-Futures`, and future domain pillars not yet imagined.

If the central repository dictated wire schemas, programming languages, or one global legal wrapper, it would freeze evolution under **substrate gravity**. If independent repositories shared nothing at all, they would splinter into incompatible silos. Syntrophic resolves this through **Core vs. Profile Architecture** and **Five Minimal Intersection Seams**.

---

## 1. Core vs. Profile & The One-Commitment Rule

1. **Core (This Repository):** Defines *only* the shared compass (`01`), conceptual grammar (`02`), five boundary seams (`03`), reality-alignment law (`04`), biomimetic AI orientation (`05`), and stable Concept IDs (`VOCABULARY.md`). Zero runtime dependencies, zero vendor lock-in, zero premature wire schemas.
2. **Domain Profiles (Independent Repositories):** Each independent repository defines concrete mechanisms, code kernels, legal templates, financial models, or manuscripts suited to its real-world constraints—referencing Core concepts by stable ID (`SYN-001`..`SYN-028`) rather than copying and drifting from Core prose.
3. **One Irreducible Commitment per Repository:** Every repository in [`ECOSYSTEM.yaml`](ECOSYSTEM.yaml) holds **one** clear, non-overlapping commitment and is forbidden from silently absorbing a sibling pillar's domain. When a venture spans land architecture, legal trusts, fractional finance, and AI coordination, it **composes** those domain pillars across their seams rather than collapsing them into a monolith.

---

## 2. The Five Minimal Intersection Seams

Independent Syntrophic repositories may use any technology stack, legal jurisdiction, or release cadence, provided that wherever two Syntrophic systems meet across a boundary, they honour these five conceptual seams:

### Seam 1 — Identity, Agency & The Agent Rule
- Distinguish participant category explicitly: `human individual`, `constituted organisation / legal entity`, `software / AI participant`, and `stewarded ecological / place entity`.
- Separate **local identifiers** (scoped inside one trust ledger, community database, or local graph) from **cross-boundary resolvable identifiers** (such as legal registry numbers, cryptographic keys with pre-rotation, or federated domain identifiers).
- **The Agent Rule:** Automated or AI-generated proposals, text, and actions must always remain structurally distinguishable from human commitments, and software agents never hold unreviewable legal or civic personhood masquerading as human members.

### Seam 2 — Dual-Clock Append-Only Facts & Detached Provenance
- Cross-boundary state transitions and attestations are modeled as **append-only facts** recording: *who acted or issued*, *whom or what it concerns*, *what occurred*, *`wall_clock` (UTC)*, *`domain_clock` (legal/notarial date or ecological season, where applicable)*, and *disclosed-but-scoped visibility* (explicitly naming what was consented for disclosure so privacy is never confused with suppression).
- **Detached Envelope Rule:** Cryptographic signatures, notarial seals, and third-party witness attestations MUST wrap or reference canonical payload bytes from the **outside**—never embedding a signature field inside the payload object it signs.
- **Physical Witness & Third-Party Verifier Honesty:** Where physical goods, construction, or ecological care cross a boundary, interfaces record *who witnessed* the material handoff and allow downstream verifiers who were not party to the original exchange to audit provenance within consented bounds.

### Seam 3 — Multi-Capital Vector & Conservation / Non-Harm Invariants
- Any cross-repo impact, certification, or bioeconomic interface exchanges **multi-capital vectors** (anchored to the six-capital baseline in `02-GRAMMAR.md` §5) carrying explicit `scale`, `unit` (when absolute), and epistemic `basis` (`measured | estimated | self-reported | modelled`), preserving `absent ≠ 0` and `*not estimated*` dimensions.
- Financial and fractional-position interfaces enforce **strict conservation invariants** across transfers (distinguishing step-wise transfer conservation from lifecycle-close subscription rules).
- Land, settlement, and Zone interfaces enforce **non-averageable non-harm floors**: degrading watershed health, resident safety, or basic standing cannot be offset by surplus in another column.

### Seam 4 — Obligational State & Constituted Authority (The Arbiter Test, `SYN-028`)
- Whenever two or more parties enter binding shared obligations—fractional real-estate trusts, hospitality revenue-sharing, Community Land Trusts, cooperative credit pools, cross-parcel Return Agreements, or federated governance councils—any shared authority, fiduciary, or coordination body MUST pass the **Arbiter Test**:
  1. **Constituted:** Openly established or ratified by the participating/affected parties rather than imposed unilaterally by stealth or platform lock-in.
  2. **Scoped:** Restricted to enumerated mandates, dual-layer asset locks (protecting the Stewardship Root from Canopy speculation), and time-bounded offices—separating personal safety boundaries, operational execution, intergenerational memory, and independent dispute appeal.
  3. **Revocable & Exitable:** Subject to recall or exit through a clear, materially non-punitive path that does not require the arbiter's own cooperation to trigger.
- Systems cleanly distinguish **Descriptive Claims** (evaluated as *established / contested / falsified*) from **Institutional Acts** (grants, transfers, elections, recalls, certifications—evaluated as *valid / void* under constituted rules).

### Seam 5 — Pure Kernels, Two-Sided Verification & Upward Reality Signals
- Technical and financial domain repos separate **pure, zero-or-minimal-dependency domain kernels** (types, pure state reducers, explicit invariants, deterministic replay) from volatile UI, transport, database, or vendor adapters.
- Every domain repository proves its own contracts with **two-sided executable verification**: golden-path valid fixtures *and* single-defect negative fixtures watched failing for their exact named invariant.
- Whenever real-world deployment, legal review, financial modeling, ecological monitoring, or AI fire-testing exposes a flaw or friction in Core assumptions, the domain repo emits an upward **Algedonic Reality Signal** into [`living/reality-signals/`](living/reality-signals/TEMPLATE.md).

---

## 3. Registering a New Independent Domain Repository

A new Syntrophic repository earns creation when a **distinct, real-world commitment** arises that cannot live cleanly inside an existing pillar without violating the One-Commitment Rule—never merely to mirror an org chart. To join the constellation:

1. Declare its **One Irreducible Commitment**, engineering status (`In Design`, `Prototype`, `In Trial`, `Live`), and Concept ID touchpoints in a 1-page brief under [`profiles/`](profiles/README.md).
2. Add its machine-readable entry to [`ECOSYSTEM.yaml`](ECOSYSTEM.yaml).
3. Include a minimal `CHARTER.md` or `README.md` linking back to `syntrophic` Concept IDs (`SYN-*`) instead of duplicating constitutional text, and wire its own two-sided verification check from commit one.
