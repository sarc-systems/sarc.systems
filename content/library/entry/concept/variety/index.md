---
title: "Variety"
summary: "In Ashby's cybernetics, the number of distinguishable states a set or system can take — and, by his Law of Requisite Variety, a limit on how far any regulator can reduce the variety of outcomes."

library:
  id: variety
  type: concept
  sarc_work: false
  collections: [references]

creators:
  - {name: "W. Ross Ashby", role: researcher, ref: w-ross-ashby}

subjects: [number, cybernetics]

images: []

access:
  - {label: "An Introduction to Cybernetics (Ashby, 1956), PDF", kind: external-copy, url: "https://pespmc1.vub.ac.be/books/IntroCyb.pdf"}

related:
  - {ref: feedback, relation: related-work}
  - {ref: essential-variables, relation: related-work}
  - {ref: homeostasis, relation: related-work}

draft: false
---

In cybernetics, variety is the number of distinguishable elements in a set — the number of different states a system, a disturbance, or a regulator's repertoire of responses can take — often measured logarithmically, in bits. [W. Ross Ashby](/library/entry/w-ross-ashby/) made it central in *An Introduction to Cybernetics* (1956), where his Law of Requisite Variety holds that "only variety can destroy variety": only variety in a regulator's responses can reduce the variety of the outcomes it regulates. In the idealized setting Ashby analyzed — disturbances drawn from a set *D*, a regulator choosing a response from a set *R*, and a table fixing the outcome of each pairing — the number of distinct outcomes can be forced no lower than the number of disturbances divided by the number of responses; in logarithmic measure, <i>V</i><sub>O</sub> ≥ <i>V</i><sub>D</sub> − <i>V</i><sub>R</sub>. A regulator that is to hold outcomes within a narrow range must have at least as much variety in its responses as there is in the disturbances it faces.

The law gives a precise form to what [homeostasis](/library/entry/homeostasis/) demands. The outcomes that matter are the values of the [essential variables](/library/entry/essential-variables/), and keeping them within limits means blocking the variety that disturbances would otherwise pass on to them. Error-driven [feedback](/library/entry/feedback/) is one way — not the only way — for a regulator to obtain the information it needs to do so. Where a regulator's fixed repertoire is not enough, Ashby's [ultrastability](/library/entry/ultrastability/) describes a second-level search that changes the repertoire itself.
