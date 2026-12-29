<!--
provenance:
  source: consolidated from syntrophic-development specs/02 & balance invariants (living/decisions/0002)
  claim-status: proposal
  operational-status: specified
  pace-layer: 3-ecosystem
  last-reviewed: 2026-12-29
-->

# 02 — Conserved Material Balances & Six-Capital Vector Invariants

## 1. Conserved Physical Stock-Flow Law (`Seam 3`)

To prevent double-counting internal recycling as miraculous free creation (`04-REALITY-LAW.md`), every tracked physical resource stream (water in $\text{m}^3$, organic biomass in $\text{kg}$, electrical energy in $\text{kWh}$) across a defined boundary and period MUST satisfy strict conservation:

$$\text{opening} + \text{imports} + \text{local\_production} = \text{internal\_use} + \text{coupled\_transfers} + \text{exports} + \text{dissipative\_sinks} + \text{closing} + \varepsilon$$

with the tolerance bound:

$$|\varepsilon| \le \tau_{\text{declared}}$$

Where:
- `residual_error` ($\varepsilon$) must remain within the declared measurement tolerance ($\tau_{\text{declared}}$) for that sensor or audit method.
- `coupled_transfers` record syntrophic waste-to-resource handoffs (`SYN-006`, `SYN-023`) explicitly so downstream use of an upstream residual is auditable without hiding thermodynamic losses (`dissipative_sinks`).
- Four nested boundaries remain distinct: *(1) Site parcel*, *(2) Shared watershed/aquifer*, *(3) Regional trade boundary*, and *(4) Displaced upstream/downstream impact*.

## 2. Paid Maintenance Floor

Living corridors, wetlands, agroforestry rows, subterranean cisterns, and cooperative buildings decay when designs assume inexhaustible unpaid volunteer labor. Every operational period record MUST satisfy:

$$\text{funded\_maintenance\_hours} \ge \text{required\_maintenance\_hours}$$

Any plan falling below `required_maintenance_hours` fails validation (`MAINTENANCE_DEFICIT`) unless an explicit, time-bounded risk waiver and funded remediation schedule are attached and signed by accountable stewards.

## 3. Non-Aggregable Six-Capital Vector (`SYN-025`)

Every stage assessment exchanges the canonical **Six-Capital Vector**:
`ecological`, `social`, `human`, `cultural_intellectual`, `infrastructural`, `financial`.

1. **Never Aggregated:** Any payload carrying a collapsed `total_score`, composite index, or unmeasured `multiplier` is invalid (`AGGREGATE_SCORE_FORBIDDEN`).
2. **Absent $\ne$ Zero:** Unassessed capitals must be omitted or marked `"not_estimated"` — never recorded as `0` or a bare number (`BARE_NUMBER_FORBIDDEN`).
3. **Scale & Epistemic Basis Required:** Every assessed entry declares `scale` (`parcel | corridor | district | watershed | bioregion`), `basis` (`measured | estimated | self-reported | modeled`), `unit` (when absolute), and `living_floor_breached` (`boolean`).
4. **Non-Averageable Harm Floor:** If any assessed capital reports `living_floor_breached: true`, overall viability is `blocked_by_floor_breach` regardless of financial or infrastructural surplus elsewhere.

## 4. Formal Pass / Fail Counterexample Table

| Case ID | Input Condition | Expected Outcome | Named Invariant |
|---|---|---|---|
| `DEV-BAL-01` | Water stream: `opening 100 + imports 20 + prod 30 = use 60 + coupled 25 + exports 10 + sinks 15 + closing 40`, $\tau = 0.5$ ($\varepsilon = 0$) | `valid` | Conservation satisfied |
| `DEV-BAL-02` | Same inflows (`150`) with outflows summing to `142`, $\tau = 0.5$ ($\varepsilon = 8$) | `invalid` | `RESIDUAL_EXCEEDS_TOLERANCE` |
| `DEV-BAL-03` | `required_maintenance_hours = 120`, `funded_maintenance_hours = 80`, no signed waiver | `invalid` | `MAINTENANCE_DEFICIT` |
| `DEV-BAL-04` | Six-Capital payload containing `total_score: 84` or `ecological: 0` (bare number when unassessed) | `invalid` | `AGGREGATE_SCORE_FORBIDDEN` / `BARE_NUMBER_FORBIDDEN` |
| `DEV-BAL-05` | `financial` surplus positive, `ecological.living_floor_breached = true` | `blocked_by_floor_breach` | `NON_AVERAGEABLE_FLOOR` |
