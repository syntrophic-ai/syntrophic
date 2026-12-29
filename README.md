<!--
provenance:
  source: unified Pilot Launch 1 monograph alignment (living/decisions/0001, 0002)
  claim-status: proposal
  operational-status: specified
  pace-layer: 1-nucleus
  last-reviewed: 2026-12-29
-->

# syntrophic

> **Syntropy** is the pull of a future held in responsibility; **syntrophy** is the pull of relationship that turns orphaned capacity into shared nourishment.

This repository is the **single canonical open research monograph** of the Syntrophic ecosystem — an independent first-principles research lab examining **`Societies × Technology × Business × Ecology`**. It holds both the compact constitutional core (`01`–`05`, strictly under `7,500` words) and the four consolidated domain specification suites ([`domains/`](domains/README.md)) establishing ontological primitives, formal mathematical and statutory invariants, pass/fail counterexample tables, and model legal charter templates.

Dedicated production runtime infrastructure is being built separately from these primitives and will graduate into standalone software-licensed repositories once live systems ship ([`living/decisions/0002`](living/decisions/0002-unified-monograph-and-ontological-primitives.md)).

> **Start with the Public Synthesis:**
> - **[The Architecture of the Pull — Syntrophic Nucleus Whitepaper (v1.0)](papers/syntrophic-nucleus-whitepaper.md)** *(Flagship vision & constitutional synthesis)*
> - **[Open-Sourcing the Syntrophic Nucleus (Founding Announcement)](papers/founding-press-release.md)** *(Aligned 1:1 with `syntrophic.ai`)*
> - **[Domain Ontological Primitives (`domains/`)](domains/README.md)** *(`development`, `legal`, `finance`, and `mycelium` — zero mock code)*

---

## Reading Order & Core Load Budget

Files `01` through `05` form the **Core Load** — capped strictly under **7,500 words total** so any builder, land steward, legal architect, financier, community member, or AI system can hold the entire constitutional foundation in one sitting:

| Order | Document | Pace Layer | Question It Answers |
|---|---|---|---|
| **1** | [`01-NUCLEUS.md`](01-NUCLEUS.md) | `1-nucleus` *(Slowest)* | **Why & How We Build:** The Architecture of the Pull (*syntropy* + *syntrophy*), grounded techno-optimism, the Two-Layer Coupled Capital Engine, Scale-Matched Embryogenesis, and the ethical floor. |
| **2** | [`02-GRAMMAR.md`](02-GRAMMAR.md) | `2-constitutional` *(Slow)* | **What Exists in the Language:** Five entity kinds, standing relations vs. crossings, the `Receive → Transform → Offer → Connect` cycle, three boundary natures, the Six-Capital Vector, Dual Clocks, and continuation. |
| **3** | [`03-INTERSECTIONS.md`](03-INTERSECTIONS.md) | `2-constitutional` *(Slow)* | **How Domains Compose:** Core vs. Domain module separation, the *One Irreducible Commitment* rule, the five minimal conceptual seams (including amended Seam 5), and the Arbiter Test. |
| **4** | [`04-REALITY-LAW.md`](04-REALITY-LAW.md) | `2-constitutional` *(Slow)* | **How the System Self-Corrects:** Dual-axis status law (evidence × operational reality), naming & bounded analogy rules, the Algedonic Reality-Signal protocol, revision without semantic immunity, and scheduled disturbance audits. |
| **5** | [`05-AI-CONSTITUTION.md`](05-AI-CONSTITUTION.md) | `2-constitutional` *(Slow)* | **How Intelligence Participates:** Biomimetic pull dynamics, deterministic verifiable records underneath probabilistic AI, range + `*not estimated*` honesty, open scientific memory, and agent onboarding rules. |

---

## Domain Specifications & Living Organs (Read on Demand)

| Path | Pace Layer | Role |
|---|---|---|
| [`domains/`](domains/README.md) | `3-ecosystem` | Consolidated **CC BY-SA 4.0** domain modules (`development`, `legal`, `finance`, `mycelium`): formal equations, statutory invariants, pass/fail counterexample tables, and model legal charter templates. |
| [`VOCABULARY.md`](VOCABULARY.md) | `2-constitutional` | Stable Concept ID definitions (`SYN-001`..`SYN-028`). |
| [`ECOSYSTEM.yaml`](ECOSYSTEM.yaml) | `3-ecosystem` | Single machine-readable registry of active pillars, consolidated domains, and archival lineage. |
| [`profiles/`](profiles/README.md) | `3-ecosystem` | Thin intersection pointer briefs linking Core Concept IDs to `domains/*` and `Syntrophic-AI`. |
| [`papers/`](papers/README.md) | `3-ecosystem` | Public-facing flagship syntheses ([Nucleus Whitepaper](papers/syntrophic-nucleus-whitepaper.md) and [Founding Announcement](papers/founding-press-release.md)). |
| [`living/decisions/`](living/decisions/0002-unified-monograph-and-ontological-primitives.md) | `3-ecosystem` | Numbered constitutional Architecture Decision Records (`0001`, `0002`). |
| [`living/reality-signals/`](living/reality-signals/TEMPLATE.md) | `4-living-signal` | **Algedonic field channel:** structured signal records (`RS-001`..`RS-004`). |
| [`living/audits/`](living/audits/2027-06-20-disturbance-audit-0001.md) | `3-ecosystem` | **Scheduled 6-month Disturbance Audits** (`DA-0001` scheduled for `2027-06-20`). |
| [`living/corrections/`](living/corrections/0001-inherited-overturned-claims.md) | `3-ecosystem` | Permanent Overturned-Claims Ledger. |
| [`living/tensions/`](living/tensions/0001-active-polyrhythms.md) | `3-ecosystem` | Load-bearing oscillating paradoxes held openly in dynamic balance (`TP-01`..`TP-05`). |
| [`living/declined/`](living/declined/0001-retired-patterns.md) | `3-ecosystem` | Considered-but-declined architectural patterns archived with clear reasoning. |
| [`checks/check.sh`](checks/check.sh) | `3-ecosystem` | Automated verification suite enforcing terminology, American English, dual-axis headers, core word budget, link integrity, Concept IDs, and ecosystem parity. |

---

## Engineering Status & Stewardship

- **Monograph & Domain Specifications (`syntrophic`):** `Specified` (`CC BY-SA 4.0`, verified via `./checks/check.sh`).
- **Active Research Trial (`Syntrophic AI`):** `In Trial` — see [`ECOSYSTEM.yaml`](ECOSYSTEM.yaml) and [`syntrophic.ai`](https://syntrophic.ai).
- **Verification:** Run `./checks/check.sh` from the repository root and `node ./checks/test-gates.mjs` (`14/14` single-defect negative-mutation checks).
- **License:** Prose, formal specifications, and templates in this repository are published under [CC BY-SA 4.0](LICENSE).
