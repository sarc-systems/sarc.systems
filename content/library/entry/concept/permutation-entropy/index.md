---
title: "Permutation entropy"
summary: "The Shannon entropy of the distribution of ordinal patterns — the up-and-down orderings of successive samples — in a time series, introduced by Bandt and Pompe in 2002."

library:
  id: permutation-entropy
  type: concept
  sarc_work: false
  collections: [references]

creators:
  - {name: "Christoph Bandt", role: researcher}
  - {name: "Bernd Pompe", role: researcher}

subjects: [time, number, dynamics]

images: []

access:
  - {label: "Bandt & Pompe, “Permutation Entropy: A Natural Complexity Measure for Time Series” (2002)", kind: catalog-record, url: "https://doi.org/10.1103/PhysRevLett.88.174102"}
  - {label: "Zanin et al., “Permutation Entropy and Its Main Biomedical and Econophysics Applications: A Review” (2012)", kind: external-copy, url: "https://doi.org/10.3390/e14081553"}

related:
  - {ref: ordinal-pattern, relation: related-work}
  - {ref: entropy, relation: related-work}
  - {ref: chaos, relation: related-work}
  - {ref: statistical-complexity, relation: related-work}
  - {ref: time-delay-embedding, relation: related-work}

draft: false
---

Permutation entropy measures how varied the *orderings* in a time series are. Choose a pattern length *n* and a delay τ. Slide along the series and at each position take *n* samples spaced τ apart — the same delay vectors used in [time-delay embedding](/library/entry/time-delay-embedding/) — and rank them: which is smallest, which next, and so on. Each window yields one [ordinal pattern](/library/entry/ordinal-pattern/), one of the *n*! possible orderings of *n* distinct values. For *n* = 3 there are 3! = 6: rising, falling, and four shapes with a peak or a trough. Count how often each pattern occurs, convert the counts to relative frequencies <i>p</i><sub>k</sub>, and take their Shannon [entropy](/library/entry/entropy/):

<i>H</i> = −Σ<sub>k</sub> <i>p</i><sub>k</sub> log <i>p</i><sub>k</sub>

It is often divided by its maximum, log *n*!, so that it runs from 0 to 1.

Christoph Bandt and Bernd Pompe introduced the measure in 2002 as a "natural complexity measure for time series": simple, fast, and unaffected by any increasing distortion of amplitude, since only comparisons between samples are used. It measures the diversity of temporal orderings, not the distribution of amplitudes — two signals with identical histograms of values can have very different permutation entropies. The practical choices matter. The series must be long compared with *n*! (Bandt and Pompe suggested *n* from 3 to 7); the delay sets the time scale being probed; and equal values, common in quantized or slowly varying data, need an explicit tie rule. A low value means a few orderings dominate, as in a smooth or periodic signal. A value near 1 means all orderings are about equally common — true of white noise, and at some scales of [chaotic](/library/entry/chaos/) signals too — so high permutation entropy is not the same as rich structure, which is why it is often paired with a measure of [statistical complexity](/library/entry/statistical-complexity/). Simpler summaries of the same pattern histogram, such as one built on Σ<i>p</i><sub>k</sub><sup>2</sup>, can be useful, but they are concentration measures, not Shannon permutation entropy itself.
