<!--
provenance:
  source: consolidated from syntrophic-finance specs/01 & statutory super-priority / Scale-1 pro-forma audit (living/decisions/0002, 0003)
  claim-status: proposal
  operational-status: specified
  pace-layer: 3-ecosystem
  last-reviewed: 2026-12-29
  falsified-if: an audited Scale-1 parcel pro-forma with non-speculative land locks cannot clear realistic patient-capital cost of capital (5-10% base cashflow yield) across >=3 operating seasons without hidden unpaid maintenance or wage arrears
-->

# 01 — Two-Layer Coupled Capital Waterfall, Unit Economics & Custody Graduation

## 1. Resolving Two Opposite Failure Modes

1. **Grant-Dependent Commons Under-Capitalization:** Non-speculative land trusts, purpose foundations, and conservation initiatives frequently struggle to raise upfront building and working capital when pure philanthropy moves slowly relative to land markets.
2. **Uncoupled Speculative Real Estate & Tokenization:** Conventional hospitality and tokenized property vehicles monetize underlying land appreciation — driving rent displacement that erodes ecological vitality and local culture.

- **`DOM-FIN-001` — Two-Layer Coupled Capital Structure (`SYN-010`, `SYN-011`):** Couples a protected **Layer 1 Stewardship Root** (grants, easements, patient concessionary debt, cooperative/municipal co-funding, resident base deposits) beneath a productive **Layer 2 Fractional Market Canopy** (hybrid enterprise equity, revenue-share notes, compliant fractional co-ownership positions) yielding strictly from productive cashflows — never land-flip displacement.

## 2. Statutorily Valid Four-Priority Waterfall (`R_gross`)

Across statutory labor and tax regimes globally, accrued worker wages and tax remittances carry mandatory **statutory super-priority**. An enterprise cannot escrow maintenance reserves ahead of accrued payroll or taxes. Maintenance-first therefore operates legally as a **hard surplus distribution lock** ahead of equity vesting and investor yield:

- **`DOM-FIN-002` — Conserved Gross-Inflow Waterfall & Maintenance-Arrears Lock:** For every accounting period with **gross operating inflow** $R_{\text{gross}} \ge 0$:

$$R_{\text{gross}} = O_{\text{statutory}} + M_{\text{reserve}} + E_{\text{steward}} + Y_{\text{coowner}}, \qquad \text{each term } \ge 0$$

1. **Priority 1 — Statutory Wages, Taxes & Essential Suppliers ($O_{\text{statutory}}$):** Clears mandatory payroll, social contributions, tax remittances, utilities, and local supplier invoices first.
2. **Priority 2 — Funded Stewardship & Maintenance Reserve Lock ($M_{\text{reserve}}$):** Funds required paid ecological/structural maintenance ($M_{\text{req}}$) plus any unpaid arrears from lean quarters ($\Delta M_{\text{arrears}}$). **Hard Lock:** If $R_{\text{gross}} - O_{\text{statutory}} < M_{\text{req}} + \Delta M_{\text{arrears}}$ — or if any capital reports a verified `living_floor_breached: true` (`DOM-SOC-005`) — then $E_{\text{steward}} = Y_{\text{coowner}} = 0$, the shortfall draws from prior reserve buffer or records senior $\Delta M_{\text{arrears}}$, and discretionary distributions pause automatically.
3. **Priority 3 — Progressive Inhabitant & Worker Co-Ownership Vesting ($E_{\text{steward}}$):** Allocates a contracted share of post-maintenance surplus into inhabitant and worker units **exclusively via the conserved Stewardship Reserve Pool or formula-priced buybacks** (`DOM-FIN-004`).
4. **Priority 4 — Fractional Co-Owner Yield & Redemption Sinking Allocation ($Y_{\text{coowner}}$):** Allocates residual cashflow between the **Exit-Redemption Sinking Fund** (`DOM-FIN-005`, capping annual liquidity withdrawals) and pro-rata `yield`/`stay` distributions across fractional co-owners.

## 3. Worked Scale-1 Parcel Unit-Economics Stress Range *(Illustrative Pro-Forma — `speculation` / `proposal`)*

