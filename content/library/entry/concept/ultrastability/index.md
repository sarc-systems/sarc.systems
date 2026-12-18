---
title: "Ultrastability"
summary: "Ashby's two-level scheme of adaptation: ordinary feedback keeps a system stable, and when an essential variable crosses its limits a second process changes the system's parameters until stability within limits returns."

library:
  id: ultrastability
  type: concept
  sarc_work: false
  collections: [references]

creators:
  - {name: "W. Ross Ashby", role: researcher, ref: w-ross-ashby}

subjects: [cybernetics, feedback, dynamics]

images: []

access:
  - {label: "Design for a Brain (2nd ed., 1960), ch. 7 “The ultrastable system” — Internet Archive", kind: archive, url: "https://archive.org/details/designforbrainor00ashb"}
  - {label: "Design for a Brain, PDF (ashby.info)", kind: external-copy, url: "https://www.ashby.info/Ashby%20-%20Design%20for%20a%20Brain%20-%20The%20Origin%20of%20Adaptive%20Behavior.pdf"}

related:
  - {ref: essential-variables, relation: related-work}
  - {ref: homeostasis, relation: related-work}
  - {ref: adaptation, relation: related-work}
  - {ref: feedback, relation: related-work}
  - {ref: variety, relation: related-work}
  - {ref: parameter-space, relation: related-work}

draft: false
---

Ultrastability is [W. Ross Ashby](/library/entry/w-ross-ashby/)'s account of how a machine, or an animal, can adapt without being told how. An ultrastable system has two levels of [feedback](/library/entry/feedback/). The first is ordinary: the system's main variables interact continuously, and with suitable parameter values they form a stable system that corrects small disturbances. The second level watches a few [essential variables](/library/entry/essential-variables/) — quantities that must stay within certain limits — and does nothing while they do. When one crosses its limits, the second level acts on the first, changing its parameters in a step, and goes on changing them until the first level settles into a configuration that keeps the essential variables within bounds. Ashby set the idea out in *[Design for a Brain](/library/entry/design-for-a-brain/)* (1952) and built it into the [Homeostat](/library/entry/homeostat/), whose stepping switches drew new parameter values from a table of random numbers.

The point of the scheme is that the second level needs no model of the problem. It searches the first level's [parameter space](/library/entry/parameter-space/) by trial and error, using only whether the essential variables are within limits, and stops when it finds a configuration that works. That distinguishes ultrastability from ordinary stability, in which a fixed system returns to equilibrium after a disturbance; from robust control, in which a fixed controller is designed in advance to tolerate a range of conditions; and from high feedback gain, which makes a fixed loop correct harder without changing its organization. It is Ashby's mechanism for [adaptation](/library/entry/adaptation/) in his strong sense — a change in the regulator, not just a response by it — and the search can only succeed if a suitable configuration is among those available to it, a limit Ashby later framed more generally in terms of [variety](/library/entry/variety/). [Homeostasis](/library/entry/homeostasis/) describes the outcome; ultrastability is one proposed mechanism for reaching it when the right corrective organization is not known in advance.
