---
title: "Delta-sigma modulation"
summary: "A way of converting between continuous and discrete signals that combines oversampling, coarse quantization and feedback, pushing quantization noise away from the frequencies of interest."

library:
  id: delta-sigma-modulation
  type: concept
  sarc_work: false
  collections: [references]

subjects: [sound, computation, feedback]

images: []

access:
  - {label: "Inose, Yasuda & Murakami, “A Telemetering System by Code Modulation — Δ-Σ Modulation” (1962)", kind: catalog-record, url: "https://doi.org/10.1109/IRET-SET.1962.5008839"}
  - {label: "Gray, “Oversampled Sigma-Delta Modulation” (IEEE Trans. Communications, 1987)", kind: catalog-record, url: "https://doi.org/10.1109/TCOM.1987.1096814"}

related:
  - {ref: analog-computer, relation: related-work}
  - {ref: feedback, relation: related-work}
  - {ref: quantization, relation: related-work}

draft: false
---

A delta-sigma (or sigma-delta) modulator turns a signal into a fast stream of coarse values — in the most familiar version, single bits — whose local average follows the input. The simplest case, a first-order loop with a one-bit quantizer, has three parts. The current output bit, read as +1 or −1, is subtracted from the input; an integrator accumulates that difference; and a comparator quantizes the integrator's output to produce the next bit. If the output has been too low on average, the accumulated difference grows until the comparator flips, and vice versa, so the bits are forced to track the input. The proportion of +1s over a stretch of time, the *pulse density*, encodes the signal's value: on a scale from −1 to +1, an input held at 0.75 yields a stream that is +1 seven-eighths of the time.

The loop runs far faster than the signal changes (oversampling), and the feedback around the integrator shapes the [quantization](/library/entry/quantization/) error, pushing it toward high frequencies where a following low-pass filter can remove it, leaving a precise signal in the band that matters. Hiroshi Inose, Yasuhiko Yasuda and Jun Murakami described the modulator and gave it its name in 1962, building on earlier delta modulation. Practical modulators are often of higher order, use multi-bit quantizers, and are built as switched-capacitor or fully digital circuits, so the one-bit, first-order loop is the introductory case rather than the definition. Beyond its place in nearly every audio converter, the technique is a compact demonstration of how continuous and discrete representations can depend on each other: an integrator, as in an [analog computer](/library/entry/analog-computer/), a one-bit switching decision, and [feedback](/library/entry/feedback/) holding them in a relation whose average is accurate even though every individual step is crude. The integrator's state is, in effect, a running [memory](/library/entry/memory/) of accumulated error.
