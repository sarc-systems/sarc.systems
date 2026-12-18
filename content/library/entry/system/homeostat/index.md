---
title: "Homeostat"
summary: "W. Ross Ashby's 1948 electromechanical machine of four coupled units that re-randomized its own parameters until it found stability — the first physical demonstration of ultrastability."
year: 1948

library:
  id: homeostat
  type: system
  sarc_work: false
  collections: [references]

creators:
  - name: "W. Ross Ashby"
    role: designer
    ref: w-ross-ashby

subjects: [cybernetics, feedback, dynamics]

images:
  - file: "homeostat.jpg"
    alt: "W. Ross Ashby's Homeostat, 1948: four interconnected units with magnet needles over water-filled troughs"
    caption: "The Homeostat, 1948."
    credit: "Mick Ashby, on behalf of the Estate of W. Ross Ashby"
    source: "https://commons.wikimedia.org/wiki/File:W._Ross_Ashby%27s_1948_Homeostat.jpg"
    rights:
      status: licensed
      note: "CC BY-SA 4.0, via Wikimedia Commons, uploaded as own work by Mick Ashby on behalf of the Estate of W. Ross Ashby."

access:
  - {label: "W. Ross Ashby Digital Archive: biography, 1946–47 \"The Homeostat\"", kind: archive, url: "http://rossashby.info/biography.html"}
  - {label: "Internet Archive: Design for a Brain (Ashby, 1960 ed.), chapter 8 describes the Homeostat", kind: archive, url: "https://archive.org/details/designforbrainor00ashb"}

related:
  - {ref: ultrastability, relation: implements}
  - {ref: homeostasis, relation: related-work}
  - {ref: essential-variables, relation: related-work}
  - {ref: adaptation, relation: related-work}

draft: false
---

The Homeostat was an electromechanical machine built by [W. Ross Ashby](/library/entry/w-ross-ashby/) at Barnwood House Hospital, Gloucester, where he worked as a research biochemist. According to the Ashby family's digital archive, he and his laboratory assistant Denis Bannister assembled it over about three months as a sideline to their enzyme research, from four ex-RAF bomb control units, valves, and liquid-filled, magnetically driven potentiometers. Ashby's journal records it working on 16 March 1948, and only one was ever built.

In Ashby's own description in *[Design for a Brain](/library/entry/design-for-a-brain/)*, each of the four units carries a magnet whose deflection from centre is a continuous variable; the units feed currents to one another through commutators and potentiometers, so the four magnets form a single dynamic system. Set one way, the system settles to the centre and resists being displaced; set another, it runs away until the magnets hit the ends of the troughs. What made it *[ultrastable](/library/entry/ultrastability/)* was a relay that senses when a unit's output current exceeds a limit (a needle more than about 45 degrees off centre) and then steps a uniselector, a stepping switch whose twenty-five positions carry component values taken from Fisher and Yates' table of random numbers. Four uniselectors give 390,625 combinations of parameters. The machine therefore reconfigures itself at random, with no knowledge of the problem, until it lands on a setting where its [essential variables](/library/entry/essential-variables/) stay within bounds, and then stays there. Ashby offered this as a model of [adaptation](/library/entry/adaptation/): a system that survives by searching its own [parameter space](/library/entry/parameter-space/).

In 1946 [Alan Turing](/library/entry/alan-turing/) wrote to Ashby about his intention to build it; Turing was later a fellow member of the Ratio Club, where Ashby demonstrated the machine. It drew considerable press: Time described it in January 1949 as "the closest thing to a synthetic brain so far designed by man." Ashby also showed it at the ninth Macy conference, and in 1961 took it to the Biological Computing Laboratory at the University of Illinois, where it was left on his retirement and was later damaged when its storage area flooded.
