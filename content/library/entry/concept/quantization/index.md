---
title: "Quantization"
summary: "Mapping a continuous or finely graded range of values onto a smaller set of discrete levels — the amplitude step of digitization, separate from sampling in time."

library:
  id: quantization
  type: concept
  sarc_work: false
  collections: [references]

subjects: [number, computation, sound]

images: []

access:
  - {label: "Gray & Neuhoff, “Quantization” (IEEE Trans. Information Theory, 1998)", kind: catalog-record, url: "https://doi.org/10.1109/18.720541"}
  - {label: "Bennett, “Spectra of Quantized Signals” (1948)", kind: catalog-record, url: "https://doi.org/10.1002/j.1538-7305.1948.tb01340.x"}

related:
  - {ref: entropy, relation: related-work}
  - {ref: state-machine, relation: related-work}

draft: false
---

Quantization maps each value of a continuous, or very finely resolved, quantity onto one of a limited set of levels or bins: rounding a voltage to the nearest of 65,536 steps in a 16-bit converter, or to one of two in a comparator. The difference between the input and its quantized version is the *quantization error*. For a busy signal and fine steps it behaves much like a small added noise, as W. R. Bennett analyzed in 1948; for coarse steps or simple signals it follows the input closely and appears as distortion. Quantization generally discards information — many inputs map to the same output — and the [entropy](/library/entry/entropy/) of the quantized output is one measure of how much information survives.

Three operations are often blurred and are worth separating. Quantization discretizes *amplitude*. Sampling discretizes *time*, taking values at separate instants; a sampled signal can still have continuous amplitudes, as in a sample-and-hold. And discretizing a differential equation — replacing continuous time with steps so that a computer can simulate it — is a third thing again, which need involve neither. Quantization error need not simply be tolerated: placed inside a feedback loop, as in [delta-sigma modulation](/library/entry/delta-sigma-modulation/), it can be *shaped*, pushed into frequencies where it does no harm. And once a bounded system's few variables are discrete in both amplitude and time, it has finitely many states and can be described as a finite [state machine](/library/entry/state-machine/) — one of the bridges between [analog computation](/library/entry/analog-computer/) and digital logic.
