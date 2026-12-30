<!--
provenance:
  source: Ostrom polycentric commons principles, SYN-016 harm threshold & living-floor adjudication (living/decisions/0003)
  claim-status: proposal
  operational-status: specified
  pace-layer: 3-ecosystem
  last-reviewed: 2026-12-29
  falsified-if: >=2 Scale-1 communities applying the 3-tier ladder report >4 hours/month mandatory governance overhead per resident for routine friction, or two-witness adjudication fails to block spurious ideological vetoes while protecting verified safety breaches
-->

# 03 — Graduated Sub-Threshold Conflict Repair & Floor Adjudication

## 1. Protecting Unhurried Evenings Below the Threshold of Harm

Two opposite governance failures sink intentional communities: endless late-night consensus meetings over minor everyday friction (founder and family burnout), and ignoring rising friction until it erupts past the [`SYN-016`](../../01-NUCLEUS.md) Threshold of Harm.

- **`DOM-SOC-004` — Ostrom-Style Graduated Sub-Threshold Conflict Repair:** Everyday disagreements below `SYN-016` (routine operational friction, shift handoffs, shared toolshops, common-space upkeep, scheduling drift) route through a three-tier ladder **before** escalating to whole-community votes:
  1. **Tier 1 — Direct Peer Repair:** Time-boxed direct conversation or written boundary adjustment between the involved parties (zero assembly agenda item).
  2. **Tier 2 — Bounded Steward / *Mayordomo* Facilitation:** One compensated rotating steward facilitates a structured repair agreement with clear measurable terms and a short review date.
  3. **Tier 3 — Independent Peer Panel or Non-Punitive Exit:** Only unresolved recurring disputes reach a term-bounded, recallable peer panel (`SYN-028`) — or either party exercises non-punitive exit/distance without shaming.
  - **Acute Harm Bypass:** Any credible threat to bodily/psychological integrity, basic civil rights, or ecological regenerative capacity (`SYN-016`) bypasses Tiers 1–3 immediately into protective safety action — **protection precedes reconciliation**.

## 2. Consequence-Adjacency Standing & Non-Ecological Floor Adjudication

- **`DOM-SOC-005` — Consequence-Adjacency Standing & Two-Witness Non-Ecological Floor Adjudication:**
  1. **Materially Affected Standing (`SYN-017`):** Before rule changes occur, standing derives from three checkable adjacency rings rather than ad-hoc popularity or hostile outside vetoes: *(a) Dwelling/Tenure* (residents and long-term leaseholders), *(b) Livelihood/Operations* (active workers and contracted partners), and *(c) Shared Commons* (neighbors sharing an aquifer, drainage outflow, or access corridor under measurable thresholds).
  2. **Adjudicating `Social`, `Human`, and `Cultural` `living_floor_breached` Flags:** Ecological floors cite physical thresholds (aquifer level, effluent limits). Because a single weaponized `living_floor_breached: true` freezes Canopy distributions (`DOM-FIN-002`), non-ecological floor breaches require **(i) a pre-chartered observable indicator** (e.g., statutory labor/safety violation, missed wage payment, forced eviction threat, revoked minority-dissent access), and **(ii) two independent attributable witness records** (or one statutory/regulatory notice) — never ordinary ideological disagreement (`SYN-016`). Acute physical safety emergencies trigger temporary pause pending immediate review.

## 3. Formal Pass / Fail Counterexample Table

| Case ID | Input Condition | Expected Outcome | Named Invariant |
|---|---|---|---|
| `SOC-GOV-01` | Routine operational friction (shift handoffs, shared toolshop, common-space upkeep) resolved at Tier 2 via rotating steward facilitation | `valid` | `GRADUATED_REPAIR_APPLIED` |
| `SOC-GOV-02` | Credible bodily-safety threat routed into a 2-week peer mediation circle before protective separation | `invalid` | `SYN016_PROTECTION_BYPASSED` |
| `SOC-GOV-03` | Single participant flips `cultural_intellectual.living_floor_breached = true` over an aesthetic design disagreement, halting all distributions | `invalid` | `UNCORROBORATED_IDEOLOGICAL_VETO` |
| `SOC-GOV-04` | Two independent attributable witnesses document missed statutory rest/wage safety floor, triggering protective distribution pause | `blocked_by_floor_breach` | `TWO_WITNESS_FLOOR_VERIFIED` |
| `SOC-GOV-05` | Neighbor sharing aquifer boundary excluded from standing vote on upstream groundwater extraction increase | `invalid` | `CONSEQUENCE_ADJACENCY_OMITTED` |
