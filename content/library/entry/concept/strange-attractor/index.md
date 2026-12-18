---
title: "Strange attractor"
summary: "An attractor with intricate, typically fractal geometry — very often, but not necessarily, the home of chaotic motion."

library:
  id: strange-attractor
  type: concept
  sarc_work: false
  collections: [references]

subjects: [dynamics, form]

images: []

access:
  - {label: "Ruelle & Takens, “On the nature of turbulence” (1971)", kind: catalog-record, url: "https://doi.org/10.1007/BF01646553"}
  - {label: "Grebogi, Ott, Pelikan & Yorke, “Strange attractors that are not chaotic” (1984)", kind: catalog-record, url: "https://doi.org/10.1016/0167-2789(84)90282-3"}

related:
  - {ref: attractor, relation: related-work}
  - {ref: poincare-section, relation: related-work}

draft: false
---

David Ruelle and Floris Takens introduced the phrase "strange attractor" in 1971, in a paper proposing that turbulence begins when a fluid's motion falls onto such an object. A strange [attractor](/library/entry/attractor/) is one whose geometry is not a point, a closed curve, or a smooth surface but something more intricate — typically a fractal, with fine structure at every scale of magnification, like the many thinly layered sheets of the Lorenz attractor. Trajectories on it are repeatedly stretched apart and folded back, which is how motion can stay bounded while nearby states diverge. A [Poincaré section](/library/entry/poincare-section/) shows the structure clearly: the crossings form an intricate, Cantor-like set rather than a few isolated points or a single closed curve.

"Strange" describes the geometry; "[chaotic](/library/entry/chaos/)" describes the dynamics, and the two are not the same. Most strange attractors met in practice are also chaotic, with a positive [Lyapunov exponent](/library/entry/lyapunov-exponent/), but Grebogi, Ott, Pelikan and Yorke showed in 1984 that strange attractors need not be chaotic; conversely, chaotic behavior can occur without a strange attractor, as a long chaotic transient or in a system that conserves energy. A complicated trace on an oscilloscope is not by itself evidence of a strange attractor: the claim requires showing that there is an attractor and characterizing its geometry, for instance by estimating its fractal dimension.
