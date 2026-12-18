---
title: "Chaos"
summary: "Deterministic dynamics that are bounded and aperiodic yet sensitively dependent on initial conditions, so that tiny differences grow until long-term prediction fails."

library:
  id: chaos
  type: concept
  sarc_work: false
  collections: [references]

subjects: [dynamics, time]

images: []

access:
  - {label: "Lorenz, “Deterministic Nonperiodic Flow” (1963)", kind: catalog-record, url: "https://doi.org/10.1175/1520-0469(1963)020%3C0130:DNF%3E2.0.CO;2"}
  - {label: "Li & Yorke, “Period Three Implies Chaos” (1975)", kind: catalog-record, url: "https://doi.org/10.1080/00029890.1975.11994008"}

related:
  - {ref: dynamical-system, relation: related-work}
  - {ref: lyapunov-exponent, relation: related-work}
  - {ref: strange-attractor, relation: related-work}
  - {ref: bifurcation, relation: related-work}

draft: false
---

In the mathematical sense, chaos is behavior of a deterministic [dynamical system](/library/entry/dynamical-system/) — one with no randomness in its rule — that is nonetheless unpredictable in the long run. Its defining feature is *sensitive dependence on initial conditions*: two states that start arbitrarily close together move apart, typically exponentially fast, so that any error in knowing the starting point eventually swamps the forecast. In the systems usually meant, the motion also stays bounded and never settles into a repeating cycle. Edward Lorenz's 1963 study of a simplified model of convection made the phenomenon widely known, and the word entered mathematics with Tien-Yien Li and James Yorke's 1975 paper "Period Three Implies Chaos." Several inequivalent formal definitions are in use, so an informal description like this one is not a theorem.

Chaos should be distinguished from things that resemble it. Noise is random, not deterministic, though a short chaotic record and a noisy one can be hard to tell apart — one reason tools such as [permutation entropy](/library/entry/permutation-entropy/) and complexity–entropy comparisons exist. Simple instability, in which states run away without bound, is not chaos; nor is an irregular-looking waveform produced by quasiperiodic motion with two incommensurate frequencies, which is not sensitive in the same way. The standard quantitative evidence is a positive largest [Lyapunov exponent](/library/entry/lyapunov-exponent/). Chaotic motion often lives on a [strange attractor](/library/entry/strange-attractor/), and it is often reached through a sequence of [bifurcations](/library/entry/bifurcation/) as a parameter changes, but neither is part of its definition: chaos can also occur transiently, or in conservative systems that have no attractors at all.
