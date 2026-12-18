---
title: "Phase-locked loop (PLL)"
summary: "A feedback system that steers a controllable oscillator by its measured phase relation to a reference — a family of mechanisms reaching well beyond radio frequency synthesis."

library:
  id: phase-locked-loop
  type: concept
  sarc_work: false
  collections: [references]

subjects: [time, feedback, dynamics]

images: []

access:
  - {label: "Gardner, Phaselock Techniques (3rd ed., 2005)", kind: catalog-record, url: "https://doi.org/10.1002/0471732699"}
  - {label: "Lindsey & Chie, “A survey of digital phase-locked loops” (Proc. IEEE, 1981)", kind: catalog-record, url: "https://doi.org/10.1109/PROC.1981.11986"}

related:
  - {ref: phase, relation: related-work}
  - {ref: quadrature, relation: related-work}
  - {ref: feedback, relation: related-work}
  - {ref: synchronization, relation: related-work}
  - {ref: coupled-oscillators, relation: related-work}
  - {ref: phase-slip, relation: related-work}

draft: false
---

A phase-locked loop (PLL) is a [feedback](/library/entry/feedback/) arrangement that makes one oscillator follow another. A *reference* signal and the output of a *controlled oscillator* are compared by a *phase detector*, which produces a signal that depends on their relative [phase](/library/entry/phase/). That error signal, shaped by the loop's own dynamics, adjusts the controlled oscillator's frequency in the direction that reduces the error. When the loop is *locked*, the controlled oscillator runs at the reference frequency, or at a fixed rational multiple of it, with a bounded phase offset. In effect it is a [servo](/library/entry/servo/) whose controlled quantity is phase.

The name covers a family of mechanisms rather than one circuit. The detector can be an analog multiplier (whose inputs sit in [quadrature](/library/entry/quadrature/) at lock), an exclusive-OR gate, an edge-triggered phase-frequency detector, a sample-and-hold, or a comparison computed digitally; the loop filter can be a simple low-pass network, an integrator, a digital accumulator, or, in the simplest first-order loops, absent altogether. Loops can lock onto harmonics or subharmonics of the reference, lose lock when the reference moves too far or too fast, and slip whole cycles — [phase slips](/library/entry/phase-slip/) — before recovering. PLLs are familiar from frequency synthesis in radio, but the same mechanism recovers clocks from data streams, demodulates frequency modulation, tracks pitch, and keeps motors and power converters in step with a supply. In dynamical terms a PLL is a deliberately engineered case of [synchronization](/library/entry/synchronization/) between [coupled oscillators](/library/entry/coupled-oscillators/), coupled in one direction only.
