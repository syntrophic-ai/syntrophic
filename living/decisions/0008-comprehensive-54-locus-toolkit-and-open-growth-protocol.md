<!--
provenance:
  source: interdisciplinary toolkit research audit & founder mandate (living/decisions/0008)
  claim-status: proposal
  operational-status: specified
  pace-layer: 3-ecosystem
  last-reviewed: 2027-01-01
-->

# ADR-0008 — Comprehensive 54-Locus Genetic Expression Toolkit & Open Horizontal-Growth Protocol

- **Status:** `ratified` (2027-01-01)
- **Extends:** [`0003-three-ring-antifragile-evolutionary-ontology.md`](0003-three-ring-antifragile-evolutionary-ontology.md) and [`0007-genetic-expression-toolkit-and-societal-phenotypes.md`](0007-genetic-expression-toolkit-and-societal-phenotypes.md)

---

## 1. Context & Problem

ADR-0007 bridged the Mediabook, Reference Library, and Conserved Genome (`SYN-001`..`SYN-028`) with 37 expressible trait loci (`TRT-*`). An interdisciplinary audit across commons governance, marine-coastal ecology, cosmolocal open hardware, vernacular biobased construction, ecological sanitation, mutual-aid risk pooling, citizen biosensing, and civic care identified two major gaps:

1. **Missing Civilizational Toolkits (17 Gaps + Coastal Ecotype):** Critical societal organs — including rights-of-nature ecological guardianship (*Te Awa Tupua* lineage), neighborhood resilience microgrids (*Casa Pueblo* lineage), peer mutual-aid insurance (*Broodfonds* lineage), cosmolocal open-hardware microfactories (*L'Atelier Paysan* lineage), tool libraries and repair cafés, marine/kelp/mangrove commons (`LMMA`), living seed banks (*Parque de la Papa*), mycoremediation, dark-sky pollinator sanctuaries, culinary fermentation guilds, natural burial groves, mass-timber/rammed-earth material passports, source-separated biogas sanitation (*Jenfelder Au*), non-speculative commercial ground-floor trusts, citizen biosensing (*Safecast*), civic media commons, and peer mental-health respite (*Soteria Berne*) — were absent from the catalog, as was a dedicated **`marine-coastal`** ecotype receptor.
2. **Closed vs. Living Toolkit Growth:** A static YAML file risks either freezing into a closed catalog or bloating chaotically with duplicate loci. The Genetic Expression Toolkit needs an explicit, machine-checked **Open Horizontal-Growth Protocol** so real communities can propose regional alleles and new candidate trait spores permissionlessly.

---

## 2. Decision

1. **Expand Canonical Toolkit (`37 → 54` Expressible Trait Loci, `6 → 7` Ecotypes, `6 → 7` Seeds):**
   - Add 7th bioregional ecotype **`marine-coastal`** (*Marine, Estuarine & Coastal Shoreline*) and 7th Reference Societal Phenotype Seed **`coastal-marine-mangrove-commons`**.
   - Add 17 Vienna-Test-grounded canonical trait loci (`TRT-GOV-007..009`, `TRT-FIN-009..011`, `TRT-ECO-007..010`, `TRT-CUL-005..006`, `TRT-BLT-009..011`, `TRT-HUM-006..007`).
   - Bind every single canonical locus (`54/54`) to a bespoke `30°` isometric `#F3F0E8` Bone / `#1E40FF` Cobalt / `#EB561E` Signal Orange visual plate (`plate_src`, `plate_alt`, `plate_caption`), anchored by 10 newly generated toolkit plates (`plate-tk-00`..`09`).

2. **Ratify the Open Horizontal-Growth Protocol ([`expression/03-open-growth-and-horizontal-gene-transfer.md`](../../expression/03-open-growth-and-horizontal-gene-transfer.md)):**
   - **Allelic Accretion Before Locus Proliferation:** Regional variations of an existing capability attach as new **alleles** inside that `TRT-*` locus rather than inflating the locus count.
   - **Permissionless Candidate Trait Spores (`expression/proposals/TRT-CAND-*.yaml`):** Any researcher, cooperative, guardian council, or residency may propose a genuinely new capability carrying `status: "candidate-spore"`, `<= 366`-day `expires_on_domain_clock`, `falsified_if`, `>= 2` country-agnostic alleles, promoters, ecotype receptors, silencing unwind steps, and Vienna-Test evidence. Seeded with [`TRT-CAND-001`](../../expression/proposals/TRT-CAND-001-mycelial-biopackaging-loop.yaml).
   - **`3-Context` Canonical Promotion or Compost:** Candidate spores graduate into `expression/TRAITS.yaml` after independent corroboration across `>= 3` organizationally and geographically distinct societies (passing the Anti-Echo Rule) with Role-3 and material-witness co-signatures and zero unanswered acute Algedonic Challenge Receipts; expired or falsified candidates compost into Negative-Knowledge Receipts.

3. **Zero Hardcoded Locus Counts in Public Surfaces:**
   - All navigation badges, footer ledgers, and verification gates read dynamically from `TRAITS.yaml` (`>= 54` loci) so future canonical promotions (`55..N`) propagate cleanly without rewriting UI or gate code.

---

## 3. Mechanical Enforcement & Consequences

- Enforced via upgraded `checks/registry-gate.mjs` (`TRT-CAND-\d{3}` scoping), `checks/expression-gate.mjs` (`>= 54` loci, mandatory `plate_src`/`plate_alt`/`plate_caption`, and strict `TRT-CAND-*.yaml` validation), and `checks/test-gates.mjs` (**`27/27`** watched-red mutation checks).
- **Reversibility:** Candidate proposals auto-sunset at `expires_on_domain_clock` if uncorroborated; canonical loci remain individually toggleable (`dormant` / `silenced`) per society without altering Ring 1 (`SYN-001`..`SYN-028`).
