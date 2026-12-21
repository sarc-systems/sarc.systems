#!/usr/bin/env node
// test-clock.js — plain-Node unit tests for the SARC Eternal Clock's pure
// state logic (assets/js/clock-state.js + clock-config.js). No test runner,
// no npm dependency — same "pure/offline, no dependencies" spirit as
// scripts/import-colorplan.mjs. Run with `node scripts/test-clock.js` or
// `make test-clock`.
"use strict";

var assert = require("assert");
var path = require("path");

var config = require(path.join(__dirname, "..", "assets", "js", "clock-config.js"));
var state = require(path.join(__dirname, "..", "assets", "js", "clock-state.js"));

var passed = 0;
var failures = [];

function test(name, fn) {
  try {
    fn();
    passed++;
  } catch (err) {
    failures.push({ name: name, error: err });
  }
}

function hammingDistance32(a, b) {
  var x = a ^ b;
  var count = 0n;
  while (x > 0n) {
    count += x & 1n;
    x >>= 1n;
  }
  return count;
}

// --- 1. Identical timestamps produce identical states ----------------------
test("1. identical timestamps produce identical states", function () {
  var now = Date.now();
  var s1 = state.cellsFromNow(now, config.SARC_EPOCH_MS);
  var s2 = state.cellsFromNow(now, config.SARC_EPOCH_MS);
  assert.deepStrictEqual(s1, s2);
});

// --- 2 & 3. Gray-code Hamming distance + single A/B component change -------
function assertAdjacentBarsDifferByOne(barIndex) {
  var g1 = state.grayStateForBar(barIndex);
  var g2 = state.grayStateForBar(barIndex + 1n);
  assert.strictEqual(hammingDistance32(g1, g2), 1n,
    "bars " + barIndex + " -> " + (barIndex + 1n) + " should differ by exactly one bit");

  var cells1 = state.cellsFromState(g1);
  var cells2 = state.cellsFromState(g2);
  var diff = state.diffCells(cells1, cells2);
  assert.notStrictEqual(diff, null, "expected exactly one changed component");
  var changedCount = 0;
  for (var i = 0; i < 16; i++) {
    if (cells1[i].a !== cells2[i].a) changedCount++;
    if (cells1[i].b !== cells2[i].b) changedCount++;
  }
  assert.strictEqual(changedCount, 1, "exactly one A-or-B component should change");
}

test("2+3. Gray-code Hamming distance 1 + single A/B change — cycle beginning", function () {
  assertAdjacentBarsDifferByOne(0n);
  assertAdjacentBarsDifferByOne(1n);
});

test("2+3. — arbitrary middle values", function () {
  assertAdjacentBarsDifferByOne(123456789n);
  assertAdjacentBarsDifferByOne(999999n);
});

test("2+3. — signed 32-bit boundary (bit 31)", function () {
  assertAdjacentBarsDifferByOne(0x7fffffffn); // last value before bit 31 flips
  assertAdjacentBarsDifferByOne(0x80000000n);
});

test("2+3. — final value before 32-bit wrap, and wrap to first state", function () {
  assertAdjacentBarsDifferByOne(0xfffffffen);
  assertAdjacentBarsDifferByOne(0xffffffffn); // wraps to 0 at bar 2^32
  var gLast = state.grayStateForBar(0xffffffffn);
  var gWrap = state.grayStateForBar(0x100000000n);
  assert.strictEqual(hammingDistance32(gLast, gWrap), 1n);
});

// --- 4. Sixteen two-bit cells reconstruct the original 32-bit state --------
test("4. cells round-trip the full 32-bit state", function () {
  [0n, 1n, 0x12345678n, 0xffffffffn, 0xaaaaaaaan, 0x55555555n].forEach(function (s) {
    var cells = state.cellsFromState(s);
    assert.strictEqual(cells.length, 16);
    assert.strictEqual(state.stateFromCells(cells), s);
  });
});

// --- 5. 11/10/00/01 -> BOTH/A/REST/B ----------------------------------------
test("5. gate truth table", function () {
  assert.strictEqual(state.labelForBits(1, 1), "BOTH");
  assert.strictEqual(state.labelForBits(1, 0), "A");
  assert.strictEqual(state.labelForBits(0, 0), "REST");
  assert.strictEqual(state.labelForBits(0, 1), "B");
});

