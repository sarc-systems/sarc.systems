---
title: "Kuramoto model"
summary: "A canonical model of collective synchronization: a population of phase oscillators with different natural frequencies, each pulled toward the others by sinusoidal coupling."

library:
  id: kuramoto-model
  type: concept
  sarc_work: false
  collections: [references]

creators:
  - {name: "Yoshiki Kuramoto", role: researcher}

subjects: [time, dynamics, number]

images: []

access:
  - {label: "Kuramoto, “Self-entrainment of a population of coupled non-linear oscillators” (1975)", kind: catalog-record, url: "https://doi.org/10.1007/BFb0013365"}
  - {label: "Acebrón et al., “The Kuramoto model: A simple paradigm for synchronization phenomena” (2005)", kind: catalog-record, url: "https://doi.org/10.1103/RevModPhys.77.137"}

related:
  - {ref: order-parameter, relation: related-work}

draft: false
---

Yoshiki Kuramoto introduced the model in 1975 as a simplified, analytically tractable picture of how a large population of oscillators with different natural frequencies can spontaneously fall into step. Each oscillator is reduced to a single [phase](/library/entry/phase/) θ<sub>i</sub>, and in the standard form every oscillator is coupled equally to every other:

<i>d</i>θ<sub>i</sub>/<i>dt</i> = ω<sub>i</sub> + (<i>K</i>/<i>N</i>) Σ<sub>j</sub> sin(θ<sub>j</sub> − θ<sub>i</sub>)

Here ω<sub>i</sub> is oscillator *i*'s natural frequency, drawn from some distribution; *K* is the coupling strength and *N* the number of oscillators. Below a critical coupling the phases drift independently. Above it a cluster of oscillators locks together and grows as *K* increases, and the population develops a collective rhythm. In the limit of infinitely many oscillators the transition can be analyzed exactly using a single collective [order parameter](/library/entry/order-parameter/).

The standard form rests on strong assumptions: amplitudes are taken to be stable and fast so that weakly coupled oscillators can be described by phase alone; coupling is all-to-all and of equal strength, purely sinusoidal, and instantaneous. Much of the later literature relaxes these one at a time — adding phase lags and delays, finite-range coupling on lattices and networks, repulsive or mixed-sign coupling — and some of the most interesting behavior, including [chimera states](/library/entry/chimera/), first appeared in those variants. The model is a reference point rather than a description of every network of [coupled oscillators](/library/entry/coupled-oscillators/); Steven Strogatz's 2000 review and Acebrón and colleagues' 2005 survey trace its history and analysis.
