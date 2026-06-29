/* ================================================================
   Droploft · Release · canvas.js — shared parametric grid backdrop
   ----------------------------------------------------------------
   Two stacked canvases per page:
     · #gridCanvas  — card-derived gridlines + corner registration
                      ticks.  Lines fall on the bounding rects of
                      every "card" element in the page; cards' own
                      surface backgrounds visually cover the line
                      segments inside them, so gridlines appear to
                      EXTEND OUT of card edges.
     · #bgCanvas    — weft threads (coloured, slow, focal-aware) +
                      warp particles (small dark dots flowing along
                      gridlines).  Both pull colours from --viz-1..6.

   Configure per page by setting BEFORE this script loads:
     window.__wovenSelectors = {
       cards:  ['.foo', '.bar'],   // surface-bg blocks
       ghosts: ['.baz']            // bare text blocks (h-rhythm only)
     };
     window.__wovenTitleSel = '.hero-h1, .feat-h2, .block-title';

   Markup contract — page must include:
     <canvas id="gridCanvas" aria-hidden="true"></canvas>
     <canvas id="bgCanvas" aria-hidden="true"></canvas>

   And accompanying CSS:
     #gridCanvas { position: absolute; top:0; left:0; width:100%;
                   z-index: -2; pointer-events: none; }
     #bgCanvas   { position: fixed; inset: 0; width: 100%;
                   height: 100%; z-index: -1; pointer-events: none; }

   Algorithm originates in design-as-concept/index.html;
   selectors and viz palette are release-tokenised.
   ================================================================ */
