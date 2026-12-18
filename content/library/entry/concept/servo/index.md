---
title: "Servo (servomechanism)"
summary: "A feedback mechanism that drives an output — classically a position or speed — to follow a reference, by continuously correcting the measured difference between them."

library:
  id: servo
  type: concept
  sarc_work: false
  collections: [references]

subjects: [dynamics, cybernetics, feedback]

images: []

access:
  - {label: "Hazen, “Theory of servo-mechanisms” (Journal of the Franklin Institute, 1934)", kind: catalog-record, url: "https://doi.org/10.1016/S0016-0032(34)90254-4"}

related:
  - {ref: feedback, relation: related-work}
  - {ref: essential-variables, relation: related-work}
  - {ref: homeostasis, relation: related-work}
  - {ref: phase-locked-loop, relation: related-work}

draft: false
---

A servomechanism, or servo, is a [feedback](/library/entry/feedback/) control system that continuously measures a mechanism's actual output — classically a position or a speed — compares it with a commanded reference, and drives an actuator to reduce the difference. Harold Hazen's 1934 "Theory of Servo-Mechanisms" gave the term its classic engineering definition: a power-amplifying device whose output is driven by the difference between what is commanded and what is achieved. Ship steering engines, autopilots, the head positioner of a disk drive, and a camera's autofocus motor are all servos. A [governor](/library/entry/governor/) is a simple servomechanism specialized to regulate speed alone; a [PID controller](/library/entry/pid-controller/) is the standard formal algorithm used to compute a servo's correction from present, accumulated, and changing error.

The word also stretches by analogy — and is used that way in SARC's work — to any arrangement with a measured quantity, a reference value or acceptable region, and a corrective action that reduces the discrepancy. In that sense a [phase-locked loop](/library/entry/phase-locked-loop/) is a servo whose controlled quantity is phase. The broader use should not erase useful distinctions. A servo *tracks* a reference, which may itself be changing; a regulator in the narrower sense holds a variable steady against disturbance; a homeostatic system keeps its [essential variables](/library/entry/essential-variables/) within limits by whatever means work, which is what [homeostasis](/library/entry/homeostasis/) describes; and an adaptive system such as Ashby's [Homeostat](/library/entry/homeostat/) goes further, changing its own organization when its existing corrections fail. A servo's organization is fixed: it corrects error, but it does not find new ways to correct it.
