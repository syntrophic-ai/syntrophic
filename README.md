<!--
provenance:
  source: founder ratification of central-repo architecture (living/decisions/0001)
  claim-status: proposal
  operational-status: specified
  pace-layer: 1-nucleus
  last-reviewed: 2026-12-20
-->

# syntrophic

> **Syntropy** is the pull of a future held in responsibility; **syntrophy** is the pull of relationship that turns waste and impossibility into shared nourishment.

This repository holds the **central foundational literature** of the Syntrophic ecosystem: the shared compass, bare conceptual grammar, cross-domain intersection seams, self-correction law, and biomimetic AI constitution through which independent Syntrophic technologies and real-world ventures intersect and evolve naturally.

It is intentionally small, human-readable, and living. Concrete software engines, legal wrappers, financial substrates, federated protocols, AI runtimes, and physical settlement blueprints live in their own independent repositories—each free to grow at its own speed while staying coherent through five minimal seams and realigning continuously to material reality.

> **Start with the Public Synthesis:**
> - **[The Architecture of the Pull — Syntrophic Nucleus Whitepaper (v1.0)](papers/syntrophic-nucleus-whitepaper.md)** *(Flagship 11-page vision & constitutional synthesis)*
> - **[Founding Open-Source Announcement & Pioneer Pilot Invitation](papers/founding-press-release.md)** *(2-page executive press release)*

---

## Reading Order & Core Load Budget

Files `01` through `05` form the **Core Load**—capped strictly under **7,500 words total** so any builder, land steward, legal architect, financier, community member, or AI system can hold the entire constitutional foundation in one sitting:

| Order | Document | Pace Layer | Question It Answers |
|---|---|---|---|
| **1** | [`01-NUCLEUS.md`](01-NUCLEUS.md) | `1-nucleus` *(Slowest)* | **Why & How We Build:** The Architecture of the Pull (*syntropy* + *syntrophy*), grounded techno-optimism, the Two-Layer Coupled Capital Engine (Stewardship Root + Fractional Market Canopy), Scale-Matched Embryogenesis from smallest nucleus to society, and the ethical floor. |
| **2** | [`02-GRAMMAR.md`](02-GRAMMAR.md) | `2-constitutional` *(Slow)* | **What Exists in the Language:** Five entity kinds, standing relations vs. crossings, the `Receive → Transform → Offer → Connect` cycle, three boundary natures (informational, material, obligational), the six-capital vector, dual clocks, and continuation. |
| **3** | [`03-INTERSECTIONS.md`](03-INTERSECTIONS.md) | `2-constitutional` *(Slow)* | **How Independent Repos Meet:** Core vs. Profile separation, the *One Irreducible Commitment* rule, the five minimal conceptual seams, and the Arbiter Test for constituted authority. |
| **4** | [`04-REALITY-LAW.md`](04-REALITY-LAW.md) | `2-constitutional` *(Slow)* | **How the System Self-Corrects:** Dual-axis status law (evidence × operational reality), naming & bounded analogy rules, the Algedonic Reality-Signal protocol, revision without semantic immunity, and scheduled disturbance audits. |
| **5** | [`05-AI-CONSTITUTION.md`](05-AI-CONSTITUTION.md) | `2-constitutional` *(Slow)* | **How Intelligence Participates:** Training and orienting AI on biomimetic pull dynamics, deterministic verifiable records underneath probabilistic AI, range + `*not estimated*` honesty, open scientific memory, and agent onboarding rules. |

---

## Ecosystem & Living Organs (Read on Demand)

| Path | Pace Layer | Role |
|---|---|---|
| [`VOCABULARY.md`](VOCABULARY.md) | `2-constitutional` | Stable Concept ID definitions (`SYN-001`..`SYN-028`) so downstream repos cite permanent IDs rather than fragile line numbers. |
| [`ECOSYSTEM.yaml`](ECOSYSTEM.yaml) | `3-ecosystem` | Single machine-readable registry of active and historical Syntrophic repositories, each repo's irreducible commitment, and live engineering status. |
| [`profiles/`](profiles/README.md) | `3-ecosystem` | Concise 1-page intersection briefs for independent domain pillars (`development`, `legal`, `finance`, `ai`, `protocol`, `narrative`). |
| [`papers/`](papers/README.md) | `3-ecosystem` | Public-facing flagship syntheses and announcements ([Nucleus Whitepaper](papers/syntrophic-nucleus-whitepaper.md) and [Founding Press Release](papers/founding-press-release.md)). |
| [`living/decisions/`](living/decisions/0001-founding-reconciliation.md) | `3-ecosystem` | Numbered constitutional Architecture Decision Records (ADRs). |
| [`living/reality-signals/`](living/reality-signals/TEMPLATE.md) | `4-living-signal` | **Algedonic field channel:** structured reports where collisions with markets, law, ecology, software, or human communities challenge and update this literature. |
| [`living/audits/`](living/audits/2027-06-20-disturbance-audit-0001.md) | `3-ecosystem` | **Scheduled 6-month Disturbance Audits:** adversarial reviews testing Core assumptions, `ECOSYSTEM.yaml` drift, and Stage 1 → Stage 2 stewardship graduation. |
| [`living/corrections/`](living/corrections/0001-inherited-overturned-claims.md) | `3-ecosystem` | Permanent Overturned-Claims Ledger—preserving what material evidence or primary research disproved so the ecosystem never repeats a dead end. |
| [`living/tensions/`](living/tensions/0001-active-polyrhythms.md) | `3-ecosystem` | Load-bearing oscillating paradoxes held openly in dynamic balance rather than collapsed into ideology. |
| [`living/declined/`](living/declined/0001-retired-patterns.md) | `3-ecosystem` | Considered-but-Declined patterns archived with clear reasoning. |
| [`checks/check.sh`](checks/check.sh) | `3-ecosystem` | Automated, "watched-red" verification suite enforcing terminology, dual-axis headers, core word budget, link integrity, and Concept ID parity. |

---

## Engineering Status & Stewardship

- **Literature & Constitutional Seams (`syntrophic`):** `Specified` (v1.0 founding nucleus; verified automatically via `./checks/check.sh`).
- **Live & Trial Siblings:** Operational statuses across the wider constellation (`In Trial`, `Specified`, `Prototype`, `Archived`) are maintained in one place only—[`ECOSYSTEM.yaml`](ECOSYSTEM.yaml)—so public surfaces derive truth rather than duplicating it.
- **Stewardship Stage:** Stage 1 Founding Stewardship (founder-ratified constitutional ADRs, open to upward Reality Signals from any domain repository or active field pilot; graduating to Stage 2 cross-domain council review as three or more independent domain pillars reach active operation, per [`04-REALITY-LAW.md`](04-REALITY-LAW.md)).
- **Verification:** Run `./checks/check.sh` from the repository root. Every check arm is tested against deliberate single-defect failures via `node ./checks/test-gates.mjs`.
- **Licence:** Prose and specifications in this repository are published under [CC BY-SA 4.0](LICENSE). Independent domain repositories choose licences suited to their code, legal instruments, or creative works.
