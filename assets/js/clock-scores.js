// clock-scores.js — SARC Eternal Clock: exact ratio math, Pythagorean tuning
// (stored ratio -> sounding ratio), canonical score resolution/validation.
// Pure functions only (no DOM, no AudioContext, no filesystem) — the same code path runs in the browser (production /clock/
// audio, the /clock/compose/ editor), in the local save-bridge server
// (scripts/clock-compose-server.js), and in plain-Node tests/validators, same
// dual-module pattern as clock-config.js/clock-state.js.
//
// Data model: a pitch is stored as an exact reduced-fraction string ("3/2"),
// never a float. This file owns all the arithmetic on that representation —
// data/clock_scores.json owns the actual authored/placeholder values and the
// pitchClasses/octaveOffsets vocabulary definition; nothing here hard-codes
// the interval list itself, so widening the vocabulary later is a data change
// only.
(function (root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.SARCClock = root.SARCClock || {};
    root.SARCClock.scores = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var RATIO_RE = /^([1-9][0-9]*)\/([1-9][0-9]*)$/;

  // --- Exact rational arithmetic ---------------------------------------------

  // Parses "p/q" (positive integers only — this vocabulary never needs signed
  // or zero ratios). Returns {num, den} or null if the string isn't of that
  // exact shape (no whitespace, no leading zeros, no decimals).
  function parseRatio(str) {
    if (typeof str !== "string") return null;
    var m = RATIO_RE.exec(str);
    if (!m) return null;
    return { num: parseInt(m[1], 10), den: parseInt(m[2], 10) };
  }

  function gcd(a, b) {
    a = Math.abs(a); b = Math.abs(b);
    while (b) { var t = b; b = a % b; a = t; }
    return a || 1;
  }

  // Reduces a {num, den} pair to lowest terms. Both inputs must be positive
  // integers (see parseRatio) — this is not a general rational-arithmetic
  // module, just enough for this vocabulary.
  function reduce(num, den) {
    var g = gcd(num, den);
    return { num: num / g, den: den / g };
  }

  function toRatioString(num, den) {
    var r = reduce(num, den);
    return r.num + "/" + r.den;
  }

  // Numeric frequency-multiplier value of a ratio string. NaN if malformed.
  function ratioValue(str) {
    var r = parseRatio(str);
    if (!r) return NaN;
    return r.num / r.den;
  }

  // True only if `str` is syntactically valid AND already in lowest terms —
  // the canonical storage form required throughout data/clock_scores.json.
  function isCanonicalRatio(str) {
    var r = parseRatio(str);
    if (!r) return false;
    var reduced = reduce(r.num, r.den);
    return reduced.num === r.num && reduced.den === r.den;
  }

  // Applies integer octave displacement (may be negative) to a base ratio
  // string, returning a new canonical ratio string. "3/2" at -1 -> "3/4";
  // at +1 -> "3/1". Octave folding is multiplicative (x2^offset), never a
  // separate harmonic class — see CLAUDE.md-adjacent spec in todo_clock.txt.
  function applyOctave(baseRatioStr, octaveOffset) {
    var r = parseRatio(baseRatioStr);
    if (!r) return null;
    var num = r.num, den = r.den;
    if (octaveOffset > 0) num = num * Math.pow(2, octaveOffset);
    else if (octaveOffset < 0) den = den * Math.pow(2, -octaveOffset);
    return toRatioString(num, den);
  }

  // --- Vocabulary --------------------------------------------------------------

  // Flattens {core:[...], color:[...]} pitch classes x octaveOffsets into the
  // full list of permitted canonical ratio strings, each tagged with its
  // origin (base ratio, category, octave) for editor display, sorted
  // ascending by frequency value. Duplicate canonical ratios across different
  // (base, octave) pairs collapse to one vocabulary entry, keeping the first
  // (lowest |octave|, then core-before-color, then declaration order) —
  // pathological but not disallowed if an editor ever adds overlapping
  // classes.
  function buildVocabulary(pitchClasses, octaveOffsets) {
    pitchClasses = pitchClasses || {};
    octaveOffsets = octaveOffsets || [0];
    var core = pitchClasses.core || [];
    var color = pitchClasses.color || [];
    var seen = {};
    var entries = [];

    function addAll(list, category) {
      list.forEach(function (base) {
        octaveOffsets.forEach(function (octave) {
          var ratio = applyOctave(base, octave);
          if (!ratio) return;
          if (seen[ratio]) return;
          seen[ratio] = true;
          entries.push({
            ratio: ratio,
            value: ratioValue(ratio),
            base: base,
            category: category,
            octave: octave
          });
        });
      });
    }

    addAll(core, "core");
    addAll(color, "color");
    entries.sort(function (a, b) { return a.value - b.value; });
    return entries;
  }

  function vocabularySet(pitchClasses, octaveOffsets) {
    var set = {};
    buildVocabulary(pitchClasses, octaveOffsets).forEach(function (e) { set[e.ratio] = true; });
    return set;
  }

  // --- Tuning (stored ratio -> sounding ratio) --------------------------------
  // The ratios in data/clock_scores.json stay the canonical SYMBOLIC record
  // of each composition (authored in 5- and 7-limit just-intonation
  // spelling) — never rewritten. They SOUND in Pythagorean tuning: strictly
  // 3-limit, the nine stored pitch classes re-spelled as nine consecutive
  // positions on one chain of pure fifths, Db-Ab-Eb-Bb-F-C-G-D-A (3^-5 ..
  // 3^3). Pitch classes already on that chain (1/1, 9/8, 4/3, 3/2) are
  // unchanged; the 5- and 7-limit ones move by a comma. This replaced the
  // original just-intonation sound in Dec 2026 (some JI dyads were sour).
  //
  // Mapping is by pitch class: a stored ratio is folded into [1, 2) with an
  // exact power-of-two octave count, the class is looked up, and the same
  // octave displacement is reapplied (8/15 -> 16/15 @ -1 -> 128/243). All
  // arithmetic stays exact until soundingFrequency. A pitch class outside the
  // table is never quantized to a neighbour — it keeps its stored value (and
  // auditTuning below reports it).

  // Keys are stored (JI) pitch classes in [1, 2); values exact 3-limit ratios.
  var PYTHAGOREAN_PITCH_CLASSES = {
    "1/1": "1/1",       // C   3^0
    "16/15": "256/243", // Db  3^-5   (90.22 c)
    "9/8": "9/8",       // D   3^2
    "6/5": "32/27",     // Eb  3^-3   (294.13 c)
    "4/3": "4/3",       // F   3^-1
    "3/2": "3/2",       // G   3^1
    "8/5": "128/81",    // Ab  3^-4   (792.18 c)
    "5/3": "27/16",     // A   3^3    (905.87 c)
    "7/4": "16/9"       // Bb  3^-2   (996.09 c)
  };

  // Folds a ratio string into its pitch class in [1, 2) plus a whole-octave
  // count, exactly (integer doubling only). "8/15" -> {pitchClass: "16/15",
  // octave: -1}; "10/3" -> {"5/3", +1}; "2/1" -> {"1/1", +1}. Null if malformed.
  function pitchClassOf(str) {
    var r = parseRatio(str);
    if (!r) return null;
    var num = r.num, den = r.den, octave = 0;
    while (num >= 2 * den) { den *= 2; octave++; }
    while (num < den) { num *= 2; octave--; }
    return { pitchClass: toRatioString(num, den), octave: octave };
  }

  // True if `str`'s pitch class has a Pythagorean mapping.
  function isMappedRatio(str) {
    var pc = pitchClassOf(str);
    return !!(pc && PYTHAGOREAN_PITCH_CLASSES[pc.pitchClass]);
  }

  // The exact sounding ratio string for a stored ratio. Unmapped or
  // malformed input is returned unchanged (malformed still resolves to NaN
  // downstream), never approximated.
  function soundingRatio(str) {
    var pc = pitchClassOf(str);
    if (!pc) return str;
    var mapped = PYTHAGOREAN_PITCH_CLASSES[pc.pitchClass];
    if (!mapped) return str;
    return applyOctave(mapped, pc.octave);
  }

  // Final resolution stage — the only place a sounding ratio becomes a float.
  function soundingFrequency(str, referenceFrequency) {
    return referenceFrequency * ratioValue(soundingRatio(str));
  }

  // One step's pair of oscillator frequencies from a score record. The single
  // call both production (clock-audio.js) and the editor (clock-compose.js)
  // make, so the two can never resolve the same score differently.
  function stepFrequencies(record, step, referenceFrequency) {
    return {
      freqA: soundingFrequency(record.a[step], referenceFrequency),
      freqB: soundingFrequency(record.b[step], referenceFrequency)
    };
  }

  // Read-only report of every distinct stored ratio (corpus scores plus the
  // pitch-class x octave vocabulary) that has no Pythagorean mapping. Each
  // such ratio keeps its stored value when played. Used by
  // scripts/validate-clock-scores.js and the tests.
  function auditTuning(raw) {
    var seen = {};
    var unmapped = {};
    function visit(str, where) {
      seen[str] = true;
      if (isMappedRatio(str)) return;
      (unmapped[str] = unmapped[str] || []).push(where);
    }
    var scores = (raw && raw.scores) || {};
    Object.keys(scores).forEach(function (token) {
      ["a", "b"].forEach(function (lane) {
        (scores[token][lane] || []).forEach(function (str, i) { visit(str, token + "." + lane + "[" + i + "]"); });
      });
    });
    buildVocabulary(raw && raw.pitchClasses, raw && raw.octaveOffsets).forEach(function (e) {
      visit(e.ratio, "vocabulary (" + e.base + " @ oct " + e.octave + ")");
    });
    return {
      distinct: Object.keys(seen).length,
      unmapped: Object.keys(unmapped).map(function (ratio) { return { ratio: ratio, where: unmapped[ratio] }; })
    };
  }

  // --- Score resolution (canonical ratio strings -> playable frequencies) ----

  // `lane` is an array of 16 canonical ratio strings (score.a or score.b).
  // Returns an array of 16 finite positive (sounding) Hz values. Assumes
  // validated input (see validateCorpus below) — production/editor code
  // should never call this on unvalidated data.
  function resolveLane(lane, referenceFrequency) {
    return lane.map(function (ratioStr) {
      return soundingFrequency(ratioStr, referenceFrequency);
    });
  }

  function resolveScore(record, referenceFrequency) {
    return {
      authored: !!record.authored,
      a: resolveLane(record.a, referenceFrequency),
      b: resolveLane(record.b, referenceFrequency)
    };
  }

  // --- Corpus validation -------------------------------------------------------
  // Shared by: scripts/validate-clock-scores.js (wired into `make check`),
  // scripts/clock-compose-server.js (per-save validation before writing), and
  // the /clock/compose/ editor (pre-save client-side check, same rules).
  //
  // `enforceVocabulary` controls whether every ratio must be a member of the
  // configured pitch-class/octave vocabulary. Authored scores always enforce
  // it (the vocabulary is the composer's actual working palette). Unauthored
  // placeholder scores (materialized once from the pre-composer RGB-derived
  // generator — see scripts/materialize-clock-scores.js) are exempt from
  // *this one* check only: they predate the vocabulary and exist purely so
  // every theme has a non-degenerate placeholder sound until a human replaces
  // it, not to demonstrate conformance with a constraint invented after they
  // were generated. Every other structural check (color set, lane length,
  // canonical form, finite/positive frequency, authored-is-boolean) applies
  // to placeholder and authored scores alike.
  function validateScoreRecord(token, record, vocabSet, opts) {
    opts = opts || {};
    var errors = [];
    if (!record || typeof record !== "object") {
      return ["score \"" + token + "\" is missing or not an object"];
    }
    if (typeof record.authored !== "boolean") {
      errors.push("score \"" + token + "\".authored must be a boolean");
    }
    var enforceVocab = opts.alwaysEnforceVocabulary || record.authored === true;

    ["a", "b"].forEach(function (lane) {
      var values = record[lane];
      if (!Array.isArray(values) || values.length !== 16) {
        errors.push("score \"" + token + "\"." + lane + " must be an array of exactly 16 ratio strings");
        return;
      }
      values.forEach(function (str, i) {
        var r = parseRatio(str);
        if (!r) {
          errors.push("score \"" + token + "\"." + lane + "[" + i + "] \"" + str + "\" is not a valid \"p/q\" ratio string");
          return;
        }
        if (!isCanonicalRatio(str)) {
          errors.push("score \"" + token + "\"." + lane + "[" + i + "] \"" + str + "\" is not reduced to lowest terms");
        }
        var value = r.num / r.den;
        if (!isFinite(value) || value <= 0) {
          errors.push("score \"" + token + "\"." + lane + "[" + i + "] resolves to a non-finite/non-positive frequency multiplier");
        }
        if (enforceVocab && vocabSet && !vocabSet[str] && isCanonicalRatio(str)) {
          errors.push("score \"" + token + "\"." + lane + "[" + i + "] \"" + str + "\" is not in the configured pitch-class/octave vocabulary");
        }
      });
    });

    return errors;
  }

  // `raw` is the full parsed data/clock_scores.json object. `themeTokens` is
  // the production clock's own ordered THEMES list (config.THEMES.map(t =>
  // t.token)) — the corpus's color-key set must equal this exactly, in
  // either direction (checks 1+2 from todo_clock.txt's composer spec).
  function validateCorpus(raw, themeTokens, opts) {
    opts = opts || {};
    var errors = [];
    if (!raw || typeof raw !== "object" || !raw.scores || typeof raw.scores !== "object") {
      return { errors: ["data/clock_scores.json is missing a top-level \"scores\" object"], warnings: [] };
    }

    var vocabSet = vocabularySet(raw.pitchClasses, raw.octaveOffsets);
    var themeSet = {};
    themeTokens.forEach(function (t) { themeSet[t] = true; });

    var scoreKeys = Object.keys(raw.scores);
    var scoreKeySet = {};
    scoreKeys.forEach(function (k) { scoreKeySet[k] = true; });

    themeTokens.forEach(function (token) {
      if (!scoreKeySet[token]) errors.push("theme \"" + token + "\" has no score in data/clock_scores.json");
    });
    scoreKeys.forEach(function (token) {
      if (!themeSet[token]) errors.push("data/clock_scores.json has an unknown score color \"" + token + "\" (not a current production theme)");
    });

    scoreKeys.forEach(function (token) {
      var recordErrors = validateScoreRecord(token, raw.scores[token], vocabSet, opts);
      errors = errors.concat(recordErrors);
    });

    return { errors: errors, warnings: [] };
  }

  return {
    parseRatio: parseRatio,
    gcd: gcd,
    reduce: reduce,
    toRatioString: toRatioString,
    ratioValue: ratioValue,
    isCanonicalRatio: isCanonicalRatio,
    applyOctave: applyOctave,
    buildVocabulary: buildVocabulary,
    vocabularySet: vocabularySet,
    PYTHAGOREAN_PITCH_CLASSES: PYTHAGOREAN_PITCH_CLASSES,
    pitchClassOf: pitchClassOf,
    isMappedRatio: isMappedRatio,
    soundingRatio: soundingRatio,
    soundingFrequency: soundingFrequency,
    stepFrequencies: stepFrequencies,
    auditTuning: auditTuning,
    resolveLane: resolveLane,
    resolveScore: resolveScore,
    validateScoreRecord: validateScoreRecord,
    validateCorpus: validateCorpus
  };
});
