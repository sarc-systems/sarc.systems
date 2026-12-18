---
title: "Multistability"
summary: "The coexistence of two or more stable states or regimes at the same parameter settings, so that initial conditions and history decide which one a system occupies."

library:
  id: multistability
  type: concept
  sarc_work: false
  collections: [references]

subjects: [dynamics, memory]

images: []

access:
  - {label: "Feudel, “Complex dynamics in multistable systems” (2008)", kind: catalog-record, url: "https://doi.org/10.1142/S0218127408021233"}
  - {label: "Pisarchik & Feudel, “Control of multistability” (Physics Reports, 2014)", kind: catalog-record, url: "https://doi.org/10.1016/j.physrep.2014.02.007"}

related:
  - {ref: hysteresis, relation: related-work}
  - {ref: metastability, relation: related-work}

draft: false
---

A system is multistable when, at a single fixed set of parameter values, it has more than one stable [attractor](/library/entry/attractor/) — two or more equilibria, cycles, or more complex regimes, each with its own [basin of attraction](/library/entry/basin-of-attraction/). Nothing in the parameters says which one the system will be found on; that is decided by where it started and what has happened to it since. A flip-flop is the simplest engineered case, a bistable circuit that stores a bit precisely because two stable states coexist. Coupled oscillators, lasers, neural circuits and climate models all show multistability, sometimes with very many coexisting states.

Multistability is the fact of coexistence; several dynamic phenomena are built on it. A large enough disturbance can push the system across a basin boundary from one state to another. Sweeping a parameter slowly back and forth across a multistable range produces [hysteresis](/library/entry/hysteresis/), since the system stays on its current branch until that branch disappears at a [bifurcation](/library/entry/bifurcation/). With noise, or with states that are only weakly stable, a system can wander among regimes in a way closer to [metastability](/library/entry/metastability/). Ashby's "multistable system" in *[Design for a Brain](/library/entry/design-for-a-brain/)* uses the word in a different sense, for a large system built of many partly independent ultrastable parts, not for coexisting attractors.
