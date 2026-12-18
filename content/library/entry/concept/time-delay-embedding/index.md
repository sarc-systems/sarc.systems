---
title: "Time-delay embedding"
summary: "Building vectors from delayed copies of a single measured signal to reconstruct a picture of the underlying dynamics — justified, under stated conditions, by Takens's theorem."

library:
  id: time-delay-embedding
  type: concept
  sarc_work: false
  collections: [references]

subjects: [time, dynamics, memory]

images: []

access:
  - {label: "Takens, “Detecting strange attractors in turbulence” (1981)", kind: catalog-record, url: "https://doi.org/10.1007/BFb0091924"}
  - {label: "Packard, Crutchfield, Farmer & Shaw, “Geometry from a Time Series” (1980)", kind: catalog-record, url: "https://doi.org/10.1103/PhysRevLett.45.712"}
  - {label: "Sauer, Yorke & Casdagli, “Embedology” (1991)", kind: catalog-record, url: "https://doi.org/10.1007/BF01053745"}

related:
  - {ref: phase-space, relation: related-work}
  - {ref: manifold, relation: related-work}
  - {ref: memory, relation: related-work}

draft: false
---

Often only one quantity of a system can be measured — a single voltage, say — while its full state has many coordinates. Time-delay embedding builds stand-in state vectors from that one signal by grouping each sample with delayed copies of itself, (<i>x</i>(<i>t</i>), <i>x</i>(<i>t</i> − τ), …, <i>x</i>(<i>t</i> − (<i>m</i> − 1)τ)), for a chosen delay τ and embedding dimension *m*. Plotted, these vectors trace a reconstructed trajectory in a stand-in [phase space](/library/entry/phase-space/). Packard, Crutchfield, Farmer and Shaw proposed reconstructions of this kind in 1980, and Floris Takens proved in 1981 that, for generic smooth systems and generic measurements, an embedding dimension more than twice the dimension of the system's state [manifold](/library/entry/manifold/) gives a faithful copy of the original dynamics — one that preserves invariants such as attractor dimension and [Lyapunov exponents](/library/entry/lyapunov-exponent/). Sauer, Yorke and Casdagli's "Embedology" (1991) extended the result to the attractor's own, possibly fractal, dimension.

The guarantees are conditional. They assume deterministic, effectively noise-free dynamics settled on an attractor, a measurement that actually reflects the dynamics in question, enough data, and suitable τ and *m* — commonly chosen by heuristics such as the first zero of the [autocorrelation](/library/entry/correlation/) or the first minimum of the [mutual information](/library/entry/mutual-information/). A tapped delay line or a chain of sample-and-hold stages produces delay vectors automatically, but that alone does not make a valid embedding of anything. Delay vectors are also the raw material of [ordinal patterns](/library/entry/ordinal-pattern/) and [permutation entropy](/library/entry/permutation-entropy/), which rank each vector's entries instead of plotting them — short-term [memory](/library/entry/memory/) put to analytical use — and they offer a continuously sampled counterpart to the event-triggered [Poincaré section](/library/entry/poincare-section/).
