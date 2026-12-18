---
title: "Ordinal pattern"
summary: "The relative ordering of a short sequence of samples — which is largest, which smallest — keeping rank and discarding magnitude."

library:
  id: ordinal-pattern
  type: concept
  sarc_work: false
  collections: [references]

subjects: [time, number]

images: []

access:
  - {label: "Bandt & Pompe, “Permutation Entropy: A Natural Complexity Measure for Time Series” (2002)", kind: catalog-record, url: "https://doi.org/10.1103/PhysRevLett.88.174102"}
  - {label: "Zanin et al., “Permutation Entropy and Its Main Biomedical and Econophysics Applications: A Review” (2012)", kind: external-copy, url: "https://doi.org/10.3390/e14081553"}

related:
  - {ref: time-delay-embedding, relation: related-work}
  - {ref: memory, relation: related-work}

draft: false
---

An ordinal pattern records only the order of a few values, not the values themselves. Take three successive samples of a signal, say 0.2, 0.9 and 0.5. Ranking them gives the pattern "low, high, middle," often encoded as the ranks (0, 2, 1). For three distinct values there are 3! = 6 possible patterns — steadily rising, steadily falling, and four with a peak or a trough in different places — and for *n* values there are *n*!. The samples need not be adjacent: spacing them a fixed delay apart, as in [time-delay embedding](/library/entry/time-delay-embedding/), probes the signal's ordering at a longer time scale. Working out a pattern means holding the last few samples, a minimal form of [memory](/library/entry/memory/): no single instant contains it.

Ranking keeps relative order and discards magnitude, which is both its strength and its limit. The pattern is unchanged by amplification, offset, or any other increasing transformation of the signal, so it is robust to drift and calibration; but a tiny wiggle and a large swing of the same shape look identical. Equal values need an explicit rule — ranking by order of occurrence, say, or counting ties as patterns of their own — since quantized or slowly varying signals produce them often. A single ordinal pattern describes one window. The statistics of many — the histogram of how often each pattern occurs, and the [permutation entropy](/library/entry/permutation-entropy/) of that histogram — describe the signal, as an [entropy](/library/entry/entropy/) of orderings rather than of values.
