---
title: "Essential variables"
summary: "In Ashby's cybernetics, the variables that must stay within certain limits for a system to survive or remain viable — a bounded region of acceptable values, not an exact target."

library:
  id: essential-variables
  type: concept
  sarc_work: false
  collections: [references]

creators:
  - {name: "W. Ross Ashby", role: researcher, ref: w-ross-ashby}

subjects: [cybernetics, feedback]

images: []

access:
  - {label: "Design for a Brain (2nd ed., 1960) — Internet Archive", kind: archive, url: "https://archive.org/details/designforbrainor00ashb"}
  - {label: "An Introduction to Cybernetics (Ashby, 1956), PDF", kind: external-copy, url: "https://pespmc1.vub.ac.be/books/IntroCyb.pdf"}

related:
  - {ref: homeostasis, relation: related-work}
  - {ref: observability, relation: related-work}

draft: false
---

[W. Ross Ashby](/library/entry/w-ross-ashby/)'s term, in *[Design for a Brain](/library/entry/design-for-a-brain/)*, for the variables whose values must stay within certain limits if an organism is to survive — body temperature, blood sugar, the concentration of salts in the blood. What matters is the *limits*. An essential variable is not required to sit at one exact value; it has a region of acceptable values, and anywhere inside the region will do. That is the basis of Ashby's definition of adaptive behavior: behavior is adaptive if it keeps the essential variables within their limits, whatever else it does. In his [ultrastable](/library/entry/ultrastability/) systems, and in the [Homeostat](/library/entry/homeostat/) that realized one, the essential variables are what the second level of feedback watches.

Which variables count as essential is not simply read off the system. For an organism it is fixed by what it cannot survive; for a machine it is decided by whoever specifies what counts as the machine continuing to work. An essential variable is therefore different from an arbitrary monitored signal, and different from the reference of a [servo](/library/entry/servo/), which defines a target to be tracked rather than a region to be stayed within. Keeping essential variables in range is what [homeostasis](/library/entry/homeostasis/) achieves; whether a controller can even tell they are in range, from what it actually measures, is a question related to [observability](/library/entry/observability/).
