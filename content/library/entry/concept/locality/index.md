---
title: "Locality"
summary: "The restriction of direct influence to nearby elements — neighbors in space or in a network — so that effects farther away arrive only indirectly, over time."

library:
  id: locality
  type: concept
  sarc_work: false
  collections: [references]

subjects: [space, computation, form]

images: []

access:
  - {label: "Chua & Yang, “Cellular neural networks: theory” (1988)", kind: catalog-record, url: "https://doi.org/10.1109/31.7600"}

related:
  - {ref: cellular-automata, relation: related-work}
  - {ref: cellular-neural-network, relation: related-work}
  - {ref: diffusion, relation: related-work}

draft: false
---

A system is local when each element is directly influenced only by elements near it: its neighbors on a grid, the cells within some radius, the nodes it is connected to in a network. Nothing in a local system acts at a distance in a single step. Influence still travels — a change at one cell reaches the next, and from there the next — but it propagates at a finite speed, over time, through the chain of neighbors. In physics locality is a basic principle; in computation and design it is a choice with practical consequences, since local connections are cheap to wire and easy to replicate, and they let every element work in parallel.

[Cellular automata](/library/entry/cellular-automata/) are local by definition: each cell's next state depends only on its neighborhood. A [cellular neural network](/library/entry/cellular-neural-network/) is a continuous, analog counterpart, in which each cell is a small circuit coupled to its neighbors, and the [CNN Universal Machine](/library/entry/cnn-universal-machine/) adds programmable control to such an array. [Diffusion](/library/entry/diffusion/) is the physical prototype of local interaction, and [reaction–diffusion](/library/entry/reaction-diffusion/) shows how far local rules alone can go in producing global form. In a network, "near" is defined by the connections rather than by physical distance, so locality becomes a property of the [network topology](/library/entry/network-topology/): two physically distant elements wired together are neighbors.
