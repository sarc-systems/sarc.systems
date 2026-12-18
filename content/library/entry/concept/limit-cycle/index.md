---
title: "Limit cycle"
summary: "An isolated periodic orbit of a continuous-time dynamical system — attracting, repelling, or neither — and, when attracting, the mathematical form of a self-sustained oscillation."

library:
  id: limit-cycle
  type: concept
  sarc_work: false
  collections: [references]

creators:
  - {name: "Henri Poincaré", role: researcher}

subjects: [time, form, dynamics]

images: []

access:
  - {label: "Scholarpedia: “Periodic orbit” (Moehlis, Josić & Shea-Brown, 2006)", kind: external-copy, url: "https://www.scholarpedia.org/article/Periodic_orbit"}
  - {label: "van der Pol, “On ‘relaxation-oscillations’” (1926)", kind: catalog-record, url: "https://doi.org/10.1080/14786442608564127"}

related:
  - {ref: phase-space, relation: related-work}
  - {ref: fixed-point, relation: related-work}
  - {ref: bifurcation, relation: related-work}
  - {ref: coupled-oscillators, relation: related-work}
  - {ref: phase-response-curve, relation: related-work}
  - {ref: poincare-section, relation: related-work}

draft: false
---

A limit cycle is a closed trajectory in the [phase space](/library/entry/phase-space/) of a continuous-time [dynamical system](/library/entry/dynamical-system/) — a periodic orbit — that is *isolated*: no other closed trajectories lie arbitrarily close to it. That isolation separates it from the continuous families of orbits of an idealized frictionless pendulum or harmonic oscillator, where every nearby starting point gives a slightly different cycle of its own. A limit cycle can be attracting, with nearby trajectories approaching it over time; repelling, with nearby trajectories moving away; or, in some cases, attracting from one side and repelling from the other. In the plane nearby trajectories often wind toward or away from it, but neither spiraling nor any particular manner of approach is part of the definition, and not every limit cycle is stable.

An attracting limit cycle is an [attractor](/library/entry/attractor/), and the mathematical form of a self-sustained oscillation: a system that, from a wide range of starting conditions and after small disturbances, returns to the same periodic motion with its own amplitude and frequency — the basis for treating each unit among [coupled oscillators](/library/entry/coupled-oscillators/) as a point moving around a cycle, and for describing its response to perturbation with a [phase response curve](/library/entry/phase-response-curve/). Henri Poincaré introduced the concept in 1882; the standard physical example is the Van der Pol oscillator, Balthasar van der Pol's 1920s model of self-sustained oscillation in a vacuum-tube triode circuit. Limit cycles are commonly born or destroyed at [bifurcations](/library/entry/bifurcation/) — in a supercritical Hopf bifurcation a small stable cycle grows out of an equilibrium that has lost its stability — and a [Poincaré section](/library/entry/poincare-section/) reduces a limit cycle to a [fixed point](/library/entry/fixed-point/) of a return map.
