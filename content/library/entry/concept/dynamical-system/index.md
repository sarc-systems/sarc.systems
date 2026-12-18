---
title: "Dynamical system"
summary: "A state together with a rule that determines how that state changes over time — continuously, as in a differential equation, or in discrete steps, as in an iterated map."

library:
  id: dynamical-system
  type: concept
  sarc_work: false
  collections: [references]

subjects: [time, dynamics]

images: []

access:
  - {label: "Scholarpedia: “Dynamical systems” (Meiss, 2007)", kind: external-copy, url: "https://www.scholarpedia.org/article/Dynamical_systems"}
  - {label: "Strogatz, Nonlinear Dynamics and Chaos (2nd ed.)", kind: catalog-record, url: "https://doi.org/10.1201/9780429492563"}

related:
  - {ref: phase-space, relation: related-work}
  - {ref: parameter-space, relation: related-work}
  - {ref: state-machine, relation: related-work}

draft: false
---

A dynamical system has two parts: a *state* — the complete set of quantities needed to say where the system is now, such as the voltages on a circuit's capacitors or the angle and velocity of a pendulum — and a *rule* that says how that state evolves. In continuous time the rule is usually a differential equation, <i>dx</i>/<i>dt</i> = <i>f</i>(<i>x</i>); in discrete time it is a map applied once per step, <i>x</i><sub>n+1</sub> = <i>f</i>(<i>x</i><sub>n</sub>). A [state machine](/library/entry/state-machine/) or a [cellular automaton](/library/entry/cellular-automata/) is a dynamical system whose states are discrete; an analog circuit is one whose states vary continuously.

It helps to keep three things apart. The *system* is the rule. The *state* is where the system currently is, a point in its [phase space](/library/entry/phase-space/). The *parameters* are the fixed settings — a gain, a coupling strength, a resistor value — that select one rule from a family of related rules, and they live in a separate [parameter space](/library/entry/parameter-space/). Turning a knob on an instrument usually changes a parameter rather than the state; the trajectory the instrument then follows is the system's own business. Much of the vocabulary that grows from here — [attractors](/library/entry/attractor/), [bifurcations](/library/entry/bifurcation/), [chaos](/library/entry/chaos/) — describes the long-run geometry of those trajectories and how it changes as the parameters move.
