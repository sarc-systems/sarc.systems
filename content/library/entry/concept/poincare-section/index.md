---
title: "Poincaré section"
summary: "A surface placed across the trajectories of a flow, on which only successive crossings are recorded — turning continuous motion into a discrete return map."

library:
  id: poincare-section
  type: concept
  sarc_work: false
  collections: [references]

creators:
  - {name: "Henri Poincaré", role: researcher}

subjects: [dynamics, space, time]

images: []

access:
  - {label: "Strogatz, Nonlinear Dynamics and Chaos (2nd ed.)", kind: catalog-record, url: "https://doi.org/10.1201/9780429492563"}
  - {label: "Scholarpedia: “Periodic orbit” (Moehlis, Josić & Shea-Brown, 2006)", kind: external-copy, url: "https://www.scholarpedia.org/article/Periodic_orbit"}

related:
  - {ref: time-delay-embedding, relation: related-work}

draft: false
---

A Poincaré section is a surface placed across the flow of a continuous [dynamical system](/library/entry/dynamical-system/) — a plane, say, that trajectories pierce rather than slide along — on which one records only the points where a trajectory crosses it, usually in one direction. The *Poincaré map*, or first-return map, sends each crossing to the next. Continuous motion in [phase space](/library/entry/phase-space/) becomes a discrete sequence of points in a space one dimension lower, and its structure becomes much easier to see: a periodic orbit such as a [limit cycle](/library/entry/limit-cycle/) shows up as a [fixed point](/library/entry/fixed-point/) of the map, quasiperiodic motion as a closed curve, and a [strange attractor](/library/entry/strange-attractor/) as an intricate, often fractal scatter. Henri Poincaré introduced the method in his work on celestial mechanics in the late nineteenth century.

Sampling a signal once per cycle is closely related, but not automatically the same thing. A sample-and-hold triggered at a fixed phase of a periodic drive gives a genuine section — the stroboscopic map of a forced system — and so does a trigger tied to a surface that the system's own trajectories cross transversally, provided enough of the state is measured. A sequence of samples of one voltage taken at arbitrary times, or on a trigger unrelated to the system's own dynamics, is a time series. It can still be revealing, and it can be unfolded into a picture of the dynamics by [time-delay embedding](/library/entry/time-delay-embedding/), but it should not be called a complete Poincaré map without that justification.