(function(){
  'use strict';

  /* ── 1. Anchors ──────────────────────────────────────────── */
  var defaults = {
    cards:  ['.mock', '.feat-card', '.code-mock', '.detect-card',
             '.compare-col', '.shelf-output', '.install-cta-pkg',
             '.webhook-event', '.ref-card', '.extras-card',
             '.pricing-table-wrap', '.form-card', '.aside-quote',
             '.quote-card', '.hero-term'],
    ghosts: ['.hero-banner', '.hero-h1', '.hero-sub', '.hero-eyebrow',
             '.hero-actions', '.tag-row',
             '.feat-eyebrow', '.feat-h2', '.feat-lede',
             '.block-eyebrow', '.block-title', '.block-lede',
             '.extras-eyebrow', '.extras-title',
             '.pricing-eyebrow', '.pricing-title',
             '.quotes-eyebrow', '.quotes-title',
             '.faq-eyebrow', '.faq-title', '.faq-item',
             '.aside-eyebrow', '.aside-title', '.aside-list',
             '.install-eyebrow', '.install-title', '.install-lede']
  };
  var cfg = window.__wovenSelectors || {};
  var CARD_SELECTORS  = cfg.cards  || defaults.cards;
  var GHOST_SELECTORS = cfg.ghosts || defaults.ghosts;

  function extractRects(selector, minW, minH) {
    var out = [];
    var els = document.querySelectorAll(selector);
    for (var j = 0; j < els.length; j++) {
      var r = els[j].getBoundingClientRect();
      if (r.width < minW || r.height < minH) continue;
      out.push({
        x: Math.round(r.left), y: Math.round(r.top + window.scrollY),
        w: Math.round(r.width), h: Math.round(r.height),
        right: Math.round(r.left + r.width),
        bottom: Math.round(r.top + window.scrollY + r.height)
      });
    }
    return out;
  }

  window.__wovenAnchors = {
    cards: [], ghosts: [], hLines: [], vLines: [],
    update: function(){
      var cards = [], ghosts = [];
      for (var i = 0; i < CARD_SELECTORS.length; i++) {
        var list = extractRects(CARD_SELECTORS[i], 80, 40);
        for (var j = 0; j < list.length; j++) cards.push(list[j]);
      }
      for (var i = 0; i < GHOST_SELECTORS.length; i++) {
        var list = extractRects(GHOST_SELECTORS[i], 60, 18);
        for (var j = 0; j < list.length; j++) ghosts.push(list[j]);
      }
      var hSet = {}, vSet = {};
      for (var k = 0; k < cards.length; k++) {
        var c = cards[k];
        hSet[c.y] = 1; hSet[c.bottom] = 1;
        vSet[c.x] = 1; vSet[c.right] = 1;
      }
      /* Ghosts contribute h-lines only — text edges aren't
         structural verticals.  This keeps the grid quiet. */
      for (var k = 0; k < ghosts.length; k++) hSet[ghosts[k].y] = 1;
      this.cards = cards; this.ghosts = ghosts;
      this.hLines = Object.keys(hSet).map(Number).sort(function(a,b){return a-b;});
      this.vLines = Object.keys(vSet).map(Number).sort(function(a,b){return a-b;});
    }
  };

  /* ── 2. Grid canvas ──────────────────────────────────────── */
  (function(){
    var gc = document.getElementById('gridCanvas');
    if (!gc) return;
    var gctx = gc.getContext('2d');
    var gW, gH, resizeTimer;
    var ALPHA = 0.07, TICK_ALPHA = 0.32;

    function draw(){
      gctx.clearRect(0, 0, gW, gH);
      var a = window.__wovenAnchors;
      if (!a || !a.hLines.length) return;
      gctx.strokeStyle = 'rgba(26,26,22,' + ALPHA + ')';
      gctx.lineWidth = 1; gctx.lineCap = 'butt';
      var MIN_GAP = 56, prev = -999;
      for (var i = 0; i < a.hLines.length; i++) {
        var y = a.hLines[i];
        if (y - prev < MIN_GAP) continue;
        prev = y;
        gctx.beginPath(); gctx.moveTo(0, y); gctx.lineTo(gW, y); gctx.stroke();
      }
      prev = -999;
      for (var i = 0; i < a.vLines.length; i++) {
        var x = a.vLines[i];
        if (x - prev < MIN_GAP) continue;
        prev = x;
        gctx.beginPath(); gctx.moveTo(x, 0); gctx.lineTo(x, gH); gctx.stroke();
      }
      /* Corner ticks — strong for cards, muted for ghosts */
      gctx.fillStyle = 'rgba(26,26,22,' + TICK_ALPHA + ')';
      var tk = 3;
      for (var i = 0; i < a.cards.length; i++) {
        var c = a.cards[i];
        gctx.fillRect(c.x - tk/2,     c.y - tk/2,      tk, tk);
        gctx.fillRect(c.right - tk/2, c.y - tk/2,      tk, tk);
        gctx.fillRect(c.x - tk/2,     c.bottom - tk/2, tk, tk);
        gctx.fillRect(c.right - tk/2, c.bottom - tk/2, tk, tk);
      }
      gctx.fillStyle = 'rgba(26,26,22,0.18)';
      var gtk = 2;
      for (var i = 0; i < a.ghosts.length; i++) {
        var c = a.ghosts[i];
        gctx.fillRect(c.x - gtk/2,     c.y - gtk/2,      gtk, gtk);
        gctx.fillRect(c.right - gtk/2, c.y - gtk/2,      gtk, gtk);
        gctx.fillRect(c.x - gtk/2,     c.bottom - gtk/2, gtk, gtk);
        gctx.fillRect(c.right - gtk/2, c.bottom - gtk/2, gtk, gtk);
      }
      /* Edge fades */
      gctx.globalCompositeOperation = 'destination-out';
      var sw = Math.min(144, gW * 0.08);
      var lg = gctx.createLinearGradient(0, 0, sw, 0);
      lg.addColorStop(0, 'rgba(0,0,0,1)'); lg.addColorStop(1, 'rgba(0,0,0,0)');
      gctx.fillStyle = lg; gctx.fillRect(0, 0, sw, gH);
      var rg = gctx.createLinearGradient(gW - sw, 0, gW, 0);
      rg.addColorStop(0, 'rgba(0,0,0,0)'); rg.addColorStop(1, 'rgba(0,0,0,1)');
      gctx.fillStyle = rg; gctx.fillRect(gW - sw, 0, sw, gH);
      var tpg = gctx.createLinearGradient(0, 0, 0, 68);
      tpg.addColorStop(0, 'rgba(0,0,0,1)'); tpg.addColorStop(1, 'rgba(0,0,0,0)');
      gctx.fillStyle = tpg; gctx.fillRect(0, 0, gW, 68);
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
    /* Re-anchor after partial loads (topbar/footer fetch) settle */
    setTimeout(resize, 600);
    setTimeout(resize, 1500);
    setTimeout(resize, 3000);
  })();

  /* ── 3. Weft + warp particles ────────────────────────────── */
  (function(){
    var cv = document.getElementById('bgCanvas'); if (!cv) return;
    var ctx = cv.getContext('2d'), W, H, dpr, wefts = [], warpPts = [], firstBuild = true;
    var cs = getComputedStyle(document.documentElement);
    function tok(n){ return cs.getPropertyValue(n).trim(); }
    function hexRgba(h, a){
      if (!h || h.length < 7) return 'rgba(31,60,29,' + a + ')';
      var r = parseInt(h.slice(1,3), 16),
          g = parseInt(h.slice(3,5), 16),
          b = parseInt(h.slice(5,7), 16);
      return 'rgba(' + r + ',' + g + ',' + b + ',' + a + ')';
    }
    var ROLES = [
      { colors:[tok('--viz-3'), tok('--viz-6')], sMin:40, sMax:70, ao:0.15, au:0.03 },
      { colors:[tok('--viz-1'), tok('--viz-5')], sMin:60, sMax:90, ao:0.17, au:0.03 }
    ];
    function roleFor(i){ return i % 2 === 0 ? ROLES[0] : ROLES[1]; }
    var titleSel = window.__wovenTitleSel ||
      '.hero-h1, .feat-h2, .block-title, .extras-title, .pricing-title, ' +
      '.quotes-title, .faq-title, .form-title, .aside-title, .install-title';

    function build(){
      wefts = [];
      var a = window.__wovenAnchors; if (!a || !a.hLines.length) return;
      var dW = document.documentElement.clientWidth;
      var dH = document.documentElement.scrollHeight;
      var hl = a.hLines, vl = a.vLines, gh = a.ghosts || [];
      var TIT = document.querySelectorAll(titleSel);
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
      // R28.6 (2026-05-16) — Round B A1 mild: cap horizontal weft hard at 2 (was up to 8). User "wave 强调竖向 / 减弱横向", A1 keeps 1-2 horizontal residual to preserve weave metaphor's 经.
      var hCap = Math.min(2, hl.length);
      for (var i = 0; i < hCap; i++) {
        var y;
        if (titles.length > 0) {
          var tIdx = titles.length <= 8 ? i : Math.floor((i + 0.5) * titles.length / hCap);
          y = snapY(titles[tIdx].y);
        } else { y = hl[Math.floor((i + 0.5) * hl.length / hCap)]; }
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
      // R28.6 (2026-05-16) — Round B A1 mild: bump vertical weft 4→6 to dominate the new ambient ratio.
      var vCap = vl.length ? Math.min(6, vl.length + 1) : 0;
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

    function buildWarpPts(){
      warpPts = [];
      var a = window.__wovenAnchors; if (!a) return;
      var dH = document.documentElement.scrollHeight;
      var dW = document.documentElement.clientWidth;
      var MG = 56, prevV = -999;
      for (var i = 0; i < a.vLines.length; i++) {
        var x = a.vLines[i];
        if (x - prevV < MG) continue; prevV = x;
        // R28.6 (2026-05-16) — Round B A1 mild: 2→3 vertical particles per v-line for denser竖向 ambient.
        for (var j = 0; j < 3; j++)
          warpPts.push({ axis:'v', track:x, head: Math.random() * dH, speed: 130 + Math.random() * 60, pause: 0 });
      }
      var prevH = -999;
      for (var i = 0; i < a.hLines.length; i++) {
        var y = a.hLines[i];
        if (y - prevH < MG) continue; prevH = y;
        warpPts.push({ axis:'h', track:y, head: Math.random() * dW, speed: 70 + Math.random() * 40, pause: 0 });
      }
    }

    function resize(){
      dpr = window.devicePixelRatio || 1;
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (window.__wovenAnchors && !window.__wovenAnchors.hLines.length)
        window.__wovenAnchors.update();
      build(); buildWarpPts();
    }
    window.addEventListener('resize', resize);

    var last = performance.now();
    function draw(now){
      var dt = Math.min(0.05, (now - last) / 1e3); last = now;
      ctx.clearRect(0, 0, W, H);
      var a = window.__wovenAnchors;
      if (!a || !a.hLines.length) { requestAnimationFrame(draw); return; }
      if (!wefts.length) build();
      var sy = window.scrollY,
          dW = document.documentElement.clientWidth,
          dH = document.documentElement.scrollHeight;

      for (var wi = 0; wi < wefts.length; wi++) {
        var w = wefts[wi];
        var wS = w.wStart !== undefined ? w.wStart : 0;
        var wE = w.wEnd !== undefined ? w.wEnd : (w.axis === 'h' ? dW : dH);
        var localSpan = wE - wS;
        if (w.pause > 0) { w.pause -= dt; continue; }
        var inFocal = false;
        if (w.zones) for (var f = 0; f < w.zones.length; f++) {
          var z = w.zones[f];
          if (w.head >= z.x - 10 && w.head <= z.right + 10) { inFocal = true; break; }
        }
        w.head += w.speed * dt * (inFocal ? 0.5 : 1);
        if (w.head > wE + 40) { w.head = wS - 40; w.pause = 1.5 + Math.random() * 2.5; continue; }
        var tr = w.axis === 'h' ? (w.track - sy) : w.track;
        if (w.axis === 'h' && (tr < -12 || tr > H + 12)) continue;
        var perp = w.axis === 'h' ? a.vLines : a.hLines;
        var cx = [];
        for (var k = 0; k < perp.length; k++) if (perp[k] > wS && perp[k] < w.head) cx.push(perp[k]);
        var pts = [Math.max(0, wS)];
        for (var k = 0; k < cx.length; k++) pts.push(cx[k]);
        pts.push(w.head);
        var localHead = w.head - wS;
        var edgeFade = 1;
        if (localHead < 80) edgeFade = Math.max(0, localHead / 80);
        else if (localHead > localSpan - 40) edgeFade = Math.max(0, (localSpan + 40 - localHead) / 80);
        ctx.lineCap = 'butt';
        for (var s = 0; s < pts.length - 1; s++) {
          var p0 = pts[s], p1 = pts[s + 1];
          if (p0 >= p1) continue;
          var over = (s + w.phase) % 2 === 0;
          ctx.strokeStyle = hexRgba(w.color, (over ? w.ao : w.au) * edgeFade);
          ctx.lineWidth = over ? 1.4 : 0.7;
          ctx.beginPath();
          if (w.axis === 'h') { ctx.moveTo(p0, tr); ctx.lineTo(p1, tr); }
          else {
            var y0 = p0 - sy, y1 = p1 - sy;
            if (y1 < -10 || y0 > H + 10) continue;
            ctx.moveTo(tr, y0); ctx.lineTo(tr, y1);
          }
          ctx.stroke();
        }
        if (w.head > Math.max(0, wS) && w.head < wE) {
          var hx = w.axis === 'h' ? w.head : tr;
          var hy = w.axis === 'h' ? tr : w.head - sy;
          if (hy > -8 && hy < H + 8) {
            var dotR = inFocal ? 3.2 : 1.8;
            var dotA = (inFocal ? 0.85 : 0.55) * edgeFade;
            if (inFocal) {
              ctx.beginPath(); ctx.arc(hx, hy, dotR * 2.2, 0, Math.PI * 2);
              ctx.fillStyle = hexRgba(w.color, 0.12 * edgeFade); ctx.fill();
            }
            ctx.beginPath(); ctx.arc(hx, hy, dotR, 0, Math.PI * 2);
            ctx.fillStyle = hexRgba(w.color, dotA); ctx.fill();
          }
        }
      }

      /* Warp particles */
      for (var pi = 0; pi < warpPts.length; pi++) {
        var p = warpPts[pi];
        if (p.pause > 0) { p.pause -= dt; continue; }
        var span = p.axis === 'v' ? dH : dW;
        p.head += p.speed * dt;
        if (p.head > span + 20) { p.head = -20; p.pause = 0.5 + Math.random() * 2; continue; }
        var px, py;
        if (p.axis === 'v') { px = p.track; py = p.head - sy; }
        else                { px = p.head;  py = p.track - sy; }
        if (py < -4 || py > H + 4) continue;
        var ef = 1;
        if (p.head < 60) ef = Math.max(0, p.head / 60);
        else if (p.head > span - 30) ef = Math.max(0, (span + 20 - p.head) / 50);
        ctx.beginPath();
        ctx.arc(px, py, p.axis === 'v' ? 1.2 : 1.0, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(26,26,22,' + ((p.axis === 'v' ? 0.30 : 0.20) * ef) + ')';
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }
    function init(){ resize(); requestAnimationFrame(draw); }
    if (document.readyState === 'complete') init();
    else window.addEventListener('load', init);
    setTimeout(function(){ if (window.__wovenAnchors) window.__wovenAnchors.update(); build(); buildWarpPts(); }, 700);
    setTimeout(function(){ if (window.__wovenAnchors) window.__wovenAnchors.update(); build(); buildWarpPts(); }, 1800);
  })();

})();
