---
title: "Lyapunov exponent"
summary: "The average exponential rate at which infinitesimally close trajectories separate or converge — the standard quantitative measure of sensitivity to initial conditions."

library:
  id: lyapunov-exponent
  type: concept
  sarc_work: false
  collections: [references]

subjects: [dynamics, number, time]

images: []

access:
  - {label: "Scholarpedia: “Lyapunov exponent” (Politi, 2013)", kind: external-copy, url: "https://www.scholarpedia.org/article/Lyapunov_exponent"}
  - {label: "Wolf et al., “Determining Lyapunov exponents from a time series” (1985)", kind: catalog-record, url: "https://doi.org/10.1016/0167-2789(85)90011-9"}

related:
  - {ref: strange-attractor, relation: related-work}
  - {ref: fixed-point, relation: related-work}

draft: false
---

Take two states of a [dynamical system](/library/entry/dynamical-system/) that differ by an infinitesimal amount and follow both forward. On average their separation grows or shrinks roughly exponentially, like <i>e</i><sup>λ<i>t</i></sup>; the rate λ, averaged along the trajectory over a long time, is a Lyapunov exponent. A system has one exponent for each dimension of its [phase space](/library/entry/phase-space/), describing stretching or contraction in different directions, and the largest is the one usually quoted. When it is negative, nearby states converge, as onto a stable [fixed point](/library/entry/fixed-point/); on an attracting [limit cycle](/library/entry/limit-cycle/) the largest exponent is zero, belonging to the direction along the cycle itself, where a small shift in phase neither grows nor dies away.

A positive largest exponent for bounded motion is the standard quantitative evidence of sensitive dependence on initial conditions, and so of [chaos](/library/entry/chaos/) on a [strange attractor](/library/entry/strange-attractor/). It is evidence, though, not a definition that settles every case: exponents are long-time averages, the theory that guarantees they exist (Oseledets's multiplicative ergodic theorem, 1968) has its own assumptions, and estimates from measured signals are notoriously sensitive to noise and record length, the problem Wolf and colleagues addressed in 1985. The name honors Aleksandr Lyapunov, whose 1892 work on the stability of motion supplied the underlying ideas.
