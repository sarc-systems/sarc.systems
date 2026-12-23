#!/usr/bin/env node
// clock-scores-upcoming.js — warn when a clock theme with no authored score
// (data/clock_scores.json "authored": false, which plays silent) is about to
// come up in rotation. Wired into `make check` as a non-fatal WARN.
//
// Walks the clock bar by bar from now, using the same themeForBar() the site
// uses, so the dates are the clock's real schedule, not an estimate. Also
// reports an unauthored theme that is playing right now.
//
// usage: node scripts/clock-scores-upcoming.js [days]   (default 14)
// Read-only, no network calls. Exits 1 if any unauthored theme is due.
"use strict";

var path = require("path");
var config = require(path.join(__dirname, "..", "assets", "js", "clock-config.js"));
var state = require(path.join(__dirname, "..", "assets", "js", "clock-state.js"));
var scores = require(path.join(__dirname, "..", "data", "clock_scores.json")).scores;

var days = Number(process.argv[2] || 14);
if (!(days > 0)) { console.error("usage: clock-scores-upcoming.js [days]"); process.exit(2); }

var now = Date.now();
var bar = state.barIndexFromNow(now);
var end = state.barIndexFromNow(now + days * 86400000);

function barTime(b) {
  return new Date(config.SARC_EPOCH_MS + Number(b) * config.CLOCK_MS);
}
function fmt(d) {
  return d.toLocaleString("en-US", {
    weekday: "short", month: "short", day: "numeric",
    hour: "numeric", minute: "2-digit"
  });
}

var firstSeen = {};   // token -> Date of first appearance in the window
var order = [];
for (var b = bar; b <= end; b++) {
  var token = state.themeForBar(b).token;
  if (firstSeen[token]) continue;
  var rec = scores[token];
  if (rec && rec.authored) { firstSeen[token] = true; continue; }
  firstSeen[token] = b === bar ? "now" : barTime(b);
  order.push(token);
}

if (!order.length) {
  console.log("OK: every clock theme due in the next " + days + " days has an authored score");
  process.exit(0);
}
order.forEach(function (token) {
  var when = firstSeen[token];
  console.log("WARN: '" + token + "' has no authored score (plays silent) — " +
    (when === "now" ? "playing NOW" : "first up " + fmt(when)));
});
process.exit(1);
