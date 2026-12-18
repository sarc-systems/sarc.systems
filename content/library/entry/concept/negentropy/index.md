---
title: "Negentropy"
summary: "A term with several context-dependent definitions — usually an entropy deficit, how far a distribution or system falls below a chosen maximum-entropy reference."

library:
  id: negentropy
  type: concept
  sarc_work: false
  collections: [references]

subjects: [number, dynamics]

images: []

access:
  - {label: "Brillouin, “The Negentropy Principle of Information” (1953)", kind: catalog-record, url: "https://doi.org/10.1063/1.1721463"}

related:
  - {ref: entropy, relation: related-work}
  - {ref: permutation-entropy, relation: related-work}
  - {ref: statistical-complexity, relation: related-work}

draft: false
---

Negentropy, or "negative entropy," has been given several meanings, and any use of the word should say which. Erwin Schrödinger's *What Is Life?* (1944) proposed that an organism feeds on "negative entropy," maintaining its own order by exporting [entropy](/library/entry/entropy/) to its surroundings, and Léon Brillouin shortened the phrase to "negentropy" in his 1953 "negentropy principle of information," which relates information gained to entropy reduced. In statistics and signal processing, negentropy usually means how far a distribution's entropy falls short of that of a reference: for continuous variables, the reference is the Gaussian with the same variance, which has the maximum entropy possible for that variance, so negentropy becomes a measure of non-Gaussianity.

For a variable with a fixed, finite alphabet of *K* outcomes the natural reference is the uniform distribution, whose entropy is log *K*, and the deficit log *K* − *H* — or its normalized form, 1 − *H*/log *K* — measures how concentrated the distribution is. Applied to the histogram of ordinal patterns in a signal, with *K* = *n*!, it is one minus the normalized [permutation entropy](/library/entry/permutation-entropy/). These are all reasonable definitions, but they are definitions: the reference and the constraints differ from one context to another, and none of them is automatically the same thing as a quadratic concentration index, or as a particular control voltage derived from a histogram — mapping an entropy deficit onto a signal is a design decision. Low entropy is also not the same as rich structure; for that, see [statistical complexity](/library/entry/statistical-complexity/).
