<!--
provenance:
  source: consolidated from syntrophic-legal specs/03 & Seam 1-2/4 invariants (living/decisions/0002)
  claim-status: proposal
  operational-status: specified
  pace-layer: 3-ecosystem
  last-reviewed: 2026-12-29
  falsified-if: a dual-clock act, bonded variance envelope, or verifier-relative conformance bundle fails evidentiary audit under applicable electronic-signature or notarial statute
-->

# 03 — Dual-Clock Institutional Acts, Mutation Envelopes & Conformance Receipts

- **`DOM-LEG-003` — Dual-Clock Detached-Envelope Institutional Act:** Separates Descriptive Claims (`established | contested | falsified`) from Institutional Acts (`valid | void`), enforces `legal_clock` windows and detached outer `proofs[]`, and bars machine intelligence-only authorization (`Seam 1`).
- **`DOM-LEG-004` — Bonded Trial / Mutation Envelope:** Any local rule variation, `EXP-*` field experiment, or `DEV-BAL-03` maintenance waiver is `valid` only when walled inside Layer-2 risk capital (zero Root recourse), backed by an upfront escrowed First-Loss Remediation Bond, and carrying a fail-closed `expires_on_domain_clock` auto-sunset reverting to baseline without a committee vote.
- **`DOM-LEG-005` — Verifier-Relative Conformance Co-Signing (`TP-05`):** Replaces central global certification with a verifier-checkable receipt bundle co-signed by Role-3 affected inhabitants and an independent material witness (`SYN-024`), carrying zero unanswered acute Algedonic Challenge Receipts.

## 1. Descriptive Claims vs. Institutional Acts (`Seam 4`)

Legal and governance specifications separate two speech acts:
- **Descriptive Claims** (*"Aquifer drawdown remained below 4% in dry season 2026"*): evaluated as `established | contested | falsified`, carrying measurement basis and witness attribution.
- **Institutional Acts** (*"Charter ratified"*, *"Position transferred"*, *"Return covenant invoked"*, *"Office recalled"*): evaluated as **`valid` or `void`** against constituted authority, dual-clock windows, and risk-isolation clauses.

## 2. Dual-Clock Time (`SYN-026`)

Every consequential Institutional Act records two independent timestamps:
- `wall_clock` — ISO-8601 UTC timestamp (`YYYY-MM-DDTHH:mm:ss.sssZ`) for computational ordering; and
- `legal_clock` — ISO-8601 calendar/business date (`YYYY-MM-DD`) in the governing jurisdiction, against which statutory notice windows (`legal_clock - notice_given_legal_clock >= required_notice_days`), cooling-off periods, lockups, and notarial formalizations are evaluated.

## 3. Detached Proof Envelopes (`Seam 2`) & The Agent Rule (`Seam 1`)

1. **Detached Signatures & Notarial Seals:** Canonical act payloads NEVER embed `sig`, `signature`, or `notary_seal` inside payload bytes. Signatures and notarial attestations sit in an outer `proofs[]` envelope referencing `SHA-256(canonicalPayload)` using a real, audited cryptographic or statutory-notarial scheme selected by the implementing jurisdiction (never mock string stubs).
2. **Accountable Authorizing Actors (`Seam 1`):** A software or machine intelligence participant may draft or simulate an act, but any binding Institutional Act whose `authorizing_actors[]` lacks at least one `human_individual` or `constituted_organization` is **`void` (`AI_CANNOT_AUTHORIZE_LEGAL_ACT`)**.

## 4. Formal Pass / Fail Counterexample Table

| Case ID | Input Condition | Expected Outcome | Named Invariant |
|---|---|---|---|
| `LEG-ACT-01` | Four-role stack with all 4 roles constituted, risk-isolation clauses explicit, financing trade-offs disclosed | `valid` | Four-role stack satisfied |
| `LEG-ACT-02` | Arbiter claims permanent unenumerated mandate or requires arbiter approval for participant exit | `void` | `ARBITER_UNSCOPED` / `ARBITER_BLOCKS_EXIT` |
| `LEG-ACT-03` | Amendment requiring `30` days notice executed at `legal_clock - notice_given_legal_clock = 14` days (even if UTC server clock differs across timezone) | `void` | `NOTICE_WINDOW_UNSATISFIED` |
| `LEG-ACT-04` | Institutional Act whose only entry in `authorizing_actors[]` has `kind: "software_ai_participant"` | `void` | `AI_CANNOT_AUTHORIZE_LEGAL_ACT` |
| `LEG-ACT-05` | Signature field embedded inside canonical payload object, or proof digest mismatches `SHA-256(canonicalPayload)` | `void` | `DETACHED_ENVELOPE_VIOLATION` / `PROOF_DIGEST_MISMATCH` |
| `LEG-ACT-06` | Scale-1 zero-custody direct-settlement clause claiming platform holds supplier escrow funds or unilateral confirmation | `void` | `SCALE1_ZERO_CUSTODY_BOUNDARY_BREACH` |
| `LEG-ACT-07` | Operational rule variance or maintenance waiver omits upfront First-Loss Remediation Bond or `expires_on_domain_clock` auto-sunset | `void` | `UNBONDED_OR_PERMANENT_VARIANCE_VOID` |
| `LEG-ACT-08` | Entity claims active Syntrophic Conformance without Role-3 + independent witness co-signatures or while ignoring an acute Algedonic Challenge Receipt | `void` | `UNCORROBORATED_CONFORMANCE_CLAIM` |
