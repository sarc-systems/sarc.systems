---
title: "Mutual information"
summary: "How much knowing one variable reduces uncertainty about another — zero exactly when they are statistically independent, and sensitive to nonlinear as well as linear dependence."

library:
  id: mutual-information
  type: concept
  sarc_work: false
  collections: [references]

subjects: [number, computation]

images: []

access:
  - {label: "Shannon, “A Mathematical Theory of Communication” (1948)", kind: catalog-record, url: "https://doi.org/10.1002/j.1538-7305.1948.tb01338.x"}
  - {label: "Cover & Thomas, Elements of Information Theory (2nd ed.)", kind: catalog-record, url: "https://doi.org/10.1002/047174882X"}

related:
  - {ref: entropy, relation: related-work}
  - {ref: correlation, relation: related-work}
  - {ref: time-delay-embedding, relation: related-work}

draft: false
---

Mutual information measures the statistical dependence between two variables by comparing their joint distribution with what it would be if they were independent. In terms of Shannon [entropy](/library/entry/entropy/),

<i>I</i>(<i>X</i>; <i>Y</i>) = <i>H</i>(<i>X</i>) + <i>H</i>(<i>Y</i>) − <i>H</i>(<i>X</i>, <i>Y</i>)

— the amount by which knowing *Y* reduces uncertainty about *X*, on average, and symmetrically the other way. Measured in bits (with base-2 logarithms) it is never negative, and for well-defined distributions it is zero exactly when the two variables are independent. The quantity is central to Claude Shannon's 1948 theory of communication, where it measures how much a noisy channel's output tells about its input.

Unlike [correlation](/library/entry/correlation/), which detects only linear association, mutual information registers any kind of dependence: a variable symmetric about zero and its square are uncorrelated, yet each tells a great deal about the other. That generality has costs. It has to be estimated from data through binning or other density estimates, which introduces bias, and it says nothing about direction or cause — two variables driven by a common source can share much information without either influencing the other. In time-series analysis, the first minimum of the mutual information between a signal and a delayed copy of itself is a widely used rule for choosing the delay in [time-delay embedding](/library/entry/time-delay-embedding/), proposed by Fraser and Swinney in 1986.
