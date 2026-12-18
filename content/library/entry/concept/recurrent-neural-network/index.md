---
title: "Recurrent neural network"
summary: "A neural network with feedback connections, so that its internal state carries information forward in time and its output depends on history as well as present input."

library:
  id: recurrent-neural-network
  type: concept
  sarc_work: false
  collections: [references]

subjects: [computation, memory, feedback]

images: []

access:
  - {label: "Hopfield, “Neural networks and physical systems with emergent collective computational abilities” (1982)", kind: catalog-record, url: "https://doi.org/10.1073/pnas.79.8.2554"}
  - {label: "Scholarpedia: “Recurrent neural networks” (Grossberg, 2013)", kind: external-copy, url: "https://www.scholarpedia.org/article/Recurrent_neural_networks"}
  - {label: "Elman, “Finding Structure in Time” (1990)", kind: catalog-record, url: "https://doi.org/10.1207/s15516709cog1402_1"}

related:
  - {ref: memory, relation: related-work}
  - {ref: attractor, relation: related-work}
  - {ref: dynamical-system, relation: related-work}

draft: false
---

A recurrent neural network is a [neural network](/library/entry/neural-network/) in which connections form loops, so that a unit's output can return, directly or through others, to influence its own later input. Unlike a feed-forward network, which maps each input to an output afresh, a recurrent network has an internal state that persists from moment to moment: its output depends on the history of its inputs, not only on the present one. That makes it a [dynamical system](/library/entry/dynamical-system/) in its own right, with the whole vocabulary of states, trajectories and [attractors](/library/entry/attractor/), and gives it a form of [memory](/library/entry/memory/) without any separate store. Loops were present from the start — McCulloch and Pitts's 1943 nets allowed cycles — and Stephen Grossberg's survey traces the long line of continuous-time recurrent models since.

John Hopfield's 1982 network is one specific and influential recurrent architecture: units with symmetric connections whose dynamics always descend an "energy" function and so come to rest in stable states. Stored patterns become [fixed-point](/library/entry/fixed-point/) attractors, and a partial or noisy cue settles into the nearest one — memory as a basin of attraction. Not every recurrent network is a Hopfield network, however. With asymmetric connections, recurrent networks can oscillate or behave chaotically; trained networks such as Jeffrey Elman's simple recurrent network (1990) process sequences by carrying context from step to step; and a [cellular neural network](/library/entry/cellular-neural-network/) is a recurrent network restricted to local connections on a grid.
