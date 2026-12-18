---
title: "Attractor"
summary: "A set of states that nearby trajectories approach and then stay near — a resting equilibrium, a self-sustained cycle, or something more intricate."

library:
  id: attractor
  type: concept
  sarc_work: false
  collections: [references]

subjects: [dynamics, form]

images: []

access:
  - {label: "Scholarpedia: “Attractor” (Milnor, 2006)", kind: external-copy, url: "https://www.scholarpedia.org/article/Attractor"}
  - {label: "Milnor, “On the concept of attractor” (1985)", kind: catalog-record, url: "https://doi.org/10.1007/BF01212280"}

related:
  - {ref: basin-of-attraction, relation: related-work}
  - {ref: fixed-point, relation: related-work}
  - {ref: limit-cycle, relation: related-work}
  - {ref: memory, relation: related-work}

draft: false
---

An attractor is a region of [phase space](/library/entry/phase-space/) that a system settles into. It must be *invariant* — a trajectory that starts in it stays in it — and *attracting*: trajectories from a surrounding set of states, its [basin of attraction](/library/entry/basin-of-attraction/), approach it as time goes on. Precise definitions differ (John Milnor's 1985 paper is the standard survey of the variants), but all of them ask for both properties. Plenty of invariant sets are therefore not attractors: an unstable equilibrium is invariant, yet almost every nearby state leaves it, and a [saddle point](/library/entry/saddle-point/) attracts only along some directions.

The simplest attractors are a stable [fixed point](/library/entry/fixed-point/), where the system comes to rest, and an attracting [limit cycle](/library/entry/limit-cycle/), where it settles into a self-sustained oscillation. Beyond those are attracting tori, on which the motion combines two or more incommensurate frequencies, and [strange attractors](/library/entry/strange-attractor/), with fractal geometry, typically associated with [chaos](/library/entry/chaos/). A system can have several attractors at once — [multistability](/library/entry/multistability/) — in which case where it ends up depends on where it started. That dependence is also a way of storing information: in attractor models of [memory](/library/entry/memory/), such as the Hopfield [recurrent network](/library/entry/recurrent-neural-network/), each stored pattern is an attractor, and a partial cue settles into the nearest one.
