---
title: "Hysteresis"
summary: "A response that depends on the history of the input, not only its present value — most visibly, different switching thresholds when a control is raised and when it is lowered."

library:
  id: hysteresis
  type: concept
  sarc_work: false
  collections: [references]

subjects: [memory, dynamics, time]

images: []

access:
  - {label: "Strogatz, Nonlinear Dynamics and Chaos (2nd ed.)", kind: catalog-record, url: "https://doi.org/10.1201/9780429492563"}
  - {label: "Pisarchik & Feudel, “Control of multistability” (Physics Reports, 2014)", kind: catalog-record, url: "https://doi.org/10.1016/j.physrep.2014.02.007"}

related:
  - {ref: memory, relation: related-work}
  - {ref: bifurcation, relation: related-work}

draft: false
---

A system shows hysteresis when its output cannot be predicted from the present input alone: the same setting gives different results depending on the path by which it was reached. The classic demonstration is a sweep. Raise a control slowly and the system switches from one state to another at some threshold; lower it again and the switch back happens at a different, lower threshold. Between the two thresholds both states are available, and the system stays in whichever it was already in. The physicist James Alfred Ewing named the effect, from the Greek for "lagging behind," in his studies of magnetized iron; a Schmitt trigger, a thermostat with a dead band, and magnetic recording all depend on it.

Hysteresis is a particular kind of history dependence and is worth keeping apart from its neighbors. It is not mere lag: a slow filter also responds late, but given time it settles to the same output for the same input, whereas a hysteretic system can settle permanently to different outputs. It is often a consequence of [multistability](/library/entry/multistability/) — two coexisting stable states, each persisting until a [bifurcation](/library/entry/bifurcation/) removes it — but multistability names the coexistence, and hysteresis the path-dependent response that appears when a parameter is swept through it. Either way, hysteresis is one means by which a system holds a [memory](/library/entry/memory/) of its past without any dedicated storage.
