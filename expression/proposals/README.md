<!--
provenance:
  source: Candidate Trait Spore queue & submission guide (living/decisions/0008)
  claim-status: proposal
  operational-status: specified
  pace-layer: 3-ecosystem
  last-reviewed: 2027-01-01
-->

# Open Candidate Trait Proposals (`expression/proposals/`)

This directory holds **Candidate Trait Spores (`TRT-CAND-*.yaml`)** awaiting independent corroboration across `>= 3` distinct contexts under the [Open Horizontal-Growth Protocol](../03-open-growth-and-horizontal-gene-transfer.md).

## How to Contribute

1. **First check existing loci** in [`../TRAITS.yaml`](../TRAITS.yaml). If your mechanism solves the same capability as an existing locus in a new country, climate, or legal tradition, submit a **new allele** on that locus rather than a new `TRT-CAND-*` file.
2. **For a genuinely new capability**, copy [`TEMPLATE-trait-proposal.yaml`](TEMPLATE-trait-proposal.yaml) to `TRT-CAND-NNN-<slug>.yaml` (or export directly from [`syntrophic.ai/library/toolkit/#grow`](https://syntrophic.ai/library/toolkit/#grow)).
3. **Verify mechanically** before submitting: run `./checks/check.sh` and `node ./checks/test-gates.mjs` from the repo root.
4. **366-day auto-sunset:** Candidate spores that expire uncorroborated or hit their `falsified_if` predicate compost cleanly into Negative-Knowledge Receipts inside `living/corrections/`.

## Active Candidate Queue (8 Frontier Spores)

- [`TRT-CAND-001-mycelial-biopackaging-loop.yaml`](TRT-CAND-001-mycelial-biopackaging-loop.yaml) — *Agricultural-Residue Mycelial Packaging & Molded Fiber Loops* (`1/3` · expires `2027-12-31`).
- [`TRT-CAND-002-atmospheric-fog-dew-catchment.yaml`](TRT-CAND-002-atmospheric-fog-dew-catchment.yaml) — *Atmospheric Fog & Dew Water Catchment Nets* (`1/3` · expires `2027-12-31`).
- [`TRT-CAND-003-viability-bounded-agro-robotics.yaml`](TRT-CAND-003-viability-bounded-agro-robotics.yaml) — *Viability-Bounded Agro-Weeding & Micro-Tending Robotics* (`1/3` · expires `2027-12-31`).
- [`TRT-CAND-004-halophyte-saline-marsh-agriculture.yaml`](TRT-CAND-004-halophyte-saline-marsh-agriculture.yaml) — *Halophyte & Saline-Marsh Regenerative Agriculture* (`1/3` · expires `2027-12-31`).
- [`TRT-CAND-005-microalgae-photobioreactor-loops.yaml`](TRT-CAND-005-microalgae-photobioreactor-loops.yaml) — *Microalgae Photobioreactor & Nutrient-Polishing Loops* (`1/3` · expires `2027-12-31`).
- [`TRT-CAND-006-acoustic-earthbag-windbreak-domes.yaml`](TRT-CAND-006-acoustic-earthbag-windbreak-domes.yaml) — *Acoustic Earthbag & Rammed-Shell Windbreak Domes* (`1/3` · expires `2027-12-31`).
- [`TRT-CAND-007-bioregional-seed-drone-reforestation.yaml`](TRT-CAND-007-bioregional-seed-drone-reforestation.yaml) — *Open Bioregional Seed-Dispersal Reforestation Robotics* (`1/3` · expires `2027-12-31`).
- [`TRT-CAND-008-portable-micro-hydro-pelton-turbines.yaml`](TRT-CAND-008-portable-micro-hydro-pelton-turbines.yaml) — *Portable Run-of-Stream Micro-Hydro Pelton Turbines* (`1/3` · expires `2027-12-31`).
