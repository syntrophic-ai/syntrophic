<!--
provenance:
  source: founder architectural pivot & combined roundtable (living/decisions/0007)
  claim-status: proposal
  operational-status: specified
  pace-layer: 3-ecosystem
  last-reviewed: 2027-01-01
-->

# ADR-0007 — Genetic Expression Toolkit, Conserved Genome & Societal Phenotypes

- **Status:** `ratified` (2027-01-01)
- **Extends:** [`0003-three-ring-antifragile-evolutionary-ontology.md`](0003-three-ring-antifragile-evolutionary-ontology.md), [`0005-scale-matched-language-and-consequence-standing.md`](0005-scale-matched-language-and-consequence-standing.md), and [`0006-syntrophic-name-and-machine-intelligence-terminology.md`](0006-syntrophic-name-and-machine-intelligence-terminology.md)

---

## 1. Context & Problem

After consolidating the Three-Ring monograph (`syntrophic-ai/syntrophic`) and completing the illustrated 22-chapter Mediabook and Reference Library on `syntrophic.ai`, three public assets operated side by side without an executable bridge for real societies:

1. **The Mediabook (`/mediabook`):** The narrative and perceptual hook across 6 Acts and 22 Chapters.
2. **The Reference Library (`/library`):** Centuries of historical and scientific evidence across applied Practice Domains (previously labeled inconsistently as "Practice Zones", colliding with [`VOCABULARY.md`](../../VOCABULARY.md)'s Scale 2–3 territorial definition).
3. **The Open Primitives (`01`–`05`, `domains/*`):** Constitutional constraints (`SYN-001`..`SYN-028`) and Ring-2 Organ equations (`DOM-*`), which define what must stay conserved — without giving a city, land trust, cooperative, or pop-up society a structured menu of **expressible regenerative initiatives** to activate or silence according to local reality.

---

## 2. Decision

1. **Canonical Naming — Conserved Genome vs. Genetic Expression Toolkit:**
   - **Ring 1 — The Conserved Genome (`SYN-001`..`SYN-028`, `< 7,500` words):** The 28 invariant constitutional genes shared by every Syntrophic society (ecological and safety non-harm floors, consequence-bearing human standing, statutory wages/taxes and upkeep reserves before surplus, Dual-Clock provenance, Silence Gates, materially non-punitive exit, and the Arbiter Test). Ring 1 remains permanently **active** and cannot be deactivated.
   - **Ring 2 — Formal Domain Organs (`domains/*`, `DOM-*`):** Structural boundary specifications across `development`, `legal`, `finance`, `mycelium`, `intelligence`, and `societies`.
   - **Epigenetic Expression Layer — The Genetic Expression Toolkit (`expression/`, `TRT-<CLUSTER>-NNN`):** A living catalog of **37 Expressible Regenerative Trait Loci** (expanded from the original 31 Practice Domains and aligned to current thesis language) organized across 6 clusters. Each society composes its **Societal Phenotype** by placing individual loci into one of four states — **`expressed`**, **`dormant`**, **`bonded-spore`**, or **`silenced`** — and selecting country-agnostic **alleles** matched to its bioregion, legal tradition, and scale.
   - **Ring 3 — Bonded Frontier Spores (`living/experiments/`, `EXP-*`):** Time-limited `366-day` edge trials with first-loss remediation bonds and CRISPR counterexample ratchets.

2. **Five Structural Expression Rules (Preventing Checkbox Failure):**
   - **Invariant Conserved Genome:** No expression profile may silence `SYN-001`..`SYN-028`.
   - **Polymorphic Country-Agnostic Alleles (`SYN-008`):** Every locus represents a capability with `>= 2` interchangeable mechanisms across common-law, civil-law, cooperative, customary, or Scale-1 non-owner contexts.
   - **Regulatory Promoters & Epistatic Guards:** High-velocity Canopy or street-upgrade traits require non-speculative tenure promoters (`TRT-BLT-001`, `TRT-GOV-005`, or `TRT-GOV-006`) so regenerated value does not displace residents; mutual credit (`TRT-FIN-003`) requires coupled reserve discipline.
   - **Ecotype Receptors & Scale Clocks (`SYN-012`):** Traits declare valid `ecotype_receptors`, `excluded_ecotypes`, and `min_scale` (`scale-1`, `scale-2`, `scale-3`). For example, `TRT-ECO-003` (*Holistic Management* planned grazing) targets brittle seasonal grasslands and flags incompatibility in dense-urban or humid-forest ecotypes, while explicitly distinguishing documented ground-cover recovery from contested broad rangeland carbon claims.
   - **Controlled Silencing & Catabolic Unwind (`SYN-023`, `SYN-026`):** Deactivating an active trait requires a Dual-Clock cooling window, obligation and credit settlement, inhabitant tenure protection, physical remediation sign-off, and a signed Silencing / Compost Receipt.

3. **Library Placement & Three-Door Loop:**
   - The public interactive workbench lives inside the Library at **`syntrophic.ai/library/toolkit`** (`/toolkit` permanently redirects there) and is linked explicitly in the global site footer, `/open-projects`, every `/mediabook/[slug]` chapter footer, and every `/library/zones/[slug]` dossier (retaining legacy `/library/zones/[slug]` URLs for link stability while replacing visible `"Practice Zones"` labels with **Practice Domains** / **Expressible Practice Traits**).

---

## 3. Mechanical Enforcement & Consequences

- Enforced via `checks/expression-gate.mjs` (added to `checks/check.sh`), upgraded `checks/metadata-gate.mjs`, `checks/prose-gate.mjs`, `checks/registry-gate.mjs`, and `checks/ecosystem-parity.mjs`, backed by **`26/26`** single-defect watched-red mutation checks in `checks/test-gates.mjs`.
- Keeps Ring 1 strictly under `7,500` words and at `28` `SYN-*` IDs while letting `TRT-*` expand organically through `expression/`.
- **Reversibility:** Individual trait loci, alleles, or reference phenotype seeds evolve via `expression/TRAITS.yaml`, `living/reality-signals/`, and numbered ADRs without erasing prior empirical evidence or counterexample antibodies.
