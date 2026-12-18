---
title: "Observability"
summary: "In control theory, whether a system's full internal state can be reconstructed from its known inputs and measured outputs, given a model of the system."

library:
  id: observability
  type: concept
  sarc_work: false
  collections: [references]

creators:
  - {name: "Rudolf E. Kalman", role: researcher}

subjects: [cybernetics, feedback, dynamics]

images: []

access:
  - {label: "Kalman, “On the general theory of control systems” (1960)", kind: catalog-record, url: "https://doi.org/10.1016/S1474-6670(17)70094-8"}
  - {label: "Kalman, “Mathematical Description of Linear Dynamical Systems” (1963)", kind: catalog-record, url: "https://doi.org/10.1137/0301010"}

related:
  - {ref: controllability, relation: related-work}
  - {ref: feedback, relation: related-work}
  - {ref: phase-space, relation: related-work}

draft: false
---

In control theory, a system is observable if its internal state — every coordinate of its [phase space](/library/entry/phase-space/), not just the ones being measured — can be worked out from a record of its known inputs and measured outputs over a finite time. The concept, introduced by Rudolf Kalman around 1960 together with its dual, [controllability](/library/entry/controllability/), is always relative to a model: for a linear system it reduces to an algebraic test on the matrices describing how the state evolves and what the sensors see. Part of a system's state may never affect its measured outputs at all, and then no amount of measurement can reveal it.

Observability is therefore a technical property, not simply "the ability to observe." A measurement can be a perfectly good indicator of how a system is doing — whether an [essential variable](/library/entry/essential-variables/) is within its limits, say — without making the full state observable, and many [feedback](/library/entry/feedback/) controllers work without ever reconstructing the state. It is also unrelated to the observer of [second-order cybernetics](/library/entry/second-order-cybernetics/), which concerns who describes a system rather than what its outputs reveal.