// --- 6. Row-major cell/step ordering is stable ------------------------------
test("6. row-major cell ordering is stable across calls", function () {
  var cellsA = state.cellsFromState(0x12345678n);
  var cellsB = state.cellsFromState(0x12345678n);
  for (var i = 0; i < 16; i++) {
    assert.strictEqual(cellsA[i].index, i);
    assert.strictEqual(cellsA[i].a, cellsB[i].a);
    assert.strictEqual(cellsA[i].b, cellsB[i].b);
  }
});

// --- 7. Bar and step timing calculations ------------------------------------
test("7. timing constants", function () {
  assert.strictEqual(config.CLOCK_MS, 2260);
  assert.ok(Math.abs(config.STEP_SECONDS - 0.14125) < 1e-12);
  assert.ok(Math.abs(config.BPM - 106.19469026548673) < 1e-9);
  assert.ok(Math.abs(config.REFERENCE_FREQUENCY - 453.09734513274336) < 1e-9);
  assert.strictEqual(config.REFERENCE_FREQUENCY, 1024 / config.CLOCK_SECONDS);
});

test("7b. barIndexFromNow is a step function of elapsed CLOCK_MS", function () {
  var epoch = 1000000;
  assert.strictEqual(state.barIndexFromNow(epoch, epoch), 0n);
  assert.strictEqual(state.barIndexFromNow(epoch + 2259, epoch), 0n);
  assert.strictEqual(state.barIndexFromNow(epoch + 2260, epoch), 1n);
  assert.strictEqual(state.barIndexFromNow(epoch + 4519, epoch), 1n);
  assert.strictEqual(state.barIndexFromNow(epoch + 4520, epoch), 2n);
});

// --- 8. Next-boundary calculation before/on/after a boundary ----------------
test("8. next-boundary calculation", function () {
  var epoch = 1000000;
  // just after a boundary
  assert.strictEqual(state.msToNextBoundary(epoch + 1, epoch), config.CLOCK_MS - 1);
  // just before the next boundary
  assert.strictEqual(state.msToNextBoundary(epoch + config.CLOCK_MS - 1, epoch), 1);
  // exactly on a boundary — wait is a full bar, never zero (max initial wait = CLOCK_MS)
  assert.strictEqual(state.msToNextBoundary(epoch, epoch), config.CLOCK_MS);
  assert.strictEqual(state.msToNextBoundary(epoch + config.CLOCK_MS, epoch), config.CLOCK_MS);
  // always within (0, CLOCK_MS]
  for (var offset = 0; offset < config.CLOCK_MS; offset += 137) {
    var wait = state.msToNextBoundary(epoch + offset, epoch);
    assert.ok(wait > 0 && wait <= config.CLOCK_MS, "wait " + wait + " out of range at offset " + offset);
  }
});

// --- 9. Theme selection is deterministic (pattern-driven, not a timer) -----
test("9. themeIndexForBar is deterministic", function () {
  var a = state.themeIndexForBar(500n);
  var b = state.themeIndexForBar(500n);
  assert.strictEqual(a, b);
  assert.ok(a >= 0 && a < config.THEMES.length);
});

test("9b. bar 0 is deterministic and one step past the anchor", function () {
  // Offset 0 is itself always a "cycle" event (wrapping the bar index to a
  // cycle boundary zeroes every bit the watched cells depend on, forcing
  // them all to REST — see generate-clock-pattern-events.js), so bar 0
  // lands one cycle-advance past PATTERN_ANCHOR_INDEX, not exactly on it.
  var count = config.THEMES.length;
  var expected = ((config.PATTERN_ANCHOR_INDEX + 1) % count + count) % count;
  assert.strictEqual(state.themeIndexForBar(0n), expected);
});

test("9c. theme index only changes exactly at a PATTERN_EVENTS offset, nowhere else", function () {
  var events = config.PATTERN_EVENTS;
  var eventOffsets = {};
  events.forEach(function (e) { eventOffsets[e.offset] = true; });
  var prev = state.themeIndexForBar(0n);
  for (var n = 1; n < config.PATTERN_CYCLE_LEN; n++) {
    var cur = state.themeIndexForBar(BigInt(n));
    if (cur !== prev) {
      assert.ok(eventOffsets[n], "theme changed at bar " + n + " but no PATTERN_EVENTS entry exists there");
    }
    prev = cur;
  }
});

