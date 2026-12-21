// clock-tiling-dev.js — TEMPORARY development-only comparison harness for
// the fourfold rotational tiling on /clock/. Loaded only when
// !hugo.IsProduction (layouts/clock/single.html), so it never ships. It adds
// no visible controls; everything is driven by URL parameters:
//
//   ?tiling=translate   original translational arrangement (every tile at 0°)
//                       at the SAME column count/tile size, for A/B comparison
//   ?bar=<n>            freeze every clock (tiles + header) at clock bar n
//                       (BigInt; state AND theme derived exactly as live)
//   ?state=<0x…>        freeze at an explicit 32-bit state instead
//   ?theme=<i|token>    override the frozen theme (index into THEMES or token)
//   ?still              disable opacity transitions (crisp screenshots)
//   ?fieldonly          hide the header/sound control (screenshots of the field)
//
// Freezing stops the shared runtime, so it also silences scheduled audio —
// it is a screenshot tool, not a way to listen.
(function () {
  "use strict";

  var params = new URLSearchParams(window.location.search);
  var NS = window.SARCClock;
  var wrap = document.querySelector(".clock-large-wrap");
  if (!NS || !wrap) return;

  function injectStyle(css) {
    var style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);
  }

  function run() {
    var notes = [];

    if (params.get("tiling") === "translate") {
      injectStyle(".clock-large-frame[data-clock-orientation] { --clock-tile-rotation: 0deg !important; }");
      notes.push("tiling=translate");
    }
    if (params.has("still")) {
      injectStyle(".clock-component, .clock-page, .site-header, .site-footer, .site-footer *, .wordmark, .nav-menu a { transition: none !important; }");
    }

    var barParam = params.get("bar");
    var stateParam = params.get("state");
    var themeParam = params.get("theme");
    var runtime = NS.activeRuntime;
    if ((barParam || stateParam) && runtime) {
      var bar = barParam ? BigInt(barParam) : null;
      var gray = stateParam ? BigInt(stateParam) & 0xffffffffn : NS.state.grayStateForBar(bar);
      var cells = NS.state.cellsFromState(gray);
      var themeIndex;
      if (themeParam != null) {
        themeIndex = /^\d+$/.test(themeParam)
          ? parseInt(themeParam, 10)
          : NS.config.THEMES.findIndex(function (t) { return t.token === themeParam; });
      } else if (bar != null) {
        themeIndex = NS.state.themeIndexForBar(bar, gray);
      } else {
        themeIndex = runtime.getSnapshot().themeIndex;
      }
      // Re-applied after any realign (e.g. visibilitychange), which would
      // otherwise restart the live clock underneath the frozen state.
      runtime.subscribe(function () {
        runtime.stop();
        NS.activeInstances.forEach(function (instance) { instance.setState(cells); });
        NS.theme.applyTheme(document.body, themeIndex);
      });
      var on = cells.reduce(function (n, c) { return n + c.a + c.b; }, 0);
      notes.push("frozen state 0x" + gray.toString(16).padStart(8, "0") + " (" + on + "/32 on), theme " +
        NS.theme.themeAt(themeIndex).token);
    }

    if (params.has("fieldonly")) {
      // Hides the chrome above the field so a viewport screenshot starts
      // at the tiled field. The field's width — and so its column count and
      // tile size — is unchanged; only vertical position moves.
      injectStyle(".site-header, .clock-sound-wrap { display: none !important; } .clock-page { padding-top: 0 !important; }");
    }

    if (notes.length) console.info("[clock-tiling-dev] " + notes.join("; "));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})();
