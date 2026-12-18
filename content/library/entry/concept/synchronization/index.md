---
title: "Synchronization"
summary: "The adjustment of the rhythms of oscillating systems through their interaction — frequency entrainment and phase locking, including at rational frequency ratios."

library:
  id: synchronization
  type: concept
  sarc_work: false
  collections: [references]

subjects: [time, dynamics]

images: []

access:
  - {label: "Scholarpedia: “Synchronization” (Pikovsky & Rosenblum, 2007)", kind: external-copy, url: "https://www.scholarpedia.org/article/Synchronization"}
  - {label: "Pikovsky, Rosenblum & Kurths, Synchronization: A Universal Concept in Nonlinear Sciences (2001)", kind: catalog-record, url: "https://doi.org/10.1017/CBO9780511755743"}

related:
  - {ref: phase, relation: related-work}
  - {ref: arnold-tongue, relation: related-work}
  - {ref: coupled-oscillators, relation: related-work}
  - {ref: kuramoto-model, relation: related-work}

draft: false
---

Synchronization, in the sense used in nonlinear dynamics, is the adjustment of the rhythms of self-sustained oscillators through their interaction — the effect Christiaan Huygens noticed in 1665 when two pendulum clocks hanging from a common support fell into step. Each oscillator has its own natural frequency. Coupled together, or driven by an external rhythm, they can become *frequency-locked*, sharing a common frequency, and *phase-locked*, holding a bounded relation between their [phases](/library/entry/phase/) instead of drifting through one another. Locking can also occur at a rational ratio — two cycles of one oscillator to every three of another — which is how a drive can entrain an oscillator at a harmonic or subharmonic of its own frequency.

Two common misreadings are worth heading off. Synchronized oscillators need not share a waveform or an amplitude, and their phase difference need not be zero: a constant quarter-cycle offset, as in [quadrature](/library/entry/quadrature/), is as much a lock as being exactly in phase. And frequency locking and phase locking are not the same: with noise, or with chaotic oscillators, average frequencies can coincide while the phase difference still wanders, interrupted by occasional [phase slips](/library/entry/phase-slip/). Whether locking happens at all depends on coupling strength against frequency mismatch, the relationship mapped by [Arnold tongues](/library/entry/arnold-tongue/). In large populations of [coupled oscillators](/library/entry/coupled-oscillators/) it appears as a collective transition, the subject of the [Kuramoto model](/library/entry/kuramoto-model/); in electronics it is engineered deliberately in the [phase-locked loop](/library/entry/phase-locked-loop/).
