---
title: "Diffusion"
summary: "Spreading driven by differences in concentration — net movement from where there is more to where there is less — and, by extension, averaging exchange between neighboring nodes of a network."

library:
  id: diffusion
  type: concept
  sarc_work: false
  collections: [references]

subjects: [space, morphogenesis, dynamics]

images: []

access:
  - {label: "Fick, “Ueber Diffusion” (Annalen der Physik, 1855)", kind: catalog-record, url: "https://doi.org/10.1002/andp.18551700105"}

related:
  - {ref: coupled-oscillators, relation: related-work}
  - {ref: network-topology, relation: related-work}

draft: false
---

Diffusion is the net spreading of a quantity from regions where there is more of it to regions where there is less, driven by the random motion of its constituents: ink dispersing in still water, heat flowing along a bar. Adolf Fick's 1855 law states that the flow is proportional to the gradient of concentration, which leads to the diffusion (or heat) equation — a concentration changes at a rate set by how much it differs from the average of its immediate surroundings. The same mathematics describes a random walk, the stochastic process underlying it at the microscopic scale. Diffusion acts locally and smooths differences away; left to itself, it leads to uniformity.

On a network the analogue is exchange between connected nodes: each node's value moves toward the average of its neighbors', at rates set by the connection strengths. Coupling oscillators through resistors or a shared medium often works this way — *diffusive coupling* is one of the standard ways [coupled oscillators](/library/entry/coupled-oscillators/) are joined — and the [network topology](/library/entry/network-topology/) then decides how quickly differences even out across the whole. Not every kind of mixing or delay is diffusion, though: summing signals on a bus, passing them through a delay line, or carrying them along in a bulk flow (advection) are different processes with different mathematics. Combined with local reactions, diffusion can even do the opposite of smoothing, as in the patterns of [reaction–diffusion](/library/entry/reaction-diffusion/) systems.