test("9d. every advance/retreat event produces the expected transition", function () {
  var events = config.PATTERN_EVENTS;
  events.forEach(function (e) {
    if (e.type !== "advance" && e.type !== "retreat") return; // "cycle" covered separately below
    var before = state.themeIndexForBar(BigInt(e.offset - 1 < 0 ? config.PATTERN_CYCLE_LEN - 1 : e.offset - 1));
    var at = state.themeIndexForBar(BigInt(e.offset));
    var count = config.THEMES.length;
    if (e.type === "advance") {
      assert.strictEqual(at, ((before + 1) % count + count) % count);
    } else if (e.type === "retreat") {
      assert.strictEqual(at, ((before - 1) % count + count) % count);
    }
  });
});

test("9d2. every cycle event advances the rotation anchor by exactly one step, independent of prior drift", function () {
  // Re-derives the expected index straight from PATTERN_EVENTS (plain array
  // filtering, not by calling internal helpers) as an independent
  // cross-check on themeIndexForBar's own cycle/drift bookkeeping.
  var events = config.PATTERN_EVENTS;
  var count = config.THEMES.length;
  var cycleOffsets = events.filter(function (e) { return e.type === "cycle"; }).map(function (e) { return e.offset; });
  cycleOffsets.forEach(function (offset, k) {
    var expected = ((config.PATTERN_ANCHOR_INDEX + (k + 1)) % count + count) % count;
    assert.strictEqual(state.themeIndexForBar(BigInt(offset)), expected,
      "cycle event #" + k + " at offset " + offset + " should land on anchor+" + (k + 1));
  });
});

test("9e. moving forward N full cycles shifts the theme index by N * cycleEventsPerCycle (not a repeat)", function () {
  var cycleLen = BigInt(config.PATTERN_CYCLE_LEN);
  var count = config.THEMES.length;
  var cycleEventsPerCycle = config.PATTERN_EVENTS.filter(function (e) { return e.type === "cycle"; }).length;
  [0n, 1n, 26214n, 87381n, 131071n].forEach(function (offset) {
    var here = state.themeIndexForBar(offset);
    var nextCycle = state.themeIndexForBar(offset + cycleLen);
    var farCycle = state.themeIndexForBar(offset + cycleLen * 1000n);
    assert.strictEqual(nextCycle, ((here + cycleEventsPerCycle) % count + count) % count);
    assert.strictEqual(farCycle, ((here + cycleEventsPerCycle * 1000) % count + count) % count);
  });
});

test("9f. every one of the 55 themes is eventually visited (the whole point of removing the black/white reset)", function () {
  var cycleLen = BigInt(config.PATTERN_CYCLE_LEN);
  var count = config.THEMES.length;
  var cycleOffsets = config.PATTERN_EVENTS.filter(function (e) { return e.type === "cycle"; }).map(function (e) { return e.offset; });
  var perCycle = cycleOffsets.length;
  var seen = {};
  // Sample every cycle-event across enough elapsed cycles to guarantee full
  // coverage (count/perCycle cycles is the theoretical minimum; a few extra
  // for margin) — exercises the real multi-cycle BigInt bookkeeping in
  // themeIndexForBar, not just mod-count arithmetic in isolation.
  var totalEventsNeeded = count + perCycle;
  for (var k = 0; k < totalEventsNeeded; k++) {
    var cycleNum = BigInt(Math.floor(k / perCycle));
    var withinCycleOffset = BigInt(cycleOffsets[k % perCycle]);
    var bar = cycleNum * cycleLen + withinCycleOffset;
    seen[state.themeIndexForBar(bar)] = true;
  }
  for (var idx = 0; idx < count; idx++) {
    assert.ok(seen[idx], "theme index " + idx + " (" + config.THEMES[idx].token + ") was never visited");
  }
});

