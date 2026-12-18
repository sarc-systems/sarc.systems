---
title: "Saddle point"
summary: "An equilibrium that attracts trajectories along some directions and repels them along others — unstable itself, yet organizing the flow around it."

library:
  id: saddle-point
  type: concept
  sarc_work: false
  collections: [references]

subjects: [dynamics, space, form]

images: []

access:
  - {label: "Scholarpedia: “Equilibrium” (Izhikevich, 2007)", kind: external-copy, url: "https://www.scholarpedia.org/article/Equilibrium"}
  - {label: "Strogatz, Nonlinear Dynamics and Chaos (2nd ed.)", kind: catalog-record, url: "https://doi.org/10.1201/9780429492563"}

related:
  - {ref: fixed-point, relation: related-work}
  - {ref: manifold, relation: related-work}
  - {ref: bifurcation, relation: related-work}

draft: false
---

In a [dynamical system](/library/entry/dynamical-system/), a saddle point is a [fixed point](/library/entry/fixed-point/) — an equilibrium — that is attracting along some directions and repelling along others. Near a typical, *hyperbolic* saddle, the behavior is captured by the linearization: the Jacobian matrix at the equilibrium has some eigenvalues with negative real part, some with positive real part, and none on the imaginary axis. The states that flow into the saddle form its *stable [manifold](/library/entry/manifold/)*; the states whose backward trajectories came from it form its *unstable manifold*. A trajectory passing near the saddle approaches along the stable directions, lingers, and is then carried away along the unstable ones.

A saddle is unstable — almost every perturbation eventually takes the system away from it — yet it shapes the flow around it. Its stable manifold often forms a [separatrix](/library/entry/separatrix/) between [basins of attraction](/library/entry/basin-of-attraction/), and its unstable manifold often runs toward the [attractors](/library/entry/attractor/) on either side. It should not be confused with a *saddle-node* [bifurcation](/library/entry/bifurcation/), which is an event in [parameter space](/library/entry/parameter-space/): as a parameter varies, a saddle and a node collide and annihilate, or appear together out of nothing. The name comes from the shape of the corresponding critical point of a surface, curving up along one axis and down along the other.
