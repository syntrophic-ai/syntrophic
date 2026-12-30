<!--
provenance:
  source: offline synthetic 12-event civil-law fiduciary trust state-transition fixture (living/decisions/0002)
  claim-status: proposal
  operational-status: specified
  pace-layer: 4-living-signal
  last-reviewed: 2026-12-29
-->

# RS-001 — Fiduciary Fractional Real Estate Requires Dual Clocks, Detached Proofs & Split Conservation Invariants

- **Date:** 2026-12-20 *(reclassified 2026-12-29 per [`living/decisions/0002`](../decisions/0002-unified-monograph-and-ontological-primitives.md) as an offline synthetic benchmark, zero live funds)*
- **Origin Repo / Field Site:** Offline synthetic 12-event civil-law fiduciary trust reducer fixture (`precursor-fideicomiso-kernel-archive`, zero live funds) & archived schema conformance study
- **Target Concept IDs / Seams:** `SYN-011`, `SYN-024`, `SYN-026`, `03-INTERSECTIONS.md` (Seam 2 & Seam 3)
- **Collision Type:** `validated-refinement`
- **Recommended Disposition:** `amend-profile` *(codified in [`02-GRAMMAR.md`](../../02-GRAMMAR.md) §6, [`03-INTERSECTIONS.md`](../../03-INTERSECTIONS.md) Seams 2–3, and [`domains/finance/02-fiduciary-coownership-and-conservation-invariants.md`](../../domains/finance/02-fiduciary-coownership-and-conservation-invariants.md))*
- **Counterexample Antibody Row Added:** `FIN-FID-01`, `FIN-FID-04`, `FIN-FID-05` (`domains/finance/02-fiduciary-coownership-and-conservation-invariants.md`)

## 1. What Was Tested in Offline Simulation

Replay-tested a synthetic 12-event golden-path fixture modeling fractional real-estate beneficiary positions under a civil-law fiduciary trustee, including multi-tranche issuance, secondary transfers under statutory lockups, annual Stay/Yield period elections, and deterministic replay. **Scope disclosure:** this was an internal offline synthetic test with zero live custodial funds, zero live fiduciary filings, and zero independent external corroboration (`04-REALITY-LAW.md` Anti-Echo Rule).

## 2. What the Fixture Surfaced

1. **Dual-Clock Necessity:** Statutory lockups, notarial deeds, and central-bank business days operate on a `legal_clock` (`YYYY-MM-DD`) distinct from UTC `wall_clock` timestamps; conflating them breaks legal validity checks.
2. **Detached Signature Mandate:** Embedding a `sig` string inside the event payload object forces mutating/stripping the signed object before verification — eliminated by wrapping canonical bytes in a detached outer envelope (using real asymmetric signatures in production implementations).
3. **Transfer Conservation vs. Tranche Issuance:** Checking `sum(units) === total_supply` after every intermediate event blocks multi-tranche capital formation, and deleting zeroed positions breaks historical period-election scope checks.

## 3. Implication for Central Literature

Directly informed `SYN-026` (Dual-Clock Time), Seam 2 (Detached Envelope Rule), and Seam 3 (separating step-wise transfer conservation from tranche-issuance invariants) across [`domains/legal/`](../../domains/legal/README.md) and [`domains/finance/`](../../domains/finance/README.md).
