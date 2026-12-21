---
title: "Analog Construction of a Hypercube Projection"
date: 2026-12-20T19:45:35-07:00
summary: "drawing a square, cube and hypercube with a Serge modular synthesizer"
entry_type: "worklog"        # worklog | video | essay | announcement | field-note
topics: [control-voltage, oscilloscope, geometry, serge]
projects: []
series: []                   # optional
youtube: ""                  # optional video URL
image: "hypercube-lead.jpg"   # lead image + journal index thumbnail
image_alt: "Wireframe projection of a hypercube traced in cyan on an oscilloscope screen"
lastmod:                     # optional, when meaningfully updated
revision_note: ""            # optional, human-readable note about updates
draft: false
---

A quadrature sine oscillator will draw a circle when patched to the XY inputs of an oscilloscope.
How to draw a square?

The Serge USG (Universal Slope Generator) will rate-limit a changing voltage linearly.
The first thought was to have two mutually triggering USGs, but this draws an "L" shape. Only one USG is active at a time, so the vertical dimension never remains high while the horizontal dimension draws, and vice versa. It's half of a square drawn twice.

What's needed is a 2-bit counter to program the values. We want to draw around the edges, not the diagonals; the use of a [Gray code](https://en.wikipedia.org/wiki/Gray_code) ensures that only one bit changes on each step.

| Stage | X | Y |
|---|---|---|
| 1 | 0 | 0 |
| 2 | 1 | 0 |
| 3 | 1 | 1 |
| 4 | 0 | 1 |

This is easily programmed on a 2-row step-sequencer. I used the Serge SQP-4.

{{< figure src="hypercube-serge-patch.jpg" alt="Serge modular synthesizer patched with orange cables, an oscilloscope on the shelf below" caption="Patch for a square in XY coordinates. Note the top 2 rows of knobs of the sequencer on the left, which encode the coordinates of the square's corners" >}}

{{< figure src="hypercube-scope-square.jpg" alt="Tektronix oscilloscope tracing a square on its graticule" caption="A clock oscillator, two slews and a 2-bit counter draw a square" >}}

What happens if the slope times increase? The USGs don't have enough time to reach the corner before being pulled by the next change. The corners are cut diagonally, eventually forming a diamond. The rise and fall times of both slew generators are all matched and controlled by a single offset knob. It is of course possible to alter individual slope times to create asymmetric polygonal shapes (not shown).

{{< video src="journal/2026/hypercube-projection/hypercube-0971.25b3ffc9d0.mp4" poster="hypercube-0971-poster.jpg" title="Oscilloscope tracing a closed octagonal figure" caption="From slow to fast to slow on both slews" >}}

Notice that our sequencer has two more rows available. We can use a row to alter the clock rate per stage. This looks like contorting the square inwards around one corner, eventually forming a kite.

{{< video src="journal/2026/hypercube-projection/hypercube-0974.c148a370a5.mp4" poster="hypercube-0974-poster.jpg" title="Square contorting into a kite as the clock rate changes per stage" caption="Using the 4-stage counter to modulate dwell time of the clock oscillator" >}}

With equal stage durations and matched slope times, we're generating a quadrature pair of waveforms with linear transitions. These could be used as audio or modulation sources.

Let's look at one signal's waveform as the slew time changes. At very fast slew times, overshoot creates an interesting curved wave. Increasing slew makes a trapezoid, then a triangle.

{{< video src="journal/2026/hypercube-projection/hypercube-0975.bc2653690b.mp4" poster="hypercube-0975-poster.jpg" title="Rounded square wave on the oscilloscope" caption="One of the quadrature outputs as slew changes from fast to slow" >}}

We can make the USGs overshoot their target and oscillate around it if their rate increases. We can also cross-modulate the USG slope times (A→B, B→A) to create a variety of patterns.

{{< video src="journal/2026/hypercube-projection/hypercube-0976.07a36020a7.mp4" poster="hypercube-0976-poster.jpg" title="Pairs of horizontal and vertical line segments on the oscilloscope" caption="Cross-feedback and overshoot. All of these patterns were created with a single knob turn (slew time)." >}}

{{< video src="journal/2026/hypercube-projection/hypercube-0977.aefcb82760.mp4" poster="hypercube-0977-poster.jpg" title="Composite waveform on the oscilloscope" caption="Cross-feedback and overshoot, as above. One quadrature output vs time." >}}

We can even create false depth by modulating the edges quickly.

{{< figure src="hypercube-cube-face.jpg" alt="Oscilloscope screen showing a cube in near-frontal projection, its front and back faces offset into a thick square frame" caption="Extruding a square by modulation with high-frequency content" >}}

Let's mix more signals into the inputs. Here are two sine waves tuned to harmonic relationships with the clock oscillator.

We can think of the slew generators as a pair of nonlinear filters driven in quadrature. They are more able to track the sines when near their targets, and less able when they're being driven toward new targets.

{{< video src="journal/2026/hypercube-projection/hypercube-0979.400fc0626b.mp4" poster="hypercube-0979-poster.jpg" title="Line segments forming a partial grid on the oscilloscope" caption="Processing sine waves tuned to harmonic relationship with the clock oscillator. The slew times are slowly changed throughout the video." >}}

Can this be extended to three dimensions? We can add another bit to our code and a third USG. To project into two dimensions, we can use the Z output to add an offset to the X and Y coordinates. Here is an 8-stage sequence driving three USGs.

{{< figure src="hypercube-two-squares.jpg" alt="Oscilloscope screen showing two overlapping, skewed squares joined by lines" caption="First naïve attempt at a cube. I extended the 2-bit counter to 3 bits." >}}

It could be better. 

The problem is that the eight-stage sequence repeatedly traces the same path through the vertices. Some edges are missing. What happens if the Z coordinate runs on a different period? Seven and four are co-prime, so the Z transitions cycle through the stages of the original square sequence.

{{< video src="journal/2026/hypercube-projection/hypercube-0982.2e777c8284.mp4" poster="hypercube-0982-poster.jpg" title="Cubic projection on the oscilloscope as its slew is modulated" caption="Modulating the slew of a cubic projection. The Z-axis used clock divided by 7." >}}

If we can do 3, why not 4? Here is a projection of a hypercube made with 4 USGs. The W coordinate used clock divided by 8. I tried other divisions co-prime to the four-stage sequence, but nothing looked better to me than this. I made the projection by scaling W and subtracting it (not adding, like Z) from X and Y. W was scaled down smaller than Z.

{{< video src="journal/2026/hypercube-projection/hypercube-0984.f537ccfb25.mp4" poster="hypercube-0984-poster.jpg" title="Hypercubic projection on the oscilloscope as its slew is modulated into overshoot" caption="Modulating the slew of a hypercubic projection, including up into overshoot. The W-axis used clock divided by 8 — which is not relatively prime to 4 — which is why some edges are missing." >}}

Now we have everything we need to demonstrate the extension from zero through four dimensions as a recursive extrusion process.

{{< video src="journal/2026/hypercube-projection/hypercube-0985.f1245fda6c.mp4" poster="hypercube-0985-poster.jpg" title="A point extended into a line, a square, a cube, a hypercube" caption="Dimensionality" >}}

The overshoot and dwell around vertices create some nice patterns. Notice how the structure remains as the clock speed changes radically.

{{< video src="journal/2026/hypercube-projection/hypercube-0986.9e18f6dc94.mp4" poster="hypercube-0986-poster.jpg" title="Wireframe hypercube projection on the oscilloscope" caption="Overshoot and effects of clock frequency" >}}
