/* mock-saved-state.js
   ---------------------------------------------------------------
   Phase 1 stub for the saved-folder + auth-state UI.

   The CEO is finalising the persistence + migration model server-side;
   until that lands, this script drives the UI from a URL query param
   so the same index.html can demo all four states without a backend:

     ?as=cold            — first-time visitor, 0 saved        (Pill Variant A)
     ?as=guest           — return guest, 3 saved              (Pill Variant B) [DEFAULT]
     ?as=signedin        — signed-in user                     (Pill Variant C)
     ?as=just-signed-up  — same as signedin + migration toast (Variant C + toast)

   When the real backend ships, swap the `resolveState()` body to read
   actual auth + localStorage instead of the URL param. The DOM mutations
   below (data-variant attribute, popover injection, toast injection)
   stay identical — just the data source changes.

   Iteration log:
     v1 (2026-05-05) — first cut. URL-driven mock so the boss can demo
                       all 4 hero states by changing one query param.
                       Per user "目前主要是在 UI 上面做出来相应准备".
*/
(function () {
  'use strict';

  // ── Mock data ────────────────────────────────────────────────────
  const MOCK_DOCS_FEW = [
    { slug: 'q4-revenue-analysis',  filename: 'q4-revenue-analysis.html', kind: 'HTML', size: '248 KB', uploadedAgo: '2 days ago' },
    { slug: 'product-spec-v3',      filename: 'product-spec-v3.md',       kind: 'MD',   size:  '42 KB', uploadedAgo: '5 days ago' },
    { slug: 'churn-analysis',       filename: 'churn-analysis.csv',       kind: 'DATA', size: '118 KB', uploadedAgo: '6 days ago' }
  ];
  // 12-doc set so the overlay mode can show its scrolling + larger surface
  const MOCK_DOCS_MANY = [
    { slug: 'q4-revenue-analysis',  filename: 'q4-revenue-analysis.html', kind: 'HTML', size: '248 KB', uploadedAgo: '2 days ago' },
    { slug: 'product-spec-v3',      filename: 'product-spec-v3.md',       kind: 'MD',   size:  '42 KB', uploadedAgo: '5 days ago' },
    { slug: 'churn-analysis',       filename: 'churn-analysis.csv',       kind: 'DATA', size: '118 KB', uploadedAgo: '6 days ago' },
    { slug: 'okrs-q2',              filename: 'okrs-q2.html',             kind: 'HTML', size: '186 KB', uploadedAgo: '1 week ago' },
    { slug: 'design-review',        filename: 'design-review.md',         kind: 'MD',   size:  '28 KB', uploadedAgo: '1 week ago' },
    { slug: 'investor-update',      filename: 'investor-update.html',     kind: 'HTML', size: '402 KB', uploadedAgo: '2 weeks ago' },
    { slug: 'pricing-page-v2',      filename: 'pricing-page-v2.html',     kind: 'HTML', size: '156 KB', uploadedAgo: '2 weeks ago' },
    { slug: 'engineering-rfc',      filename: 'engineering-rfc.md',       kind: 'MD',   size:  '64 KB', uploadedAgo: '3 weeks ago' },
    { slug: 'launch-plan',          filename: 'launch-plan.html',         kind: 'HTML', size: '212 KB', uploadedAgo: '3 weeks ago' },
    { slug: 'user-research',        filename: 'user-research-jan.csv',    kind: 'DATA', size: '342 KB', uploadedAgo: '4 weeks ago' },
    { slug: 'metrics-2025',         filename: 'metrics-2025-h2.csv',      kind: 'DATA', size: '178 KB', uploadedAgo: '5 weeks ago' },
    { slug: 'team-handbook',        filename: 'team-handbook-v3.md',      kind: 'MD',   size:  '98 KB', uploadedAgo: '6 weeks ago' }
  ];

  // Free-tier cap. Per user 2026-05-05: "本身这个只是免费版的功能，需要上限，
  // 超了上限也需要提示". Guests can save up to this many weaves on a device;
  // the popover shows up to this many cards and surfaces a notice + ghost
  // card when the user is at (or theoretically over) the cap.
  // One constant tunes both the visible-list cap AND the conversion notice
  // threshold — when product later wants to bump to 15 / 20, edit one line.
  const SAVED_FREE_CAP = 10;

  const STATES = {
    cold:             { auth: 'guest', savedCount: 0,                          docs: [],                                user: null,                            atCap: false, toast: null },
    guest:            { auth: 'guest', savedCount: 3,                          docs: MOCK_DOCS_FEW,                     user: null,                            atCap: false, toast: null },
    'guest-many':     { auth: 'guest', savedCount: MOCK_DOCS_MANY.length,      docs: MOCK_DOCS_MANY,                    user: null,                            atCap: false, toast: null },
    'guest-at-cap':   { auth: 'guest', savedCount: SAVED_FREE_CAP,             docs: MOCK_DOCS_MANY.slice(0, SAVED_FREE_CAP), user: null,                      atCap: true,  toast: null },
    signedin:         { auth: 'user',  savedCount: 12,                         docs: MOCK_DOCS_MANY,                    user: { name: 'Eric', initials: 'E' }, atCap: false, toast: null },
    'just-signed-up': { auth: 'user',  savedCount: 12,                         docs: MOCK_DOCS_MANY,                    user: { name: 'Eric', initials: 'E' }, atCap: false,
                        toast: { msg: '3 documents added to your account' } }
  };

  /* Iteration history (saved-popover):
     v1 (2026-05-05 morning)   — popup (anchored) + overlay (full-screen),
                                 auto-picked by savedCount threshold POPUP_MAX = 3.
     v2 (2026-05-05 afternoon) — popup retired per user "这个还是只需要 overlay
                                 模式就够了，删掉另外一个吧". Single overlay mode.
     v3 (2026-05-05 evening)   — Plan B free-tier cap per user "本身这个只是
                                 免费版的功能，需要上限，超了上限也需要提示". Added
                                 SAVED_FREE_CAP, guest-at-cap mock state, ghost
                                 card row when overflow > 0, at-cap notice banner. */

  function readParam(name) {
    // Accept ?<name>=… (query) OR #<name>=… (hash). Hash form survives
    // dev-server rewrites (e.g. `npx serve` strips /index.html?...).
    const url = new URL(window.location.href);
    let v = url.searchParams.get(name);
    if (!v && url.hash) {
      const re = new RegExp('(?:^#|&)' + name + '=([^&]+)');
      const m = url.hash.match(re);
      if (m) v = decodeURIComponent(m[1]);
    }
    return v;
  }

  function resolveState() {
    const as = readParam('as');
    if (as && STATES[as]) return { name: as, ...STATES[as] };
    // Default: variant B (return guest with 3 saved). Lets the boss open the
    // page cold and see the popover behaviour without typing a query.
    return { name: 'guest', ...STATES.guest };
  }

  // ── DOM application ──────────────────────────────────────────────
  function applyState(state) {
    const idlePhase = document.querySelector('.dz-phase[data-phase-id="idle"]');
    if (!idlePhase) return;

    // Variant attribute drives all CSS visibility:
    //   variant="a" → 0 saved, no aside
    //   variant="b" → ≥1 saved, folder + count chip
    //   variant="c" → signed-in, "Go to dashboard" CTA + arrow
    const variant = state.auth === 'user' ? 'c'
                  : state.savedCount > 0  ? 'b'
                                          : 'a';
    idlePhase.setAttribute('data-variant', variant);

    // Variant B: write the count into the chip
    if (variant === 'b') {
      const countEl = idlePhase.querySelector('.dz-pill-action[data-saved-trigger] [data-saved-count]');
      const btn = idlePhase.querySelector('.dz-pill-action[data-saved-trigger]');
      if (countEl) countEl.textContent = (state.savedCount > 9 ? '9+' : state.savedCount) + ' saved';
      if (btn) {
        btn.setAttribute('aria-label', 'My saved weaves (' + state.savedCount + ')');
        btn.setAttribute('title', 'My saved weaves · ' + state.savedCount);
      }
      renderSavedCards(state.docs);
    }

    // Variant C: write user initials into avatar (currently unused — Variant C is
    // text+arrow only per user 2026-05-05 "sign in 后主页不要显示 folder").
    // Reserved for future avatar-chip variant.
    if (variant === 'c' && state.user) {
      const initialsEl = idlePhase.querySelector('[data-user-initials]');
      if (initialsEl) initialsEl.textContent = state.user.initials || '?';
    }

    // At-cap flag (for variant B only — signed-in users have unlimited / drown
    // their cap in workspace tier). Stamps `data-at-cap="true"` on the popover
    // root so CSS can show the notice banner; renderSavedCards consults
    // SAVED_FREE_CAP separately for the slice + ghost row.
    const popover = document.querySelector('.saved-popover');
    if (popover) {
      const atCap = !!state.atCap || (state.auth === 'guest' && state.savedCount >= SAVED_FREE_CAP);
      if (atCap) popover.setAttribute('data-at-cap', 'true');
      else       popover.removeAttribute('data-at-cap');
      // Update the cap number in the notice copy (so future SAVED_FREE_CAP tweaks propagate)
      const capEl = popover.querySelector('[data-cap-number]');
      if (capEl) capEl.textContent = SAVED_FREE_CAP;
    }

    // Migration toast (one-shot, only on ?as=just-signed-up)
    if (state.toast) showToast(state.toast.msg);
  }

  // Build the public share URL for a doc. Phase 1 mocks the production
  // /d/{slug} short-link with the full preview path; backend swaps to real
  // domain (e.g. https://droploft.io/d/{slug}) when it ships.
  function shareUrlFor(slug) {
    return window.location.origin + '/release/' + slug + '.html';
  }

  // Render saved popover cards from mock docs.
  // Per user 2026-05-05 ("每一个标签，都应该可以打开，或者复制分享链接") each
  // card carries TWO affordances:
  //   1. Card body is a real <a href="…"> — clicking anywhere on band/title
  //      opens the doc.
  //   2. A trailing copy-share-link button — bound via event delegation in
  //      bindCardShareCopy, copies shareUrlFor(slug) + flashes feedback.
  // The two are siblings (not nested) so we don't get an <a><button> a11y
  // anti-pattern.
  //
  // Plan B cap (R7 v3): if docs.length > SAVED_FREE_CAP, slice to cap and
  // append a ghost-card row "+N more saved · Sign up to access them all →"
  // linking to /release/sign-in.html. Per user 2026-05-05.
  function renderSavedCards(docs) {
    const container = document.querySelector('.saved-popover-list');
    if (!container) return;
    const visible = docs.slice(0, SAVED_FREE_CAP);
    const overflow = Math.max(0, docs.length - SAVED_FREE_CAP);
    let html = visible.map(function (d) {
      const safeName = String(d.filename).replace(/[<>&"]/g, function (c) {
        return { '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c];
      });
      const shareUrl = shareUrlFor(d.slug);
      return '<div class="saved-card" data-kind="' + d.kind + '">' +
               '<a class="saved-card-link" href="/release/' + d.slug + '.html">' +
                 '<div class="saved-card-band"><span class="saved-card-badge">' + d.kind + '</span></div>' +
                 '<div class="saved-card-body">' +
                   '<div class="saved-card-title">' + safeName + '</div>' +
                   '<div class="saved-card-meta">' + d.size + ' · ' + d.uploadedAgo + '</div>' +
                 '</div>' +
               '</a>' +
               '<button class="saved-card-copy" type="button" data-copy-url="' + shareUrl + '"' +
                       ' aria-label="Copy share link" title="Copy share link">' +
                 '<svg class="ico-link"  viewBox="0 0 16 16" aria-hidden="true">' +
                   '<path d="M6.5 9.5 L9.5 6.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>' +
                   '<path d="M5.5 10.5 a2.4 2.4 0 0 1 0-3.4 L7.4 5.2 a2.4 2.4 0 0 1 3.4 3.4 L9.6 9.8" stroke="currentColor" stroke-width="1.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
                   '<path d="M10.5 5.5 a2.4 2.4 0 0 1 0 3.4 L8.6 10.8 a2.4 2.4 0 0 1 -3.4 -3.4 L6.4 6.2" stroke="currentColor" stroke-width="1.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
                 '</svg>' +
                 '<svg class="ico-check" viewBox="0 0 16 16" aria-hidden="true">' +
                   '<path d="M3 8.5 L6.5 12 L13 5" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
                 '</svg>' +
               '</button>' +
             '</div>';
    }).join('');
    // Ghost card — only when overflow exists. No copy button (not a real doc).
    if (overflow > 0) {
      html +=
        '<a class="saved-card is-ghost" href="/release/sign-in.html">' +
          '<div class="saved-card-band saved-card-band-ghost" aria-hidden="true">' +
            '<svg viewBox="0 0 16 16">' +
              '<path d="M8 4 L8 12 M4 8 L12 8" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>' +
            '</svg>' +
          '</div>' +
          '<div class="saved-card-body">' +
            '<div class="saved-card-title">+ ' + overflow + ' more saved</div>' +
            '<div class="saved-card-meta">Sign up to access them all <span aria-hidden="true">→</span></div>' +
          '</div>' +
        '</a>';
    }
    container.innerHTML = html;
    // Update the header summary to match the real count (not the visible slice)
    const summary = document.querySelector('[data-saved-summary]');
    if (summary) {
      const n = docs.length;
      summary.textContent = n + ' weave' + (n === 1 ? '' : 's') + ' · expire in 7 days';
    }
  }

  // Toast: simple show + auto-dismiss, no queue
  function showToast(msg) {
    const toast = document.querySelector('.toast-success');
    if (!toast) return;
    const msgEl = toast.querySelector('.toast-msg');
    if (msgEl) msgEl.textContent = msg;
    toast.hidden = false;
    // setTimeout(16) instead of rAF so transition fires reliably in
    // headless preview (rAF can pause between evals there).
    setTimeout(function () { toast.classList.add('is-visible'); }, 16);
    setTimeout(function () {
      toast.classList.remove('is-visible');
      setTimeout(function () { toast.hidden = true; }, 260);
    }, 4000);
  }

  // ── Saved popover open/close ─────────────────────────────────────
  // Single mode: full-screen dim backdrop + centered card with internal scroll.
  // Per user 2026-05-05: "这个还是只需要 overlay 模式就够了，删掉另外一个吧".
  function bindSavedPopover() {
    const trigger = document.querySelector('[data-saved-trigger]');
    const popover = document.querySelector('.saved-popover');
    if (!trigger || !popover) return;

    function open() {
      popover.hidden = false;
      document.body.classList.add('has-saved-overlay');
      // setTimeout(16) instead of rAF so the transition fires under
      // headless preview renderers that pause rAF between evals.
      setTimeout(function () { popover.classList.add('is-open'); }, 16);
      trigger.setAttribute('aria-expanded', 'true');
      setTimeout(function () {
        document.addEventListener('click', onOutsideClick);
        document.addEventListener('keydown', onEsc);
      }, 0);
    }
    function close() {
      popover.classList.remove('is-open');
      document.body.classList.remove('has-saved-overlay');
      trigger.setAttribute('aria-expanded', 'false');
      document.removeEventListener('click', onOutsideClick);
      document.removeEventListener('keydown', onEsc);
      setTimeout(function () { popover.hidden = true; }, 220);
    }
    function onOutsideClick(e) {
      // Click on the inner card or the chip trigger never closes; everything
      // else (the dimmed backdrop) closes.
      const card = popover.querySelector('.saved-popover-card');
      if (card && card.contains(e.target)) return;
      if (trigger.contains(e.target)) return;
      close();
    }
    function onEsc(e) {
      if (e.key === 'Escape') close();
    }

    const closeBtn = popover.querySelector('[data-saved-close]');
    if (closeBtn) {
      closeBtn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        close();
      });
    }

    trigger.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (popover.classList.contains('is-open')) {
        close();
      } else {
        open();
      }
    });
  }

  // ── Per-card copy-share-link handler ─────────────────────────────
  // Wired via event delegation on the popover list. Each .saved-card
  // exposes a [data-copy-url] button that copies the share URL to
  // clipboard and flashes a "Copied" state for ~1.5 s.
  // Per user 2026-05-05: "每一个标签，都应该可以打开，或者复制分享链接" —
  // open = card-link click, copy = explicit button.
  function bindCardShareCopy() {
    const list = document.querySelector('.saved-popover-list');
    if (!list) return;
    /* R18 (2026-05-11) · Per-card copy now also fires a canon toast (in
       addition to the in-button is-copied check-icon flash). Toast strings
       come from window.PILL_TOASTS (index.html IIFE) so all pill-area copy
       affordances share one message source. */
    const toast = function (text) {
      if (typeof window.__wovenShowToast === 'function') {
        window.__wovenShowToast(text);
      }
    };
    const tMsg = function (key) {
      return (window.PILL_TOASTS && window.PILL_TOASTS[key]) || '';
    };
    list.addEventListener('click', function (e) {
      const btn = e.target.closest('[data-copy-url]');
      if (!btn) return;
      e.preventDefault();
      e.stopPropagation();
      const url = btn.getAttribute('data-copy-url') || '';
      const writeOk = function () {
        btn.classList.add('is-copied');
        btn.setAttribute('aria-label', 'Link copied');
        toast(tMsg('savedCardCopy'));
        setTimeout(function () {
          btn.classList.remove('is-copied');
          btn.setAttribute('aria-label', 'Copy share link');
        }, 1500);
      };
      const writeFail = function () {
        btn.classList.add('is-failed');
        toast(tMsg('savedCardCopyFail'));
        setTimeout(function () { btn.classList.remove('is-failed'); }, 1500);
      };
      // Modern Clipboard API + fallback to execCommand for older / sandboxed
      // contexts (mock preview occasionally lacks navigator.clipboard write
      // permission).
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(writeOk).catch(function () {
          fallbackCopy(url) ? writeOk() : writeFail();
        });
      } else {
        fallbackCopy(url) ? writeOk() : writeFail();
      }
    });
  }
  function fallbackCopy(text) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (_) { return false; }
  }

  // ── Boot ─────────────────────────────────────────────────────────
  function boot() {
    const state = resolveState();
    applyState(state);
    bindSavedPopover();
    bindCardShareCopy();
    // Expose for debugging in DevTools console
    window.__droploftMockState = state;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
