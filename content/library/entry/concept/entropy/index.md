---
title: "Entropy"
summary: "In thermodynamics, a physical quantity tied to the number of microscopic states compatible with a system's condition; in information theory, Shannon's 1948 measure of the uncertainty of a probability distribution."

library:
  id: entropy
  type: concept
  sarc_work: false
  collections: [references]

creators:
  - {name: "Ludwig Boltzmann", role: researcher}
  - {name: "Claude Shannon", role: researcher}

subjects: [number, dynamics]

images: []

access:
  - {label: "Shannon, “A Mathematical Theory of Communication” (1948)", kind: catalog-record, url: "https://doi.org/10.1002/j.1538-7305.1948.tb01338.x"}
  - {label: "Jaynes, “Information Theory and Statistical Mechanics” (1957)", kind: catalog-record, url: "https://doi.org/10.1103/PhysRev.106.620"}
  - {label: "Tribus & McIrvine, “Energy and Information” (Scientific American, 1971)", kind: catalog-record, url: "https://doi.org/10.1038/scientificamerican0971-179"}

draft: false
---

The word has two precise meanings that share a mathematical form, and neither is well served by the vague gloss "disorder." In thermodynamics, entropy is a physical quantity, measured in joules per kelvin. Rudolf Clausius named it in 1865, defining its changes through heat exchanged reversibly at a given temperature. Ludwig Boltzmann's statistical mechanics of the 1870s explained it in terms of the number *W* of microscopic arrangements compatible with a system's macroscopic state, a relation later written *S* = <i>k</i><sub>B</sub> ln *W*, and J. Willard Gibbs generalized it to a probability distribution over microstates, *S* = −<i>k</i><sub>B</sub> Σ <i>p</i><sub>i</sub> ln <i>p</i><sub>i</sub>.

In information theory, entropy is a property of a probability distribution rather than of a physical system. Claude Shannon's 1948 "A Mathematical Theory of Communication" defined the entropy of a random variable whose outcomes have probabilities <i>p</i><sub>i</sub> as

<i>H</i> = −Σ<sub>i</sub> <i>p</i><sub>i</sub> log<sub>2</sub> <i>p</i><sub>i</sub>

measured in bits when the logarithm is base 2: the average uncertainty about an outcome, or roughly the average number of yes-or-no questions needed to identify one. It is largest when all outcomes are equally likely and zero when one is certain. The formal identity with Gibbs's expression is exact apart from the constant <i>k</i><sub>B</sub> and the base of the logarithm, and Edwin Jaynes argued in 1957 that statistical mechanics can be read as inference from incomplete information, with thermodynamic entropy as the information entropy of the distribution over microstates. How far that reading goes is still debated; what is not in question is that the two quantities apply to different objects, in different units, and should be named carefully when both are in play. Shannon entropy can be computed for any distribution — of symbols, of amplitudes, or of the [ordinal patterns](/library/entry/ordinal-pattern/) in a signal, as in [permutation entropy](/library/entry/permutation-entropy/) — and it underlies [mutual information](/library/entry/mutual-information/), [negentropy](/library/entry/negentropy/), and many measures of [statistical complexity](/library/entry/statistical-complexity/).

A widely repeated story holds that [John von Neumann](/library/entry/john-von-neumann/) suggested the name to Shannon, partly because a mathematically similar quantity already carried it in statistical mechanics and partly because, since "nobody knows what entropy really is," Shannon would always have the advantage in an argument. The story comes from Myron Tribus, who published it in 1971 as Shannon's own account to him; it is an anecdote at second hand, not established history.
