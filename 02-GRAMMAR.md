<!--
provenance:
  source: distilled from mycelium/ONTOLOGY.md, covest-substrate, and Syntrophic-Futures (living/decisions/0001)
  claim-status: proposal
  operational-status: specified
  pace-layer: 2-constitutional
  last-reviewed: 2026-12-20
-->

# 02 — The Shared Grammar

This document states the bare conceptual language of a syntrophic system—the minimal set of entities, relations, cycles, boundaries, capitals, and temporal rules shared across all Syntrophic literature and software. It cites [`01-NUCLEUS.md`](01-NUCLEUS.md) and deliberately stays in prose: wire schemas, database tables, legal clauses, and smart-contract interfaces belong in independent domain repositories where real operational constraints shape them.

---

## 1. Five Kinds of Entity (`SYN-020`)

Every Syntrophic model recognizes five primary entity kinds without privileging silicon over people or corporations over communities:

1. **Agent:** Any acting or stewarded participant—a human individual, a household, a constituted organisation (cooperative, company, trust, municipality), a software/AI participant, or a formally represented ecological body (such as a watershed trust).
2. **Resource:** Any stock, input, residual, capability, or flow—water, soil carbon, housing stock, capital, compute, craft skill, or verified knowledge. Naming something a resource implies no market price.
3. **Process:** Work or metabolism that takes resources in and yields transformed outputs—fermenting grain, hosting guests, restoring a riparian corridor, clearing mutual credit, or running a system-dynamics simulation.
4. **Relationship:** A standing structural connection between two or more entities that persists across individual transactions.
5. **Cycle:** A recurring closed or spiralling loop of transformation among **two or more** distinct agents. A single isolated actor is never a syntrophic cycle.

---

## 2. Four Relationship Shapes: Standing Relations vs. Crossings (`SYN-021`)

A **standing relation** is the durable architecture between participants; a **crossing** is a discrete transfer, payment, shipment, or message occurring at a specific moment. One standing relation generates many crossings over its lifetime, and the two must never be collapsed into a single taxonomy.

Four standing relationship shapes anchor syntrophic design:

- **Waste-to-Resource (Cross-Feeding):** One participant's residual, byproduct, or excess capacity becomes another participant's primary input—pulling upstream work into thermodynamic or economic viability (`01-NUCLEUS.md` §1).
- **Complementary Function:** Distinct capabilities combine to achieve an outcome passing the **Impossible-Alone Test** (`SYN-022`)—work that none of the participants could perform or sustain in isolation.
- **Mutual Benefit:** Bidirectional exchange strengthening the viable capacity of all participating parties.
- **Shared Infrastructure:** Common facilities, protocols, credit pools, land trusts, or open memory reducing per-participant overhead while increasing collective resilience.

Naming a relationship describes its **geometry**, never its automatic moral goodness or financial valuation. Every actual relationship remains answerable to measured outcomes and affected standing.

---

## 3. The Metabolic Cycle: `Receive → Transform → Offer → Connect` (`SYN-023`)

Across ecology, enterprise, finance, and knowledge commons, syntrophic circulation moves through four ordered states, returning to `Receive` at a higher level of systemic capacity:

1. **Receive:** Take in energy, materials, capital, signals, or inherited conditions with honest accounting of origin.
2. **Transform:** Add structure, care, craft, purification, or insight through real work.
3. **Offer:** Make the transformed output—and any remaining residual—legibly available to the surrounding network. (*Note:* `Offer` here names a phase in a metabolic recurrence, not a binding commercial quote.)
4. **Connect:** Couple that output to a downstream receiver whose consumption pulls the next turn of the cycle forward.

Where an irreducible residual has no safe downstream receiver yet, the system must contain, minimize, and visibly account for it—never hiding uncoupled waste behind circular rhetoric.

---

## 4. Three Boundary Natures (`SYN-024`)

When value, commitments, or signals cross between participants, what crosses has one of three distinct natures. Respecting the difference prevents both technocratic illusions and architectural dead ends:

- **Informational:** Bytes, models, designs, and messages. Software can carry, verify, and reproduce the whole crossing directly.
- **Material:** Physical matter, land, water, food, human labour, and embodied care. **Software cannot witness physical reality directly** `[established: epistemic boundary]`—it can only record attributable claims, sensor readings, and human/third-party witness statements that a physical event occurred.
- **Obligational:** Changes in what two or more parties legally, financially, or civically owe one another—property titles, trust beneficiary positions, fractional revenue-share rights, credit balances, Return Agreements, and council mandates. Obligational state belongs jointly to its parties under explicit legal and governance rules; bare transport protocols (`mycelium`) deliberately stay free of it, routing obligational truth cleanly to `syntrophic-legal` and `syntrophic-finance` substrates.

---

## 5. The Six-Capital Vector (`SYN-025`)

To prevent single-metric extraction—where financial gain masks soil exhaustion, cultural erasure, or community burnout—Syntrophic systems evaluate flows across **six canonical capitals**:

1. **Ecological (Natural):** Watersheds, soil fertility, biodiversity, carbon/nutrient cycles, biophysical regenerative capacity.
2. **Social:** Reciprocal trust, neighbourhood cohesion, mutual-aid networks, conflict-healing capacity.
3. **Human:** Physical and psychological health, lived skill, agency, care capacity, dignity.
4. **Cultural & Intellectual:** Living traditions, open scientific memory, shared designs, craft heritage, artistic vitality.
5. **Infrastructural (Manufactured):** Shelter, corridors, energy/water utilities, tools, civic spaces, digital substrates.
6. **Financial:** Liquid capital, credit, reserves, fractional equity, productive cashflows.

*(Profile Note: Lightweight inter-organisational protocols such as `mycelium` may declare a 5-capital operational projection—folding Human and Social or Cultural and Intellectual—provided the mapping to this 6-capital baseline is explicit.)*

Three language-level invariants govern every multi-capital statement:

- **Vector, Never Aggregated:** Capitals are read simultaneously as a directional vector. Collapsing six capitals into a single composite score—or claiming fixed unmeasured multipliers—is forbidden.
- **Absent Is Not Zero:** An unassessed capital MUST be omitted or marked `*not estimated*`, never recorded as `0`. Unmeasured and neutral are fundamentally different claims.
- **Mandatory Scale & Epistemic Basis + Non-Harm Floor:** Every assessed figure declares its `scale` (`ordinal | normalised | absolute` with `unit`) and its `basis` (`measured | estimated | self-reported | modelled`). Under Syntrophic Zone and project certification, material harm to any capital is a non-averageable failure that financial surplus elsewhere cannot excuse.

---

## 6. Dual-Clock Time & Verifier-Relative Continuation (`SYN-026`)

Living and institutional systems inhabit more than one clock simultaneously:

- **Wall Clock (`wall_clock`):** Precise UTC computational instants for event ordering, telemetry, and cryptographic logs.
- **Legal & Ecological Clock (`domain_clock`):** Statutory/notarial business days, trust accounting periods, tidal cycles, and agricultural seasons that actually govern legal effectiveness and biological readiness. Consequential event records preserve both clocks rather than flattening law or nature into server timestamps.

Finally, how do independent participants corroborate that value genuinely circulated without relying on a single central censor? Through **Continuation** (`SYN-027`): a transformation yields an attributable **receipt**, and that receipt gains weight as downstream participants visibly cite and build upon its output in subsequent cycles. Corroboration is **verifier-relative**: circulation makes a chain of work undeniable to verifiers along trust paths they recognize, while respecting that every living chain always has a fresh, uncorroborated frontier—and that chain topology demonstrates *real use*, never an automatic dollar valuation.
