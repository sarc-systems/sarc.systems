---
title: "Arnold tongue"
summary: "A tongue-shaped region in a parameter plane — classically frequency mismatch against forcing or coupling strength — inside which an oscillator locks at a given rational frequency ratio."

library:
  id: arnold-tongue
  type: concept
  sarc_work: false
  collections: [references]

subjects: [time, dynamics, number]

images: []

access:
  - {label: "Scholarpedia: “Synchronization” (Pikovsky & Rosenblum, 2007)", kind: external-copy, url: "https://www.scholarpedia.org/article/Synchronization"}
  - {label: "Pikovsky, Rosenblum & Kurths, Synchronization: A Universal Concept in Nonlinear Sciences (2001)", kind: catalog-record, url: "https://doi.org/10.1017/CBO9780511755743"}

related:
  - {ref: phase-slip, relation: related-work}
  - {ref: bifurcation, relation: related-work}

draft: false
---

Drive an oscillator with a periodic signal, or couple it to another oscillator, and map the outcome over two parameters: the mismatch (detuning) between the two frequencies on one axis, the strength of the forcing or coupling on the other. Locking at a 1:1 ratio fills a wedge-shaped region that begins as a single point at zero coupling, where only exact frequency equality will do, and widens as coupling grows, since stronger coupling can pull larger mismatches into step. Other rational ratios *p*:*q* have tongues of their own, rising from the points where the natural frequency ratio equals *p*/*q*, and the higher-order ratios usually have narrower tongues. The name honors Vladimir Arnold, who studied this structure in maps of the circle onto itself.

The edges of a tongue are [bifurcations](/library/entry/bifurcation/), typically saddle-node bifurcations in which the locked state disappears. Just outside, the phase difference no longer has a resting place: it creeps and then jumps through whole cycles in [phase slips](/library/entry/phase-slip/), rarely near the boundary and more often farther out. That is why changing a control setting can make a locked system begin to slip with no change to the oscillators themselves — the setting has moved the system across a tongue boundary in [parameter space](/library/entry/parameter-space/). At weak coupling the tongues do not overlap; at stronger coupling they can, producing [multistability](/library/entry/multistability/) and eventually [chaos](/library/entry/chaos/). The idealized picture comes from simple models such as the sine circle map. A measured region in which some real circuit holds lock may have a different shape, and should not be called an Arnold tongue without the corresponding analysis.