// --- 10 & 11. Every theme has a valid score corpus entry, resolvable ------
// pitch material now lives in data/clock_scores.json (see
// assets/js/clock-scores.js) — full corpus validation is
// scripts/validate-clock-scores.js (`make clock-scores-validate`); this test
// just checks the two files agree on the theme/color key set and that every
// score resolves to sixteen positive finite frequencies per lane.
test("10+11. every score has sixteen positive finite ratios per lane", function () {
  var clockScores = require(path.join(__dirname, "..", "assets", "js", "clock-scores.js"));
  var raw = require(path.join(__dirname, "..", "data", "clock_scores.json"));
  config.THEMES.forEach(function (theme) {
    var record = raw.scores[theme.token];
    assert.ok(record, "missing score for theme " + theme.token);
    var resolved = clockScores.resolveScore(record, config.REFERENCE_FREQUENCY);
    ["a", "b"].forEach(function (lane) {
      assert.strictEqual(record[lane].length, 16, theme.token + "." + lane + " must have 16 entries");
      resolved[lane].forEach(function (freq) {
        assert.ok(Number.isFinite(freq) && freq > 0, theme.token + "." + lane + " frequency must be positive finite, got " + freq);
      });
    });
  });
});

// --- 12. Every configured Colorplan token exists ----------------------------
test("12. every theme token resolves in the Colorplan data source", function () {
  var fs = require("fs");
  var colorplan = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "data", "colorplan.json"), "utf8"));
  var slugs = {};
  colorplan.colors.forEach(function (c) { slugs[c.slug] = true; });
  config.THEMES.forEach(function (theme) {
    assert.ok(slugs[theme.token], "theme token \"" + theme.token + "\" not found in data/colorplan.json");
  });
  assert.ok(slugs[config.PATTERN_ANCHOR_TOKEN], "PATTERN_ANCHOR_TOKEN not found in data/colorplan.json");
});

test("12b. PATTERN_ANCHOR_INDEX resolves within THEMES", function () {
  assert.ok(config.PATTERN_ANCHOR_INDEX >= 0, "PATTERN_ANCHOR_TOKEN not found in THEMES");
  assert.strictEqual(config.THEMES[config.PATTERN_ANCHOR_INDEX].token, config.PATTERN_ANCHOR_TOKEN);
});

test("12c. every embedded THEME_HEXES value matches data/colorplan.json (catches transcription slips)", function () {
  var fs = require("fs");
  var colorplan = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "data", "colorplan.json"), "utf8"));
  var hexBySlug = {};
  colorplan.colors.forEach(function (c) { hexBySlug[c.slug] = c.hex; });
  config.THEMES.forEach(function (theme) {
    assert.strictEqual(theme.hex, hexBySlug[theme.token],
      "theme \"" + theme.token + "\" hex " + theme.hex + " does not match data/colorplan.json's " + hexBySlug[theme.token]);
  });
});

// --- 13. Compact and large renderers produce the same base state -----------
test("13. compact and large renderers derive identical cells for one timestamp", function () {
  var now = Date.now();
  var cellsForCompact = state.cellsFromNow(now, config.SARC_EPOCH_MS);
  var cellsForLarge = state.cellsFromNow(now, config.SARC_EPOCH_MS);
  assert.deepStrictEqual(cellsForCompact, cellsForLarge);
});

// --- 14. Only the changed rune component receives a bar transition --------
test("14. diffCells identifies exactly the one changed component", function () {
  var prev = state.cellsFromState(0n);
  var next = state.cellsFromState(1n); // gray(1) = 1 ^ 0 = 1 -> cell0.a flips
  var diff = state.diffCells(prev, next);
  assert.deepStrictEqual(diff, { cellIndex: 0, component: "a" });

  var same = state.cellsFromState(0n);
  assert.strictEqual(state.diffCells(prev, same), null);
});

// --- 15. Audio emphasis targets the correct A/B component per gate state ---
test("15. gatesForCell matches the gate truth table for every combination", function () {
  [
    { a: 1, b: 1, label: "BOTH" },
    { a: 1, b: 0, label: "A" },
    { a: 0, b: 1, label: "B" },
    { a: 0, b: 0, label: "REST" }
  ].forEach(function (c) {
    var gates = state.gatesForCell(c);
    assert.strictEqual(gates.a, !!c.a);
    assert.strictEqual(gates.b, !!c.b);
    assert.strictEqual(state.labelForBits(c.a, c.b), c.label);
  });
});

// --- 16. Fourfold rotational tiling (/clock/ tile field) ----------------------
// Verified against the REAL glyph geometry (clock-svg.js componentPathD, so
// half-sine curvature and A/B handedness are included), not just the
// orientation table: every tile of a field is rendered in world coordinates
// exactly as clock.css places it — rotate(θ) clockwise about the tile's own
// centre — and the field is then checked for the symmetries claimed in
// clock-tile-layout.js.
var tileLayout = require(path.join(__dirname, "..", "assets", "js", "clock-tile-layout.js"));
var svg = require(path.join(__dirname, "..", "assets", "js", "clock-svg.js"));

