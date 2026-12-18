---
title: "Network motif"
summary: "A small pattern of connections — a particular triad or feedback loop — that recurs in a network significantly more often than in suitably randomized networks."

library:
  id: network-motif
  type: concept
  sarc_work: false
  collections: [references]

subjects: [form, dynamics]

images: []

access:
  - {label: "Milo et al., “Network Motifs: Simple Building Blocks of Complex Networks” (Science, 2002)", kind: catalog-record, url: "https://doi.org/10.1126/science.298.5594.824"}

related:
  - {ref: graph-theory, relation: related-work}
  - {ref: coupled-oscillators, relation: related-work}

draft: false
---

In network science, a motif is a small subgraph — a pattern of a few nodes and their connections, such as a three-node feed-forward loop or a feedback cycle — that occurs in a real network significantly more often than in randomized networks with the same basic statistics. Ron Milo, Uri Alon and colleagues introduced the idea in 2002, finding characteristic motifs in gene regulation, neural wiring, food webs and electronic circuits, and proposing them as "simple building blocks of complex networks." The comparison is part of the definition: a subgraph counts as a motif only relative to a reference ensemble of randomized [graphs](/library/entry/graph-theory/), and different ensembles can give different answers.

That makes the technical term narrower than everyday usage suggests. Any small configuration — three oscillators coupled in a ring, a pair of mutually inhibiting units — can be studied as a building block, and in design or composition such configurations are often chosen deliberately and repeated. But calling one a motif in the technical sense claims a statistical overrepresentation that has to be measured against a baseline. Small subgraphs matter in their own right because their dynamics can be worked out: a three-node ring of [coupled oscillators](/library/entry/coupled-oscillators/) can lock, carry a traveling wave, or be [frustrated](/library/entry/frustration/), depending on the signs of its couplings, and such local behavior is one way into a larger [network topology](/library/entry/network-topology/) built from it — though, as discussions of [emergence](/library/entry/emergence/) caution, a network's behavior is not always the sum of its motifs.
