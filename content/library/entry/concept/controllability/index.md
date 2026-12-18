---
title: "Controllability"
summary: "In control theory, whether admissible inputs can steer a system from any state to any other state in finite time, given a model of the system."

library:
  id: controllability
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
  - {ref: dynamical-system, relation: related-work}
  - {ref: servo, relation: related-work}

draft: false
---

In control theory, a system is controllable if, using the inputs available to it, it can be steered from any initial state to any desired state in finite time. Like its dual, [observability](/library/entry/observability/), the concept was introduced by Rudolf Kalman around 1960 and is defined relative to a model of the [dynamical system](/library/entry/dynamical-system/): for a linear system there is a simple algebraic test on the matrices that say how the state evolves and how the inputs enter it. Weaker variants ask more modest questions, such as whether the parts of the state that cannot be steered will settle down on their own.

Controllability is not the same as having many adjustable controls. A system with a dozen knobs can be uncontrollable if they all push the state in the same few directions, while a single well-placed input can be enough to steer a large system. Model assumptions matter as much: the textbook result places no bound on input size, and real actuators saturate, so a system that is controllable on paper may not reach a target in practice within its limits. A [servo](/library/entry/servo/) or other [feedback](/library/entry/feedback/) controller exercises control within these possibilities; controllability says what the possibilities are.
