---
title: "CNN Universal Machine"
summary: "Roska and Chua's 1993 architecture for a programmable analog array computer: a cellular neural network extended with local memory, logic and a global program, so that sequences of templates can be stored and run."
year: 1993

library:
  id: cnn-universal-machine
  type: system
  sarc_work: false
  collections: [references]

creators:
  - {name: "Tamás Roska", role: designer}
  - {name: "Leon O. Chua", role: designer}

subjects: [computation, memory, space]

images: []

access:
  - {label: "Roska & Chua, “The CNN Universal Machine: An Analogic Array Computer” (1993)", kind: catalog-record, url: "https://doi.org/10.1109/82.222815"}
  - {label: "Crounse & Chua, “The CNN Universal Machine is as universal as a Turing Machine” (1996)", kind: catalog-record, url: "https://doi.org/10.1109/81.488819"}
  - {label: "Cellular neural networks bibliography — UC Berkeley Nonlinear Electronics Laboratory", kind: website, url: "https://nonlinear.eecs.berkeley.edu/raptor/CNNs/CNNs.htm"}

related:
  - {ref: cellular-neural-network, relation: implements}
  - {ref: analog-computer, relation: related-work}
  - {ref: turing-machine, relation: related-work}
  - {ref: memory, relation: related-work}

draft: false
---

The CNN Universal Machine (CNN-UM), described by Tamás Roska and Leon Chua in a 1993 paper that followed workshop presentations in 1992, turned the [cellular neural network](/library/entry/cellular-neural-network/) from a fixed-function array into a programmable computer. A plain CNN performs one operation, set by its templates. The CNN-UM adds to every cell a small amount of local analog and logical [memory](/library/entry/memory/) and simple logic, and over the whole array a global programming unit that stores templates and sequences them. A program becomes a series of steps — load a template, let the analog array settle, store the result in each cell's local memory, combine it logically with an earlier result, load the next template — so that complex image-processing and pattern-forming tasks can be composed from simple ones. Roska and Chua called this *analogic* computing: analog array dynamics and logic, interleaved under stored-program control.

The "universal" in the name has a precise and conditional meaning. Chua, Roska and Venetianer showed in 1993 that a CNN can realize the Game of Life, a [cellular automaton](/library/entry/cellular-automata/) known to be capable of universal computation, and Crounse and Chua argued in 1996 that the CNN-UM is as universal as a [Turing machine](/library/entry/turing-machine/). Results of this kind assume idealized conditions — an unbounded array or memory, exact operation of every analog component — that no physical chip meets; real CNN-UM implementations are finite, analog, and imprecise, and their practical interest lay in very fast parallel processing of images and fields rather than in general-purpose computation. The architecture is a distinctive meeting point of [analog computation](/library/entry/analog-computer/), memory distributed through the array, and [locality](/library/entry/locality/) as a design principle.
