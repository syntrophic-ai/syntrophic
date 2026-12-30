<!--
provenance:
  source: consolidated from mycelium PRINCIPLES.md, ONTOLOGY.md & decisions/0002/0007/0008 (living/decisions/0002)
  claim-status: proposal
  operational-status: specified
  pace-layer: 3-ecosystem
  last-reviewed: 2026-12-29
  falsified-if: peer-graph deployments show verifier-relative continuation chains cannot distinguish Sybil self-citation rings or fail to surface signed Algedonic Challenge Receipts across >=3 independent peer groups
-->

# 01 — Continuation Principles, Horizontal Ecotypes & Algedonic Challenge Receipts

- **`DOM-MYC-001` — Verifier-Relative Continuation & Horizontal `Ecotype` Adoption:** Independent organizations adopt winning `Spore` or `Ecotype` adaptations laterally by citing their receipt via `continues` without a central registry or approval bottleneck.
- **`DOM-MYC-002` — Signed Algedonic Challenge Receipts (`TP-05`):** Any affected resident or downstream steward may emit a detached-signed Challenge Receipt flagging an unaddressed floor breach or greenwashed conformance claim directly into peer trust graphs — requiring no central repo PR merge to be visible.
- **`DOM-MYC-003` — Non-Obligational Boundary Routing:** `mycelium` deliberately refuses obligational asset state, tokens, or basin-wide aquifer quotas — routing shared finite watershed caps explicitly to [`../legal/templates/cross-boundary-return-agreement.md`](../legal/templates/cross-boundary-return-agreement.md) and [`../finance/`](../finance/README.md).

## 1. Protocol Compass

Independent organizations — farms, cooperatives, research labs, hospitality operators, civic trusts, and software participants — need to corroborate shared cross-feeding work **without** handing sovereignty to one central registry, token, or platform gatekeeper.

Drawing strictly as a bounded structural analogy on mycorrhizal topology (`analogy`: fungi route signals and nutrients across distinct species without central command, while never proving automatic human harmony), **`mycelium`** specifies **proof through downstream continuation**:

1. **Cross-Reference Core Grammar Once:** Entities (`SYN-020`), standing relations vs. crossings (`SYN-021`), the Impossible-Alone Test (`SYN-022`), the `RTOC` cycle (`SYN-023`), three boundary natures (`SYN-024`), Six-Capital Vector (`SYN-025`), and Dual Clocks (`SYN-026`) live canonically in [`../../02-GRAMMAR.md`](../../02-GRAMMAR.md).
2. **Receipts Cite Work, Not Prices:** A transformation yields a **receipt** — an attributable statement that an interaction occurred, signed outside canonical payload bytes (`Seam 2`). Downstream work corroborates an upstream receipt by citing it via `continues`.
3. **Verifier-Relative Corroboration (`SYN-027`):** There is no global truth score or central authority directory. Each verifier $V$ independently evaluates whether downstream citations traverse issuers along trust paths recognized by $V$.
4. **Two Hard Epistemic Limits:**
   - Every continuation chain carries an **uncorroborated frontier** (its most recent leaf events).
   - **Topology is never price or value:** Citation count or chain depth demonstrates *use*, never a quantity of monetary or multi-capital value created — and never an unmeasured multiplier.

## 2. Clean Non-Obligational Boundary (`SYN-024`)

`mycelium` handles **informational** receipt exchange and attributable witness pointers for **material** handoffs (which hit software's hard epistemic ceiling: software records only witness claims, never physical soil or goods directly).

`mycelium` deliberately refuses to hold bilateral legal or financial **obligational** state, protocol tokens, or DAO governance. Wherever two participants require enforceable contracts, trusts, fractional ownership, or mutual-credit balances, those duties route explicitly to [`../legal/`](../legal/README.md) and [`../finance/`](../finance/README.md).

## 3. Formal Pass / Fail Counterexample Table

| Case ID | Input Condition | Expected Outcome | Named Invariant |
|---|---|---|---|
| `MYC-CON-01` | Peer $B$ emits detached-signed receipt citing peer $A$'s receipt along a path trusted by verifier $V$ | `corroborated_for_V` | Verifier-relative continuation |
| `MYC-CON-02` | Receipt chain has high citation depth and report infers an unmeasured value multiplier from topology | `invalid` | `TOPOLOGY_IS_NOT_PRICE` |
| `MYC-CON-03` | Peer presents valid `mycelium` receipt alone as proof of legal land title or escrow release | `invalid` | `OBLIGATIONAL_BOUNDARY_REQUIRED` |
| `MYC-CON-04` | Software log claims direct physical proof of soil carbon without named sensor/human witness | `invalid` | `MATERIAL_WITNESS_REQUIRED` |
| `MYC-CON-05` | Sybil cluster self-cites receipts exclusively inside untrusted keys relative to verifier $V$ | `uncorroborated_for_V` | Verifier-relative trust bound |
| `MYC-CON-06` | Affected Role-3 steward broadcasts detached-signed Algedonic Challenge Receipt citing an acute floor breach; claiming node hides it | `challenge_visible_uncorroborated` | `ALGEDONIC_CHALLENGE_PROPAGATES` |
