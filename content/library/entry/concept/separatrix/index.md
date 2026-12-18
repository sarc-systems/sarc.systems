---
title: "Separatrix"
summary: "A boundary in phase space, made of trajectories, that divides regions of qualitatively different behavior — often the stable manifold of a saddle separating two basins of attraction."

library:
  id: separatrix
  type: concept
  sarc_work: false
  collections: [references]

subjects: [dynamics, space, form]

images: []

access:
  - {label: "Strogatz, Nonlinear Dynamics and Chaos (2nd ed.)", kind: catalog-record, url: "https://doi.org/10.1201/9780429492563"}
  - {label: "Kuznetsov, Elements of Applied Bifurcation Theory", kind: catalog-record, url: "https://doi.org/10.1007/978-1-4757-3978-7"}

related:
  - {ref: saddle-point, relation: related-work}
  - {ref: manifold, relation: related-work}

draft: false
---

A separatrix is a curve or surface in [phase space](/library/entry/phase-space/), made up of trajectories, on either side of which a system's long-run behavior differs qualitatively. Because it is built from trajectories it is *invariant*: no trajectory can cross it, which is exactly why it divides the flow. The standard example is the stable [manifold](/library/entry/manifold/) of a [saddle point](/library/entry/saddle-point/) in a two-dimensional system. The states that flow into the saddle form a curve; states just to one side of it end on one [attractor](/library/entry/attractor/), states just to the other side on another, and the curve becomes the boundary between two [basins of attraction](/library/entry/basin-of-attraction/). In a frictionless pendulum, the separatrix through the inverted position divides back-and-forth swinging from continuous rotation over the top.

The term belongs to *state* space. A boundary in [parameter space](/library/entry/parameter-space/) between settings that give different behavior is a bifurcation curve, not a separatrix — although as a parameter moves, separatrices can be created, destroyed, or reconnected, which is one of the ways a [bifurcation](/library/entry/bifurcation/) happens. In higher dimensions the picture is subtler, and not every boundary between basins is a smooth separatrix.
