---
title: "Phase slip"
summary: "An event in which the phase difference between two oscillators that are locked, or nearly so, advances or falls back by a whole cycle."

library:
  id: phase-slip
  type: concept
  sarc_work: false
  collections: [references]

subjects: [time, dynamics]

images: []

access:
  - {label: "Pikovsky, Rosenblum & Kurths, Synchronization: A Universal Concept in Nonlinear Sciences (2001)", kind: catalog-record, url: "https://doi.org/10.1017/CBO9780511755743"}
  - {label: "Gardner, Phaselock Techniques (3rd ed., 2005)", kind: catalog-record, url: "https://doi.org/10.1002/0471732699"}

related:
  - {ref: phase, relation: related-work}

draft: false
---

Two locked oscillators hold their [phase](/library/entry/phase/) difference within bounds. A phase slip is what happens when that hold fails, briefly or repeatedly: the difference runs through a whole cycle — 360°, or 2π — and settles back into the same relation one cycle ahead or behind. Just outside a locking region a system can spend long stretches nearly locked, punctuated by sudden slips; noise can trigger occasional slips even inside one. In a [phase-locked loop](/library/entry/phase-locked-loop/) the same event is called a cycle slip, and how rarely a loop slips is a basic measure of how well it holds lock.

Slips are plain only in the *unwrapped* phase difference — the running total that keeps counting past 360° — which steps by one cycle at each slip. Displayed *wrapped* into a single cycle, as on most phase meters and in many plots, a slip looks like the trace briefly leaving its resting value and returning to it, easily mistaken for a transient wobble. A slip should also be distinguished from a phase *shift* within lock: changing a setting inside an [Arnold tongue](/library/entry/arnold-tongue/) moves the locked offset to a new value without any cycle being gained or lost.
