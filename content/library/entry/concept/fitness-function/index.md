---
title: "Fitness function"
summary: "In computational search and evolutionary algorithms, the rule used to score and compare candidate configurations so that the better ones can be kept."

library:
  id: fitness-function
  type: concept
  sarc_work: false
  collections: [references]

subjects: [computation, cybernetics]

images: []

access:
  - {label: "Holland, Adaptation in Natural and Artificial Systems (MIT Press ed., 1992)", kind: catalog-record, url: "https://doi.org/10.7551/mitpress/1090.001.0001"}

related:
  - {ref: essential-variables, relation: related-work}
  - {ref: ultrastability, relation: related-work}

draft: false
---

A fitness function is the scoring rule of a computational search. Given a candidate — a set of parameters, a circuit configuration, a program — it returns a value saying how good that candidate is, so that a genetic algorithm or other evolutionary method can decide which candidates to keep, recombine, and vary. John Holland's *Adaptation in Natural and Artificial Systems* (1975) established the genetic-algorithm framework in which the term is most often met. Designing the function is much of the work: it encodes what the designer wants, and a search will exploit any gap between the function and the intention behind it.

The word is borrowed from biology, where fitness means something different — relative reproductive success in a particular environment, a result that shows up after the fact rather than a score computed in advance — so the computational version is an analogy to [natural selection](/library/entry/natural-selection/), not a description of it. It should also be distinguished from a regulatory error signal. In Ashby's [ultrastability](/library/entry/ultrastability/), the second level of feedback does not grade candidates; it asks only whether the [essential variables](/library/entry/essential-variables/) are within limits, and keeps changing parameters until they are. A fitness function ranks; an essential-variable test accepts or rejects.
