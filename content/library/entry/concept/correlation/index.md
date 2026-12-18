---
title: "Correlation"
summary: "Statistical association between variables — most often Pearson's coefficient, which captures linear association only and is never by itself evidence of cause."

library:
  id: correlation
  type: concept
  sarc_work: false
  collections: [references]

subjects: [number]

images: []

access:
  - {label: "Galton, “Co-relations and their measurement, chiefly from anthropometric data”", kind: catalog-record, url: "https://doi.org/10.1098/rspl.1888.0082"}
  - {label: "Pearson, “Note on regression and inheritance in the case of two parents” (1895)", kind: catalog-record, url: "https://doi.org/10.1098/rspl.1895.0041"}

related:
  - {ref: time-delay-embedding, relation: related-work}
  - {ref: synchronization, relation: related-work}

draft: false
---

Two variables are correlated when they tend to vary together. The usual measure, Pearson's correlation coefficient, is their covariance divided by the product of their standard deviations. It runs from −1 (a perfect negative linear relation) through 0 to +1 (a perfect positive one), and it is defined only when both variances are finite and nonzero. Francis Galton introduced the idea of "co-relation" in 1888, and Karl Pearson gave the coefficient its standard mathematical form in the 1890s.

Pearson correlation measures *linear* association, not dependence in general. Two variables can be completely dependent and still have zero correlation — a variable symmetric about zero and its square, for instance — which is one reason to turn to [mutual information](/library/entry/mutual-information/) when relationships may be nonlinear. Nor is correlation, by itself, evidence of causation: a third factor can drive both variables, or the association can arise by chance. Applied to a signal and a time-shifted copy of itself, correlation becomes *autocorrelation*, which reveals periodicity and persistence in a time series and is a common guide to choosing the delay in [time-delay embedding](/library/entry/time-delay-embedding/). Correlation between oscillators' signals is sometimes used as a rough indicator of [synchronization](/library/entry/synchronization/), but locked oscillators with different waveforms or a fixed phase offset can show low correlation, so phase-based measures are usually preferred.
