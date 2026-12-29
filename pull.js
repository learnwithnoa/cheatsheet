/* Pull down to refresh (Noa, Dec 29 2026): on phones and tablets, at the very top of a page, pulling down with one finger refreshes Hibi,
   like browsers do (Hibi turns the browser's own one off, and the installed app never had it). Loaded by page.html, private-students.html and members.html:
   inside Hibi those two are frames, so the frame listens but the whole page moves and refreshes.
   It never starts from a window, a sideways list, a drawing or a text box, nor while you're typing. Test: node build/test/pull_t.js */
(function () {
  "use strict";
  let W = window; try { if (parent !== window && parent.document && parent.location.origin === location.origin) W = parent; } catch (e) {}
  if (!("ontouchstart" in window) && !navigator.maxTouchPoints) return;
  const D = W.document, GO = 78, MAX = 118; let y0 = 0, x0 = 0, on = false, pulling = false, d = 0, tip = null, busy = false;
  const top = () => (W.scrollY || D.documentElement.scrollTop || 0) <= 0;
  const typing = () => [document, D].some(q => { const a = q.activeElement; return a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && !/^(checkbox|radio|button)$/.test(a.type || ""); });
  function skip(t) {   /* somewhere a downward swipe already means something else */
    if (!t || !t.closest || t.closest("input,textarea,select,canvas,iframe,video,[contenteditable],[data-nopull],#parkArea,#mmCard")) return true;
    for (let e = t; e && e !== document.body && e !== document.documentElement; e = e.parentElement) {
      const c = getComputedStyle(e); if (c.position === "fixed") return true;
      if (/(auto|scroll)/.test(c.overflowY) && e.scrollHeight > e.clientHeight + 4) return true;
      if (c.touchAction === "none") return true; }
    return false; }
  function draw() {
    if (!tip) { tip = D.createElement("div"); tip.setAttribute("role", "status");
      tip.style.cssText = "position:fixed;left:50%;z-index:2147480000;width:42px;height:42px;margin-left:-21px;display:grid;place-items:center;background:var(--surface,#fffdf6);color:var(--ink,#1c1a16);border:1.5px solid var(--rule,#1c1a16);box-shadow:3px 3px 0 var(--pop,#ffd84d);pointer-events:none";
      tip.innerHTML = '<svg width="22" height="22" viewBox="0 0 11 11" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true"><path d="M3 1h4v1H3zM2 2h1v1H2zM1 3h1v4H1zM2 7h1v1H2zM3 8h4v1H3zM7 7h1v1H7zM8 5h1v2H8zM7 2h1v1H7zM8 1h1v3H8zM6 3h2v1H6z"/></svg>'; }
    if (!tip.isConnected) D.body.append(tip);
    const h = D.querySelector("header.top"), b = h ? Math.max(0, h.getBoundingClientRect().bottom) : 0, k = Math.min(1, d / GO);
    tip.style.top = Math.round(b - 46 + d * .62) + "px"; tip.style.opacity = String(Math.min(1, d / 40)); tip.firstChild.style.transform = "rotate(" + Math.round(d * 3) + "deg)";
    tip.style.background = k >= 1 ? "var(--pop,#ffd84d)" : "var(--surface,#fffdf6)"; tip.style.color = k >= 1 ? "#1c1a16" : "var(--ink,#1c1a16)"; }
  const end = () => { on = pulling = false; d = 0; if (tip && !busy) tip.remove(); };
  document.addEventListener("touchstart", e => { on = false; if (busy || e.touches.length !== 1 || !top() || typing() || skip(e.target)) return; on = true; pulling = false; y0 = e.touches[0].screenY; x0 = e.touches[0].screenX; }, { passive: true });
  document.addEventListener("touchmove", e => { if (!on) return; if (e.touches.length !== 1) return end();
    const dy = e.touches[0].screenY - y0, dx = Math.abs(e.touches[0].screenX - x0);
    if (!pulling) { if (dy < -4 || dx > 12 && dx > dy || !top()) return end(); if (dy < 12) return; pulling = true; y0 += 12; return; }
    if (dy <= 0 || !top()) return end();
    if (e.cancelable) e.preventDefault(); d = Math.min(MAX, (dy - 12 > 0 ? dy - 12 : 0) * .62); draw(); }, { passive: false });
  document.addEventListener("touchend", () => { if (!on) return; if (!pulling || d < GO) return end();
    busy = true; on = false; tip.setAttribute("aria-label", "Refreshing"); d = 76; draw(); try { tip.firstChild.animate([{ transform: "rotate(0)" }, { transform: "rotate(360deg)" }], { duration: 700, iterations: Infinity }); } catch (e) {}
    W.dispatchEvent(new W.Event("cs-pull")); setTimeout(() => (window.__csPullGo || (() => W.location.reload()))(), 250);
    setTimeout(() => { busy = false; end(); }, 12000); }, { passive: true });
  document.addEventListener("touchcancel", end, { passive: true });
})();
