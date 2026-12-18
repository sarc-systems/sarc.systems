---
title: "Parameter space"
summary: "The space whose coordinates are a system's adjustable parameters rather than its instantaneous state — the map on which stability regions and bifurcations are drawn."

library:
  id: parameter-space
  type: concept
  sarc_work: false
  collections: [references]

subjects: [dynamics, space]

images: []

access:
  - {label: "Kuznetsov, Elements of Applied Bifurcation Theory", kind: catalog-record, url: "https://doi.org/10.1007/978-1-4757-3978-7"}
  - {label: "Strogatz, Nonlinear Dynamics and Chaos (2nd ed.)", kind: catalog-record, url: "https://doi.org/10.1201/9780429492563"}

related:
  - {ref: bifurcation, relation: related-work}

draft: false
---

A family of [dynamical systems](/library/entry/dynamical-system/) usually depends on a handful of fixed quantities: a gain, a damping coefficient, a coupling strength, the detuning between two frequencies. Parameter space has one coordinate for each, and a point in it picks out one member of the family, with its own flow in [phase space](/library/entry/phase-space/). The two spaces answer different questions. Phase space says where the system *is* and where it is going under fixed settings; parameter space says which settings produce which kinds of behavior.

Plotting behavior over parameter space is how stability regions are mapped. The curves where behavior changes qualitatively are [bifurcations](/library/entry/bifurcation/), and the regions between them share the same qualitative dynamics; an [Arnold tongue](/library/entry/arnold-tongue/) diagram of where an oscillator locks to a drive and the stability chart of a feedback loop are both pictures in parameter space. On an instrument, the knobs and control voltages a performer sets often act as parameters, so turning one moves the system through parameter space and can carry it across a bifurcation. Parameters can also be made to move on their own. In Ashby's [ultrastability](/library/entry/ultrastability/), a slower second process changes the parameters of the first until its behavior is acceptable — and once parameters drift in their own right, where to draw the line between parameter and state becomes a modeling choice.
