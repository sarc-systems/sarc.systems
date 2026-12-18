---
title: "Chimera state"
summary: "A pattern in a population of coupled oscillators — classically identical ones — in which a coherent, synchronized group coexists with an incoherent, drifting one."

library:
  id: chimera
  type: concept
  sarc_work: false
  collections: [references]

creators:
  - {name: "Yoshiki Kuramoto", role: researcher}
  - {name: "Dorjsuren Battogtokh", role: researcher}

subjects: [time, form, dynamics]

images: []

access:
  - {label: "Kuramoto & Battogtokh, “Coexistence of Coherence and Incoherence in Nonlocally Coupled Phase Oscillators” (2002) — arXiv", kind: external-copy, url: "https://arxiv.org/abs/cond-mat/0210694"}
  - {label: "Abrams & Strogatz, “Chimera States for Coupled Oscillators” (2004)", kind: catalog-record, url: "https://doi.org/10.1103/PhysRevLett.93.174102"}
  - {label: "Mishra, Saha & Dana, “Chimeras in globally coupled oscillators: A review” (2023)", kind: catalog-record, url: "https://doi.org/10.1063/5.0143872"}

related:
  - {ref: limit-cycle, relation: related-work}
  - {ref: synchronization, relation: related-work}
  - {ref: kuramoto-model, relation: related-work}
  - {ref: coupled-oscillators, relation: related-work}
  - {ref: network-topology, relation: related-work}
  - {ref: symmetry-breaking, relation: related-work}

draft: false
---

A chimera state is a pattern of collective behavior in a population or network of [coupled oscillators](/library/entry/coupled-oscillators/), each of which would settle on its own [limit cycle](/library/entry/limit-cycle/) in isolation, in which a *coherent* group — oscillators locked together in phase and frequency — coexists with an *incoherent* group whose members drift at differing frequencies. What makes it remarkable is that it occurs even when the oscillators are identical and the coupling is symmetric, so that nothing in the system's construction distinguishes the units that end up synchronized from those that do not: the split is a spontaneous [symmetry breaking](/library/entry/symmetry-breaking/). It is usually detected with a local [order parameter](/library/entry/order-parameter/), close to 1 in the coherent region and lower in the incoherent one. In the standard [Kuramoto model](/library/entry/kuramoto-model/), by contrast, partial [synchronization](/library/entry/synchronization/) happens only because the oscillators' natural frequencies differ.

Yoshiki Kuramoto and Dorjsuren Battogtokh first described the phenomenon in 2002, in a ring of identical phase oscillators with nonlocal coupling — each oscillator coupled to the others with a strength that falls off with distance, between purely nearest-neighbor and all-to-all coupling — and with a phase lag in the interaction. Daniel Abrams and Steven Strogatz analyzed it in 2004 and named it the "chimera state," after the mismatched hybrid creature of Greek myth. Early work treated nonlocal coupling as essential, but chimera states have since been found in globally coupled populations as well — for instance with nonlinear or amplitude-mediated global coupling, as reviewed by Mishra, Saha and Dana in 2023 — and in many other [network topologies](/library/entry/network-topology/), so the coupling scheme alone does not decide whether chimeras can occur. In finite networks they can also turn out to be very long-lived transients rather than permanent states, a case of [metastability](/library/entry/metastability/). They have been observed experimentally in mechanical, chemical, optical and electronic oscillator systems.
