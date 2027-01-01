<!--
provenance:
  source: Open Horizontal-Growth Protocol for the Genetic Expression Toolkit (living/decisions/0008)
  claim-status: proposal
  operational-status: specified
  pace-layer: 3-ecosystem
  last-reviewed: 2027-01-01
  falsified-if: >=2 promoted candidate loci fail to generalize across independent bioregions or bypass the Anti-Echo Rule via affiliated chapters masquerading as independent corroborations
-->

# 03 — Open Horizontal-Growth & Gene-Transfer Protocol

Living genomes do not stay frozen on Day 1, and they do not mutate blindly without repair gates. This specification defines how independent communities, cooperatives, guardian councils, and research residencies expand Syntrophic's Genetic Expression Toolkit (`expression/TRAITS.yaml`) without creating duplicate bloat or unverified hype.

---

## 1. Three Evolutionary Growth Laws

1. **Allelic Accretion Before Locus Proliferation (`SYN-008`):**
   If a proposed regional practice delivers the *same underlying capability* as an existing locus (for example, a new cooperative ground-lease housing statute in a civil-law nation), it MUST be proposed as a **new country-agnostic allele** inside the existing locus (here, `TRT-BLT-001`) — never as a duplicate top-level locus. Adding alleles keeps the catalog compact, legible, and comparable across borders.

2. **Permissionless Candidate Trait Spores (`expression/proposals/TRT-CAND-*.yaml`):**
   When a community pioneers a genuinely distinct societal or ecological capability absent from [`TRAITS.yaml`](TRAITS.yaml), anyone may submit a **Candidate Trait Spore** under [`proposals/`](proposals/README.md) with zero committee gatekeeping if it passes the automated Candidate Envelope checked by `checks/expression-gate.mjs`:
   - `id`: matches `^TRT-CAND-\d{3}$` (unique across `proposals/`).
   - `status`: strictly `"candidate-spore"`.
   - `created_on` and `expires_on_domain_clock` (`YYYY-MM-DD`, at most **`366 days`** after creation).
   - `falsified_if`: concrete, measurable condition that disproves the trait's viability or exposes harm.
   - `conserved_genes` (`SYN-001`..`SYN-028`) and `domain_organs` (`DOM-*`).
   - `ecotype_receptors` (subset of the 7 canonical ecotypes, plus `excluded_ecotypes`).
   - `alleles`: at least **`2`** distinct, country-agnostic mechanisms with legal or ecological fit and precedent note.
   - `silencing_protocol`: `cooling_clock`, non-empty `unwind_steps`, and `receipt_requirement` (`SYN-023`, `SYN-026`).
   - `precedent_citation`: Vienna-Test source anchor (named place, organization, dated record, honest limits).

3. **`3-Context` Canonical Promotion & Compost (`SYN-027`, `04-REALITY-LAW.md` §3):**
   A `TRT-CAND-*` spore graduates into a permanent canonical `TRT-<CLUSTER>-NNN` locus inside [`TRAITS.yaml`](TRAITS.yaml) and [`02-canonical-trait-catalog.md`](02-canonical-trait-catalog.md) **only** when:
   - Corroborated independently across **`>= 3` organizationally and geographically distinct contexts** (passing the **Anti-Echo Rule**: three chapters of the same parent organization equal `1` internal hypothesis, not `3` independent validations).
   - Supported by detached Role-3 affected-inhabitant and material-witness co-signatures (`SYN-024`) with zero unanswered acute Algedonic Challenge Receipts.
   - Supplied with a bespoke `#F3F0E8` Bone `30°` isometric plate (`plate_src`, `plate_alt`, `plate_caption`).
   - If a candidate passes `expires_on_domain_clock` uncorroborated or triggers `falsified_if`, it **composts** into an archival Negative-Knowledge Receipt so future teams do not repeat the same dead end.

---

## 2. Pass / Fail Counterexample Table (`EXP-HGT-01`..`05`)

| Case ID | Proposal Scenario | Verdict | Rule Applied |
|---|---|---|---|
| `EXP-HGT-01` | Submitting a new municipal limited-profit rent statute as `TRT-CAND-EXAMPLE` (*New Housing Model*) instead of adding an allele to `TRT-BLT-001` | `FAIL` | Violates Allelic Accretion Before Locus Proliferation |
| `EXP-HGT-02` | Submitting a candidate YAML omitting `falsified_if` or `silencing_protocol` | `FAIL` | Blocked automatically by `[EXPRESSION-CANDIDATE-INVALID]` |
| `EXP-HGT-03` | Claiming `3/3` corroborations from three student chapters run by the exact same university lab | `FAIL` | Violates Anti-Echo Rule (`1` organizational origin != `3` independent contexts) |
| `EXP-HGT-04` | Appending a Nordic cooperative lease mechanism as a 5th allele inside `TRT-BLT-001` with statutory precedent note | `PASS` | Clean allelic accretion preserving locus simplicity |
| `EXP-HGT-05` | Promoting `TRT-CAND-001` after 3 distinct agricultural cooperatives on 2 continents verify 90-day home-compost breakdown with witness receipts | `PASS` | Valid `3-Context` canonical promotion into `TRAITS.yaml` |
