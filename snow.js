/* Hibi snow (Noa, Dec 21 2026): light snow falling over the whole site in winter weeks, with a switch in the footer.
   Season: Dec 15 – Jan 6 (Chile is in summer, it's for the holidays). Off by default for anyone whose device asks for
   less motion, in Simple mode and on printed pages. The choice is saved on the device (cs-snow = "on" / "off").
   Any button with [data-snow] toggles it and shows its state (the app footer and the landing footer both have one). */
(function () {
  "use strict";
  if (window.csSnow) return;
  const d = new Date(), m = d.getMonth(), day = d.getDate();
  const SEASON = (m === 11 && day >= 15) || (m === 0 && day <= 6);
  const get = () => { try { return localStorage.getItem("cs-snow"); } catch (e) { return null; } };
  const set = v => { try { localStorage.setItem("cs-snow", v); } catch (e) {} };
  const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("cs-simple");
  const wanted = () => { const v = get(); return v ? v === "on" : !calm(); };
  let cv = null, cx = null, flakes = [], raf = 0, running = false, k = 1, kTo = 1, fadeStop = false;   /* k = how visible the snow is (fades in and out) */
  function size() {
    if (!cv) return; const r = Math.min(devicePixelRatio || 1, 2);
    cv.width = innerWidth * r; cv.height = innerHeight * r;
    const n = Math.round(Math.min(70, innerWidth / 18));
    flakes = Array.from({ length: n }, () => ({ x: Math.random() * cv.width, y: Math.random() * cv.height, r: (Math.random() * 1.8 + 0.9) * r, s: (Math.random() * 0.45 + 0.3) * r, w: Math.random() * 6.28, a: Math.random() * 0.35 + 0.55 }));
  }
  function frame() {
    if (!running) return;
    cx.clearRect(0, 0, cv.width, cv.height);
    /* Dec 21 2026 (Noa): turning it off fades it out over ~2 s (so you see the switch did something); turning it on fades it in */
    if (k !== kTo) { k += (kTo > k ? 1 : -1) * 0.009; if (Math.abs(k - kTo) < 0.01) k = kTo; }
    if (fadeStop && k <= 0) { fadeStop = false; stop(); return; }
    const dark = document.documentElement.classList.contains("dark") || document.documentElement.getAttribute("data-rdt") === "night" || document.documentElement.getAttribute("data-theme") === "dark";
    /* on light paper (light, sepia, unicorn) plain white flakes vanished: they get a cool grey-blue edge and a soft shadow */
    const pr = Math.min(devicePixelRatio || 1, 2);
    cx.fillStyle = "#fff"; cx.shadowColor = dark ? "transparent" : "rgba(40,55,80,.45)"; cx.shadowBlur = dark ? 0 : 3 * pr;
    cx.strokeStyle = "rgba(70,95,130,.55)"; cx.lineWidth = 0.9 * pr;
    for (const f of flakes) {
      f.y += f.s; f.w += 0.012; f.x += Math.sin(f.w) * 0.3;
      if (f.y > cv.height + 4) { f.y = -4; f.x = Math.random() * cv.width; }
      cx.globalAlpha = f.a * k; cx.beginPath(); cx.arc(f.x, f.y, dark ? f.r : f.r * 1.15, 0, 6.283); cx.fill(); if (!dark) cx.stroke();
    }
    cx.globalAlpha = 1; raf = requestAnimationFrame(frame);
  }
  function start() {
    if (!SEASON) return; if (running && !fadeStop) return;
    if (!cv) {
      cv = document.createElement("canvas"); cv.id = "csSnow"; cv.setAttribute("aria-hidden", "true");
      cv.style.cssText = "position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:9990";
      document.body.appendChild(cv); cx = cv.getContext("2d"); addEventListener("resize", size);
    }
    fadeStop = false; kTo = 1; if (running) return; cv.style.display = ""; size(); running = true; frame();
  }
  function fadeOut() { if (!running) { stop(); return; } if (calm()) { stop(); return; } kTo = 0; fadeStop = true; }
  function stop() { running = false; fadeStop = false; k = 0; kTo = 1; cancelAnimationFrame(raf); if (cv) { cx.clearRect(0, 0, cv.width, cv.height); cv.style.display = "none"; } }
  function paint() { paintAs(running && !fadeStop); }
  function paintAs(on) {
    document.querySelectorAll("[data-snow]").forEach(b => {
      b.hidden = !SEASON;
      b.setAttribute("aria-pressed", String(on));
      const es = b.getAttribute("data-snow") === "es";   /* data-snow="es" on the Spanish landing */
      b.textContent = (es ? "❄ Nieve: " : "❄ Snow: ") + (on ? (es ? "sí" : "on") : (es ? "no" : "off"));
    });
  }
  function apply() { if (SEASON && wanted()) start(); else stop(); paint(); }
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-snow]"); if (!b) return;
    e.preventDefault(); const was = running && !fadeStop; set(was ? "off" : "on");
    if (was) { fadeOut(); paintAs(false); } else { if (!running) k = 0; start(); paintAs(true); }
  });
  document.addEventListener("visibilitychange", () => { if (document.hidden) { if (running) { running = false; cancelAnimationFrame(raf); } } else if (SEASON && wanted() && cv && cv.style.display !== "none") { running = true; frame(); } });
  window.csSnow = { season: SEASON, on: () => running && !fadeStop, paint, apply };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply); else apply();
  /* Simple mode can change after load */
  try { new MutationObserver(() => { if (!get()) apply(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] }); } catch (e) {}
})();