test("16a. orientation table: clockwise 0/90/180/270 around each 2x2 group, from row and column", function () {
  [2, 4, 6, 8, 10].forEach(function (columns) {
    for (var i = 0; i < columns * columns; i++) {
      var row = Math.floor(i / columns), col = i % columns;
      var expected = row % 2 === 0 ? (col % 2 === 0 ? 0 : 90) : (col % 2 === 0 ? 270 : 180);
      assert.strictEqual(tileLayout.orientationFor(i, columns), expected,
        "columns=" + columns + " row=" + row + " col=" + col);
    }
  });
  // The 4x4 field from the brief, read off row by row.
  var field = [];
  for (var i = 0; i < 16; i++) field.push(tileLayout.orientationFor(i, 4));
  assert.deepStrictEqual(field, [0, 90, 0, 90, 270, 180, 270, 180, 0, 90, 0, 90, 270, 180, 270, 180]);
});

function pathPoints(d) {
  return d.slice(1).split("L").map(function (p) {
    var xy = p.split(",");
    return { x: parseFloat(xy[0]), y: parseFloat(xy[1]) };
  });
}

// Screen coordinates (y down): a clockwise quarter turn maps (u, v) -> (-v, u).
function rotateCW(p, cx, cy, degrees) {
  var u = p.x - cx, v = p.y - cy;
  for (var k = 0; k < degrees / 90; k++) { var t = u; u = -v; v = t; }
  return { x: cx + u, y: cy + v };
}

function key(p) { return Math.round(p.x * 100) + "," + Math.round(p.y * 100); }

// World-space sample points of every lit stroke in a `columns`-wide square
// field; the tile is svg.GRID units (the overscan scale makes the grid fill
// the tile exactly). Returns an array of { row, col, pts }.
function renderField(cells, columns) {
  var T = svg.GRID, half = T / 2, tiles = [];
  for (var i = 0; i < columns * columns; i++) {
    var row = Math.floor(i / columns), col = i % columns;
    var theta = tileLayout.orientationFor(i, columns);
    var pts = [];
    cells.forEach(function (cell, ci) {
      ["a", "b"].forEach(function (comp) {
        if (!cell[comp]) return;
        pathPoints(svg.componentPathD(ci, comp, config.RUNE)).forEach(function (p) {
          var r = rotateCW(p, half, half, theta);
          pts.push({ x: col * T + r.x, y: row * T + r.y });
        });
      });
    });
    tiles.push({ row: row, col: col, pts: pts });
  }
  return tiles;
}

// True if the points of the given tiles are invariant under a quarter turn
// (or `degrees`) about (cx, cy).
function invariantUnder(tiles, cx, cy, degrees) {
  var set = new Set(), rotated = new Set();
  tiles.forEach(function (t) {
    t.pts.forEach(function (p) {
      set.add(key(p));
      rotated.add(key(rotateCW(p, cx, cy, degrees)));
    });
  });
  if (set.size !== rotated.size) return false;
  for (var k of rotated) if (!set.has(k)) return false;
  return true;
}

var SYMMETRY_STATES = [
  0xffffffffn,                       // dense: every component lit
  state.grayStateForBar(5n),         // sparse
  state.grayStateForBar(123456789n), // intermediate
  0x00000001n,                       // a single A component (most asymmetric tile)
  0x8000000an
];

test("16b. every 2x2 group has exact fourfold rotational symmetry about its central vertex", function () {
  var T = svg.GRID;
  SYMMETRY_STATES.forEach(function (gray) {
    var cells = state.cellsFromState(gray);
    [2, 4, 6].forEach(function (columns) {
      var tiles = renderField(cells, columns);
      for (var gr = 0; gr < columns; gr += 2) {
        for (var gc = 0; gc < columns; gc += 2) {
          var group = tiles.filter(function (t) {
            return t.row >= gr && t.row < gr + 2 && t.col >= gc && t.col < gc + 2;
          });
          assert.ok(invariantUnder(group, (gc + 1) * T, (gr + 1) * T, 90),
            "state 0x" + gray.toString(16) + " columns=" + columns + " group at row " + gr + " col " + gc);
        }
      }
    });
  });
});

