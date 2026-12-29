<!--
provenance:
  source: consolidated from syntrophic-finance specs/01 & research-lab trade-off alignment (living/decisions/0002)
  claim-status: proposal
  operational-status: specified
  pace-layer: 3-ecosystem
  last-reviewed: 2026-12-29
-->

# 01 — The Two-Layer Coupled Capital Waterfall & Custody Graduation (`SYN-010`, `SYN-011`, `SYN-012`)

## 1. Resolving Two Opposite Failure Modes

1. **Grant-Dependent Commons Under-Capitalization:** Community Land Trusts and conservation initiatives frequently struggle to raise upfront building and working capital when pure philanthropy moves slowly relative to land markets.
2. **Uncoupled Speculative Real Estate & Tokenization:** Conventional hospitality and tokenized property vehicles monetize underlying land appreciation — driving rent displacement that can erode the ecological vitality and local culture generating demand.

Coupling both layers across a jurisdiction-adapted legal and accounting boundary ([`../legal/01-four-role-legal-stack.md`](../legal/01-four-role-legal-stack.md)) addresses both failure modes simultaneously:

| Layer | Capital Tranches | What It Funds | Collateral & Return Rule |
|---|---|---|---|
| **Layer 1: Stewardship Root** | Grants, conservation easements, patient concessionary debt, cooperative/municipal co-funding, resident base deposits | Land acquisition, watershed/soil restoration, step-free civic corridors, non-speculative housing floors | Shielded from routine speculative Canopy debt; lower land-encumbered commercial borrowing capacity traded for long-term tenure continuity |
| **Layer 2: Fractional Market Canopy** | Hybrid enterprise equity, revenue-share notes, compliant fractional co-ownership positions | Regenerative hospitality, culinary/cultural programs, wellness, agroforestry, workshops, commerce | Returns derive from productive operating cashflows *after* Tier-1 funded maintenance reserves — never from land-flip displacement |

## 2. Four-Tier Conserved Revenue Waterfall

For every accounting period with net distributable operating inflow $G \ge 0$, allocations across the four ordered tiers MUST conserve exactly:

$$G = T_1 + T_2 + T_3 + T_4, \qquad T_k \ge 0 \;\forall k$$

1. **Tier 1 — Funded Stewardship & Maintenance Reserve ($T_1$):** Funds explicit paid watershed care, corridor/swale/cistern upkeep, and structural longevity reserves before any investor yield distributes.
2. **Tier 2 — Productive Operations & Fair Compensation ($T_2$):** Settles local supplier invoices, fair steward/worker payroll, taxes, and working-capital obligations.
3. **Tier 3 — Progressive Inhabitant & Worker Equity Allocation ($T_3$):** Cycles a contracted share of net Canopy surplus into inhabitant and worker fractional units so stewards progressively co-own the enterprise commons.
4. **Tier 4 — Compliant Fractional Co-Owner Yield & Stay/Use Settlement ($T_4$):** Distributes residual net cashflow pro-rata across `yield`-elected fractional positions (while `stay`-elected positions redeem contracted hospitality/use rights).

**Explicit Trade-Offs:** Lower speculative land-flip leverage requires **patient equity, cooperative/municipal debt, or cashflow-based credit**, and fractional Canopy positions carry real operating risk and disclosed **illiquidity** (redemption windows, notice periods, and possible zero-distribution periods when Tier-1 reserves or operating costs absorb inflows).

## 3. Scale-Matched Custody Graduation (`RS-003`, `SYN-012`, `SYN-024`)

Offline contract-schema analysis across 346 internally cataloged public Baja California Sur hospitality and stay listings ([`RS-003`](../../living/reality-signals/RS-003-baja-hospitality-zero-custody-and-biosphere-locks.md)) surfaced why holding supplier escrow or acting as merchant-of-record at Scale 1 creates money-transmitter, tax-withholding, and chargeback friction:

1. **Stage 1 — Zero-Custody Direct Settlement (`C-n` Parity):** Clients pay local partners directly. The coordination specification carries **zero raw payment credentials** (`cardNumber`, `cvv`, account secrets) and **zero platform escrow balance fields**, requires both `client` and `partner` to affirm identical service revision `C-n`, and enforces that **only the scoped `partner`** may attest `partner_confirmed_received`.
2. **Stage 2 — Evidence-Backed Graduation to Licensed Fiduciary Pooling:** Only once verified direct-settlement demand warrants real-estate acquisition or cooperative capital pooling does a project graduate to regulated fiduciary/co-ownership structures reviewed by licensed local counsel and transfer agents (`RS-001`).

## 4. Formal Pass / Fail Counterexample Table

| Case ID | Input Condition | Expected Outcome | Named Invariant |
|---|---|---|---|
| `FIN-WAT-01` | $G = 1000$: $T_1 = 200, T_2 = 500, T_3 = 100, T_4 = 200$ | `valid` | Waterfall conservation satisfied |
| `FIN-WAT-02` | $G = 1000$: $T_1 = 200, T_2 = 500, T_3 = 150, T_4 = 200$ (sum `1050`) | `invalid` | `WATERFALL_CONSERVATION_BREACH` |
| `FIN-WAT-03` | $T_4 > 0$ distributed while `required_maintenance_reserve` ($T_1$) is underfunded | `invalid` | `TIER1_MAINTENANCE_BYPASSED` |
| `FIN-DIR-01` | Stage-1 direct-settlement payload contains `cvv`, `cardNumber`, or `escrow_balance` | `invalid` | `ZERO_CUSTODY_BOUNDARY_BREACH` |
| `FIN-DIR-02` | `client` or platform ops emits `partner_confirmed_received` without scoped `partner` authority | `invalid` | `UNAUTHORIZED_RECEIPT_ATTESTATION` |
