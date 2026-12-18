---
title: "Phase response curve"
summary: "How far a brief, small perturbation advances or delays an oscillator, plotted against the point in its cycle at which the perturbation arrives."

library:
  id: phase-response-curve
  type: concept
  sarc_work: false
  collections: [references]

subjects: [time, dynamics]

images: []

access:
  - {label: "Scholarpedia: “Phase response curve” (Canavier, 2006)", kind: external-copy, url: "https://www.scholarpedia.org/article/Phase_response_curve"}
  - {label: "Winfree, “Biological rhythms and the behavior of populations of coupled oscillators” (1967)", kind: catalog-record, url: "https://doi.org/10.1016/0022-5193(67)90051-3"}

related:
  - {ref: phase, relation: related-work}
  - {ref: kuramoto-model, relation: related-work}

draft: false
---

Give a self-sustained oscillator a brief, small kick and, once it has settled back onto its [limit cycle](/library/entry/limit-cycle/), it will usually be a little ahead of or behind where it would otherwise have been. The size and sign of that lasting shift depend on *when* in the cycle the kick arrives. The phase response curve (PRC) plots the shift against the [phase](/library/entry/phase/) at which the stimulus is applied: the same pulse may hasten a neuron's next spike if delivered late in its cycle and do almost nothing early on. PRCs became a standard tool in the study of circadian and other biological rhythms, and Arthur Winfree used them to model populations of interacting biological oscillators. For weak coupling, the PRC together with the form of the interaction determines the effective coupling function of a reduced phase model, such as the [Kuramoto model](/library/entry/kuramoto-model/), and so whether two oscillators tend toward in-phase or anti-phase [synchronization](/library/entry/synchronization/).

Several curves with similar names describe different things. A PRC belongs to an oscillator and describes its response to perturbation. A phase detector's characteristic, in a [phase-locked loop](/library/entry/phase-locked-loop/), describes the error signal a comparison circuit produces as a function of phase difference. A filter's phase response describes the phase shift it gives a steady sinusoid at each frequency. And a waveform drawn against phase is just the shape of one cycle. All four can be plotted against an axis labeled "phase," which is the source of most of the confusion.
