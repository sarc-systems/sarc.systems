---
title: "Phase space"
summary: "The space of all possible states of a dynamical system, in which each point is one complete state and the system's evolution traces a trajectory."

library:
  id: phase-space
  type: concept
  sarc_work: false
  collections: [references]

subjects: [space, dynamics]

images: []

access:
  - {label: "Scholarpedia: “State space” (Terman & Izhikevich, 2008)", kind: external-copy, url: "https://www.scholarpedia.org/article/State_space"}
  - {label: "Nolte, “The tangled tale of phase space” (Physics Today, 2010)", kind: catalog-record, url: "https://doi.org/10.1063/1.3397041"}

related:
  - {ref: attractor, relation: related-work}
  - {ref: manifold, relation: related-work}
  - {ref: phase, relation: related-work}
  - {ref: poincare-section, relation: related-work}

draft: false
---

The space whose points are all the states a [dynamical system](/library/entry/dynamical-system/) can occupy, with one coordinate for each independent quantity needed to specify a state. A pendulum needs two, angle and angular velocity, so its phase space is a plane — or, since the angle wraps around, a cylinder; a circuit with three capacitors needs three voltages. As the system evolves its state point moves, tracing a *trajectory*. The whole family of trajectories is the system's *flow*, and its geometry — where trajectories converge, circulate, or separate — is how the qualitative behavior of the system is read. Phase spaces are often curved or wrapped rather than flat, which is why they are studied as [manifolds](/library/entry/manifold/). "State space" names the same idea, especially in control theory.

Two near-namesakes should be kept apart from it. An oscillator's [phase](/library/entry/phase/) is a single cyclic coordinate — where the oscillator is in its cycle — and is at most one coordinate of a phase space, not the space itself. And [parameter space](/library/entry/parameter-space/) holds a system's settings rather than its states: moving through parameter space changes which flow you are looking at, while moving through phase space *is* the flow. David Nolte's short history of the term traces a tangle of independent origins and misattributions in nineteenth-century mechanics.