test("16c. field symmetry is p4: second C4 centre where groups meet, C2 at group edges, period 2 tiles", function () {
  var T = svg.GRID;
  var cells = state.cellsFromState(state.grayStateForBar(123456789n));
  var tiles = renderField(cells, 4);
  function block(r0, c0) {
    return tiles.filter(function (t) { return t.row >= r0 && t.row < r0 + 2 && t.col >= c0 && t.col < c0 + 2; });
  }
  // Rows 1-2 x cols 1-2: the four groups' inner corners meet at (2T, 2T).
  assert.ok(invariantUnder(block(1, 1), 2 * T, 2 * T, 90), "C4 where four groups meet");
  // Rows 1-2 x cols 0-1 straddles a horizontal group edge: half turn only.
  assert.ok(invariantUnder(block(1, 0), T, 2 * T, 180), "C2 at a group edge midpoint");
  assert.ok(!invariantUnder(block(1, 0), T, 2 * T, 90), "and NOT C4 there");
  // Translating by one whole group reproduces the field.
  var a = new Set(block(0, 0).flatMap(function (t) { return t.pts.map(key); }));
  block(2, 2).forEach(function (t) {
    t.pts.forEach(function (p) { assert.ok(a.has(key({ x: p.x - 2 * T, y: p.y - 2 * T }))); });
  });
  // Sanity: a translational (all-0°) field is NOT C4 about a group centre
  // for an asymmetric state — the test would catch a missing rotation.
  var flat = state.cellsFromState(0x00000001n);
  var flatPts = [0, 1, 2, 3].map(function (i) {
    var row = Math.floor(i / 2), col = i % 2, pts = [];
    pathPoints(svg.componentPathD(0, "a", config.RUNE)).forEach(function (p) {
      pts.push({ x: col * T + p.x, y: row * T + p.y });
    });
    return { row: row, col: col, pts: flat[0].a ? pts : [] };
  });
  assert.ok(!invariantUnder(flatPts, T, T, 90), "translational tiling is not C4");
});

test("16d. rotation keeps every stroke endpoint on the tile's 4x4 lattice (boundary continuity)", function () {
  var C = svg.CELL, half = svg.GRID / 2;
  for (var ci = 0; ci < 16; ci++) {
    ["a", "b"].forEach(function (comp) {
      var pts = pathPoints(svg.componentPathD(ci, comp, config.RUNE));
      [pts[0], pts[pts.length - 1]].forEach(function (end) {
        [0, 90, 180, 270].forEach(function (theta) {
          var r = rotateCW(end, half, half, theta);
          assert.strictEqual(Math.round(r.x) % C, 0, "x on lattice");
          assert.strictEqual(Math.round(r.y) % C, 0, "y on lattice");
          assert.ok(Math.abs(r.x - Math.round(r.x)) < 1e-9 && Math.abs(r.y - Math.round(r.y)) < 1e-9);
        });
      });
    });
  }
});

test("16e. column count is always even (whole rotational groups), 2..10, at the tested viewports", function () {
  // [viewport w, h, wrap width] — wrap = viewport minus .clock-page's
  // clamp(1.2rem, 5vw, 3rem) side padding.
  var expected = [
    [1440, 900, 1344, 4], [1280, 720, 1184, 4], [1024, 768, 928, 4],
    [768, 1024, 691.2, 2], [390, 844, 351, 2], [375, 667, 336.6, 2],
    [1920, 1080, 1824, 4], [2560, 1440, 2464, 6], [844, 390, 759.6, 4]
  ];
  expected.forEach(function (v) {
    assert.strictEqual(tileLayout.chooseColumns(v[2], v[1]), v[3], v[0] + "x" + v[1]);
  });
  for (var w = 100; w <= 6000; w += 37) {
    [0, 300, 700, 1000, 1600].forEach(function (h) {
      var c = tileLayout.chooseColumns(w, h);
      assert.ok(c % 2 === 0 && c >= 2 && c <= 10, "w=" + w + " h=" + h + " -> " + c);
    });
  }
});

// --- report ------------------------------------------------------------------
if (failures.length) {
  failures.forEach(function (f) {
    console.error("FAIL: " + f.name);
    console.error("      " + f.error.message);
  });
  console.error(passed + " passed, " + failures.length + " failed");
  process.exit(1);
} else {
  console.log("OK: " + passed + " clock state tests passed");
}
