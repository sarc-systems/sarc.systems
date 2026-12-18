---
title: "Order parameter"
summary: "A collective quantity chosen to measure how organized a many-part system is — in synchronization, the average of all the oscillators' phases treated as vectors."

library:
  id: order-parameter
  type: concept
  sarc_work: false
  collections: [references]

subjects: [dynamics, number, form]

images: []

access:
  - {label: "Kuramoto, Chemical Oscillations, Waves, and Turbulence (1984)", kind: catalog-record, url: "https://doi.org/10.1007/978-3-642-69689-3"}
  - {label: "Strogatz, “From Kuramoto to Crawford” (Physica D, 2000)", kind: catalog-record, url: "https://doi.org/10.1016/S0167-2789(00)00094-4"}

related:
  - {ref: chimera, relation: related-work}
  - {ref: statistical-complexity, relation: related-work}

draft: false
---

An order parameter is a single collective observable chosen to tell an ordered state of a many-part system from a disordered one. The idea comes from the physics of phase transitions — the magnetization of a magnet, zero above its Curie temperature and nonzero below, is the classic example — and it entered synchronization theory with the [Kuramoto model](/library/entry/kuramoto-model/). There each oscillator's phase θ<sub>j</sub> is treated as a unit vector, a point on a circle, and the order parameter is their average:

<i>r</i> <i>e</i><sup><i>i</i>ψ</sup> = (1/<i>N</i>) Σ<sub>j</sub> <i>e</i><sup><i>i</i>θ<sub>j</sub></sup>

Its magnitude *r* runs from 0, when the vectors cancel, to 1, when every oscillator is in phase; ψ is the average phase.

That magnitude measures one particular kind of coherence, and a small value does not imply disorder. Two equal clusters exactly half a cycle apart, or a wave spread evenly around a ring, also give *r* near 0 while being perfectly organized; detecting them takes higher harmonics of the same average, or local versions computed over a neighborhood. A [chimera state](/library/entry/chimera/), for instance, is usually identified with a *local* order parameter that is close to 1 in its coherent region and well below it in the incoherent one. No single order parameter captures every collective regime — part of the motivation for broader measures of [statistical complexity](/library/entry/statistical-complexity/), and a reminder that claims of [emergence](/library/entry/emergence/) or [symmetry breaking](/library/entry/symmetry-breaking/) depend on what a chosen observable can and cannot see.
