---
title: "Graph theory"
summary: "The mathematics of networks: vertices joined by edges, possibly directed or weighted, describing connectivity independently of physical geometry."

library:
  id: graph-theory
  type: concept
  sarc_work: false
  collections: [references]

subjects: [number, form, space]

images: []

access:
  - {label: "Euler, “Solutio problematis ad geometriam situs pertinentis” (E53) — Euler Archive", kind: archive, url: "https://scholarlycommons.pacific.edu/euler-works/53/"}

related:
  - {ref: network-topology, relation: related-work}
  - {ref: frustration, relation: related-work}

draft: false
---

A graph, in mathematics, is a set of *vertices* (or nodes) together with a set of *edges* connecting pairs of them. Edges can be *directed*, pointing from one vertex to another, and *weighted*, carrying a number such as a strength or a delay. Graph theory studies the properties that follow from connectivity alone — which vertices can reach which, how many paths join them, whether there are cycles, how a graph falls into clusters — without regard to where the vertices sit in space. It is conventionally dated to Leonhard Euler's 1736 solution of the problem of the seven bridges of Königsberg, which showed that whether a walk crossing each bridge exactly once exists depends only on how the land masses are connected, not on their shapes or distances.

For systems of interacting parts, a directed graph is the natural record of who influences whom: an edge from A to B says that A's state enters B's dynamics, and a directed cycle is a [feedback](/library/entry/feedback/) loop. The same abstraction describes neural circuits, oscillator arrays, signal-flow diagrams, and the Library's own map of relationships. The particular pattern of connections a system has is its [network topology](/library/entry/network-topology/); small recurring subgraphs within it are studied as [network motifs](/library/entry/network-motif/); and structural features such as odd cycles decide whether interactions can be [frustrated](/library/entry/frustration/).
