---
title: "Reaction–diffusion"
summary: "Systems in which local reactions combine with spatial diffusion — a broad class of models that can, under certain conditions, form spatial patterns spontaneously from a nearly uniform state."

library:
  id: reaction-diffusion
  type: concept
  sarc_work: false
  collections: [references]

subjects: [morphogenesis, form, space, dynamics]

images: []

access:
  - {label: "Gierer & Meinhardt, “A theory of biological pattern formation” (Kybernetik, 1972)", kind: catalog-record, url: "https://doi.org/10.1007/BF00289234"}
  - {label: "Kondo & Miura, “Reaction-Diffusion Model as a Framework for Understanding Biological Pattern Formation” (Science, 2010)", kind: catalog-record, url: "https://doi.org/10.1126/science.1179047"}

related:
  - {ref: diffusion, relation: related-work}
  - {ref: symmetry-breaking, relation: related-work}

draft: false
---

A reaction–diffusion system describes quantities — classically, concentrations of chemicals — that change for two reasons at once: they react with one another locally, at each point, and they spread through space by [diffusion](/library/entry/diffusion/). Mathematically it is a set of partial differential equations, one for each quantity, each combining a local reaction term with a diffusion term, so that every point interacts directly only with its immediate surroundings — a model of [locality](/library/entry/locality/). The class is broad, covering combustion fronts, the spread of populations, nerve impulses and chemical waves, and most of its members do nothing surprising.

[Alan Turing](/library/entry/alan-turing/)'s 1952 paper, *[The Chemical Basis of Morphogenesis](/library/entry/chemical-basis-of-morphogenesis/)*, showed that some of them do something counterintuitive. Two or more substances that would settle to a stable, uniform mixture without diffusion can, when they diffuse at sufficiently different rates, make that uniform state unstable, so that small random irregularities grow into a stationary pattern of spots or stripes with a characteristic spacing. Diffusion, which ordinarily smooths differences away, is here what creates the pattern. This *diffusion-driven instability* is a case of spontaneous [symmetry breaking](/library/entry/symmetry-breaking/) and a classic route to [self-organization](/library/entry/self-organization/). Alfred Gierer and Hans Meinhardt's 1972 activator–inhibitor model made the mechanism central to theoretical biology, and Kondo and Miura's 2010 review surveys the evidence for it in living tissue. Because the interactions are local, reaction–diffusion is also a natural target for spatially distributed hardware — arrays of locally coupled cells such as a [cellular neural network](/library/entry/cellular-neural-network/) can emulate it — though any particular electronic implementation approximates the mathematical class rather than being the class itself.
