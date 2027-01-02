<!--
provenance:
  source: founder ecosystem naming and domain realignment (2027-01-02)
  claim-status: proposal
  operational-status: specified
  pace-layer: 3-ecosystem
  last-reviewed: 2027-01-02
-->

# ADR 0010 — Ecosystem Name (`Synome`) and Domain Realignment (`synome.org`)

- **Status:** Accepted (2027-01-02)

## Context

Earlier specifications named the ecosystem and research lab **`Syntrophic`** (`syntrophic.ai`, `syntrophic-ai/syntrophic`). In practice, that created two recurring frictions:

1. **Asymmetry against the founding pair (`SYN-001`):** The ecosystem unites *two* roots—**syntropy** (*syn-tropos*, temporal pull toward a held viable future, `SYN-005`) and **syntrophy** (*syn-trophē*, relational metabolic cross-feeding, `SYN-006`). Naming the whole lab after only one half obscured the pairing.
2. **Everyday spelling friction (`p` vs. `ph`):** Listeners routinely confused `syntrophic` and `syntropic`, splitting search queries, links, and citations.

In addition, production software runtimes and prototypes are incubated outside this canonical specification repository, making the enduring *genome and commons* identity primary.

## Decision

1. **Ecosystem, Lab & Monograph Name — `Synome`:** Across all active specifications, registries, feeds, legal policies, and web surfaces, the organization and independent first-principles research lab is named **`Synome`** (`syn-` *together* + `-ome` *a complete living system*, mirroring the 28-gene Conserved Genome and 72-locus Genetic Expression Toolkit).
2. **Primary Domain, Email & GitHub Slug:**
   - Primary web domain: **`https://synome.org`** (contact: `research@synome.org`).
   - Canonical GitHub organization and monograph repository: **`synome-org/synome`** (`https://github.com/synome-org/synome`).
3. **Constellation Pillar Names & Clean Short Routes:**
   - `Synome Nucleus` (`/nucleus`)
   - `Synome Development` (`/development`)
   - `Synome Legal` (`/legal`)
   - `Synome Finance` (`/finance`)
   - `Synome Intelligence` (`/intelligence`)
   - `Mycelium Protocol` (`/mycelium`)
   - `Synome Zones` (`/zones`)
   - `Synome Threshold of Harm` (`SYN-016`)
4. **Scientific Terminology Preserved:** **`syntropy` / `syntropic`** (`SYN-005`, wave symmetry, Ernst Götsch's *syntropic agroforestry / agriculture / farming*) and **`syntrophy` / `syntrophic`** (`SYN-006`, obligate microbial cross-feeding and thermodynamic metabolic coupling) remain exact scientific terms. `Synome` is the umbrella name uniting both principles.
5. **Preserved Machine Identifiers & Historical Records:** Permanent Concept IDs (`SYN-001`..`SYN-028`), scoped Ring-2 / Expression / Ring-3 IDs (`DOM-*`, `TRT-*`, `EXP-*`, `RS-*`), historical archive slugs in `ECOSYSTEM.yaml`, historical disambiguations (such as *Syntrophic OS*), and immutable historical records (`living/decisions/0001`–`0009`, `living/corrections/0001-inherited-overturned-claims.md`, `living/declined/0001-retired-patterns.md`) remain unchanged.

## Consequences

- `papers/syntrophic-nucleus-whitepaper.md` moves to `papers/synome-nucleus-whitepaper.md`.
- Enforced mechanically by `[PROSE-TERMINOLOGY]` in `checks/prose-gate.mjs` and by `syntrophic-astro/scripts/verify-gates.mjs`, while `checks/ecosystem-parity.mjs` preserves backward compatibility with untouched archived sibling folders (`syntrophic-development`, `syntrophic-legal`, `syntrophic-finance`, `mycelium`, `Syntrophic-Futures`, `Syntrophic-AI`).
- Prior web routes (`/syntrophic-development`, `/syntrophic-legal`, `/syntrophic-finance`, `/syntrophic-zones`) and legacy brand image URLs retain 301 redirects in `vercel.json`.