To test whether Layer-2 Canopy cashflows clear patient investor expectations *without* state land-bank subsidies or speculative land-flip borrowing, consider an **illustrative 15-key regenerative hospitality + culinary/agroforestry Scale-1 micro-nucleus** (Layer-1 ground under patient conservation lease; **`1,200,000 CU`** Layer-2 Canopy capex/working capital; annual figures in standardized **currency-neutral accounting units `CU`**, pre-local counsel & site-specific audit):

| Line Item | Lean / Storm Year (`-33%`) | Base Operating Year | Strong Year (`+28%`) |
|---|---|---|---|
| **Gross Revenue ($R_{\text{gross}}$)** | `480,000 CU` | `720,000 CU` | `920,000 CU` |
| **Priority 1: Statutory Payroll, Taxes & Suppliers ($O_{\text{statutory}}$)** | `390,000 CU` | `495,000 CU` | `590,000 CU` |
| **Priority 2: Maintenance Reserve ($M_{\text{req}} = 90{,}000\text{ CU}$)** | `90,000 CU` *(buffer tapped if < 90k CU)* | `90,000 CU` | `90,000 CU` |
| **Post-Lock Distributable Surplus** | **`0 CU`** *(hard lock triggered)* | **`135,000 CU`** | **`240,000 CU`** |
| **Priority 3: Steward/Worker Pool Allocation ($E_{\text{steward}}$, 20%)** | `0 CU` | `27,000 CU` | `48,000 CU` |
| **Priority 4a: Exit-Redemption Sinking Reserve (15% of surplus)** | `0 CU` | `20,250 CU` | `36,000 CU` |
| **Priority 4b: Co-Owner Cashflow Yield ($Y_{\text{coowner}}$)** | `0 CU` (**`0.0%`**) | `87,750 CU` (**`7.3%`** on `1.20M CU`) | `156,000 CU` (**`13.0%`** on `1.20M CU`) |

**Honest Trade-Off:** Lower land-collateral borrowing means Scale-1 Canopy ventures **cannot** compete with `18–22%` short-term speculative flip IRRs. They fit **patient equity, cooperative/municipal credit, and stay/yield hybrid holders** who accept disclosed illiquidity and `0%` lean-year distribution locks in exchange for durable, asset-maintained cashflows.

## 4. Scale-Matched Custody Graduation (`RS-003`, `SYN-012`, `SYN-024`)

- **`DOM-FIN-003` — Stage-1 Zero-Custody Direct Settlement (`C-n` Parity):** Clients pay local operators directly with zero platform escrow or raw card credentials (`cardNumber`, `cvv`, `escrow_balance`), requiring identical revision `C-n` affirmation and scoped `partner_confirmed_received`. Graduate to licensed fiduciary pooling only once sustained Scale-2 capital demand justifies regulated custody and counsel (`RS-001`).

## 5. Formal Pass / Fail Counterexample Table

| Case ID | Input Condition | Expected Outcome | Named Invariant |
|---|---|---|---|
| `FIN-WAT-01` | $R_{\text{gross}} = 720$: $O = 495, M = 90, E = 27, Y = 108$ (sum `720`, $M_{\text{req}} = 90$ funded) | `valid` | Waterfall conservation satisfied |
| `FIN-WAT-02` | $R_{\text{gross}} = 720$: allocations sum to `760` | `invalid` | `WATERFALL_CONSERVATION_BREACH` |
| `FIN-WAT-03` | Enterprise funds $M_{\text{reserve}} = 90$ while withholding accrued statutory payroll/taxes ($O_{\text{statutory}}$ unpaid) | `invalid` | `STATUTORY_WAGE_SUPERPRIORITY_BREACH` |
| `FIN-WAT-04` | $E_{\text{steward}} + Y_{\text{coowner}} > 0$ distributed while $M_{\text{req}}$ or $\Delta M_{\text{arrears}}$ is underfunded | `invalid` | `SURPLUS_LOCKED_ON_MAINTENANCE_ARREARS` |
| `FIN-DIR-01` | Stage-1 direct-settlement payload contains `cvv`, `cardNumber`, or `escrow_balance` | `invalid` | `ZERO_CUSTODY_BOUNDARY_BREACH` |
| `FIN-DIR-02` | `client` or platform ops emits `partner_confirmed_received` without scoped `partner` authority | `invalid` | `UNAUTHORIZED_RECEIPT_ATTESTATION` |
