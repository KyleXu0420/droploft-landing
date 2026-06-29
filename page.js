/* ================================================================
   Droploft · Release · page.js
   ----------------------------------------------------------------
   Shared parametric-grid backdrop.  Loaded by every subpage AFTER
   the page sets `window.__wovenSelectors = { cards, ghosts, titles }`.

   Origin: design-as-concept/index.html "GRID CANVAS" + "Weft Weave"
   sections (~lines 2371-2799).  Algorithm preserved verbatim;
   selectors injected per-page.

   What the page must provide:
     1.  `<canvas id="gridCanvas">` and `<canvas id="bgCanvas">`
         positioned via the page's local CSS (see RELEASE-CANON §7).
     2.  `window.__wovenSelectors` object before this script loads.

   What this script provides:
     · `window.__wovenAnchors` — bounding-rect tracker
     · gridCanvas IIFE — card-derived gridlines + corner ticks
     · bgCanvas IIFE — weft threads + warp dots
   ================================================================ */
(function(){
  'use strict';

  var SEL = window.__wovenSelectors || {};

  /* CSS-var defaults — read living tokens from :root so subpages auto-
     follow homepage iteration without per-page __wovenSelectors. CANON
     §0.6 Style Propagation Protocol. SEL.X (page-local) still wins if
     declared, for explicit per-page overrides. */
  function cssNum(name, fallback) {
    var v = parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name));
    return isNaN(v) ? fallback : v;
  }
  var TK = {
    hMinGap:  cssNum('--grid-h-min-gap',  290),
    vMinGap:  cssNum('--grid-v-min-gap',  150),
    hWeftCap: cssNum('--grid-h-weft-cap', 0),
    vWeftCap: cssNum('--grid-v-weft-cap', 0),
    density:  cssNum('--grid-density',    0.35)
  };

  var CARD_SELECTORS         = SEL.cards        || [];
  var GHOST_SELECTORS        = SEL.ghosts       || [];
  var WARP_EXCLUDE_SELECTORS = SEL.warpExclude  || [];
  /* Optional: reserved-zone selectors. Grid lines do NOT cross these
     bboxes — invisible "artboard" where hero copy lives undisturbed.
     Per round-2 design review: hero h1/sub/pill/cycle should sit in
     a reserved rectangle so the grid lines visually frame them rather
     than slicing through them. No outline drawn; effect is solely
     "grid does not enter this region". */
  var RESERVED_SELECTORS = SEL.reserved || [];
  /* Optional: extra title selectors that wefts target as focal zones.
     Defaults to all card-bearing headlines if not provided. */
  var TITLE_SELECTOR  = SEL.titles ||
    '.hero-h1, .feat-h2, .block-title, .extras-title, .pricing-title, ' +
    '.install-title, .quotes-title, .faq-title, .form-title';

  /* ─── ANCHORS ──────────────────────────────────────────── */
  function extractRects(selector, minW, minH) {
    var out = [];
    var els = document.querySelectorAll(selector);
    for (var j = 0; j < els.length; j++) {
      var r = els[j].getBoundingClientRect();
      if (r.width < minW || r.height < minH) continue;
      var topic = els[j].getAttribute('data-topic');
      out.push({
        x:      Math.round(r.left),
        y:      Math.round(r.top + window.scrollY),
        w:      Math.round(r.width),
        h:      Math.round(r.height),
        right:  Math.round(r.left + r.width),
        bottom: Math.round(r.top + window.scrollY + r.height),
        topic:  topic ? +topic : null    /* 1..8 viz palette index, see RELEASE-CANON §7 */
      });
    }
    return out;
  }

  /* vLines come from the `.g` 12-col grid system. By default we read only
     the LEFT edge of each `.span-N` child (where text begins), plus the
     `.g`'s outer left + right edges. This keeps lines OUT of gutters so
     text bboxes align cleanly.

     ── Round-3 v6 systemic fix ───────────────────────────────────────
     Two opt-in extensions answer the recurring "this element doesn't
     align to a grid line" problem:

     · SEL.includeSpanRight: true
       Also reads the RIGHT edge of each .span-N child. Use when a section
       has elements whose right edges need to be visual anchors (e.g., a
       full-width pill that should end on a vLine, or a side card whose
       right border should be the section's right rail).

     · SEL.canonicalCols: true
       Pre-seeds the canonical 12-col positions (col 1 start, col 1 end,
       col 2 start, ..., col 12 end) of each .g. Even with no span-N
       children present, the 12-col grid is fully traceable. New UI
       elements added later will land on these canonical lines IF they
       use the canon col-N span-N system, with no manual realignment.

     Both flags default off so existing release variants are unchanged. */
  function structuralVLines() {
    var set = {};
    var includeRight = !!SEL.includeSpanRight;
    var canonical    = !!SEL.canonicalCols;
    var SNAP_TOL     = SEL.colSnapTolerance !== undefined
                       ? SEL.colSnapTolerance : 4;
    /* Per-grid canonical position list, used to snap raw span edges
       so an element that's a few px off-canonical visually aligns to
       the same vLine as everything else. This is the systemic answer
       to "this new pill doesn't line up with the grid": when canonical
       is on, anything within ±SNAP_TOL of a canonical col position
       becomes that position. No more pixel-perfect manual tweaking. */
    var grids = document.querySelectorAll('.g');
    for (var i = 0; i < grids.length; i++) {
      var g = grids[i];
      var r = g.getBoundingClientRect();
      var cs = getComputedStyle(g);
      var padL = parseFloat(cs.paddingLeft)  || 0;
      var padR = parseFloat(cs.paddingRight) || 0;
      var contentLeft  = r.left  + padL;
      var contentRight = r.right - padR;
      set[Math.round(contentLeft)]  = 1;          /* leftmost content edge */
      set[Math.round(contentRight)] = 1;          /* rightmost content edge */

      /* Canonical 12-col positions — derived from the .g's actual
         column-gap, so a section that overrides column-gap gets its
         own canonical positions, not a global grid. */
      var canonList = null;
      if (canonical) {
        var gap = parseFloat(cs.columnGap) || parseFloat(cs.gap) || 0;
        var colW = (contentRight - contentLeft - 11 * gap) / 12;
        canonList = [];
        for (var col = 0; col < 12; col++) {
          var colStart = contentLeft + col * (colW + gap);
          var colEnd   = colStart + colW;
          set[Math.round(colStart)] = 1;          /* every col START  */
          set[Math.round(colEnd)]   = 1;          /* every col END    */
          canonList.push(colStart, colEnd);
        }
      }

      function snap(x) {
        if (!canonList) return x;
        for (var k = 0; k < canonList.length; k++) {
          if (Math.abs(x - canonList[k]) <= SNAP_TOL) return canonList[k];
        }
        return x;
      }

      var children = g.children;
      for (var j = 0; j < children.length; j++) {
        var c = children[j];
        if (!c.className || typeof c.className !== 'string') continue;
        if (!/(^|\s)span-\d/.test(c.className)) continue;
        var cr = c.getBoundingClientRect();
        set[Math.round(snap(cr.left))] = 1;       /* span LEFT (snapped) */
        if (includeRight) set[Math.round(snap(cr.right))] = 1;
      }
    }
    return Object.keys(set).map(Number).sort(function(a,b){return a-b;});
  }

  window.__wovenAnchors = {
    cards: [], ghosts: [], reserved: [], warpExclude: [], hLines: [], vLines: [],
    update: function(){
      var cards = [], ghosts = [], reserved = [], warpExclude = [];
      for (var i = 0; i < CARD_SELECTORS.length; i++) {
        var list = extractRects(CARD_SELECTORS[i], 80, 40);
        for (var j = 0; j < list.length; j++) cards.push(list[j]);
      }
      for (var i = 0; i < GHOST_SELECTORS.length; i++) {
        var list = extractRects(GHOST_SELECTORS[i], 60, 18);
        for (var j = 0; j < list.length; j++) ghosts.push(list[j]);
      }
      /* Reserved zones — page-coord bboxes where grid lines must NOT
         cross. Padded by 12px so text/pill have a small breathing margin
         to the nearest line. No min size constraint — even small reserved
         elements (icons, captions) get their own punch-out. */
      for (var i = 0; i < RESERVED_SELECTORS.length; i++) {
        var list = extractRects(RESERVED_SELECTORS[i], 24, 12);
        for (var j = 0; j < list.length; j++) {
          var r = list[j];
          reserved.push({
            x:      r.x - 12,
            y:      r.y - 12,
            right:  r.right + 12,
            bottom: r.bottom + 12
          });
        }
      }
      /* Warp-particle exclusion zones — selectors listed here have their
         bbox treated as a no-dot region. Particles still flow through the
         vLines/hLines that pass through, but the colored head DOT is not
         drawn while the particle's coords sit inside the bbox. Use to
         keep focal CTAs / hero areas free of the 8-color particle clutter
         without reducing the global density (other regions stay lively). */
      for (var i = 0; i < WARP_EXCLUDE_SELECTORS.length; i++) {
        var list = extractRects(WARP_EXCLUDE_SELECTORS[i], 24, 12);
        for (var j = 0; j < list.length; j++) warpExclude.push(list[j]);
      }
      var hSet = {};
      for (var k = 0; k < cards.length; k++) {
        var c = cards[k];
        hSet[c.y] = 1; hSet[c.bottom] = 1;
      }
      for (var k = 0; k < ghosts.length; k++) hSet[ghosts[k].y] = 1;
      this.cards       = cards;
      this.ghosts      = ghosts;
      this.reserved    = reserved;
      this.warpExclude = warpExclude;
      this.hLines = Object.keys(hSet).map(Number).sort(function(a,b){return a-b;});
      this.vLines = structuralVLines();
      /* R9+ Opt-in (SEL.cardsAsVLines): cards contribute their x/right edges
         to vLines too. Default = false (vLines stay derived purely from the
         .g > .span-N grid system, which is the structural layout). Set true on
         pages where cards are arranged HORIZONTALLY outside the .g grid (e.g.
         a row of platform tiles, a side-by-side compare, a row of install
         steps) so each card's vertical edge becomes a visual gridline anchor.
         User 2026-05-04 directive "canvas 围绕着 UI 卡片生成". */
      if (SEL.cardsAsVLines) {
        var vSet = {};
        for (var vk = 0; vk < this.vLines.length; vk++) vSet[this.vLines[vk]] = 1;
        for (var ck = 0; ck < cards.length; ck++) {
          vSet[cards[ck].x] = 1;
          vSet[cards[ck].right] = 1;
        }
        this.vLines = Object.keys(vSet).map(Number).sort(function(a,b){return a-b;});
      }
      /* Round-3 v3: pre-thinned line lists shared by gridCanvas (static)
         AND L5 wave (cursor reactive). Without this, the static layer
         filtered with MIN_GAP but L5 didn't, so hover would "bloom" all
         hidden lines into view — the static and dynamic layers showed
         different line counts. Now both render the SAME set of lines,
         just with different opacity/treatment. */
      /* Round-3 v6: MIN_GAP is now per-page tunable via SEL.minGap.
         Default 140 (legacy behavior). Pages with denser canonical
         grids — e.g., a 12-col container at 1232px gives ~100px col
         widths — can lower this to ~80 so canonical col edges survive
         thinning and become the visible authoritative grid.

         R7 fix — `thin()` now always preserves the leftmost AND
         rightmost values in the input array. Previous greedy-from-
         left algorithm would drop the outermost vLine (e.g. col-12
         end at x=1220) whenever a closer neighbor like a card edge
         at x=1137 came first within MIN_GAP. Result: horizontal
         lines had no rightmost vLine to "touch" — they just
         dissolved into the edge fade. With edge-preservation, the
         outermost lines are guaranteed to be visible.

         R8 (2026-05-02): split MIN_GAP into hMinGap / vMinGap so
         density on the two axes can be tuned independently. Pages
         can still pass a single `minGap` (legacy / shared default);
         hMinGap and vMinGap fall back to it when undefined. */
      /* R8+ Living tokens: TK.hMinGap/vMinGap come from CSS vars
         (--grid-h-min-gap / --grid-v-min-gap). SEL.minGap / hMinGap /
         vMinGap (page-local) override per-page if needed. */
      var SHARED_MIN_GAP = SEL.minGap !== undefined ? SEL.minGap : TK.hMinGap;
      var H_MIN_GAP = SEL.hMinGap !== undefined ? SEL.hMinGap : TK.hMinGap;
      var V_MIN_GAP = SEL.vMinGap !== undefined ? SEL.vMinGap : TK.vMinGap;
      function thinWith(arr, gap) {
        if (!arr.length) return [];
        if (arr.length === 1) return arr.slice();
        var first = arr[0], last = arr[arr.length - 1];
        var out = [first];
        var prev = first;
        for (var i = 1; i < arr.length - 1; i++) {
          if (arr[i] - prev < gap) continue;
          /* don't pick a middle line that would crowd the protected last */
          if (last - arr[i] < gap) continue;
          prev = arr[i];
          out.push(arr[i]);
        }
        if (last !== first) out.push(last);
        return out;
      }
      this.hLinesThin = thinWith(this.hLines, H_MIN_GAP);
      this.vLinesThin = thinWith(this.vLines, V_MIN_GAP);
    }
  };

  /* ─── GRID CANVAS ──────────────────────────────────────── */
  (function(){
    var gc = document.getElementById('gridCanvas');
    if (!gc) return;
    var gctx = gc.getContext('2d');
    var gW, gH, resizeTimer;
    /* Round-3 v2: 0.04 was too faint, 0.08 was too loud (vLines started
       to compete with content). 0.05 is a calmer baseline — still
       perceptible, leaves headroom for Layer 5 wave / title-arrival
       weft to read brighter on top. */
    var ALPHA = 0.05, TICK_ALPHA = 0.18;

    /* Stroke a single grid line, skipping any reserved-zone bands the
       line crosses. The line is rendered as 1+ segments around the gaps.
       isVertical=true → fixedCoord is x (line is vertical, varies y).
       Reserved rects are page-coord bboxes; line coords are also page-coord. */
    function strokeGridLineWithGaps(isVertical, fixedCoord, start, end, reserved) {
      var gaps = [];
      for (var r = 0; r < reserved.length; r++) {
        var rc = reserved[r];
        if (isVertical) {
          if (fixedCoord >= rc.x && fixedCoord <= rc.right)
            gaps.push({ a: rc.y, b: rc.bottom });
        } else {
          if (fixedCoord >= rc.y && fixedCoord <= rc.bottom)
            gaps.push({ a: rc.x, b: rc.right });
        }
      }
      gaps.sort(function(u, v){ return u.a - v.a; });
      var cursor = start;
      for (var g = 0; g < gaps.length; g++) {
        var gap = gaps[g];
        if (gap.a > cursor) {
          gctx.beginPath();
          if (isVertical) { gctx.moveTo(fixedCoord, cursor); gctx.lineTo(fixedCoord, gap.a); }
          else            { gctx.moveTo(cursor, fixedCoord); gctx.lineTo(gap.a, fixedCoord); }
          gctx.stroke();
        }
        cursor = Math.max(cursor, gap.b);
      }
      if (cursor < end) {
        gctx.beginPath();
        if (isVertical) { gctx.moveTo(fixedCoord, cursor); gctx.lineTo(fixedCoord, end); }
        else            { gctx.moveTo(cursor, fixedCoord); gctx.lineTo(end, fixedCoord); }
        gctx.stroke();
      }
    }

    function draw(){
      gctx.clearRect(0, 0, gW, gH);
      var a = window.__wovenAnchors;
      if (!a || !a.hLines.length) return;
      gctx.strokeStyle = 'rgba(26,26,22,' + ALPHA + ')';
      gctx.lineWidth = 1; gctx.lineCap = 'butt';
      var reserved = a.reserved || [];
      /* Use the pre-thinned lists computed in __wovenAnchors.update().
         These are the SAME lists that L5 cursor wave reads — so static
         and dynamic layers always show the same count of lines. */
      var hLines = a.hLinesThin || a.hLines;
      var vLines = a.vLinesThin || a.vLines;
      for (var i = 0; i < hLines.length; i++) {
        var y = hLines[i];
        if (reserved.length) strokeGridLineWithGaps(false, y, 0, gW, reserved);
        else { gctx.beginPath(); gctx.moveTo(0, y); gctx.lineTo(gW, y); gctx.stroke(); }
      }
      for (var i = 0; i < vLines.length; i++) {
        var x = vLines[i];
        if (reserved.length) strokeGridLineWithGaps(true, x, 0, gH, reserved);
        else { gctx.beginPath(); gctx.moveTo(x, 0); gctx.lineTo(x, gH); gctx.stroke(); }
      }
      /* Corner ticks removed 2026-04-30 — they accumulated into visible
         "particle strings" along high-traffic vLines (e.g., x=52 had
         8+ ticks stacked from pillar 1/5 + who 1 + hero-data-rows).
         Lines alone now carry the structural cue. */
      /* edge fades. R7: per-page configurable via SEL.edgeFade ({left,
         right, top} in px). Default ~102px on each side at 1280 viewport
         keeps the legacy soft-bleed look. Pages that want lines to
         clearly extend to the canonical content edge (e.g. D5: hLine
         resuming after a wide reserved card needs to reach the rightmost
         vLine before fading) can shrink one side independently. */
      var defaultSide = Math.min(144, gW * 0.08);
      var ef = SEL.edgeFade || {};
      var swL = ef.left  !== undefined ? ef.left  : defaultSide;
      var swR = ef.right !== undefined ? ef.right : defaultSide;
      var swT = ef.top   !== undefined ? ef.top   : 68;
      gctx.globalCompositeOperation = 'destination-out';
      if (swL > 0) {
        var lg = gctx.createLinearGradient(0, 0, swL, 0);
        lg.addColorStop(0, 'rgba(0,0,0,1)'); lg.addColorStop(1, 'rgba(0,0,0,0)');
        gctx.fillStyle = lg; gctx.fillRect(0, 0, swL, gH);
      }
      if (swR > 0) {
        var rg = gctx.createLinearGradient(gW - swR, 0, gW, 0);
        rg.addColorStop(0, 'rgba(0,0,0,0)'); rg.addColorStop(1, 'rgba(0,0,0,1)');
        gctx.fillStyle = rg; gctx.fillRect(gW - swR, 0, swR, gH);
      }
      if (swT > 0) {
        var tpg = gctx.createLinearGradient(0, 0, 0, swT);
        tpg.addColorStop(0, 'rgba(0,0,0,1)'); tpg.addColorStop(1, 'rgba(0,0,0,0)');
        gctx.fillStyle = tpg; gctx.fillRect(0, 0, gW, swT);
      }
      gctx.globalCompositeOperation = 'source-over';
    }
    function resize(){
      var dpr = devicePixelRatio || 1;
      gc.style.height = '1px';
      gW = document.documentElement.clientWidth;
      gH = document.documentElement.scrollHeight;
      gc.style.height = gH + 'px';
      gc.width = Math.round(gW * dpr); gc.height = Math.round(gH * dpr);
      gctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (window.__wovenAnchors) window.__wovenAnchors.update();
      draw();
    }
    function debounced(){ clearTimeout(resizeTimer); resizeTimer = setTimeout(resize, 100); }
    window.addEventListener('resize', debounced);
    if (document.readyState === 'complete') resize();
    else window.addEventListener('load', resize);
    setTimeout(resize, 600);
    setTimeout(resize, 1500);
  })();

  /* ─── BG CANVAS — weft threads + warp dots ─────────────── */
  (function(){
    var cv = document.getElementById('bgCanvas'); if (!cv) return;
    var ctx = cv.getContext('2d'), W, H, dpr, wefts = [], warpPts = [], firstBuild = true;

    /* Global breath rhythm — every frame, all particles subscribe to a
       single sin-curve clock so motion reads as choreographed, not
       random.  Speed multiplier ranges [BREATH_SPEED_MIN, 1] and
       opacity multiplier ranges [BREATH_OPACITY_MIN, 1] in phase, so
       the page exhales (slows + dims) and inhales (speeds + brightens)
       together.  Period configurable via SEL.breathPeriod (default 6s). */
    var BREATH_PERIOD       = SEL.breathPeriod || 6.0;
    var BREATH_SPEED_MIN    = 0.70;
    var BREATH_OPACITY_MIN  = 0.60;
    var clockT = 0;
    var speedMul = 1, opacityMul = 1; /* recomputed each frame */

    var cs = getComputedStyle(document.documentElement);
    function tok(n){ return cs.getPropertyValue(n).trim(); }
    function hexRgba(h, a){
      if (!h || h.length < 7) return 'rgba(31,60,29,' + a + ')';
      var r = parseInt(h.slice(1,3), 16),
          g = parseInt(h.slice(3,5), 16),
          b = parseInt(h.slice(5,7), 16);
      return 'rgba(' + r + ',' + g + ',' + b + ',' + a + ')';
    }
    /* Per-page palette override:
         window.__wovenSelectors.roles = [
           ['--viz-2', '--viz-3'],   // role 0 — slow / muted
           ['--viz-1', '--viz-6']    // role 1 — fast / saturated
         ]
       Each role accepts 2-N CSS-variable names; weft threads cycle
       through them so a page can carry 2 / 4 / 6 hues. */
    var ROLE_VARS = (SEL.roles && SEL.roles.length === 2)
      ? SEL.roles
      : [['--viz-3', '--viz-6'], ['--viz-1', '--viz-5']];
    var ROLES = [
      { colors: ROLE_VARS[0].map(tok), sMin:40, sMax:70, ao:0.15, au:0.03 },
      { colors: ROLE_VARS[1].map(tok), sMin:60, sMax:90, ao:0.17, au:0.03 }
    ];
    function roleFor(i){ return i % 2 === 0 ? ROLES[0] : ROLES[1]; }

    /* 8-color saturated palette for warp particles · RELEASE-CANON §7.
       Resolved from CSS variables at init; each particle picks one hue
       at birth, plus focal-mode overrides it to a card's topic when the
       particle's coordinates fall inside a [data-topic] card rect. */
    var TOPIC_COLORS = [];
    for (var t = 1; t <= 8; t++) TOPIC_COLORS.push(tok('--viz-' + t));
    function pickTopicColor() {
      return TOPIC_COLORS[Math.floor(Math.random() * TOPIC_COLORS.length)];
    }

    function build(){
      wefts = [];
      var a = window.__wovenAnchors; if (!a || !a.hLines.length) return;
      var dW = document.documentElement.clientWidth;
      var dH = document.documentElement.scrollHeight;
      var hl = a.hLines, vl = a.vLines, gh = a.ghosts || [];
      var TIT = document.querySelectorAll(TITLE_SELECTOR);
      var titles = [];
      for (var k = 0; k < TIT.length; k++) {
        var R = TIT[k].getBoundingClientRect();
        if (R.width >= 60 && R.height >= 18)
          titles.push({ y: Math.round(R.top + scrollY),
                        x: Math.round(R.left),
                        right: Math.round(R.left + R.width) });
      }
      titles.sort(function(A,B){ return A.y - B.y; });
      function snapY(y){
        var bd = Infinity, bY = y;
        for (var j = 0; j < hl.length; j++) {
          var d = Math.abs(hl[j] - y);
          if (d < bd) { bd = d; bY = hl[j]; }
        }
        return bY;
      }
      function zonesAt(y){
        var z = [];
        for (var j = 0; j < titles.length; j++)
          if (Math.abs(titles[j].y - y) < 32) z.push({ x: titles[j].x, right: titles[j].right });
        for (var j = 0; j < gh.length; j++)
          if (Math.abs(gh[j].y - y) < 24) z.push({ x: gh[j].x, right: gh[j].right });
        return z;
      }
      /* Weft threads placed at hLine (section-boundary) positions rather
         than title positions — threads frame sections from their edges
         instead of crossing through content.  Reduces visible threads
         in the center of the page.  Cap: 3 horizontal wefts. */
      /* R8+ Living tokens: TK.hWeftCap from --grid-h-weft-cap (default 0).
         SEL.hWeftCap (page-local) wins. */
      var hCapTarget = SEL.hWeftCap !== undefined ? SEL.hWeftCap : TK.hWeftCap;
      var hCap = Math.min(hCapTarget, hl.length);
      for (var i = 0; i < hCap; i++) {
        var y = hl[Math.floor((i + 0.5) * hl.length / hCap)];
        var r = roleFor(i);
        wefts.push({
          axis:'h', track:y,
          head: firstBuild ? Math.random() * dW * 0.7 : -40 - Math.random() * dW * 0.5,
          speed: r.sMin + Math.random() * (r.sMax - r.sMin),
          color: r.colors[i % 2], phase: i % 2, ao: r.ao, au: r.au,
          pause: firstBuild ? Math.random() * 0.25 : Math.random() * 4,
          zones: zonesAt(y)
        });
      }
      /* R8+ Living tokens: TK.vWeftCap from --grid-v-weft-cap (default 0). */
      var vCapMax = SEL.vWeftCap !== undefined ? SEL.vWeftCap : TK.vWeftCap;
      var vCap = vl.length ? Math.min(vCapMax, vl.length + 1) : 0;
      for (var i = 0; i < vCap; i++) {
        var vIdx = Math.floor((i + 0.5) * vl.length / vCap) % vl.length;
        var r = ROLES[i % 2];
        var wS = 0, wE = dH;
        if (i > 0 && hl.length >= 4) {
          var h0 = 1 + Math.floor(Math.random() * Math.max(1, hl.length - 3));
          var hSpan = 2 + Math.floor(Math.random() * 3);
          wS = Math.max(0, hl[h0] - 40);
          wE = hl[Math.min(hl.length - 1, h0 + hSpan)] + 40;
        }
        wefts.push({
          axis:'v', track: vl[vIdx], wStart: wS, wEnd: wE,
          head: firstBuild ? wS + Math.random() * (wE - wS) : wS - 40 - Math.random() * (wE - wS) * 0.3,
          speed: (r.sMin + Math.random() * (r.sMax - r.sMin)) * 0.7,
          color: r.colors[0], phase: i % 2, ao: r.ao * 0.7, au: r.au,
          pause: firstBuild ? Math.random() * 0.5 : 1 + Math.random() * 3, zones: []
        });
      }
      firstBuild = false;
    }
    /* R8+ (2026-05-04 user directive "去掉目前的 focal point 阵列，重新生成"):
       buildWarpPts retired. The scattered colored dots at grid intersections
       were the "focal point 阵列" causing visual noise. Page is now calm by
       default (static grid only); motion comes from the wave response layer
       (cursor proximity + drop ripple) — see __wovenWaveDraw below.
       Hero motion lives in index.html's hero canvas (A7 + topic burst). */
    function buildWarpPts(){ warpPts = []; }
    function resize(){
      dpr = window.devicePixelRatio || 1;
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (window.__wovenAnchors && !window.__wovenAnchors.hLines.length) window.__wovenAnchors.update();
      build(); buildWarpPts();
    }
    window.addEventListener('resize', resize);

    var last = performance.now();
    function draw(now){
      var dt = Math.min(0.05, (now - last) / 1e3); last = now;
      ctx.clearRect(0, 0, W, H);
      /* Advance global clock and recompute breath phase once per frame
         so every particle below shares the same multipliers. */
      clockT += dt;
      var breath = 0.5 + 0.5 * Math.sin(2 * Math.PI * clockT / BREATH_PERIOD);
      speedMul   = BREATH_SPEED_MIN   + (1 - BREATH_SPEED_MIN)   * breath;
      opacityMul = BREATH_OPACITY_MIN + (1 - BREATH_OPACITY_MIN) * breath;
      var a = window.__wovenAnchors;
      if (!a || !a.hLines.length) { requestAnimationFrame(draw); return; }
      var sy = window.scrollY,
          dW = document.documentElement.clientWidth,
          dH = document.documentElement.scrollHeight;
      /* R8+ (2026-05-04 user directive "重新生成首页 canvas focal point"):
         Weft drawing loop retired. The head-dot at every weft.head was
         the persistent "focal point" the user wanted gone. Ambient wefts
         already capped at 0; remaining offenders were oneShot underline
         wefts (title-arrival accelerator) — also disabled below.
         bgCanvas now renders ONLY the wave response layer (cursor proximity
         + drop ripple via __wovenWaveDraw). Hero motion lives entirely in
         index.html's hero canvas. */
      /* warp particles + weft loops both retired (see buildWarpPts). */
      /* Layer 5 · §7c wave response — drawn ON TOP of weft+warp each
         frame. Cursor proximity highlights nearby grid lines (existing
         hLines/vLines from __wovenAnchors). Drop ripple propagates
         outward, illuminating grid line sections at the pulse front.
         Wave is a PROPERTY of the existing grid — no new lines drawn. */
      if (typeof window.__wovenWaveDraw === 'function') {
        window.__wovenWaveDraw(ctx, dt, sy, dW, dH);
      }
      requestAnimationFrame(draw);
    }
    function init(){ resize(); requestAnimationFrame(draw); }
    if (document.readyState === 'complete') init();
    else window.addEventListener('load', init);
    setTimeout(function(){ if (window.__wovenAnchors) window.__wovenAnchors.update(); build(); buildWarpPts(); }, 700);
    setTimeout(function(){ if (window.__wovenAnchors) window.__wovenAnchors.update(); build(); buildWarpPts(); }, 1500);

    /* R8+: __wovenSpawnWeft retired (2026-05-04). Weft drawing loop
       removed from draw() — wefts no longer render. Public API kept as
       noop for backwards compat in case anything still calls it. */
    window.__wovenSpawnWeft = function(){ return null; };
  })();

  /* ── 4b. Toast helper (RELEASE-CANON §pill — promoted from spec) ──
     window.__wovenShowToast(text, ms?) — fires a forest-green chip
     anchored top-center, auto-dismisses after `ms` (default 1600ms).
     CSS lives in components.css `.pill-toast`. Used by Copy/Open/
     Drop-another aside actions in the dropzone pill, and any future
     pages that need fire-and-forget feedback for non-inline events. */
  window.__wovenShowToast = function(text, ms) {
    var el = document.getElementById('pillToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'pillToast';
      el.className = 'pill-toast';
      document.body.appendChild(el);
    }
    el.textContent = text || '';
    requestAnimationFrame(function(){ el.classList.add('is-visible'); });
    clearTimeout(el._wovenToastTimer);
    el._wovenToastTimer = setTimeout(function(){
      el.classList.remove('is-visible');
    }, ms || 1600);
  };

  /* ── 4. Wave response · Layer 5 (RELEASE-CANON §7c) ────────
     Cursor proximity + drop ripple, both expressed as enhanced
     opacity along EXISTING grid lines (hLines / vLines from
     __wovenAnchors).  Wave is a property of the grid, not a
     separate visual layer.  This implements the §7c hook that
     was deferred in earlier release rounds.

     Public API:
       · window.__wovenWaveRipple(pageX, pageY)
           — call from page-level handlers (e.g. dropzone drop event)
             to launch a single forest-green pulse from (pageX, pageY).
       · window.__wovenWaveDraw(ctx, dt, scrollY, docW, docH)
           — invoked by the bgCanvas RAF every frame; do not call
             directly. */
  (function(){
    var REACT_R       = 220;            // cursor reactivity radius (page-coord px)
    var FIELD_RGB     = '31,60,29';     // forest green — only brand accent
    var cursorX = -9999, cursorY = -9999;
    var ripples = [];

    /* R9.6 (2026-05-04): three-tier wave system.
       - Tier 1 (click)  → __wovenWaveRipple : light, fast, subtle.
       - Tier 2 (rapid)  → no separate API — same-area clicks within
         RAPID_MS / RAPID_PX feed the existing Tier-1 ripple instead of
         pushing a new one. Each feed: t reset to 30%, peak boost +0.10
         (cap +0.30), color 50/50 blend. Avoids visual chaos without
         "swallowing" clicks (every click is heard, just not duplicated).
       - Tier 3 (drop)   → __wovenDropWave : ceremonial. Three staggered
         concentric rings + full-doc settle tint. Reserved for the
         pill-completion path (drag-drop / set('done')).

       Per-ripple object schema:
         { x, y, t, dur, reach, peakOp, bandW, rgb, tier, peakBoost } */
    var RAPID_MS = 500;
    var RAPID_PX = 200;
    var lastClick = { x: -9999, y: -9999, t: 0, ripple: null };

    /* Settle phase state — set by __wovenDropWave, drained by draw loop */
    var settle = { active: false, t: 0, dur: 0.8, rgb: FIELD_RGB, peakOp: 0.06 };

    function blendRgb(a, b, f) {
      var pa = a.split(',').map(Number);
      var pb = b.split(',').map(Number);
      return [
        Math.round(pa[0] * (1 - f) + pb[0] * f),
        Math.round(pa[1] * (1 - f) + pb[1] * f),
        Math.round(pa[2] * (1 - f) + pb[2] * f)
      ].join(',');
    }

    function makeRipple(pageX, pageY, rgb, tier) {
      if (tier === 'drop') {
        return {
          x: pageX, y: pageY, t: 0,
          dur:    cssNum('--ripple-drop-dur',   1.6),
          reach:  cssNum('--ripple-drop-reach', 720),
          peakOp: cssNum('--ripple-drop-op',    0.65),
          bandW:  cssNum('--ripple-drop-band',  80),
          rgb: rgb || FIELD_RGB,
          tier: 'drop',
          peakBoost: 0
        };
      }
      if (tier === 'error') {
        /* R22 (2026-05-13) — Tier 4: cracked vessel.
           Short reach + dur, dashed chord render in draw loop, no settle. */
        return {
          x: pageX, y: pageY, t: 0,
          dur:    cssNum('--ripple-error-dur',   0.75),
          reach:  cssNum('--ripple-error-reach', 380),
          peakOp: cssNum('--ripple-error-op',    0.55),
          bandW:  cssNum('--ripple-error-band',  60),
          rgb: rgb || '185,28,28',
          tier: 'error',
          peakBoost: 0
        };
      }
      // default: click (Tier 1)
      return {
        x: pageX, y: pageY, t: 0,
        dur:    cssNum('--ripple-click-dur',   0.9),
        reach:  cssNum('--ripple-click-reach', 480),
        peakOp: cssNum('--ripple-click-op',    0.30),
        bandW:  cssNum('--ripple-click-band',  60),
        rgb: rgb || FIELD_RGB,
        tier: 'click',
        peakBoost: 0
      };
    }

    window.addEventListener('mousemove', function(e){
      cursorX = e.clientX + window.scrollX;
      cursorY = e.clientY + window.scrollY;
    }, { passive: true });
    window.addEventListener('mouseleave', function(){ cursorX = -9999; cursorY = -9999; });

    /* Tier 1 (click) + Tier 2 (rapid click feed).
       Optional 3rd arg: rgb string like "31,60,29" — defaults to brand
       forest green. Rapid-same-area calls feed the existing ripple
       instead of pushing new ones (see RAPID_MS / RAPID_PX). */
    window.__wovenWaveRipple = function(pageX, pageY, rgb){
      var now = performance.now();
      var dx = pageX - lastClick.x;
      var dy = pageY - lastClick.y;
      var distSq = dx * dx + dy * dy;
      var elapsed = now - lastClick.t;

      /* Tier 2 — rapid-click feed: same-area clicks within RAPID_MS bump
         the existing ripple instead of spawning. peakBoost caps at +0.30. */
      var existing = lastClick.ripple;
      if (existing && ripples.indexOf(existing) >= 0
          && elapsed < RAPID_MS && distSq < RAPID_PX * RAPID_PX
          && existing.tier === 'click') {
        existing.t = Math.min(existing.t, 0.3 * existing.dur);
        existing.peakBoost = Math.min((existing.peakBoost || 0) + 0.10, 0.30);
        if (rgb && rgb !== existing.rgb) {
          existing.rgb = blendRgb(existing.rgb, rgb, 0.5);
        }
        lastClick.t = now;
        return;
      }

      /* Tier 1 — fresh click ripple. */
      var rip = makeRipple(pageX, pageY, rgb, 'click');
      ripples.push(rip);
      if (ripples.length > 6) ripples.shift();
      lastClick.x = pageX;
      lastClick.y = pageY;
      lastClick.t = now;
      lastClick.ripple = rip;
    };

    /* Tier 3 — drop success ceremony. Three staggered concentric rings
       + full-doc settle tint. Reserved for pill-completion path. */
    window.__wovenDropWave = function(pageX, pageY, rgb){
      var color = rgb || FIELD_RGB;
      var rings = Math.max(1, Math.round(cssNum('--ripple-drop-rings', 3)));
      var stagger = cssNum('--ripple-drop-stagger', 250);
      for (var i = 0; i < rings; i++) {
        (function(idx){
          setTimeout(function(){
            ripples.push(makeRipple(pageX, pageY, color, 'drop'));
            if (ripples.length > 6) ripples.shift();
          }, idx * stagger);
        })(i);
      }
      /* Schedule settle phase to begin at the midpoint of the LAST ring's
         expansion — that's the moment all three rings have visually
         "landed" and the page is ready for the tint to wash through. */
      var dropDur = cssNum('--ripple-drop-dur', 1.6);
      var settleDelay = (rings - 1) * stagger + dropDur * 1000 * 0.5;
      setTimeout(function(){
        settle.active = true;
        settle.t = 0;
        settle.dur = cssNum('--ripple-settle-dur', 0.8);
        settle.peakOp = cssNum('--ripple-settle-op', 0.06);
        settle.rgb = color;
      }, settleDelay);
      /* Disable any pending Tier-2 feeding — drop is its own moment. */
      lastClick.ripple = null;
    };

    /* R22 (2026-05-13) · Tier 4 — error pulse. Fires when the pill rejects
       a drop (unsupported file). Single ripple in --danger red with a
       dashed chord pattern in the draw loop, half the reach of a drop,
       and no settle tint. Cracked-vessel metaphor: the pulse breaks up
       instead of propagating across the page. */
    window.__wovenErrorWave = function(pageX, pageY, rgb){
      var color = rgb || '185,28,28';
      ripples.push(makeRipple(pageX, pageY, color, 'error'));
      if (ripples.length > 6) ripples.shift();
      lastClick.ripple = null;
    };

    /* Single render hook called by bgCanvas RAF after weft+warp
       are drawn each frame. ctx, scrollY are already at canvas-coord
       (viewport) — hLines/vLines are page-coord, so subtract sy. */
    window.__wovenWaveDraw = function(ctx, dt, sy, docW, docH){
      var a = window.__wovenAnchors;
      if (!a) return;
      /* Use thin lists — same set the static gridCanvas paints. Without
         this, hover would "bloom" hidden hLines/vLines into view. */
      var hl = a.hLinesThin || a.hLines || [];
      var vl = a.vLinesThin || a.vLines || [];
      var dpr = window.devicePixelRatio || 1;
      var W = ctx.canvas.width / dpr;
      var H = ctx.canvas.height / dpr;

      /* ── Cursor proximity wave ──────────────────────────
         For each line within REACT_R of cursor, draw a soft
         gradient highlight along the section nearest cursor.

         Reading-aware soft (round-3 v3): a distance field over all
         text bboxes (reserved + ghost). Cursor's distance to the
         nearest text edge sets a multiplier on highlight alpha:
           inside any text bbox        → 0.30 (most muted)
           within SOFT_PAD of any edge → smooth ramp 0.30 → 1.0
           far from all text           → 1.0 (full ambient strength)
         Interaction stays consistent everywhere; reading flow protected. */
      if (cursorX > -1000) {
        var reserved = a.reserved || [];
        var ghosts = a.ghosts || [];
        var SOFT_PAD = 96;        // px — softening radius around text bbox
        var SOFT_FLOOR = 0.30;    // multiplier when cursor is on/in text
        function bboxDist(rc) {
          var dx = Math.max(rc.x - cursorX, 0, cursorX - (rc.right || (rc.x + rc.w)));
          var dy = Math.max(rc.y - cursorY, 0, cursorY - (rc.bottom || (rc.y + rc.h)));
          return Math.sqrt(dx * dx + dy * dy);
        }
        var readingMul = 1.0;
        for (var rz = 0; rz < reserved.length; rz++) {
          var d = bboxDist(reserved[rz]);
          if (d >= SOFT_PAD) continue;
          var k = 1 - d / SOFT_PAD;
          var local = 1.0 - k * (1.0 - SOFT_FLOOR);
          if (local < readingMul) readingMul = local;
        }
        for (var gz = 0; gz < ghosts.length; gz++) {
          var d2 = bboxDist(ghosts[gz]);
          if (d2 >= SOFT_PAD) continue;
          var k2 = 1 - d2 / SOFT_PAD;
          var local2 = 1.0 - k2 * (1.0 - SOFT_FLOOR);
          if (local2 < readingMul) readingMul = local2;
        }

        ctx.lineCap = 'butt';
        ctx.lineWidth = 1.5;
        var cxLocal = cursorX;            // page-coord cursor x
        var cyView  = cursorY - sy;       // viewport-coord cursor y

        for (var i = 0; i < hl.length; i++) {
          var y = hl[i];
          var dy = Math.abs(y - cursorY);
          if (dy > REACT_R) continue;
          var yPx = y - sy;
          if (yPx < -2 || yPx > H + 2) continue;
          var k = 1 - dy / REACT_R;
          var alpha = (0.04 + k * 0.32) * readingMul;
          var spread = REACT_R * 1.2;
          var x0 = Math.max(0, cxLocal - spread);
          var x1 = Math.min(W, cxLocal + spread);
          if (x1 <= x0) continue;
          var grad = ctx.createLinearGradient(x0, 0, x1, 0);
          grad.addColorStop(0,   'rgba(' + FIELD_RGB + ',0)');
          grad.addColorStop(0.5, 'rgba(' + FIELD_RGB + ',' + alpha.toFixed(3) + ')');
          grad.addColorStop(1,   'rgba(' + FIELD_RGB + ',0)');
          ctx.strokeStyle = grad;
          ctx.beginPath(); ctx.moveTo(x0, yPx); ctx.lineTo(x1, yPx); ctx.stroke();
        }

        for (var i = 0; i < vl.length; i++) {
          var x = vl[i];
          var dx = Math.abs(x - cursorX);
          if (dx > REACT_R) continue;
          if (x < -2 || x > W + 2) continue;
          var k = 1 - dx / REACT_R;
          var alpha = (0.04 + k * 0.32) * readingMul;
          var spread = REACT_R * 1.2;
          var y0 = Math.max(0, cyView - spread);
          var y1 = Math.min(H, cyView + spread);
          if (y1 <= y0) continue;
          var grad = ctx.createLinearGradient(0, y0, 0, y1);
          grad.addColorStop(0,   'rgba(' + FIELD_RGB + ',0)');
          grad.addColorStop(0.5, 'rgba(' + FIELD_RGB + ',' + alpha.toFixed(3) + ')');
          grad.addColorStop(1,   'rgba(' + FIELD_RGB + ',0)');
          ctx.strokeStyle = grad;
          ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y1); ctx.stroke();
        }
      }

      /* ── Drop ripple — chord illumination on grid lines ─────────
         Forest green pulse expanding outward from origin (page-coord).
         For each grid line, illuminate the section currently within
         the ripple band [radius - half-band, radius + half-band].
         The ripple "lights up" the existing grid as it passes.
         R9.6: per-ripple params (dur/reach/peakOp/bandW/peakBoost) read
         from the ripple object so click vs drop tiers render at their
         own intensities through the same draw path. */
      for (var ri = ripples.length - 1; ri >= 0; ri--) {
        var rp = ripples[ri];
        rp.t += dt;
        var rDur   = rp.dur    || 1.2;
        var rReach = rp.reach  || 640;
        var rPeak  = rp.peakOp !== undefined ? rp.peakOp : 0.55;
        var rBand  = rp.bandW  || 80;
        if (rp.t > rDur) { ripples.splice(ri, 1); continue; }
        var prog = rp.t / rDur;
        var ease = 1 - Math.pow(1 - prog, 2.4);
        var radius = ease * rReach;
        /* R22 — error tier uses a sub-linear alpha curve so the pulse
           dissolves visibly faster than it expanded. Click/drop tiers
           keep the linear (1 - prog) fade. */
        var alpha = rp.tier === 'error'
          ? (1 - Math.pow(prog, 0.55)) * (rPeak + (rp.peakBoost || 0))
          : (1 - prog) * (rPeak + (rp.peakBoost || 0));
        var rOuter = radius + rBand / 2;
        var rInner = Math.max(0, radius - rBand / 2);
        ctx.lineCap = 'butt';
        ctx.lineWidth = rp.tier === 'drop' ? 2.4 : 2;
        ctx.strokeStyle = 'rgba(' + (rp.rgb || FIELD_RGB) + ',' + alpha.toFixed(3) + ')';
        /* R22 — error tier paints chords as dashed segments. Reads as a
           fractured wavefront rather than a continuous ring. */
        if (rp.tier === 'error') ctx.setLineDash([10, 7]);

        /* R28.6 (2026-05-16) — Round B B2 strict: click wave 只点亮 V-line
           (跳过 H-line block, 圆形 band 物理保留). User "退回 B1 的操作,
           用 B2 strict" — B1 squish ellipse 退役因为画面感不对.
           Drop / error tier 仍然双轴 (原 behavior, 不破坏 drop 叙事). */

        if (rp.tier !== 'click') {
          for (var i = 0; i < hl.length; i++) {
            var y = hl[i];
            var dy = Math.abs(y - rp.y);
            if (dy > rOuter) continue;
            var yPx = y - sy;
            if (yPx < -2 || yPx > H + 2) continue;
            var farChord = Math.sqrt(Math.max(0, rOuter * rOuter - dy * dy));
            var nearChord = dy >= rInner ? 0 : Math.sqrt(rInner * rInner - dy * dy);
            /* Right wing */
            ctx.beginPath();
            ctx.moveTo(rp.x + nearChord, yPx);
            ctx.lineTo(rp.x + farChord,  yPx);
            ctx.stroke();
            /* Left wing */
            ctx.beginPath();
            ctx.moveTo(rp.x - farChord,  yPx);
            ctx.lineTo(rp.x - nearChord, yPx);
            ctx.stroke();
          }
        }
        for (var i = 0; i < vl.length; i++) {
          var x = vl[i];
          var dx = Math.abs(x - rp.x);
          if (dx > rOuter) continue;
          if (x < -2 || x > W + 2) continue;
          var farChord = Math.sqrt(Math.max(0, rOuter * rOuter - dx * dx));
          var nearChord = dx >= rInner ? 0 : Math.sqrt(rInner * rInner - dx * dx);
          /* Down wing */
          ctx.beginPath();
          ctx.moveTo(x, (rp.y + nearChord) - sy);
          ctx.lineTo(x, (rp.y + farChord)  - sy);
          ctx.stroke();
          /* Up wing */
          ctx.beginPath();
          ctx.moveTo(x, (rp.y - farChord)  - sy);
          ctx.lineTo(x, (rp.y - nearChord) - sy);
          ctx.stroke();
        }
        /* R22 — restore solid stroke for subsequent ripples in this frame. */
        if (rp.tier === 'error') ctx.setLineDash([]);
      }

      /* ── Settle phase (Tier 3 drop afterglow) ───────────────────
         After the third drop ring has expanded halfway, briefly tint
         every visible thinned grid line with the topic colour, then
         fade to clear over `settle.dur`. This is the "尘埃落定" beat
         — the page registers that something just happened and exhales
         back to its idle state. Click ripples never trigger this. */
      if (settle.active) {
        settle.t += dt;
        if (settle.t > settle.dur) {
          settle.active = false;
        } else {
          var settleAlpha = settle.peakOp * (1 - settle.t / settle.dur);
          ctx.lineCap = 'butt';
          ctx.lineWidth = 1;
          ctx.strokeStyle = 'rgba(' + settle.rgb + ',' + settleAlpha.toFixed(3) + ')';
          for (var hi2 = 0; hi2 < hl.length; hi2++) {
            var sy2 = hl[hi2] - sy;
            if (sy2 < -2 || sy2 > H + 2) continue;
            ctx.beginPath();
            ctx.moveTo(0, sy2);
            ctx.lineTo(W, sy2);
            ctx.stroke();
          }
          for (var vi2 = 0; vi2 < vl.length; vi2++) {
            var sx2 = vl[vi2];
            if (sx2 < -2 || sx2 > W + 2) continue;
            ctx.beginPath();
            ctx.moveTo(sx2, 0);
            ctx.lineTo(sx2, H);
            ctx.stroke();
          }
        }
      }
    };
  })();

  /* ── 5. Title arrival accelerator · L5 wave (RELEASE-CANON §7c) ──
     RETIRED 2026-05-04 (user directive "重新生成首页 canvas focal point").
     The spawned underline wefts each rendered a head dot (line 608 in
     the now-deleted weft draw loop), accumulating as visible "focal
     points" drifting across the page. Title emphasis now happens via the
     CSS `.is-focal` pattern (components.css §FOCAL) — one weft underline
     + dot rendered in CSS pseudo-elements, scoped to the marked word. */
  (function(){
    return;   /* short-circuit — block disabled below stays for archive */
    if (!('IntersectionObserver' in window)) return;
    if (!window.__wovenSpawnWeft) return;
    var defaultTitleSel =
      '.hero-h1, .feat-h2, .block-title, .extras-title, .pricing-title, ' +
      '.install-title, .quotes-title, .faq-title, .form-title';
    var sel = (window.__wovenSelectors && window.__wovenSelectors.titles) || defaultTitleSel;
    var seen = new WeakSet();
    var INTRO_SPEED = 180;       /* round-3: ≈2× ambient, calm announcement */
    var INTRO_LANE = 24;         /* px — track sits this far below title bottom */
    var INTRO_LANE_2 = 72;       /* px — second underline lane (round-3 v4) */
    /* Round-3 v5: hero recurring slowed 11s → 26s, paired with oneShot
       wefts so the focal-point head dot doesn't accumulate. Page now
       has at most 1 active intro weft per title (during its single
       sweep) plus the 3 ambient wefts — instead of every fired weft
       looping forever and adding a permanent dot to the canvas. */
    var HERO_RECUR_MS = 26000;
    /* Hero detection: a title that lives in a container marked .d5-hero,
       or carries .hero-h1.  Only the very first match per page is
       treated as hero (the rest stay single-fire). */
    function isHero(el) {
      if (!el) return false;
      if (el.classList && el.classList.contains('hero-h1')) return true;
      var p = el.parentElement;
      while (p) {
        if (p.classList && p.classList.contains('d5-hero')) return true;
        p = p.parentElement;
      }
      return false;
    }
    function spawnUnderline(el, laneOffset) {
      if (!window.__wovenSpawnWeft) return;
      var rect = el.getBoundingClientRect();
      if (rect.width < 24 || rect.height < 12) return;
      var titleX = Math.round(rect.left);
      var titleR = Math.round(rect.left + rect.width);
      var titleBottom = Math.round(rect.bottom + window.scrollY);
      var trackY = titleBottom + laneOffset;
      var W = document.documentElement.clientWidth;
      window.__wovenSpawnWeft({
        axis:    'h',
        track:   trackY,
        wStart:  0,
        wEnd:    W,
        head:    -40,                        /* enter from left of viewport */
        speed:   INTRO_SPEED,
        oneShot: true,                       /* sweep once, then remove */
        zones:   [{ x: titleX, right: titleR }]   /* title is focal zone */
      });
    }
    function fireIntroWeft(el) {
      /* Round-3 v3: HORIZONTAL weft, sweeping left→right at a track
         JUST BELOW the title. Focal-head dot lights up as it crosses
         the title's column band. Reads as "a line is being drawn under
         the title to underscore it" — the title's "ground line".

         Round-3 v4: hero h1 gets DOUBLE underline (two staggered wefts
         at lanes 24 & 72) plus a periodic re-fire so the home section
         always has 1–2 wefts sweeping through it. */
      spawnUnderline(el, INTRO_LANE);
      if (isHero(el)) {
        setTimeout(function(){ spawnUnderline(el, INTRO_LANE_2); }, 1400);
      }
    }
    /* Recurring hero underline: keeps the home-section weft visible at
       all times.  Tracks the most recently observed hero element so
       resizing or scrolling that re-lays out the title still fires at
       the correct y. */
    var heroEl = null;
    function tickHero(){
      if (heroEl && document.contains(heroEl)) {
        spawnUnderline(heroEl, INTRO_LANE);
        /* every other tick, also fire the second lane for density */
        if (Math.random() < 0.5) {
          setTimeout(function(){ spawnUnderline(heroEl, INTRO_LANE_2); }, 1400);
        }
      }
    }
    setInterval(tickHero, HERO_RECUR_MS);
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (!e.isIntersecting) return;
        if (isHero(e.target) && !heroEl) heroEl = e.target;
        if (seen.has(e.target)) return;
        seen.add(e.target);
        fireIntroWeft(e.target);
      });
    }, { threshold: 0.5, rootMargin: '0px 0px -10% 0px' });
    function observeAll(){
      document.querySelectorAll(sel).forEach(function(el){ io.observe(el); });
    }
    if (document.readyState === 'complete') observeAll();
    else window.addEventListener('load', observeAll);
    /* Re-observe after delayed mounts (topbar/footer fetch settle). */
    setTimeout(observeAll, 800);
    setTimeout(observeAll, 1800);
  })();

  /* ── R8+ Focal emphasis trigger ──────────────────────────────────
     Adds .is-active to .is-focal elements when they enter viewport.
     One-shot per element. CSS lives in components.css §FOCAL. */
  (function(){
    function activate(){
      /* R19 (2026-05-12) — selector extended to include .is-struck and
         .is-handwritten (Slite-borrowed strike+handwritten emphasis used
         in homepage hero h1). Same one-shot IO threshold logic. */
      var els = document.querySelectorAll(
        '.is-focal:not(.is-active), .is-struck:not(.is-active), .is-handwritten:not(.is-active)'
      );
      if (!els.length) return;
      if (!('IntersectionObserver' in window)) {
        els.forEach(function(el){ el.classList.add('is-active'); });
        return;
      }
      var io = new IntersectionObserver(function(entries){
        entries.forEach(function(e){
          if (e.isIntersecting) {
            e.target.classList.add('is-active');
            io.unobserve(e.target);
          }
        });
      }, { threshold: 0.4 });
      els.forEach(function(el){ io.observe(el); });
    }
    if (document.readyState === 'complete') activate();
    else window.addEventListener('load', activate);
  })();

  /* ═══════════════════════════════════════════════════════════════════════
     R14 · BUBBLE-RAIN · V17 loft pebble
     ────────────────────────────────────────────────────────────────────────
     Iteration log:
       R14.1 (2026-05-10) — radial-gradient circular membrane, popped on
              dashboard-top hit. User: "目前这个样式绝对不行" — too
              SaaS-generic, off-brand.
       R14.2 (2026-05-10) — V17 pebble outline (verbatim from logo.svg
              field layer), bubbles persist throughout fall, opacity tiered
              by Y-zone, snap to 12 grid columns. Lived in index.html IIFE.
       R14.3 (CURRENT, 2026-05-10) — moved to page.js (where __wovenAnchors
              + __wovenWaveRipple already live, sharing the canvas system),
              spawn confined to the LEFT/RIGHT margins outside the centered
              content column (per user "主要在 margin 那里下落，不要妨碍到
              用户阅读中间这一栏"). Disabled if margin < 60 px each side.

     Architecture:
       · Gated by `.dashboard-preview` presence — only homepage spawns.
       · Bubbles are DOM (.d5-bubble divs in body) — keeps SVG icon fidelity.
       · Visual + opacity zone CSS lives in index.html (.d5-bubble* rules).
       · `requestAnimationFrame` separate from canvas's draw loop (cheap).
       · Disabled on mobile (<880 px) + prefers-reduced-motion. */
  (function bubbleRain(){
    if (!document.querySelector('.dashboard-preview')) return;        // homepage gate
    if (window.matchMedia('(max-width: 880px)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var PEBBLE_PATH = 'M-42,-2 C-42,-21 -23,-31 0,-31 C23,-31 42,-21 42,-2 C42,17 25,31 4,31 C-17,31 -42,17 -42,-2 Z';
    var PEBBLE_SVG  =
      '<svg class="d5-bubble-shape" viewBox="-50 -50 100 100" preserveAspectRatio="xMidYMid meet" fill="none" aria-hidden="true">' +
        '<path d="' + PEBBLE_PATH + '" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>' +
      '</svg>';

    /* 5 brand SVGs (user-provided MIT/open-source) + 8 file-type line-art glyphs */
    var ICONS = {
      'brand-openai': '<svg viewBox="0 0 24 24" fill="currentColor" fill-rule="evenodd"><path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z"/></svg>',
      'brand-claude': '<svg viewBox="0 0 24 24"><path d="M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z" fill="#D97757"/></svg>',
      'brand-lovable': '<svg viewBox="0 0 24 24"><defs><radialGradient id="r14-lovable-grad" cx="0" cy="0" gradientTransform="matrix(-1 22.49999 -30.45394 -1.3535 14 3)" gradientUnits="userSpaceOnUse" r="1"><stop offset=".25" stop-color="#FE7B02"/><stop offset=".433" stop-color="#FE4230"/><stop offset=".548" stop-color="#FE529A"/><stop offset=".654" stop-color="#DD67EE"/><stop offset=".95" stop-color="#4B73FF"/></radialGradient></defs><path clip-rule="evenodd" d="M7.082 0c3.91 0 7.081 3.179 7.081 7.1v2.7h2.357c3.91 0 7.082 3.178 7.082 7.1 0 3.923-3.17 7.1-7.082 7.1H0V7.1C0 3.18 3.17 0 7.082 0z" fill="url(#r14-lovable-grad)" fill-rule="evenodd"/></svg>',
      'brand-v0': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14.252 8.25h5.624c.088 0 .176.006.26.018l-5.87 5.87a1.889 1.889 0 01-.019-.265V8.25h-2.25v5.623a4.124 4.124 0 004.125 4.125h5.624v-2.25h-5.624c-.09 0-.179-.006-.265-.018l5.874-5.875a1.9 1.9 0 01.02.27v5.623H24v-5.624A4.124 4.124 0 0019.876 6h-5.624v2.25zM0 7.5v.006l7.686 9.788c.924 1.176 2.813.523 2.813-.973V7.5H8.25v6.87L2.856 7.5H0z"/></svg>',
      'brand-cursor': '<svg viewBox="0 0 24 24"><path d="M12 2 L21 7 L12 12 L3 7 Z" fill="#999"/><path d="M3 7 L12 12 L12 22 L3 17 Z" fill="#666"/><path d="M21 7 L12 12 L12 22 L21 17 Z" fill="#444"/><path d="M12 12 L17.5 9 L17.5 14.5 Z" fill="#fff"/></svg>',
      'file-html': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3 H15 L19 7 V21 H5 Z"/><path d="M15 3 V7 H19"/><path d="M9 12 L7 14 L9 16"/><path d="M15 12 L17 14 L15 16"/><line x1="13" y1="11" x2="11" y2="17"/></svg>',
      'file-md':   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3 H15 L19 7 V21 H5 Z"/><path d="M15 3 V7 H19"/><path d="M7.5 17 V11.5 L9.5 14 L11.5 11.5 V17"/><path d="M14.5 11.5 V17"/><path d="M13 15.5 L14.5 17 L16 15.5"/></svg>',
      'file-pdf':  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3 H15 L19 7 V21 H5 Z"/><path d="M15 3 V7 H19"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="16" x2="14" y2="16"/></svg>',
      'file-doc':  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3 H15 L19 7 V21 H5 Z"/><path d="M15 3 V7 H19"/><line x1="8" y1="11.5" x2="16" y2="11.5"/><line x1="8" y1="14.5" x2="16" y2="14.5"/><line x1="8" y1="17.5" x2="13" y2="17.5"/></svg>',
      'file-json': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4 a3 3 0 0 0 -3 3 v3 a2 2 0 0 1 -2 2 a2 2 0 0 1 2 2 v3 a3 3 0 0 0 3 3"/><path d="M15 4 a3 3 0 0 1 3 3 v3 a2 2 0 0 0 2 2 a2 2 0 0 0 -2 2 v3 a3 3 0 0 1 -3 3"/></svg>',
      'file-txt':  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3 H15 L19 7 V21 H5 Z"/><path d="M15 3 V7 H19"/><line x1="8" y1="11.5" x2="16" y2="11.5"/><line x1="8" y1="14.5" x2="14" y2="14.5"/><line x1="8" y1="17.5" x2="15" y2="17.5"/></svg>',
      'file-img':  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M3 17 L9 12 L13 16 L16 13 L21 17"/></svg>',
      'file-link': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14 a5 5 0 0 1 0 -7 L13 4 a5 5 0 0 1 7 7 L18.5 12.5"/><path d="M14 10 a5 5 0 0 1 0 7 L11 20 a5 5 0 0 1 -7 -7 L5.5 11.5"/></svg>'
    };
    var ICON_TINTS = {
      'brand-openai':  '#10a37f',
      'brand-claude':  '#D97757',
      'brand-lovable': '#FE4230',
      'brand-v0':      '#000000',
      'brand-cursor':  '#3c5058',
      'file-html':     'var(--accent)',
      'file-md':       '#547c32',
      'file-pdf':      '#b8452f',
      'file-doc':      '#a88744',
      'file-json':     '#49327c',
      'file-txt':      '#3c5058',
      'file-img':      '#32587c',
      'file-link':     '#547c32'
    };
    var BRAND_KEYS = ['brand-openai','brand-claude','brand-lovable','brand-v0','brand-cursor'];
    var FILE_KEYS  = ['file-html','file-md','file-pdf','file-doc','file-json','file-txt','file-img','file-link'];

    /* Settled R14.2 visual values (user-approved 2026-05-10) */
    var SPAWN_MS    = 2500;
    var VY          = 1.5;          // constant fall velocity
    var MAX_ACTIVE  = 8;
    var BASE_OP     = 0.6;
    var BUBBLE_W    = 48;
    var BUBBLE_H    = 36;
    var CONTENT_MAX = 1232;         // max-width of centered content column
    var EDGE_BUFFER = 16;           // px between content edge and bubble spawn zone
    var MIN_MARGIN  = 60;           // disable bubble system if either margin < this

    var rain = document.createElement('div');
    rain.className = 'd5-bubble-rain';
    rain.setAttribute('aria-hidden', 'true');
    document.body.appendChild(rain);

    /* ── Margin zones (R14.3 · 2026-05-10) ─────────────────────────────────
       Spawn ONLY in the left or right margin outside the centered content
       column. Center column = (vw - CONTENT_MAX) / 2 from each viewport edge. */
    var marginZones = null;
    function computeMargins() {
      var vw = window.innerWidth;
      var contentEdge = Math.max(0, (vw - CONTENT_MAX) / 2);
      if (contentEdge < MIN_MARGIN) { marginZones = null; return; }
      marginZones = {
        left:  { from: 4,                          to: contentEdge - EDGE_BUFFER },
        right: { from: vw - contentEdge + EDGE_BUFFER, to: vw - 4 }
      };
    }
    computeMargins();
    window.addEventListener('resize', computeMargins);

    /* ── Opacity zones ─────────────────────────────────────────────────── */
    var zones = { heroBot: 0, midBot: 0, pageBot: 0 };
    function rezone() {
      var hero = document.querySelector('.d5-hero');
      var ship = document.querySelector('.d5-ship');
      var closing = document.querySelector('.d5-closing');
      zones.heroBot = hero ? hero.getBoundingClientRect().bottom + window.scrollY : 0;
      /* R15.4 (2026-05-10) — S-SHIP temporarily removed; fall back to
         .d5-closing top so mid-zone fade still has a sensible boundary. */
      var midRef = ship ? ship.getBoundingClientRect().top
                 : closing ? closing.getBoundingClientRect().top
                 : 99999;
      zones.midBot  = midRef + window.scrollY;
      zones.pageBot = document.body.scrollHeight;
    }
    function opacityForY(pageY) {
      var mul;
      if (pageY < zones.heroBot)      mul = 1.00;
      else if (pageY < zones.midBot)  mul = 0.62;
      else if (pageY < zones.pageBot) mul = 0.34;
      else return 0;
      return BASE_OP * mul;
    }
    window.addEventListener('load', rezone);
    window.addEventListener('resize', rezone);
    rezone();

    /* ── Spawn / RAF ───────────────────────────────────────────────────── */
    var active = [];
    var lastSpawn = -SPAWN_MS;

    function pickKey() {
      var pool = Math.random() < 0.5 ? BRAND_KEYS : FILE_KEYS;
      return pool[Math.floor(Math.random() * pool.length)];
    }

    function spawn() {
      if (!marginZones) return;                    // viewport too narrow for margins
      if (active.length >= MAX_ACTIVE) return;
      var key = pickKey();
      var fg = ICON_TINTS[key];
      var b = document.createElement('div');
      b.className = 'd5-bubble';
      b.style.color = fg;
      b.style.setProperty('--bubble-fg', fg);
      b.innerHTML = PEBBLE_SVG + '<span class="d5-bubble-icon">' + ICONS[key] + '</span>';

      /* Pick left or right margin (50/50), then random X within it */
      var zone = Math.random() < 0.5 ? marginZones.left : marginZones.right;
      var range = Math.max(0, zone.to - zone.from - BUBBLE_W);
      var x = zone.from + Math.random() * range;
      var y = -BUBBLE_H - 20 - Math.random() * 30;

      b._s = { x: x, y: y, vy: VY, seed: Math.random() * 1000 };
      rain.appendChild(b);
      active.push(b);
      paint(b);
    }

    function paint(b) {
      var s = b._s;
      var pageY = s.y + window.scrollY;
      var op = opacityForY(pageY);
      b.style.transform = 'translate3d(' + s.x.toFixed(1) + 'px, ' + s.y.toFixed(1) + 'px, 0)';
      b.style.opacity = op;
    }

    function tick(t) {
      requestAnimationFrame(tick);
      if (t - lastSpawn > SPAWN_MS) { spawn(); lastSpawn = t; }
      var vh = window.innerHeight;
      for (var i = active.length - 1; i >= 0; i--) {
        var b = active[i];
        var s = b._s;
        s.y += s.vy;
        /* tiny sin drift in x — keeps bubble inside its margin zone */
        s.x += Math.sin((t + s.seed) * 0.001) * 0.10;
        var pageY = s.y + window.scrollY;
        if (pageY > zones.pageBot + 100 || s.y > vh + 80) {
          b.remove();
          active.splice(i, 1);
          continue;
        }
        paint(b);
      }
    }
    requestAnimationFrame(tick);
  })();

  /* ═══════════════════════════════════════════════════════════════════════
     R15.9 · DONE-MARK HOVER → GLOBAL CANVAS RIPPLE (Direction 7-B)
     ────────────────────────────────────────────────────────────────────────
     Pairs with the CSS-only Direction 2 (local .wm-ripple emanation) and
     Direction 7-A (core lift → squash → recoil) defined in components.css
     under the `[data-phase="done"] .dz-pill-mark:hover` rule.

     This JS portion fires `__wovenWaveRipple` at the mark's page-coords on
     hover, so the global page canvas (hLines/vLines chord-illumination)
     ripples outward from the tiny mark — making "the smallest gesture
     have page-wide consequence" (Droploft brand thesis).

     Throttled to 600 ms to match the local CSS animation duration. Gated
     by reduced-motion + done-phase + presence of ripple API. */
  (function bindDoneHoverRipple(){
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var pill = document.querySelector('#dropZone');
    if (!pill) return;
    var mark = pill.querySelector('.dz-pill-mark');
    if (!mark) return;
    var lastFire = 0;
    var THROTTLE_MS = 600;
    mark.addEventListener('mouseenter', function(){
      if (pill.dataset.phase !== 'done') return;
      var now = performance.now();
      if (now - lastFire < THROTTLE_MS) return;
      lastFire = now;
      if (typeof window.__wovenWaveRipple !== 'function') return;
      var rect = mark.getBoundingClientRect();
      var pageX = rect.left + rect.width / 2;
      var pageY = rect.top + rect.height / 2 + window.scrollY;
      window.__wovenWaveRipple(pageX, pageY, '#213E21', 'click');
    });
  })();

  /* ═══════════════════════════════════════════════════════════════════════
     R15.10 · DONE-PILL (whole) HOVER → GLOBAL CANVAS RIPPLE (B-γ re-celebrate)
     ────────────────────────────────────────────────────────────────────────
     Different layer from R15.9: that hooks the MARK ICON only with 600 ms
     throttle. This one hooks the WHOLE PILL with 1500 ms throttle, fires
     ripple from pill CENTER. Two layers don't fight — mark hover is the
     precise gesture (faster, smaller area), whole-pill hover is the loose
     gesture (slower, bigger area). Both replay the drop event onto canvas. */
  (function bindDonePillHoverRipple(){
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var pill = document.querySelector('#dropZone');
    if (!pill) return;
    var lastFire = 0;
    var THROTTLE_MS = 1500;
    pill.addEventListener('mouseenter', function(){
      if (pill.dataset.phase !== 'done') return;
      var now = performance.now();
      if (now - lastFire < THROTTLE_MS) return;
      lastFire = now;
      if (typeof window.__wovenWaveRipple !== 'function') return;
      var rect = pill.getBoundingClientRect();
      var pageX = rect.left + rect.width / 2;
      var pageY = rect.top + rect.height / 2 + window.scrollY;
      window.__wovenWaveRipple(pageX, pageY, '#213E21', 'click');
    });
  })();

})();
