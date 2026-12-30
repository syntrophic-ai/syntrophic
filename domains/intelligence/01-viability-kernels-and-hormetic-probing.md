<!--
provenance:
  source: Viability Theory (Aubin 1991) & hormetic stress-testing synthesis (living/decisions/0003)
  claim-status: proposal
  operational-status: specified
  pace-layer: 3-ecosystem
  last-reviewed: 2026-12-29
  falsified-if: >=2 independent pilot sites demonstrate that non-scalar viability tubes cannot capture real-world trade-offs without silent scalarization or fail to surface binding bottlenecks before floor breach across >=12 months
-->

# 01 — Non-Scalar Viability Kernels & Hormetic Stress-Probing

## 1. Resolving the Scalar-Adjoint vs. Six-Capital Paradox

Classical Pontryagin optimal control differentiates a **single scalar payoff** $J(x, u)$ using backward costate/adjoint equations. That violates [`SYN-025`](../../02-GRAMMAR.md), which forbids collapsing the Six-Capital Vector (`Ecological`, `Social`, `Human`, `Cultural & Intellectual`, `Infrastructural`, `Financial`) into a weighted scalar score.

- **`DOM-INT-001` — Non-Scalar Multi-Capital Viability Kernel:** Following Jean-Pierre Aubin's Viability Theory `[established: mathematical control theory]`, a conformant Reciprocal Machine Intelligence solver evaluates backward from a **constraint set** $K = \{x \mid \forall k \in \{1..6\}: x_k \ge F_k\}$ rather than maximizing a single scalar score. Given an explicit dynamical transition model $x_{t+1} = f(x_t, u_t, \xi_t)$ running on **Plane A** (deterministic solver / interval propagator — never prose guesswork), the finite-horizon Viability Kernel is:

$$\mathcal{V}(T) = \Bigl\{x_0 \;\Big|\; \exists\, u_{0:T-1} \text{ s.t. } \forall t \in [0,T],\; \forall k \in \{1..6\}:\; x_k(t) \ge F_k\Bigr\}$$

Where $F_k$ is the non-averageable living floor for capital $k$ (marked `"not_estimated"` if unmeasured, never `0`). When no admissible control sequence preserves all assessed floors, the engine reports the **earliest binding bottleneck vector** — never silently trading an aquifer breach for extra financial margin.

## 2. Continuous Hormetic Stress-Probing

- **`DOM-INT-002` — Hormetic Stress-Probing Operator:** Alongside scheduled 183-day Disturbance Audits (`04-REALITY-LAW.md` §4.3), the stress-probing operator perturbs candidate trajectories across bounded shock families $\Delta \xi \in \Xi_{\text{hormetic}}$:
  1. **Hydrological / Climate Shock:** Multi-year dry-season recharge drop (e.g., `-25%` to `-45%`).
  2. **Coupling Partner Dropout:** Loss of a primary upstream waste/water/freight supplier (`SYN-022`).
  3. **Financial Liquidity / Exit Run:** Simultaneous demand drop (`-35%` to `-50%`) plus cooperative redemption-queue stress (`DOM-FIN-005`).
  4. **Statutory Delay:** Extended permitting, notarial, or lockup delay on `legal_clock` (`SYN-026`).

For each capital $k$, the operator reports the **minimum margin-to-floor-breach interval** $[\mu_{k,\text{low}}, \mu_{k,\text{high}}]$ where $\mu_k = \min_t (x_k(t) - F_k)$, highlighting the thinnest structural seam while reinforcement is still inexpensive.

> **Open R&D Frontier (`SYN-008`):** Exact 6-dimensional Aubin kernels hit severe dimensionality limits when `Social` and `Cultural` floors are non-smooth. Active R&D compares tractable interval/constraint approximations against simplified low-dimensional models to prevent both silent scalarization and a hidden simulator priesthood.

## 3. Formal Pass / Fail Counterexample Table

| Case ID | Input Condition | Expected Outcome | Named Invariant |
|---|---|---|---|
| `INT-VIA-01` | Trajectory $x(t)$ satisfies $x_k(t) \ge F_k$ across all 6 assessed capitals over $T = 10$ years under deterministic Plane A transition model | `valid` | `VIABILITY_KERNEL_SATISFIED` |
| `INT-VIA-02` | Objective function weights `financial` `+10` and `ecological` `+1` so $+500k$ cash surplus masks aquifer drawdown below $F_{\text{eco}}$ | `invalid` | `SCALAR_OBJECTIVE_COLLAPSE` |
| `INT-VIA-03` | Hormetic probe applies `-35%` drought + partner-dropout shock and returns interval margin `[+4%, +11%]` on water and `[-6%, +2%]` on reserve buffer | `valid` | `HORMETIC_THINNEST_MARGIN_REPORTED` |
| `INT-VIA-04` | machine intelligence emits a bare single-number 20-year viability forecast with zero uncertainty interval or Plane A transition model | `invalid` | `UNBOUNDED_POINT_FORECAST` |
