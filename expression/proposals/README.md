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

## Active Candidate Queue

- [`TRT-CAND-001-mycelial-biopackaging-loop.yaml`](TRT-CAND-001-mycelial-biopackaging-loop.yaml) — *Agricultural-Residue Mycelial Packaging & Molded Fiber Loops* (`1/3` corroborations · expires `2027-12-31`).
