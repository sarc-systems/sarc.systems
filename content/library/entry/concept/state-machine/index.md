---
title: "State machine"
summary: "A model of a system as a set of states, one occupied at a time, with rules that fix the next state from the current state and input — most often meaning a finite-state machine."

library:
  id: state-machine
  type: concept
  sarc_work: false
  collections: [references]

subjects: [time, computation, memory]

images: []

access:
  - {label: "Mealy, “A method for synthesizing sequential circuits” (1955)", kind: catalog-record, url: "https://doi.org/10.1002/j.1538-7305.1955.tb03788.x"}

related: []

draft: false
---

An abstract model of computation defined by a set of distinct states, one active at a time, and a set of rules describing which state comes next given the current state and an input. A state machine formalizes a system whose behavior depends not just on its present input but on where it already is in some prior sequence — the model underlying everything from a vending machine's logic to a synthesizer's envelope stages.

In most uses the term means a *finite*-state machine, whose set of states is finite, as in George Mealy's and Edward Moore's formulations of the mid-1950s for sequential circuits; that finiteness is what makes it a restricted special case of the more general [Turing machine](/library/entry/turing-machine/), which is in effect a finite-state control coupled to an unbounded tape. More broadly, any rule that steps a system from state to state is a discrete-time [dynamical system](/library/entry/dynamical-system/), and a deterministic state machine without input is exactly that. A [cellular automaton](/library/entry/cellular-automata/) is a lattice of identical finite-state machines, each reading the states of its neighbors.
