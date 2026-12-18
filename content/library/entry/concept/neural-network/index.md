---
title: "Neural network"
summary: "A network of simple interconnected processing units whose collective behavior computes — a general architecture with roots in 1940s cybernetics, not a synonym for today's machine learning."

library:
  id: neural-network
  type: concept
  sarc_work: false
  collections: [references]

subjects: [computation, cybernetics, perception]

images: []

access:
  - {label: "McCulloch & Pitts, “A logical calculus of the ideas immanent in nervous activity” (1943)", kind: catalog-record, url: "https://doi.org/10.1007/BF02478259"}
  - {label: "Rosenblatt, “The perceptron” (1958)", kind: catalog-record, url: "https://doi.org/10.1037/h0042519"}
  - {label: "Hopfield, “Neural networks and physical systems with emergent collective computational abilities” (1982)", kind: catalog-record, url: "https://doi.org/10.1073/pnas.79.8.2554"}

related:
  - {ref: perceptron, relation: related-work}
  - {ref: recurrent-neural-network, relation: related-work}
  - {ref: state-machine, relation: related-work}

draft: false
---

A neural network is a system of many simple processing units, each combining inputs from others and passing on a result, connected so that the useful computation is done by the network as a whole rather than by any single unit. Warren McCulloch and Walter Pitts's 1943 paper "A Logical Calculus of the Ideas Immanent in Nervous Activity" modeled neurons as all-or-none threshold units and showed that networks of them could compute logical functions; Stephen Kleene later made precise, in 1956, the correspondence between such nets and finite automata — [state machines](/library/entry/state-machine/). The paper became a founding text of cybernetics, and McCulloch chaired the Macy conferences at which the field took shape.

Two lines of development followed. Frank Rosenblatt's [perceptron](/library/entry/perceptron/) (1958) added learning, with connection weights adjusted by experience rather than set by design. [Recurrent networks](/library/entry/recurrent-neural-network/), in which signals loop back, treated the network as a [dynamical system](/library/entry/dynamical-system/) whose state evolves; John Hopfield's 1982 paper showed how memories could be stored as stable states of such a network and how computation could arise from its collective dynamics. Neural networks can be realized in software, in digital hardware, or as analog circuits: Hopfield's 1984 follow-up used continuous, circuit-like units, and the [cellular neural network](/library/entry/cellular-neural-network/) is an analog array with purely local connections. The term names this general architecture. It is not synonymous with contemporary machine learning or generative AI, which rely on particular, very large, trained neural networks among other techniques.
