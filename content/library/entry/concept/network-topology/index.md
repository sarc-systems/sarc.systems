---
title: "Network topology"
summary: "The pattern of connections among interacting elements — ring, lattice, all-to-all, directed or not — which can change a system's dynamics without any change to the elements themselves."

library:
  id: network-topology
  type: concept
  sarc_work: false
  collections: [references]

subjects: [form, space, dynamics]

images: []

access:
  - {label: "Watts & Strogatz, “Collective dynamics of ‘small-world’ networks” (Nature, 1998)", kind: catalog-record, url: "https://doi.org/10.1038/30918"}

related:
  - {ref: network-motif, relation: related-work}
  - {ref: locality, relation: related-work}

draft: false
---

A system's network topology is its wiring diagram — which elements interact directly with which, and in what direction — described abstractly as a [graph](/library/entry/graph-theory/). Common topologies include the ring, in which each element is coupled to its neighbors on either side; the lattice or grid, as in a [cellular automaton](/library/entry/cellular-automata/) or a [cellular neural network](/library/entry/cellular-neural-network/); the all-to-all, or global, topology, in which every element influences every other, as in the standard [Kuramoto model](/library/entry/kuramoto-model/); and directed networks in which influence runs one way. Topology is not spatial arrangement: elements placed in a circle may be wired all-to-all, and a ring of connections can be laid out any way at all.

Changing the topology can change what a system does even when every element stays the same. The same oscillators can synchronize globally on one wiring and form waves, clusters, or [chimera states](/library/entry/chimera/) on another, and an odd ring of repulsive couplings is [frustrated](/library/entry/frustration/) where an even one is not. Duncan Watts and Steven Strogatz's 1998 paper on "small-world" networks showed how adding a few long-range links to a local lattice sharply shortens the paths across it, with consequences for synchronization and spreading — one of the founding results of network science. Topology also determines how far [locality](/library/entry/locality/) reaches, and it is the setting in which recurring [network motifs](/library/entry/network-motif/) are identified.
