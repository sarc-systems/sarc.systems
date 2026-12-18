---
title: "Perceptron"
summary: "Frank Rosenblatt's 1958 learning machine and, by extension, the simple unit it is built on: a weighted sum of inputs passed through a threshold."

library:
  id: perceptron
  type: concept
  sarc_work: false
  collections: [references]

creators:
  - {name: "Frank Rosenblatt", role: researcher}

subjects: [computation, perception]

images: []

access:
  - {label: "Rosenblatt, “The perceptron: A probabilistic model for information storage and organization in the brain” (1958)", kind: catalog-record, url: "https://doi.org/10.1037/h0042519"}
  - {label: "Minsky & Papert, Perceptrons (expanded ed., MIT Press)", kind: catalog-record, url: "https://doi.org/10.7551/mitpress/11301.001.0001"}

related:
  - {ref: vector, relation: related-work}

draft: false
---

The perceptron was Frank Rosenblatt's model, published in 1958, of how a network of simple units might learn to classify patterns — and, in the Mark I Perceptron built at the Cornell Aeronautical Laboratory, a physical machine that learned to classify images from an array of photocells. In its simplest and best-remembered form, a perceptron unit computes a weighted sum of its inputs, adds a bias, and outputs one of two values depending on whether the sum exceeds a threshold. Rosenblatt's learning rule adjusts the weights after each mistake, nudging them toward the inputs it misclassified; if the two classes can be separated by such a unit at all, the rule is guaranteed to find separating weights in a finite number of steps.

Geometrically, a unit's inputs form a [vector](/library/entry/vector/), and the unit divides the space of possible inputs into two halves with a flat boundary, a hyperplane. That is both its power and its limit: it can learn any classification a hyperplane can make and nothing else, so it cannot, for instance, compute exclusive-or. Marvin Minsky and Seymour Papert's *Perceptrons* (1969) analyzed such limits rigorously; they apply to single-layer units, not to multilayer networks, which can represent far more, nor to [recurrent networks](/library/entry/recurrent-neural-network/) with feedback and internal state — arrangements Rosenblatt himself had already begun to explore. The perceptron remains the simplest member of the broader family of [neural networks](/library/entry/neural-network/).
