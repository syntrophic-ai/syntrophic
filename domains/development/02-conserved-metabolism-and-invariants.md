<!--
provenance:
  source: consolidated from syntrophic-development specs/02 & uncoupled-burden / basin-cap audit (living/decisions/0002, 0003)
  claim-status: proposal
  operational-status: specified
  pace-layer: 3-ecosystem
  last-reviewed: 2026-12-29
  falsified-if: mass/energy audits splitting benign_dissipation from uncoupled_burden fail to catch concealed landfill/effluent exports or basin-cap checks fail to prevent cumulative groundwater overdraft across >=3 connected parcels
-->

# 02 — Conserved Material Balances, Uncoupled Burden & Basin Caps

## 1. Conserved Physical Stock-Flow Law (`Seam 3`, `SYN-023`)

- **`DOM-DEV-002` — Split-Dissipation Conserved Stock-Flow Equation:** Every tracked physical stream (water in $\text{m}^3$, biomass in $\text{kg}$, electrical energy in $\text{kWh}$) across four nested boundaries (*site parcel*, *shared watershed/aquifer*, *regional trade*, *displaced upstream/downstream impact*) MUST conserve exactly while separating harmless dissipation from uncoupled waste exports (`02-GRAMMAR.md` §3):

$$\text{opening} + \text{imports} + \text{local\_production} = \text{internal\_use} + \text{coupled\_transfers} + \text{exports} + \text{benign\_dissipation} + \text{uncoupled\_burden} + \text{closing} + \varepsilon$$

with $|\varepsilon| \le \tau_{\text{declared}}$.
- **`benign_dissipation`:** Harmless radiant heat, solar thermal loss, clean evapotranspiration.
- **`uncoupled_burden`:** Landfill waste, concentrated brine, untreated effluent, or fugitive toxic emissions lacking a safe downstream receiver (never folded into `benign_dissipation`).
- **Shared Basin Common-Pool Cap:** When multiple independent micro-nuclei share one finite aquifer or receiving watershed, cumulative withdrawals $\sum_j w_j$ MUST stay within verified safe basin yield $W_{\text{safe}}$ under obligational Cross-Boundary Return Agreements ([`../legal/templates/cross-boundary-return-agreement.md`](../legal/templates/cross-boundary-return-agreement.md)) — pairwise `mycelium` continuation receipts alone cannot cap a shared pool.

## 2. Paid Maintenance Floor & Bonded Waiver Envelope

- **`DOM-DEV-003` — Paid Maintenance Floor & Bonded Auto-Expiring Waiver:** Every operational period MUST satisfy $\text{funded\_maintenance\_hours} \ge \text{required\_maintenance\_hours}$. Any temporary maintenance-deficit waiver (`DEV-BAL-03`) is valid **only** when paired with:
  1. An upfront **escrowed First-Loss Remediation Bond** covering worst-case repair cost (no unfunded promises by conflicted insiders);
  2. A fail-closed **`expires_on_domain_clock <= 180` days** auto-sunset reverting to baseline without a vote; and
  3. Counter-signature from a **non-conflicted Root or independent watershed witness** whenever soil, cistern, or shared aquifer floors are affected.

## 3. Non-Aggregable Six-Capital Vector (`SYN-025`)

Every assessment exchanges `ecological`, `social`, `human`, `cultural_intellectual`, `infrastructural`, and `financial`: *(1)* never collapsed into `total_score` or unmeasured `multiplier`; *(2)* `absent ≠ 0` (`"not_estimated"` rather than bare zero); *(3)* explicit `scale`, `basis`, `unit`, and `living_floor_breached`; *(4)* any verified floor breach (`DOM-SOC-005`) returns `blocked_by_floor_breach`.

## 4. Formal Pass / Fail Counterexample Table

| Case ID | Input Condition | Expected Outcome | Named Invariant |
|---|---|---|---|
| `DEV-BAL-01` | Water: `open 100 + in 20 + prod 30 = use 60 + coupled 25 + exp 10 + benign_diss 15 + uncoupled 0 + close 40`, $\tau = 0.5$ | `valid` | Conservation satisfied |
| `DEV-BAL-02` | Inflows `150`, outflows `142`, $\tau = 0.5$ ($\varepsilon = 8$) | `invalid` | `RESIDUAL_EXCEEDS_TOLERANCE` |
| `DEV-BAL-03` | `required_maintenance_hours = 120`, `funded_maintenance_hours = 80`, no bonded auto-expiring witness-signed waiver | `invalid` | `MAINTENANCE_DEFICIT` |
| `DEV-BAL-04` | Payload carries `total_score: 84` or bare `ecological: 0` when unassessed | `invalid` | `AGGREGATE_SCORE_FORBIDDEN` / `BARE_NUMBER_FORBIDDEN` |
| `DEV-BAL-05` | `financial` surplus positive, verified `ecological.living_floor_breached = true` | `blocked_by_floor_breach` | `NON_AVERAGEABLE_FLOOR` |
| `DEV-BAL-06` | Brine / landfill / untreated sewage export categorized under `benign_dissipation` instead of `uncoupled_burden` | `invalid` | `HIDDEN_UNCOUPLED_BURDEN` |
| `DEV-BAL-07` | Sum of 10 valid local parcel withdrawals exceeds verified safe basin yield $W_{\text{safe}}$ | `invalid` | `BASIN_COMMON_POOL_EXCEEDED` |
