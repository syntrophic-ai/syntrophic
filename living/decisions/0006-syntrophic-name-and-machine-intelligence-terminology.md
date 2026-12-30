<!--
provenance:
  source: founder terminology clarification (2026-12-30)
  claim-status: proposal
  operational-status: specified
  pace-layer: 3-ecosystem
  last-reviewed: 2026-12-30
-->

# ADR 0006 — Ecosystem Name (`Syntrophic`) and `Machine Intelligence` Terminology

- **Status:** Accepted (2026-12-30)

## Context

Earlier specifications and web copy referred to the organization and research lab as `"Syntrophic AI"`, and abbreviated computational systems as `"AI"` or `"artificial intelligence"`. That conflated the research lab's identity with one of its four inquiry domains (`Societies × Technology × Business × Ecology`) and carried shorthand terminology across public prose.

## Decision

1. **Organization & Lab Name — `Syntrophic`:** Across all active specifications, registries, feeds, legal policies, and web surfaces, the organization and independent research lab is named **`Syntrophic`**. `"Syntrophic AI"` is retired from prose and brand strings. Where copy refers specifically to the fifth constellation pillar (`/intelligence`, `domains/intelligence/`), its name is **`Syntrophic Intelligence`**.
2. **`Machine Intelligence` Standard:** Across all active prose, headings, metadata, glossary definitions, dispatches, and Mediabook chapters, use **`machine intelligence`** (or **`Machine Intelligence`** in Title Case) instead of `"AI"` or `"artificial intelligence"`.
3. **Preserved Machine Identifiers & Historical Records:** Domain and email addresses (`syntrophic.ai`), GitHub org/repo slugs (`syntrophic-ai`, `Syntrophic-AI`), route paths (`/library/foundations/human-ai-collaboration`), blog post slugs (`cooperatives-in-the-ai-age`, `cosmolocal-metabolism-and-the-ai-fork`), image paths, immutable filenames (`05-AI-CONSTITUTION.md`, `profiles/ai.md`), JS/TS identifiers, external URLs, and historical ADRs (`0001`–`0005`), `living/corrections/0001-inherited-overturned-claims.md`, and `living/declined/0001-retired-patterns.md` remain unchanged.

## Consequences

- Enforced mechanically by `[PROSE-TERMINOLOGY]` in `syntrophic/checks/prose-gate.mjs` (proven red by a 22nd mutation test in `checks/test-gates.mjs`) and by the terminology arm in `Syntrophic-AI/scripts/claims-gate.ts`.
