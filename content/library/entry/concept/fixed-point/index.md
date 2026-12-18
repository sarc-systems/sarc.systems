---
title: "Fixed point"
summary: "A state that the dynamics leave unchanged — an equilibrium of a continuous flow, or a state that an iterated map sends to itself."

library:
  id: fixed-point
  type: concept
  sarc_work: false
  collections: [references]

subjects: [dynamics, number]

images: []

access:
  - {label: "Scholarpedia: “Equilibrium” (Izhikevich, 2007)", kind: external-copy, url: "https://www.scholarpedia.org/article/Equilibrium"}
  - {label: "Strogatz, Nonlinear Dynamics and Chaos (2nd ed.)", kind: catalog-record, url: "https://doi.org/10.1201/9780429492563"}

related:
  - {ref: bifurcation, relation: related-work}

draft: false
---

A fixed point is a state that stays put. For a continuous-time system <i>dx</i>/<i>dt</i> = <i>f</i>(<i>x</i>) it is a point where <i>f</i>(<i>x</i>) = 0, usually called an *equilibrium*; for a discrete-time map <i>x</i><sub>n+1</sub> = <i>f</i>(<i>x</i><sub>n</sub>) it is a point with <i>f</i>(<i>x</i>) = <i>x</i>. Maps also have *periodic points*, which return to themselves after several steps — fixed points of the map applied *k* times over.

Being fixed says nothing yet about stability. A fixed point can be *attracting*, with nearby states converging to it — a stable equilibrium is the simplest [attractor](/library/entry/attractor/) — or *repelling*, with nearby states moving away, or a [saddle point](/library/entry/saddle-point/), attracting along some directions and repelling along others. Near a hyperbolic fixed point the eigenvalues of the linearization decide which; when an eigenvalue crosses the stability boundary as a parameter changes, a [bifurcation](/library/entry/bifurcation/) can create or destroy fixed points or exchange their stability. A [limit cycle](/library/entry/limit-cycle/) is the next simplest invariant set, a periodic orbit rather than a single state, and a [Poincaré section](/library/entry/poincare-section/) turns one into a fixed point of a return map.
