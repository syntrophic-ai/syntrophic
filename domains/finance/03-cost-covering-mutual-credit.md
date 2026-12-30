<!--
provenance:
  source: consolidated from syntrophic-finance specs/03 & cost-covering credit correction (living/decisions/0002)
  claim-status: proposal
  operational-status: specified
  pace-layer: 3-ecosystem
  last-reviewed: 2026-12-29
  falsified-if: active mutual-credit circles applying cost-covering clearing fees suffer >10% annual member default rates or require undocumented subsidies to cover clearing operations across >=2 years
-->

# 03 — Federated Cooperative Pooling & Cost-Covering Mutual Credit

## 1. Local Liquidity Priced at Transparent Operating Cost (`SYN-006`)

- **`DOM-FIN-006` — Cost-Covering Zero-Sum Principal Clearing:** Comparative precedents including Switzerland's **WIR Bank** (1934), Sardinia's **Sardex** B2B circuit (2009), **JAK** cooperative banking, and **Mondragón's** *Caja Laboral* / *Laboral Kutxa* `[established: historical record]` demonstrate that mutual and cooperative credit supply counter-cyclical working liquidity — **by covering real clearing, operating, IT, and bad-debt reserve costs transparently**, rather than pretending credit administration is costless.

*(Correction Note per `living/decisions/0002`: Earlier drafts inaccurately described these precedents as strictly free of interest. In reality, Mondragón's Caja Laboral operates on interest-bearing cooperative credit, and both WIR Bank and Sardex fund clearing operations and risk reserves via transparent service, membership, or cost-covering fees.)*

## 2. Formal Mutual-Credit Clearing Invariants

For any clearing circle of $N$ participating accounts starting at $b_i = 0$:

1. **Strict Zero-Sum Principal Conservation:** Every transfer of value $v > 0$ from member $A$ to member $B$ updates $b_A \leftarrow b_A - v$ and $b_B \leftarrow b_B + v$ (with transparent operating/clearing fees accounted explicitly in a separate fee/reserve ledger entry so principal clearing remains exact):
   $$\sum_{i=1}^{N} b_i \equiv 0$$
2. **Turnover-Bounded Exposure Limits:** Every member carries bounded negative floor and positive accumulation ceiling proportional to verified productive capacity offered into the circle:
   $$b_{\min,i} \le b_i \le b_{\max,i}$$
3. **Cost-Covering Transparency (No Unmeasured Multipliers):** Credit pricing discloses principal repayment plus explicit clearing, operating, audit, and bad-debt reserve costs — banning unmeasured value multipliers and hidden compounding penalty spirals.
4. **Transport Independence:** Accounting invariants hold identically across web APIs, local cooperative servers, or signed offline-resilient vouchers during grid outages (with real cryptographic signing required in production).

## 3. Scale-2 Federation (Mondragón Lineage, `SYN-012`)

As multiple Scale-1 micro-nuclei mature, second-degree cooperative pools federate shared working capital, emergency mutual-aid reserves, and R&D budgets — governed under `domains/legal/`'s Arbiter Test (`SYN-028`) so every member cooperative retains transparent books and exit rights.

## 4. Formal Pass / Fail Counterexample Table

| Case ID | Input Condition | Expected Outcome | Named Invariant |
|---|---|---|---|
| `FIN-MC-01` | $A$ pays $B$ `120` within limits; fee `2` recorded separately in reserve ledger; $\sum b_i = 0$ | `valid` | Zero-sum clearing satisfied |
| `FIN-MC-02` | Transfer updates $b_A$ by `-120` and $b_B$ by `+118` without accounting for the `2` difference | `invalid` | `CLEARING_ZERO_SUM_BREACH` |
| `FIN-MC-03` | Transfer pushes $b_A = -600$ below turnover-bounded limit $b_{\min,A} = -500$ | `invalid` | `CREDIT_LIMIT_EXCEEDED` |
| `FIN-MC-04` | Settlement carries opaque unmeasured `multiplier` or undisclosed compounding fee | `invalid` | `UNMEASURED_MULTIPLIER_FORBIDDEN` |
