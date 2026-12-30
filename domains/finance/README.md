<!--
provenance:
  source: consolidated from syntrophic-finance CHARTER & README (living/decisions/0002)
  claim-status: proposal
  operational-status: specified
  pace-layer: 3-ecosystem
  last-reviewed: 2026-12-29
-->

# Domain: Finance — Ontological Primitives & Conservation Invariants

> **Disclosure:** All specifications in `domains/finance/` describe **proposed economic and accounting primitives** (`claim-status: proposal`, `operational-status: specified`). Syntrophic holds zero live custodial funds and executes zero live fractional settlements today. This is not investment, securities, or tax advice.

Anchored upstream in [`../../01-NUCLEUS.md`](../../01-NUCLEUS.md), [`../../02-GRAMMAR.md`](../../02-GRAMMAR.md), [`../../03-INTERSECTIONS.md`](../../03-INTERSECTIONS.md), and [`../../VOCABULARY.md`](../../VOCABULARY.md).

- **Claim Status:** `proposal` · **Operational Status:** `specified` · **License:** CC BY-SA 4.0
- **Concept IDs:** `SYN-006`, `SYN-010`, `SYN-011`, `SYN-012`, `SYN-024`, `SYN-025`, `SYN-026`, `SYN-028`
- **One Irreducible Commitment:** Specify **maintenance-first coupled capital waterfalls, Scale-1 zero-custody direct settlement, formal fractional fiduciary conservation axioms, and cost-covering mutual-credit clearing rules** — zero mock cryptographic JS packages on `main` while production financial infrastructure builds out separately.

## Module Index

| File | Scope |
|---|---|
| [`01-two-layer-coupled-capital-waterfall.md`](01-two-layer-coupled-capital-waterfall.md) | Coupled Stewardship Root + Fractional Market Canopy, 4-tier waterfall conservation ($G = T_1 + T_2 + T_3 + T_4$), Scale-1 zero-custody direct settlement, and explicit financing trade-offs |
| [`02-fiduciary-coownership-and-conservation-invariants.md`](02-fiduciary-coownership-and-conservation-invariants.md) | Compliant fractional instruments, `RS-001` split issuance-vs-transfer conservation axioms, Dual-Clock lockups, detached proof envelope spec, and counterexample table |
| [`03-cost-covering-mutual-credit.md`](03-cost-covering-mutual-credit.md) | Cost-covering federated mutual credit (principal plus transparent clearing/operating costs), strict zero-sum clearing ($\sum b_i \equiv 0$), turnover-bounded limits, and counterexample table |

## Explicit Non-Goals (Delegated Across Seams)

- **No unbacked speculative tokenomics or fabricated multipliers:** `04-REALITY-LAW.md` permanently bars unmeasured multipliers and guaranteed-APY claims decoupled from real operating cashflows and securities compliance.
- **No statutory entity formation or legal opinions:** Trust deeds, fiduciary charters, foundation statutes, cooperative bylaws, and securities filings live in [`../legal/`](../legal/README.md).
- **No physical site balance or coupling matching:** Material balances and Silence Gates live in [`../development/`](../development/README.md).

## Upward Reality Signals

Unit-economic stress tests, custody and money-transmitter boundaries, liquidity/redemption friction, compliance costs, and insolvency edge cases propagate upward to [`../../living/reality-signals/`](../../living/reality-signals/TEMPLATE.md) (see [`RS-001`](../../living/reality-signals/RS-001-fiduciary-dual-clock-and-detached-proof.md) and [`RS-003`](../../living/reality-signals/RS-003-coastal-hospitality-zero-custody-and-biosphere-locks.md)).
