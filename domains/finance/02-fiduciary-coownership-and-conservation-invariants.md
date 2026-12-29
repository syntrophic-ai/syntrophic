<!--
provenance:
  source: consolidated from syntrophic-finance specs/02 & RS-001 conservation axioms (living/decisions/0002)
  claim-status: proposal
  operational-status: specified
  pace-layer: 3-ecosystem
  last-reviewed: 2026-12-29
-->

# 02 — Compliant Fractional Co-Ownership & Fiduciary Conservation Invariants

## 1. Jurisdiction-Real Fractional Instrument Families (`SYN-011`)

When paired with [`../legal/`](../legal/README.md), three mature instrument families support compliant fractional participation in productive local ecosystems:

1. **Fiduciary Beneficiary Positions (*Derechos Fideicomisarios* / Beneficial Interests):** Fractional positions in a bank or patrimonial *fideicomiso*, supporting `weekly_share`, `daily_share`, or `fractional_share` unit classes with explicit `stay` vs. `yield` annual period elections.
2. **Community Investment Trusts (CITs) & Real Estate Investment Cooperatives (REICs):** Accessible community ownership vehicles (drawing on precedents such as East Portland CIT and Northeast Investment Cooperative) enabling local residents to participate in neighborhood storefronts and mixed-use buildings.
3. **Permissioned Compliant Digital Registers (e.g., ERC-3643 / Regulated Transfer Agents):** Where digital rails lower settlement overhead, tokens function strictly as **identity-gated mirrors of lawful fiduciary or cooperative positions** — never anonymous bearer instruments claiming regulatory immunity.

## 2. Formal Fiduciary State-Transition & Conservation Axioms (`RS-001`)

Synthetic 12-event *fideicomiso* replay tests ([`RS-001`](../../living/reality-signals/RS-001-fideicomiso-dual-clock-and-detached-proof.md)) surfaced three structural invariants required in any production ledger implementation:

1. **Split Issuance vs. Transfer Conservation:** Let $S_{\text{total}}$ be a trust's authorized total supply and $u_i$ be units held in position $i$:
   - During multi-tranche subscription (`position_issued`, `holder_verified`): $\sum_i u_i \le S_{\text{total}}$ (prevents `UNITS_OVERISSUED` without prematurely blocking partial tranches).
   - Across all secondary transfers and closed-period events: $\sum_i u_i = S_{\text{total}}$ (strict unit conservation).
   - Active position floor: every non-retired position holds $u_i \ge 1$ (`ZERO_UNIT_POSITION`); fully exited positions archive rather than delete so historical period-election audits remain intact.
2. **Dual-Clock Transfer & Lockup Gate (`SYN-026`):** Every position carries `transfer_rule` (`open_member | pre_authorized | kyc_restricted | non_transferable`) and optional `lockup_until` (`YYYY-MM-DD`). Transfers under `kyc_restricted` require verified recipient status; transfers with `event.legal_clock < position.lockup_until` reject deterministically regardless of UTC `wall_clock`.
3. **Detached Cryptographic & Notarial Proof Envelope (`Seam 2`):** Canonical event bytes never contain embedded `sig` fields. Signatures from holders, transfer agents, and bank *fiduciarios* sit in an outer `proofs[]` envelope referencing `SHA-256(canonicalPayload)`. Production implementations **must** verify real asymmetric cryptographic signatures (e.g., Ed25519 / WebAuthn / qualified notarial PKI) — mock string digests are strictly forbidden outside explicitly labeled test stubs.

## 3. Formal Pass / Fail Counterexample Table

| Case ID | Input Condition | Expected Outcome | Named Invariant |
|---|---|---|---|
| `FIN-FID-01` | Partial tranche: 40 units issued of `total_supply = 100` (`position_issued`) | `valid` | Issuance bound $\sum u_i \le S_{\text{total}}$ |
| `FIN-FID-02` | Tranche issuance attempts 105 cumulative units when `total_supply = 100` | `invalid` | `UNITS_OVERISSUED` |
| `FIN-FID-03` | Secondary transfer alters $\sum u_i$ from `100` to `99` | `invalid` | `UNITS_CONSERVATION_BREACH` |
| `FIN-FID-04` | Transfer occurs at `legal_clock: "2027-01-10"` when `lockup_until: "2027-06-01"` | `invalid` | `LOCKUP_ACTIVE` |
| `FIN-FID-05` | Embedded `sig` inside payload object or unverified mock signature accepted as verified | `invalid` | `DETACHED_ENVELOPE_VIOLATION` / `UNVERIFIED_SIGNATURE` |
