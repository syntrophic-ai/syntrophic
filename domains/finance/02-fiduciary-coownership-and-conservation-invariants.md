<!--
provenance:
  source: consolidated from syntrophic-finance specs/02, RS-001 & exit-run conservation audit (living/decisions/0002, 0003)
  claim-status: proposal
  operational-status: specified
  pace-layer: 3-ecosystem
  last-reviewed: 2026-12-29
  falsified-if: >=2 regulated fiduciary structures show that a fixed Stewardship Reserve Pool plus annual FIFO redemption cap fails statutory securities/cooperative exit compliance or triggers insolvency under a 30% single-year exit request wave
-->

# 02 — Compliant Fractional Co-Ownership, Stewardship Pool & Exit-Liquidity Conservation

## 1. Compliant Fractional Instrument Families (`SYN-011`)

When paired with [`../legal/`](../legal/README.md), three country-neutral instrument families support compliant fractional participation across legal traditions:
1. **Fiduciary & Purpose-Trust Beneficiary Positions:** Fractional positions inside a patrimonial fiduciary estate or stewardship trust with `stay` vs. `yield` elections.
2. **Cooperative & Community Investment Vehicles:** Accessible community ownership vehicles, including indivisible-reserve real-estate investment cooperatives and neighborhood investment trusts.
3. **Permissioned Digital Transfer Registers:** Identity-verified statutory mirrors enforcing `legal_clock` lockups and lawful fiduciary or cooperative transfer rules — never anonymous bearer tokens claiming regulatory immunity.

## 2. Formal Conservation, Stewardship Pool & Exit-Run Invariants (`RS-001`)

1. **Split Issuance vs. Transfer Conservation:** Let $S_{\text{total}}$ be authorized total supply and $u_i$ be units held in active position $i$:
   - During multi-tranche subscription: $u_{\text{pool}} + \sum_i u_i \le S_{\text{total}}$.
   - Across all secondary transfers and closed periods:
     $$u_{\text{pool}} + \sum_i u_i = S_{\text{total}}, \qquad u_i \ge 1 \text{ (active positions)}$$
   - Fully exited positions archive rather than delete so period-election audits remain intact.

- **`DOM-FIN-004` — Stewardship Reserve Pool & Scheduled Buyback Conservation:** Progressive Priority-3 inhabitant/worker equity vesting (`DOM-FIN-002`) MUST **never** mint unpooled units above $S_{\text{total}}$. Units transfer exclusively either *(a)* out of the pre-authorized **Stewardship Reserve Pool** ($u_{\text{pool}} \leftarrow u_{\text{pool}} - \Delta u$, $u_{\text{steward}} \leftarrow u_{\text{steward}} + \Delta u$) or *(b)* via formula-priced scheduled redemption/reassignment from exiting investor units ($u_{\text{investor}} \to u_{\text{steward}}$), keeping $S_{\text{total}}$ strictly conserved.

- **`DOM-FIN-005` — Capped Annual Exit-Redemption & Deterministic FIFO Queue:** Preventing Fagor-style cooperative liquidity runs on illiquid assets (`living/corrections/0001` `OC-09`), non-punitive exit (`SYN-012`, `SYN-028`) guarantees **unblocked entry into the redemption queue without board permission** — settled strictly out of the dedicated **Exit-Redemption Sinking Fund** (`DOM-FIN-002` Priority 4a) up to an annual charter cap $\rho_{\max}$ (e.g., `<= 10%` of outstanding Canopy units or `100%` of the sinking reserve per year), processed in strict `legal_clock` FIFO order with automatic deferral during maintenance arrears (`M_arrears > 0`).

2. **Dual-Clock Transfer & Detached Proof Envelope (`Seam 2`, `SYN-026`):** Transfers enforce `transfer_rule` and `event.legal_clock >= position.lockup_until` regardless of UTC `wall_clock`. Canonical payloads never contain embedded `sig` fields; outer `proofs[]` carry real asymmetric/notarial signatures over `SHA-256(canonicalPayload)`.

## 3. Formal Pass / Fail Counterexample Table

| Case ID | Input Condition | Expected Outcome | Named Invariant |
|---|---|---|---|
| `FIN-FID-01` | Partial tranche: 40 investor + 20 pool units issued of `total_supply = 100` | `valid` | Issuance bound satisfied |
| `FIN-FID-02` | Tranche issuance attempts 105 cumulative units when `total_supply = 100` | `invalid` | `UNITS_OVERISSUED` |
| `FIN-FID-03` | Secondary transfer alters $u_{\text{pool}} + \sum u_i$ from `100` to `99` | `invalid` | `UNITS_CONSERVATION_BREACH` |
| `FIN-FID-04` | Transfer occurs at `legal_clock: "2027-01-10"` when `lockup_until: "2027-06-01"` | `invalid` | `LOCKUP_ACTIVE` |
| `FIN-FID-05` | Embedded `sig` inside payload object or mock signature accepted as verified | `invalid` | `DETACHED_ENVELOPE_VIOLATION` / `UNVERIFIED_SIGNATURE` |
| `FIN-FID-06` | Priority-3 worker vesting mints `5` new units when $u_{\text{pool}} = 0$ and $\sum u_i = S_{\text{total}}$ | `invalid` | `UNPOOLED_DILUTION_OVERISSUANCE` |
| `FIN-FID-07` | Single-year cash redemption payout exceeds sinking fund balance or annual cap $\rho_{\max}$ (or runs while $\Delta M_{\text{arrears}} > 0$) | `invalid` | `LIQUIDITY_RUN_CAP_EXCEEDED` |
