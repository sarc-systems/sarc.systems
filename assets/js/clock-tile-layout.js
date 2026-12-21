// clock-tile-layout.js — SARC Eternal Clock: /clock/-only tile layout.
// Computes --clock-tile-size (px), the column count, AND .clock-large-wrap's
// own explicit height from its measured clientWidth — not a vw/vh guess, not
// CSS-only auto-fit/1fr sizing. Two CSS-only approaches were tried and both
// had a real bug: a fixed tile size that doesn't evenly divide the
// container's width leaves visible dead margin either side; letting height
// follow a 1fr-stretched width via aspect-ratio sizes tiles from width
// alone, which on a wide-but-short viewport produced tiles far taller than
// the available height, clipping more than half of every tile off.
//
// Height is deliberately set to exactly `columns * size` — a SQUARE tiled
// field, as many rows as there are columns — rather than clipped to
// whatever space happens to be left in the viewport. On most screens that
// makes the field taller than one viewport, so the page scrolls normally
// and the header ends up above the fold the same way it would on any tall
// page, instead of the tiled area being squeezed down to fit alongside a
// fixed header/footer.
//
// Fourfold rotational tiling. Tiles are not repeated by plain translation:
// each 2x2 group is turned clockwise about its shared central vertex,
//
//        0°   90°
//      270°  180°
//
// so every group has exact fourfold (C4) rotational symmetry about its
// centre and the field as a whole has wallpaper symmetry p4 (a second C4
// centre where four groups meet, C2 centres at group edge midpoints).
// Every tile still shows the identical live clock state — only its fixed
// orientation differs (set here as data-clock-orientation; clock.css turns
// the whole rune stack, every layer together, about the tile's own centre).
// Column counts are therefore always EVEN, so the field holds only complete
// rotational groups. scripts/test-clock.js proves the symmetry against the
// real glyph geometry.
(function (root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.SARCClock = root.SARCClock || {};
    root.SARCClock.tileLayout = factory();
    if (typeof document !== "undefined") root.SARCClock.tileLayout.mount(document);
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var MIN_TILE = 160;    // px — never denser than this (only binds above one 2x2 group)
  var MAX_TILE = 560;    // px — never balloon into one giant tile
  var TARGET_TILE = 380; // px — desired size before fitting to the actual width
  var MAX_COLUMNS = 10;  // bounds total DOM tile need (columns^2) on extreme displays
  var GROUP_FIT = 0.9;   // one whole 2x2 group should fit in this share of the viewport height
  var HEIGHT_HYSTERESIS = 160; // px — ignore height-only resizes smaller than this (mobile toolbars)

  // Clockwise around each 2x2 group, indexed [row % 2][col % 2].
  var ORIENTATIONS = [[0, 90], [270, 180]];

  // Fixed orientation (degrees clockwise) of the tile at zero-based DOM
  // index `index` in a field `columns` wide (grid flows row-major).
  function orientationFor(index, columns) {
    var row = Math.floor(index / columns);
    var col = index % columns;
    return ORIENTATIONS[row % 2][col % 2];
  }

  // Even column count for a field `width` px wide in a viewport
  // `viewportHeight` px tall (0/omitted = ignore height). Chooses whole 2x2
  // groups near TARGET_TILE, then adds groups until no tile exceeds MAX_TILE
  // and one complete group fits on screen, then backs off if that made
  // tiles smaller than MIN_TILE. Never fewer than one group (2 columns).
  function chooseColumns(width, viewportHeight) {
    var maxPairs = Math.floor(MAX_COLUMNS / 2);
    var pairs = Math.max(1, Math.round(width / (2 * TARGET_TILE)));
    function size() { return width / (2 * pairs); }
    while (pairs < maxPairs &&
           (size() > MAX_TILE || (viewportHeight && 2 * size() > GROUP_FIT * viewportHeight))) {
      pairs++;
    }
    while (pairs > 1 && size() < MIN_TILE) pairs--;
    return Math.min(2 * pairs, MAX_COLUMNS);
  }

  function mount(doc) {
    var wrap = doc.querySelector(".clock-large-wrap");
    if (!wrap) return;
    var frames = wrap.querySelectorAll(".clock-large-frame");
    var win = doc.defaultView;
    var lastWidth = 0;
    var lastHeight = 0;
    var lastColumns = 0;

    function computeLayout() {
      var width = wrap.clientWidth;
      var viewportHeight = win.innerHeight || doc.documentElement.clientHeight;
      if (!width) return;
      // Mobile browsers fire resize as their toolbars collapse during a
      // scroll; re-choosing columns then would re-flow the field mid-scroll.
      if (width === lastWidth && Math.abs(viewportHeight - lastHeight) < HEIGHT_HYSTERESIS) return;
      lastWidth = width;
      lastHeight = viewportHeight;

      var columns = chooseColumns(width, viewportHeight);
      // Fills the row edge-to-edge exactly at this column count — no dead
      // margin the way an unadjusted fixed size would leave.
      var size = width / columns;

      wrap.style.setProperty("--clock-columns", String(columns));
      wrap.style.setProperty("--clock-tile-size", size + "px");
      // Exactly square. Every tile's rune stack is scaled up 10% in CSS so
      // its overscan bleeds into its neighbour and closes the seam between
      // tiles (see clock.css); tiles past columns^2 are hidden below, so
      // there is no further row whose upward bleed could peek in as stray
      // fragments at the bottom edge — the bottom row's groups are complete.
      wrap.style.height = (columns * size) + "px";

      if (columns === lastColumns) return;
      lastColumns = columns;
      // Attribute writes only — no DOM reconstruction. Orientation depends
      // on the column count, so recompute it whenever that changes.
      var visible = columns * columns;
      for (var i = 0; i < frames.length; i++) {
        var hidden = i >= visible;
        if (frames[i].hidden !== hidden) frames[i].hidden = hidden;
        var orientation = String(orientationFor(i, columns));
        if (frames[i].getAttribute("data-clock-orientation") !== orientation) {
          frames[i].setAttribute("data-clock-orientation", orientation);
        }
      }
    }

    computeLayout();

    var resizeTimer = null;
    function scheduleLayout() {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(computeLayout, 150);
    }
    win.addEventListener("resize", scheduleLayout);
    // The wrap's own width can change without a window resize (and can
    // still be 0 when this first runs, e.g. not yet laid out) — observe it
    // directly so the field is never left at the CSS fallback size.
    // computeLayout ignores the height changes it makes itself.
    if (typeof win.ResizeObserver === "function") {
      new win.ResizeObserver(function () {
        if (wrap.clientWidth !== lastWidth) (lastWidth ? scheduleLayout : computeLayout)();
      }).observe(wrap);
    }
  }

  return {
    ORIENTATIONS: ORIENTATIONS,
    orientationFor: orientationFor,
    chooseColumns: chooseColumns,
    mount: mount
  };
});
