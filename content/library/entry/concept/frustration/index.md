---
title: "Frustration"
summary: "A condition in which a network's local interaction preferences cannot all be satisfied at once — as when three units each prefer to be opposite both of the others."

library:
  id: frustration
  type: concept
  sarc_work: false
  collections: [references]

subjects: [dynamics, form, space]

images: []

access:
  - {label: "Daido, “Quasientrainment and slow relaxation in a population of oscillators with random and frustrated interactions” (1992)", kind: catalog-record, url: "https://doi.org/10.1103/PhysRevLett.68.1073"}

related:
  - {ref: network-topology, relation: related-work}
  - {ref: multistability, relation: related-work}

draft: false
---

Frustration, a term borrowed from the physics of the disordered magnets called spin glasses, describes a network whose local interactions make demands that cannot all be met at once. The simplest case is three units joined in a triangle, each pair preferring to be opposite. Two units can be opposite each other, but the third cannot then be opposite both. Phase oscillators show the same thing under repulsive coupling: if every connected pair prefers a phase difference of half a cycle (π), no arrangement satisfies every edge of an odd cycle — a triangle, a pentagon — while on an even cycle, such as a square, alternating phases satisfy them all. The [graph](/library/entry/graph-theory/), not the units, makes the difference.

A frustrated system has to compromise, and there are usually several compromises of equal or nearly equal quality. Three identical, repulsively coupled phase oscillators can settle a third of a cycle apart in either rotational order — two mirror-image solutions, a small instance of [multistability](/library/entry/multistability/) and of [symmetry breaking](/library/entry/symmetry-breaking/). Larger frustrated networks can have rugged landscapes of competing states and slow, glassy relaxation, which Hiroaki Daido studied in 1992 for oscillators with random, frustrated couplings. Frustration belongs to the combination of interaction preferences and [network topology](/library/entry/network-topology/), and it does not mean that every network with repulsive coupling behaves alike.
