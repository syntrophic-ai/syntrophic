<!--
provenance:
  source: OCEANVX/covest-substrate exercised fiduciary kernel & syntrophic-ai/ontology conformance audit
  claim-status: established
  operational-status: exercised-method
  pace-layer: 4-living-signal
  last-reviewed: 2026-12-20
-->

# RS-001 — Fiduciary Fractional Real Estate Requires Dual Clocks, Detached Proofs & Split Conservation Invariants

- **Date:** 2026-12-20 *(codifying exercised findings from `covest-substrate@bd4b6bb` and `ontology@0f8c68c`)*
- **Origin Repo / Field Site:** `OCEANVX/covest-substrate` (Mexican *fideicomiso* fractional syndication kernel) & `syntrophic-ai/ontology`
- **Target Concept IDs / Seams:** `SYN-011`, `SYN-024`, `SYN-026`, `03-INTERSECTIONS.md` (Seam 2 & Seam 3)
- **Collision Type:** `validated-refinement`
- **Recommended Disposition:** `amend-profile` *(already integrated into founding `02-GRAMMAR.md` §6, `03-INTERSECTIONS.md` Seams 2–3, and `profiles/finance.md`)*

## 1. What Was Attempted in Material / Technical Reality
Implemented and replay-tested a zero-dependency TypeScript domain kernel (`covest-substrate`, 12-event golden-path fixture `T-PUNTAMITA-001`) modeling fractional real-estate beneficiary positions under a Mexican bank *fiduciario*, including issuance, secondary transfers under statutory lockups, annual Stay/Yield period elections, and deterministic replay.

## 2. What Reality Returned (Evidence & Locator)
Three concrete architectural truths emerged from code execution and cross-audit:
1. **Dual-Clock Necessity:** Statutory lockups, notarial deeds, and Banxico business days operate on a `legal_clock` (`YYYY-MM-DD`) that diverges from UTC `wall_clock` timestamps; conflating them breaks legal validity checks (`covest-substrate/src/types.ts`).
2. **Detached Signature Mandate:** Embedding a `sig` string inside the event payload object (`covest-substrate/src/event.ts`) requires mutating/stripping the signed object prior to verification—a canonicalization bug trap eliminated by `ontology`'s detached envelope rule (`attestation.schema.json`).
3. **Transfer Conservation vs. Tranche Issuance:** Checking `sum(units) === trust.total_supply` after every intermediate event blocks multi-tranche capital formation, and deleting zeroed positions breaks historical period-election scope checks (`covest-substrate/src/invariants.ts`).

## 3. Implication for Central Literature
Directly grounded `SYN-026` (Dual-Clock Time), Seam 2 (Detached Envelope Rule), and Seam 3 (separating step-wise transfer conservation from lifecycle-closure subscription invariants) across `syntrophic-legal` and `syntrophic-finance`.
