---
title: "Cellular neural network (CNN)"
summary: "Chua and Yang's 1988 paradigm of a grid of locally coupled analog cells, each a small continuous-time dynamical system — distinct from both cellular automata and convolutional neural networks."

library:
  id: cellular-neural-network
  type: concept
  sarc_work: false
  collections: [references]

creators:
  - {name: "Leon O. Chua", role: researcher}
  - {name: "Lin Yang", role: researcher}

subjects: [computation, dynamics, space]

images: []

access:
  - {label: "Chua & Yang, “Cellular neural networks: theory” (1988)", kind: catalog-record, url: "https://doi.org/10.1109/31.7600"}
  - {label: "Chua & Roska, “The CNN Paradigm” (1993), PDF — UC Berkeley Nonlinear Electronics Laboratory", kind: external-copy, url: "https://nonlinear.eecs.berkeley.edu/raptor/CNNs/TheCNNParadigm.pdf"}
  - {label: "Scholarpedia: “Cellular neural network”", kind: external-copy, url: "https://www.scholarpedia.org/article/Cellular_neural_network"}

related:
  - {ref: cellular-automata, relation: related-work}
  - {ref: analog-computer, relation: related-work}
  - {ref: neural-network, relation: related-work}
  - {ref: reaction-diffusion, relation: related-work}

draft: false
---

A cellular neural network (CNN), as introduced by Leon Chua and Lin Yang in 1988, is a regular grid of identical cells, each a small analog circuit whose state varies continuously in continuous time. Each cell is coupled only to the cells in a small neighborhood around it — typically the eight that surround it — through two sets of weights: a *feedback* template, saying how the neighbors' outputs affect the cell, and a *control* template, saying how the neighbors' inputs do, together with a bias. Every cell obeys the same rule, a first-order differential equation in which its state relaxes while being driven by these weighted neighbor signals, and its output is a saturating function of its state. Because all the cells run at once and interact only locally, a CNN array processes an entire image or field in parallel, and choosing the templates chooses the operation: edge detection, noise removal, hole filling, or the propagation of waves and patterns across the grid.

The CNN combines ideas from two neighbors and should be distinguished from both. Like a [cellular automaton](/library/entry/cellular-automata/) it is a grid of identical cells with [local](/library/entry/locality/) rules, but its states and its time are continuous rather than discrete, and it is meant to be built as an [analog computer](/library/entry/analog-computer/) rather than stepped through in software. Like a [neural network](/library/entry/neural-network/) it combines weighted inputs from other units and is recurrent, but it has no long-range connections. It is unrelated, apart from the shared abbreviation, to the *convolutional* neural networks of modern deep learning, which are feed-forward, discrete-time, and trained; the resemblance lies only in both applying a small kernel repeated across space. Chua and Tamás Roska later framed the approach as a general paradigm for analog array computing, and their [CNN Universal Machine](/library/entry/cnn-universal-machine/) made such arrays programmable. With suitable templates, CNN arrays can also emulate continuous media, including [reaction–diffusion](/library/entry/reaction-diffusion/) systems.
