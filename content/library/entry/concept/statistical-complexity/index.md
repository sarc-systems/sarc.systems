---
title: "Statistical complexity"
summary: "A family of measures meant to capture structure or organization in data or processes — quantities that, unlike entropy, need not be largest for the most random process."

library:
  id: statistical-complexity
  type: concept
  sarc_work: false
  collections: [references]

subjects: [number, dynamics, form]

images: []

access:
  - {label: "Crutchfield & Young, “Inferring statistical complexity” (1989)", kind: catalog-record, url: "https://doi.org/10.1103/PhysRevLett.63.105"}
  - {label: "López-Ruiz, Mancini & Calbet, “A statistical measure of complexity” (1995)", kind: catalog-record, url: "https://doi.org/10.1016/0375-9601(95)00867-5"}
  - {label: "Rosso et al., “Distinguishing Noise from Chaos” (2007)", kind: catalog-record, url: "https://doi.org/10.1103/PhysRevLett.99.154102"}

related:
  - {ref: entropy, relation: related-work}

draft: false
---

[Entropy](/library/entry/entropy/) alone ranks a perfectly regular signal lowest and a completely random one highest, yet neither seems complex: a steady tone and white noise are both, in their way, simple to describe. Measures of statistical complexity try to capture the structure that lies between. There is no single definition — the name covers several distinct approaches — and any use should say which one is meant.

In James Crutchfield and Karl Young's *computational mechanics* (1989), statistical complexity is the amount of information about a process's past that must be stored in order to predict its future as well as possible: the entropy of its "causal states." It is zero for a constant signal and for a fair coin toss, neither of which needs any memory to predict optimally, and it grows with the amount of organized memory a process carries; the [mutual information](/library/entry/mutual-information/) between past and future is a related quantity that never exceeds it. In the approach of López-Ruiz, Mancini and Calbet (1995), complexity is the product of an entropy and a "disequilibrium," a distance from the uniform distribution, so that it vanishes both at perfect order and at maximal disorder. Rosso and colleagues paired a refined version with normalized [permutation entropy](/library/entry/permutation-entropy/) in 2007, in a complexity–entropy plane that helps tell [chaotic](/library/entry/chaos/) signals from stochastic ones. Different measures can rank the same signals differently, and none is a universal yardstick. They are related to, but distinct from, an [order parameter](/library/entry/order-parameter/), which tracks one chosen form of collective order, and they bear on — without by themselves establishing — claims of [emergence](/library/entry/emergence/).
