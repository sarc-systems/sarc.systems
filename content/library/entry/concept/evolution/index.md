---
title: "Evolution"
summary: "Change in the inherited characteristics of a population over successive generations — driven by natural selection, but also by drift, mutation, migration and other processes."

library:
  id: evolution
  type: concept
  sarc_work: false
  collections: [references]

subjects: [morphogenesis, time]

images: []

access:
  - {label: "Darwin, On the Origin of Species (1859) — Darwin Online", kind: external-copy, url: "https://darwin-online.org.uk/content/frameset?itemID=F373&viewtype=text&pageseq=1"}
  - {label: "Holland, Adaptation in Natural and Artificial Systems (MIT Press ed., 1992)", kind: catalog-record, url: "https://doi.org/10.7551/mitpress/1090.001.0001"}

related:
  - {ref: natural-selection, relation: related-work}
  - {ref: fitness-function, relation: related-work}
  - {ref: self-organization, relation: related-work}

draft: false
---

In biology, evolution is change in the inherited characteristics of a population across generations. It is broader than [natural selection](/library/entry/natural-selection/), its best-known mechanism: genetic drift (chance changes in which variants are passed on, strongest in small populations), mutation, migration between populations, and recombination also change what is inherited, and not every evolutionary change is an improvement or an [adaptation](/library/entry/adaptation/). Charles Darwin's *On the Origin of Species* (1859) made the case for descent with modification by natural selection; the twentieth-century modern synthesis joined it to genetics.

The same abstract pattern — a population of variants, some means of retaining and copying them, and a process that favors some over others — can be built in other materials, and evolutionary computation does just that: candidate solutions are varied, scored by a [fitness function](/library/entry/fitness-function/), and the better ones kept for the next round. The analogy is useful but should be kept in view. Computational evolution usually has an explicit, externally chosen measure of success; biological evolution has none, and "fitness" in biology means reproductive success in a particular environment. Evolution is also distinct from [self-organization](/library/entry/self-organization/), in which order arises within a single system from its own dynamics rather than through selection among many variants over generations.
