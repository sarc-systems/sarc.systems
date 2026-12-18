---
title: "Coupled oscillators"
summary: "Oscillating units that influence one another, so that coupling strength, sign, delay and network topology together decide what the population does as a whole."

library:
  id: coupled-oscillators
  type: concept
  sarc_work: false
  collections: [references]

subjects: [time, dynamics, form]

images: []

access:
  - {label: "Winfree, “Biological rhythms and the behavior of populations of coupled oscillators” (1967)", kind: catalog-record, url: "https://doi.org/10.1016/0022-5193(67)90051-3"}
  - {label: "Strogatz, “From Kuramoto to Crawford” (Physica D, 2000)", kind: catalog-record, url: "https://doi.org/10.1016/S0167-2789(00)00094-4"}

related:
  - {ref: kuramoto-model, relation: related-work}
  - {ref: network-topology, relation: related-work}
  - {ref: frustration, relation: related-work}

draft: false
---

A system of coupled oscillators is made of units that would each oscillate on their own — typically on a stable [limit cycle](/library/entry/limit-cycle/) — and that influence one another through a shared support or medium, electrical connections, chemical signals, or deliberate control loops. The coupling can be strong or weak, attractive (pulling phases together) or repulsive (pushing them apart), instantaneous or delayed, symmetric or one-way, and it can depend on the units' phases through very different coupling functions. Because each unit keeps its own rhythm, the population's collective behavior is decided by a contest between the spread of natural frequencies and the coupling that would pull them together.

The outcomes range well beyond simple [synchronization](/library/entry/synchronization/): clusters locked at fixed offsets, waves traveling around a ring, [chimera states](/library/entry/chimera/) of coexisting order and disorder, and chaotic or [multistable](/library/entry/multistability/) collective dynamics. Which appears depends on the [network topology](/library/entry/network-topology/) as much as on the units — the same oscillators wired as a ring, a lattice, or all-to-all can behave entirely differently — and on whether the coupling's preferences can all be met at once, the question of [frustration](/library/entry/frustration/). Arthur Winfree's 1967 study of populations of biological oscillators and the [Kuramoto model](/library/entry/kuramoto-model/) that followed made collective oscillator dynamics a field of its own; a [phase-locked loop](/library/entry/phase-locked-loop/) is the engineered case of one oscillator coupled to another.
