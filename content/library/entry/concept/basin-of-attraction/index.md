---
title: "Basin of attraction"
summary: "The set of initial states whose trajectories approach a given attractor — the territory in phase space that the attractor claims."

library:
  id: basin-of-attraction
  type: concept
  sarc_work: false
  collections: [references]

subjects: [dynamics, space]

images: []

access:
  - {label: "Scholarpedia: “Basin of attraction” (Ott, 2006)", kind: external-copy, url: "https://www.scholarpedia.org/article/Basin_of_attraction"}
  - {label: "Grebogi, Ott & Yorke, “Chaos, Strange Attractors, and Fractal Basin Boundaries” (Science, 1987)", kind: catalog-record, url: "https://doi.org/10.1126/science.238.4827.632"}

related:
  - {ref: separatrix, relation: related-work}
  - {ref: multistability, relation: related-work}

draft: false
---

For a given [attractor](/library/entry/attractor/), the basin of attraction is the set of all starting states whose trajectories approach it as time goes on. When a system has only one attractor its basin may be almost the whole of [phase space](/library/entry/phase-space/). When several attractors coexist — [multistability](/library/entry/multistability/) — phase space is divided among their basins, and two runs of the same system with identical parameters can end in different places simply because they began in different basins.

The boundaries between basins carry much of the interesting structure. In simple two-dimensional systems a boundary is often a smooth curve, a [separatrix](/library/entry/separatrix/) formed by the stable manifold of a [saddle point](/library/entry/saddle-point/); a state placed exactly on it belongs to neither neighbor. In other systems basin boundaries are fractal, so that arbitrarily small differences in a starting state near the boundary decide the outcome. That final-state sensitivity is related to, but distinct from, the sensitive dependence that characterizes [chaos](/library/entry/chaos/) on an attractor itself, as Grebogi, Ott and Yorke set out in 1987.
