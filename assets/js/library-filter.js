// Library catalog filter + Catalog/Images/Map view switch —
// progressive enhancement, no dependencies.
// Facets: type (multi, OR), subject (multi, OR). Facets combine with AND:
// (typeA OR typeB) AND (subjA OR subjB). (An Origin/SARC-work facet was
// removed for now — sarc_work is still a valid per-entry field and still in
// the JSON index, just not filterable here.)
// Shelf (docs/library-v2.md § 5) is a distinct concept from a Facet — a
// named, persistent, possibly-overlapping Entry selection rather than a
// property of the Entry itself — but shares this exact multi/OR toggleable-
// chip mechanism, and combines with Type/Subject the same way any other
// facet-like group does: (shelfA OR shelfB) AND (typeA OR typeB) AND ...
// State lives in the URL query string (?type=a,b&subject=c&shelf=d&view=
// catalog) so views are shareable and survive back/forward. A further
// param, `select=<library.id>`, coexists in the same query string but is
// owned and written entirely by library-map.js (Map view's node selection)
// — this file never
// reads it into its own state, only preserves it unmodified whenever it
// rewrites the URL for a type/subject/view change (see toURL()) so a filter
// or view-switch click never silently drops the current selection from the
// address bar. Without this script the whole catalog is visible (the filter
// form and view switch are CSS-hidden on the no-JS flag), and there is no
// Images or Map view — Catalog is the complete no-JS fallback.
//
// One shared model, not two: View/Type/Subject define a single field, and
// the results below are filtered from that field. This script owns all of
// it — #library-list / #library-image-index (the results — server-rendered
// .library-record/.library-image-index__item elements; reused, not rebuilt,
// filtered by their data-* attributes).
(function () {
  "use strict";

  // A native <details> now, not literally a <form> (see library-filters.html)
  // — kept the name since it's still queried the same way throughout.
  var form = document.querySelector(".reference-filters");
  var list = document.getElementById("library-list");
  if (!form || !list) return;

  var imageIndex = document.getElementById("library-image-index");
  var mapView = document.getElementById("library-map");
  // The Map view's own instructions/empty-state text live as plain page
  // text OUTSIDE #library-map (see library-map-view.html and CLAUDE.md §
  // Library "Map view" — deliberately not sharing a bordered box with the
  // canvas). That also means they're outside what mapView.hidden alone
  // controls below, so setView() has to toggle them itself or they'd stay
  // visible under Catalog/Images too.
  var mapHint = document.querySelector(".library-map-hint");
  var mapEmpty = document.getElementById("library-map-empty");
  var viewSwitch = document.querySelector("[data-view-switch]");
  var viewButtons = viewSwitch ? Array.prototype.slice.call(viewSwitch.querySelectorAll("[data-library-view]")) : [];

  // Which Views this Collection offers, and which loads by default — PER-
  // COLLECTION (data/library/collections.yaml `views:`, resolved server-side
  // and carried on the [data-view-switch] element by
  // library-view-switch.html). A Collection can restrict the switch: the
  // Library root offers Catalog only, so viewsEnabled is ["catalog"] and no
  // View buttons are rendered at all. Falls back to all three / "map" only if
  // the attributes are somehow absent, preserving the pre-per-Collection
  // behaviour. Everything below clamps the current View to this set, so an
  // absent/invalid ?view= (or a Projection that would allow more) can never
  // select a View this Collection doesn't actually offer.
  var viewsEnabled = ["catalog", "images", "map"];
  var viewsDefault = "map";
  if (viewSwitch) {
    try { var parsed = JSON.parse(viewSwitch.dataset.viewsEnabled || "null"); if (parsed && parsed.length) viewsEnabled = parsed; } catch (e) {}
    if (viewSwitch.dataset.viewsDefault) viewsDefault = viewSwitch.dataset.viewsDefault;
  }
  if (viewsEnabled.indexOf(viewsDefault) === -1) viewsDefault = viewsEnabled[0] || "catalog";

  // Responsive default (collections.yaml `views.default_narrow`, e.g.
  // Images for References at phone widths, where the Map is a dense
  // cluster of tiny points). Resolved ONCE, here, at page load — never on
  // resize — so rotating or resizing a window can't switch the View out
  // from under a visitor. It only ever stands in for an ABSENT ?view=: an
  // explicit ?view= in the URL, or any View the visitor clicks (see
  // viewExplicit below), always wins. 34rem matches library.css's own
  // phone breakpoint.
  var NARROW_QUERY = "(max-width: 34rem)";
  var narrowDefault = viewSwitch && viewSwitch.dataset.viewsDefaultNarrow;
  if (narrowDefault && viewsEnabled.indexOf(narrowDefault) !== -1 &&
      window.matchMedia && window.matchMedia(NARROW_QUERY).matches) {
    viewsDefault = narrowDefault;
  }

  // Projections (docs/library-v2.md § 6.2/§ 6.4) — every Collection has at
  // least the implicit "all" Projection; library-view-switch.html always
  // emits `data-projections` (a JSON array of {id, title, views,
  // default_view}) somewhere on the page, whether or not it also rendered
  // a visible chip row (only shown once a second Projection actually
  // exists — see that file). projectionSwitch/projectionButtons are only
  // the (possibly absent) visible chips; projList/projections is always
  // populated so the compatibility resolver below works regardless.
  var projectionSwitch = document.querySelector("[data-projection-switch]");
  var projectionButtons = projectionSwitch ? Array.prototype.slice.call(projectionSwitch.querySelectorAll("[data-projection]")) : [];
  var projectionsEl = document.querySelector("[data-projections]");
  var projList = [];
  try { projList = projectionsEl ? JSON.parse(projectionsEl.dataset.projections || "[]") : []; } catch (e) { projList = []; }
  var projectionsById = {};
  projList.forEach(function (p) { projectionsById[p.id] = p; });
  var defaultProjectionId = (projectionsEl && projectionsEl.dataset.projectionDefault) || (projList[0] && projList[0].id) || "all";

  // Projection/View compatibility resolution (docs/library-v2.md § 6.4):
  //   effective views = Collection.views.enabled ∩ Projection.views
  // When switching Projection: keep the current View if still compatible;
  // else the Projection's own default_view; else the first view the
  // Projection allows at all. A pure function of its inputs (verified
  // directly against synthetic Projection data — references itself only
  // ever has one Projection today, so this has no real second-Projection
  // case to exercise yet; see docs/library-v2.md § 6.4/§ 15 and the Phase 6
  // fixture, which is where an actual view-restricting Projection first
  // exists to click through).
  // Effective Views = Collection.views.enabled ∩ Projection.views, preserving
  // the Collection's enabled order (so the fallback below is deterministic).
  function effectiveViews(projection) {
    var pv = (projection && projection.views) || viewsEnabled;
    return viewsEnabled.filter(function (v) { return pv.indexOf(v) !== -1; });
  }
  function resolveProjectionView(currentView, projection) {
    var views = effectiveViews(projection);
    if (views.indexOf(currentView) !== -1) return currentView;
    if (projection && projection.default_view && views.indexOf(projection.default_view) !== -1) return projection.default_view;
    if (views.indexOf(viewsDefault) !== -1) return viewsDefault;
    return views[0] || viewsDefault;
  }
  window.__libraryResolveProjectionView = resolveProjectionView; // exposed for direct verification (see above)

  var records = Array.prototype.slice.call(list.querySelectorAll(".library-record"));
  var imageItems = imageIndex ? Array.prototype.slice.call(imageIndex.querySelectorAll(".library-image-index__item")) : [];

  // Randomize the catalog order per visit so no single entry always leads the
  // list — unless the Collection opts out (collections.yaml `order:
  // alphabetical`, carried as data-order on #library-list), in which case
  // the server-rendered alphabetical order stands. Fisher-Yates, applied
  // once at init by re-appending in shuffled order; filtering below only
  // toggles `hidden`, so it preserves this order. Without
  // JS the server-rendered (deterministic) order stands. The Images grid is
  // reordered to match by library-id, so the two views never disagree on order.
  var order = records.map(function (r) { return r.dataset.libraryId; });
  if (list.dataset.order !== "alphabetical") (function shuffle() {
    for (var i = order.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = order[i]; order[i] = order[j]; order[j] = t;
    }
  })();
  function reorder(container, items) {
    if (!container || !items.length) return items;
    var byId = {};
    items.forEach(function (el) { byId[el.dataset.libraryId] = el; });
    var sorted = order.map(function (id) { return byId[id]; }).filter(Boolean);
    var frag = document.createDocumentFragment();
    sorted.forEach(function (el) { frag.appendChild(el); });
    container.appendChild(frag);
    return sorted;
  }
  records = reorder(list, records);
  imageItems = reorder(imageIndex, imageItems);

  // --- Text search (?q=) ------------------------------------------------------
  // Matched here, once, against each Catalog row's own visible text (title,
  // kicker — creators/type/year — annotation, subjects; never the access
  // links' labels) plus its data-search-extra (fields the row doesn't show:
  // type labels, sort/alternate titles, models, associated names; see
  // library-record.html). The Images view matches by library id against the
  // same text; library-map.js receives the matching ids in the
  // library:filter-change event. Combines with Type/Subject/Shelf by AND;
  // every word of the query must match (AND), each as a substring of the
  // text either with or without its spaces, so "pdp10" finds "PDP-10" and
  // "darcy" finds "D'Arcy". Case, diacritics ("Gödel" = "godel") and
  // punctuation are normalized away on both sides.
  var searchInput = document.getElementById("library-q");
  var searchClear = document.querySelector(".library-search-clear");
  var searchStatus = document.querySelector(".library-search-status");
  var FOLD = { "ß": "ss", "æ": "ae", "œ": "oe", "ø": "o", "ł": "l", "đ": "d", "ð": "d", "þ": "th", "ı": "i" };
  function normalize(str) {
    return String(str || "")
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[ßæœøłđðþı]/g, function (c) { return FOLD[c]; })
      .replace(/&/g, " and ")
      .replace(/[^\p{L}\p{N}]+/gu, " ")
      .trim();
  }
  var searchText = {};
  records.forEach(function (rec) {
    var parts = [rec.dataset.searchExtra || ""];
    rec.querySelectorAll(".library-record-title, .library-record-kicker, .library-record-annotation, .library-record-subjects")
      .forEach(function (el) { parts.push(el.textContent); });
    var spaced = normalize(parts.join(" "));
    searchText[rec.dataset.libraryId] = { spaced: spaced, compact: spaced.replace(/ /g, "") };
  });
  var query = "";           // raw, as typed (what the URL and input show)
  var queryTokens = [];     // normalized words
  function setQuery(q) {
    query = String(q || "").replace(/\s+/g, " ").replace(/^ /, "");
    queryTokens = normalize(query).split(" ").filter(Boolean);
  }
  function matchesQuery(id) {
    if (!queryTokens.length) return true;
    var t = searchText[id];
    if (!t) return false;
    return queryTokens.every(function (w) {
      return t.spaced.indexOf(w) !== -1 || t.compact.indexOf(w) !== -1;
    });
  }

  var chips = Array.prototype.slice.call(form.querySelectorAll(".rf-chip"));
  var clearBtn = form.querySelector(".rf-clear");
  var countEl = form.querySelector(".rf-count");
  // The list heading must not claim "All entries" while a subset is shown.
  var allHead = document.getElementById("all-entries");

  var catalogEmpty = null; // created on demand once results can be empty
  var imagesEmpty = null;
  if (imageIndex) {
    imagesEmpty = document.createElement("p");
    imagesEmpty.className = "library-image-index-empty";
    imagesEmpty.hidden = true;
    imageIndex.insertAdjacentElement("afterend", imagesEmpty);
  }
  function ensureCatalogEmpty() {
    if (catalogEmpty || !list) return catalogEmpty;
    catalogEmpty = document.createElement("p");
    catalogEmpty.className = "library-empty";
    catalogEmpty.hidden = true;
    catalogEmpty.textContent = "No matching entries.";
    list.insertAdjacentElement("afterend", catalogEmpty);
    return catalogEmpty;
  }

  // --- Filters + view state -------------------------------------------------
  function chipsFor(facet) {
    return chips.filter(function (c) { return c.dataset.facet === facet; });
  }

  // Active state: multi sets for type + subject + shelf (docs/library-v2.md
  // § 5 — Shelves are a distinct concept from Facets but share this exact
  // toggleable-chip mechanism, so they're just a third entry here), plus
  // the presentation view ("catalog" | "images" | "map"). The default View
  // is the Collection's own (viewsDefault above) — map for references, catalog
  // for a Catalog-only Collection like the Library root; an absent, invalid,
  // or disallowed ?view= resolves to it (see setView/fromURL), and toURL only
  // writes ?view= when it differs from that default.
  var sel = { type: [], subject: [], shelf: [] };
  var view = viewsDefault;
  // True once the View was chosen deliberately — a valid ?view= in the URL,
  // or a View button click. A deliberate View is always written to the URL
  // (even when it equals this visit's default), so a reload or a shared
  // link opened at a different width keeps it rather than falling back to
  // that width's responsive default.
  var viewExplicit = false;
  var projection = defaultProjectionId;

  function setView(v) {
    // Clamp to what this Collection + Projection actually offer: an absent,
    // invalid, or no-longer-compatible View resolves to the Collection's
    // default (else the first effective View). This is what makes a
    // Catalog-only Collection like the Library root immune to a stray
    // ?view=map in the URL.
    var allowed = effectiveViews(projectionsById[projection]);
    view = allowed.indexOf(v) !== -1 ? v
      : allowed.indexOf(viewsDefault) !== -1 ? viewsDefault
      : (allowed[0] || viewsDefault);
    document.documentElement.dataset.libraryView = view;
    list.hidden = view !== "catalog";
    if (imageIndex) imageIndex.hidden = view !== "images";
    if (mapView) mapView.hidden = view !== "map";
    if (mapHint) mapHint.hidden = view !== "map";
    // Only ever forced hidden here, on the way OUT of Map view — while
    // actually in Map view, library-map.js's own finishRelayout() is what
    // decides whether there's genuinely nothing to show, and keeps deciding
    // that correctly across filter changes; setView() has no opinion on
    // that content, only on whether Map's own elements should be visible
    // at all under a different view.
    if (mapEmpty && view !== "map") mapEmpty.hidden = true;
    var allowedViews = effectiveViews(projectionsById[projection]);
    viewButtons.forEach(function (b) {
      var on = b.dataset.libraryView === view;
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.classList.toggle("is-active", on);
      // A View button incompatible with the current Projection is hidden,
      // not just disabled — matching "don't show useless UI" (see the
      // Shelf/Projection chip-row rules above). Inert on references today
      // (its one Projection allows every View); ready for Phase 6's
      // fixture, whose "table"-only-style Projection would actually
      // exercise this.
      b.hidden = allowedViews.indexOf(b.dataset.libraryView) === -1;
    });
  }

  function setProjection(id) {
    projection = projectionsById[id] ? id : defaultProjectionId;
    if (projectionButtons.length) {
      projectionButtons.forEach(function (b) {
        var on = b.dataset.projection === projection;
        b.setAttribute("aria-pressed", on ? "true" : "false");
        b.classList.toggle("is-active", on);
      });
    }
  }

  function paint() {
    ["type", "subject", "shelf"].forEach(function (facet) {
      chipsFor(facet).forEach(function (c) {
        var v = c.dataset.value;
        var on = v === "" ? sel[facet].length === 0 : sel[facet].indexOf(v) !== -1;
        c.setAttribute("aria-pressed", on ? "true" : "false");
        c.classList.toggle("is-active", on);
      });
    });
    if (clearBtn) clearBtn.hidden = !sel.type.length && !sel.subject.length && !sel.shelf.length;
  }

  function matchesFields(type, subjects, shelves) {
    var typeOk = sel.type.length === 0 || sel.type.indexOf(type) !== -1;
    var subjOk = sel.subject.length === 0 || sel.subject.some(function (s) {
      return subjects.indexOf(s) !== -1;
    });
    // Shelves combine by union/OR, same as multiple values within any one
    // Facet (docs/library-v2.md § 5/§ 6.1) — an entry matches if it sits on
    // ANY currently-active Shelf, not all of them.
    var shelfOk = sel.shelf.length === 0 || sel.shelf.some(function (s) {
      return shelves.indexOf(s) !== -1;
    });
    return typeOk && subjOk && shelfOk;
  }
  function matchesDataset(ds) {
    return matchesFields(ds.type || "", (ds.subjects || "").split(/\s+/).filter(Boolean), (ds.shelves || "").split(/\s+/).filter(Boolean)) &&
      matchesQuery(ds.libraryId);
  }

  // `fromNav` is true only when called right after fromURL() (initial load or
  // popstate) — see the two call sites at the bottom of this file. Only then
  // do we set `open` explicitly (matching whether a filter is active), so a
  // shared filtered link (or Back/Forward into one) doesn't hide its own
  // explanation. This is deliberately unconditional (not "only force true"):
  // browsers restore a <details> element's open/closed state across a normal
  // reload/history navigation on their own (like scroll position or a form
  // field), independent of any server-rendered attribute — so an unfiltered
  // reload could otherwise show it open just because it was last left open.
  // Setting `open` here on every nav-triggered apply() overrides that. An
  // ordinary chip click never touches `open`, so it doesn't fight a visitor
  // who's already opened or closed the panel themselves mid-session.
  function apply(fromNav) {
    var anyFacet = sel.type.length > 0 || sel.subject.length > 0 || sel.shelf.length > 0;
    var searching = queryTokens.length > 0;
    var anyFilter = anyFacet || searching;
    if (allHead) allHead.textContent = anyFilter ? "Matching entries" : "All entries";
    // Only a Type/Subject/Shelf filter opens the Filter panel; an active
    // search is already visible in its own field.
    if (fromNav && "open" in form) form.open = anyFacet;

    var shown = 0;
    var matchedIds = [];
    records.forEach(function (rec) {
      var visible = matchesDataset(rec.dataset);
      rec.hidden = !visible;
      if (visible) { shown++; matchedIds.push(rec.dataset.libraryId); }
    });
    if (searchInput && searchInput.value !== query) searchInput.value = query;
    if (searchClear) searchClear.hidden = !query;
    if (searchStatus) {
      var q = "\u201c" + query.trim() + "\u201d";
      searchStatus.textContent = !searching ? ""
        : shown === 0 ? "No entries match " + q + (anyFacet ? " with the current filters" : "")
        : shown + (shown === 1 ? " entry matches " : " entries match ") + q + (anyFacet ? " with the current filters" : "");
    }
    var emptyEl = ensureCatalogEmpty();
    if (emptyEl) emptyEl.hidden = shown !== 0 || view !== "catalog";

    var shownWithImages = 0;
    imageItems.forEach(function (item) {
      var visible = matchesDataset(item.dataset);
      item.hidden = !visible;
      if (visible) shownWithImages++;
    });
    if (imagesEmpty) {
      imagesEmpty.textContent = shown === 0 ? "No matching entries." : "No matching entries have images.";
      imagesEmpty.hidden = shownWithImages !== 0 || view !== "images";
    }

    if (countEl) {
      if (view === "images") {
        if (shownWithImages === 0) {
          countEl.textContent = shown === 0
            ? "0 matching entries"
            : "0 images among " + shown + (anyFilter ? " matching entries" : " entries");
        } else {
          countEl.textContent = shown + (anyFilter ? " matching entries" : " entries") +
            " · " + shownWithImages + " with images";
        }
      } else {
        // Catalog and Map share the same plain count — Map's node set is the
        // same matching set as Catalog, just diagrammed instead of listed.
        countEl.textContent = shown === records.length
          ? shown + (shown === 1 ? " entry" : " entries")
          : shown + " of " + records.length + (records.length === 1 ? " entry" : " entries");
      }
    }
    paint();
    // library-map.js listens for this to know which entries currently match —
    // it owns its own rendering entirely (see that file), so this is the only
    // coupling between the two: one event, not a shared internal API.
    // `ids` is the matching library-id list while a text search is active
    // (null otherwise) — library-map.js uses it rather than re-matching the
    // query itself; kept on window too for its startup read.
    var detail = { view: view, type: sel.type.slice(), subject: sel.subject.slice(), shelf: sel.shelf.slice(),
      query: query.trim(), ids: searching ? matchedIds : null };
    window.__libraryFilterDetail = detail;
    document.dispatchEvent(new CustomEvent("library:filter-change", { detail: detail }));
  }

  // mode: true/"push" adds a history entry (a deliberate step: a chip, a
  // View, Clear); "replace" rewrites the current one (typing in the search
  // field — one entry per keystroke would make Back useless).
  function toURL(mode) {
    var params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (sel.type.length) params.set("type", sel.type.join(","));
    if (sel.subject.length) params.set("subject", sel.subject.join(","));
    if (sel.shelf.length) params.set("shelf", sel.shelf.join(","));
    if (projection !== defaultProjectionId) params.set("projection", projection);
    // Write ?view= when it differs from this visit's default View (the
    // Collection's own, or its phone-width default_narrow — see above) or
    // when it was chosen deliberately (viewExplicit); an untouched default
    // stays implicit, keeping the URL clean.
    if (view !== viewsDefault || viewExplicit) params.set("view", view);
    // `select` (the Map view's node selection) is owned entirely by
    // library-map.js — never read into `sel` here — but this rewrite must
    // still carry it forward, or toggling a filter chip / view button would
    // silently drop it from the address bar. Preserve whatever's currently
    // in the URL as-is; library-map.js is responsible for removing it (via
    // its own history.replaceState) once a filter change actually leaves
    // the selection invisible.
    var currentSelect = new URLSearchParams(location.search).get("select");
    if (currentSelect) params.set("select", currentSelect);
    var qs = params.toString();
    var url = location.pathname + (qs ? "?" + qs : "");
    if (mode === "replace") history.replaceState(null, "", url);
    else if (mode) history.pushState(null, "", url);
  }
  function fromURL() {
    var params = new URLSearchParams(location.search);
    var valid = { type: {}, subject: {}, shelf: {} };
    chips.forEach(function (c) { if (c.dataset.value) valid[c.dataset.facet][c.dataset.value] = 1; });
    sel.type = (params.get("type") || "").split(",").filter(function (v) { return valid.type[v]; });
    sel.subject = (params.get("subject") || "").split(",").filter(function (v) { return valid.subject[v]; });
    sel.shelf = (params.get("shelf") || "").split(",").filter(function (v) { return valid.shelf[v]; });
    setQuery(searchInput ? params.get("q") || "" : "");
    setProjection(params.get("projection") || defaultProjectionId);
    // setView clamps to the effective View set, so an absent/invalid/
    // disallowed ?view= falls back to the Collection default here.
    setView(params.get("view") || "");
    viewExplicit = params.get("view") === view;
  }

  chips.forEach(function (c) {
    c.addEventListener("click", function () {
      var facet = c.dataset.facet, v = c.dataset.value;
      if (v === "") {
        // "All" is already the active state whenever nothing in this facet
        // is selected — clicking it again must be a true no-op (no URL
        // rewrite, no filter-change event), or the Map view reacts to a
        // filter change that never actually happened.
        if (sel[facet].length === 0) return;
        sel[facet] = [];
      } else {
        var i = sel[facet].indexOf(v);
        if (i === -1) sel[facet].push(v); else sel[facet].splice(i, 1);
      }
      toURL(true);
      apply(false);
    });
  });

  viewButtons.forEach(function (b) {
    b.addEventListener("click", function () {
      if (b.dataset.libraryView === view) return;
      setView(b.dataset.libraryView);
      viewExplicit = true;
      toURL(true);
      apply(false);
    });
  });

  projectionButtons.forEach(function (b) {
    b.addEventListener("click", function () {
      var id = b.dataset.projection;
      if (id === projection) return;
      setProjection(id);
      // Switching Projection can leave the current View incompatible with
      // the new one — resolve to a still-compatible View per
      // docs/library-v2.md § 6.4 (see resolveProjectionView() above)
      // before repainting anything.
      setView(resolveProjectionView(view, projectionsById[projection]));
      toURL(true);
      apply(false);
    });
  });

  if (searchInput) {
    var searchTimer = null;
    searchInput.addEventListener("input", function () {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(function () {
        setQuery(searchInput.value);
        toURL("replace");
        apply(false);
      }, 180);
    });
    searchInput.addEventListener("keydown", function (e) {
      // Enter just commits immediately (no form to submit); Escape clears.
      if (e.key === "Enter") { e.preventDefault(); clearTimeout(searchTimer); setQuery(searchInput.value); toURL("replace"); apply(false); }
      if (e.key === "Escape" && searchInput.value) { e.preventDefault(); e.stopPropagation(); clearSearch(); }
    });
  }
  function clearSearch() {
    if (!searchInput) return;
    setQuery("");
    searchInput.value = "";
    toURL(true);
    apply(false);
    searchInput.focus();
  }
  if (searchClear) searchClear.addEventListener("click", clearSearch);

  if (clearBtn) {
    clearBtn.addEventListener("click", function () {
      sel = { type: [], subject: [], shelf: [] };
      toURL(true);
      apply(false);
    });
  }

  window.addEventListener("popstate", function () { fromURL(); apply(true); });

  fromURL();
  apply(true);
})();
