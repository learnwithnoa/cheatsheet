#!/usr/bin/env python3
"""Weekly club Instagram story for Noa's English Club, 1080x1920 PNG, Hibi Tech Grunge look
(paper + dots + grain, Saira + Space Mono, square corners, pop yellow). Noa chose this design on Dec 14 2026
("option B": centered logo, Miki saying "Chile time, join when you can, no prep needed!", centered yellow CTA).
The old light "Daylight" version is render_old_daylight.py.

  python3 render.py week.json out.png

week.json:
{
  "week": "Dec 14–18",                            // shown in the black tag: "This week · <week> · on Zoom"
  "title": "Friends, comfort", "title_ul": "& cheese.",   // headline; title_ul gets the yellow highlighter (put a line break before it with "br": true)
  "br": true,                                     // optional: title_ul on its own line (default true)
  "lead": "One short line about the week (max ~45 characters)",
  "classes": [                                    // 2-4 cards in order
    {"kind": "mon", "day": "MON", "n": 14, "ico": "🧩", "name": "Deep Dive Monday", "time": "20:00",
     "dur": 90, "topic": "Short topic (max ~26 characters)", "desc": "One line, max ~50 characters"}
  ],                                              // kind mon/tue/wed/thu/fri/special sets the stripe colour; "off": true = cancelled
  "next": ["🎅 Mon 21: Secret Santa", "🎬 Tue 22: Movie Night"],   // optional sticky note "NEXT WEEK" (max 3 short lines)
  "cta": "Responde CLUB a esta historia 👋", "cta_sub": "2 semanas gratis para nuevos miembros"   // optional
}
Needs Python Playwright with its Chromium (preinstalled in Claude's sandbox).
Prints {"ok": true/false, "out": ..., "overlap": bool, "cut": [texts that didn't fit]}. If ok is false, shorten the texts and run again.
"""
import html, json, os, sys
from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
STRIPE = {"mon": "var(--b)", "tue": "var(--p)", "wed": "var(--p)", "thu": "var(--b)", "fri": "var(--l)", "special": "var(--pop)"}

CSS = r"""
@font-face{font-family:Saira;font-weight:300;src:url(fonts/saira-latin-300-normal.woff2)}
@font-face{font-family:Saira;font-weight:500;src:url(fonts/saira-latin-500-normal.woff2)}
@font-face{font-family:Saira;font-weight:600;src:url(fonts/saira-latin-600-normal.woff2)}
@font-face{font-family:Saira;font-weight:700;src:url(fonts/saira-latin-700-normal.woff2)}
@font-face{font-family:SM;font-weight:400;src:url(fonts/space-mono-latin-400-normal.woff2)}
@font-face{font-family:SM;font-weight:700;src:url(fonts/space-mono-latin-700-normal.woff2)}
:root{--bg:#E8E6DF;--sf:#F3F1EA;--ink:#1A1A1A;--mu:#55524A;--pop:#F2D21B;--l:#C6FF00;--p:#FF3EA5;--b:#4F73FF}
*{box-sizing:border-box;margin:0}
body{width:1080px;height:1920px;background:var(--bg);font-family:Saira;color:var(--ink);position:relative;overflow:hidden}
.dots{position:absolute;inset:0;background-image:radial-gradient(#b9b5aa 2.2px,transparent 2.6px);background-size:40px 40px;background-position:20px 20px}
.margin{position:absolute;top:0;bottom:0;left:92px;width:3px;background:#e2726b;opacity:.7}
.grain{position:absolute;inset:0;opacity:.25;mix-blend-mode:multiply;pointer-events:none;background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .1  0 0 0 0 .1  0 0 0 0 .1  0 0 0 .55 0'/></filter><rect width='300' height='300' filter='url(%23n)'/></svg>")}
.wrap{position:absolute;inset:0;padding:40px 84px 0 140px}
.handle{font:700 26px SM;letter-spacing:.22em;text-transform:uppercase;text-align:center;margin-left:-56px}
.top{position:relative;display:flex;justify-content:center;margin:0 0 0 -56px}
.logo{width:430px;mix-blend-mode:multiply}
.tag{display:inline-block;margin-top:18px;background:var(--ink);color:var(--sf);font:700 25px SM;letter-spacing:.12em;text-transform:uppercase;padding:14px 22px}
h1{margin-top:24px;font:300 82px/1 Saira;text-transform:uppercase;letter-spacing:-.01em}
h1 em{font-style:normal;font-weight:500;background:linear-gradient(transparent 58%,var(--pop) 58%,var(--pop) 92%,transparent 92%);padding:0 6px}
.px{display:inline-flex;gap:6px;margin-left:16px;vertical-align:middle}.px i{width:18px;height:18px;display:block}
.lead{margin-top:22px;font:400 28px SM;color:var(--mu);text-transform:uppercase;letter-spacing:.04em;white-space:nowrap;overflow:hidden}
.cards{margin-top:34px;display:flex;flex-direction:column;gap:18px}
.c{position:relative;display:flex;gap:28px;align-items:stretch;background:var(--sf);border:2px dashed var(--ink);box-shadow:6px 7px 0 rgba(26,26,26,.16)}
.c::before{content:"";position:absolute;left:-2px;right:-2px;top:-2px;height:10px;background:var(--s)}
.c.off{opacity:.45}.c.off .tp{text-decoration:line-through}
.d{width:150px;flex:none;background:var(--ink);color:var(--sf);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:18px 0}
.d small{font:700 24px SM;letter-spacing:.2em}.d b{font:700 76px/1 Saira}
.t{padding:22px 26px 18px 0;flex:1;min-width:0}
.n{font:700 22px SM;letter-spacing:.12em;text-transform:uppercase;color:var(--mu);white-space:nowrap;overflow:hidden;padding-right:240px}
.tp{font:600 46px/1.08 Saira;margin-top:6px;white-space:nowrap;overflow:hidden}
.ds{font:400 28px/1.3 Saira;color:#3a3833;margin-top:8px;white-space:nowrap;overflow:hidden}
.tm{position:absolute;top:20px;right:22px;font:700 22px SM;background:var(--pop);border:2px solid var(--ink);padding:4px 12px}
.row{position:relative;display:flex;justify-content:space-between;align-items:flex-start;margin-top:22px}
.who{position:relative;display:flex;align-items:center;gap:30px}
.miki{width:150px;height:165px;flex:none}
.bub{position:relative;background:var(--sf);border:2px solid var(--ink);padding:14px 18px;font:700 22px/1.35 SM;text-transform:uppercase;box-shadow:4px 5px 0 rgba(26,26,26,.16)}
.bub::before{content:"";position:absolute;left:-14px;top:30px;width:22px;height:22px;background:var(--sf);border-left:2px solid var(--ink);border-bottom:2px solid var(--ink);transform:rotate(45deg)}
.note{position:relative;width:350px;margin-right:-10px;transform:rotate(3deg);background:#FFF3A8;padding:24px 26px;box-shadow:4px 6px 0 rgba(26,26,26,.15);font:500 26px/1.25 Saira}
.note::before{content:"";position:absolute;top:-16px;left:110px;width:110px;height:30px;background:rgba(198,255,0,.75);transform:rotate(-4deg)}
.note b{font:700 21px SM;letter-spacing:.1em;display:block;margin-bottom:6px}
.sp{position:absolute;z-index:7}
.cta{position:absolute;left:140px;right:84px;bottom:60px;background:var(--pop);border:3px solid var(--ink);box-shadow:8px 9px 0 var(--ink);padding:26px 24px;text-align:center}
.cta b{display:block;font:700 40px Saira;white-space:nowrap;text-transform:uppercase}.cta b i{font-style:normal;background:var(--ink);color:var(--pop);padding:0 12px;margin:0 4px}.cta span{font:700 26px SM;letter-spacing:.06em;text-transform:uppercase}
"""


def spark(c, size, x, y):
    return (f'<svg class="sp" style="width:{size}px;height:{size}px;left:{x}px;top:{y}px" viewBox="0 0 7 7" shape-rendering="crispEdges" '
            f'xmlns="http://www.w3.org/2000/svg"><rect x="3" y="0" width="1" height="7" fill="{c}"/><rect x="0" y="3" width="7" height="1" fill="{c}"/>'
            f'<rect x="2" y="2" width="3" height="3" fill="{c}"/></svg>')


def build(d):
    e = lambda x: html.escape(str(x or ""))
    miki = open(os.path.join(HERE, "miki-crown.svg"), encoding="utf-8").read().replace('<svg class="bd-svg"', '<svg class="miki" xmlns="http://www.w3.org/2000/svg"')
    cards = []
    for c in d.get("classes", []):
        cards.append(f'<div class="c{" off" if c.get("off") else ""}" style="--s:{STRIPE.get(c.get("kind"), "var(--pop)")}"><div class="d"><small>{e(c.get("day"))}</small><b>{e(c.get("n"))}</b></div>'
                     f'<div class="t"><div class="n">{e(c.get("ico"))} {e(c.get("name"))}</div><div class="tp">{e(c.get("topic"))}</div><div class="ds">{e(c.get("desc"))}</div></div>'
                     f'<div class="tm">{e(c.get("time"))}{(" · " + e(c.get("dur")) + " min") if c.get("dur") else ""}</div></div>')
    nxt = d.get("next") or []
    note = f'<div class="note"><b>NEXT WEEK</b>{"<br>".join(e(x) for x in nxt[:3])}</div>' if nxt else ""
    title = e(d.get("title")) + ("<br>" if d.get("br", True) else " ") + (f'<em>{e(d.get("title_ul"))}</em>' if d.get("title_ul") else "")
    Y, P, B, L = "#F2D21B", "#FF3EA5", "#4F73FF", "#9BD000"
    return f"""<!doctype html><html><head><meta charset="utf-8"><style>{CSS}</style></head><body><div class="dots"></div><div class="margin"></div>
<div class="wrap">
<div class="top"><img class="logo" src="nec-logo.png"></div>
<div class="tag">This week · {e(d.get("week"))} · on Zoom</div>
<h1>{title}<span class="px"><i style="background:var(--l)"></i><i style="background:var(--p)"></i><i style="background:var(--b)"></i></span></h1>
<div class="lead">{e(d.get("lead"))}</div>
<div class="cards">{"".join(cards)}</div>
<div class="row"><div class="who">{miki}<div class="bub">Chile time ✨<br>join when you can,<br>no prep needed!</div>
{spark(Y,34,-20,-24)}{spark(B,22,110,-10)}{spark(P,24,140,150)}</div>{note}</div></div>
<div class="grain"></div>
<div class="cta"><b>{e(d.get("cta") or "Responde CLUB a esta historia 👋").replace("CLUB","<i>CLUB</i>")}</b><span>{e(d.get("cta_sub") or "2 semanas gratis para nuevos miembros")}</span></div>
</body></html>"""


def main(src, out):
    d = json.load(open(src, encoding="utf-8"))
    page = os.path.join(HERE, "_story_render.html")
    open(page, "w", encoding="utf-8").write(build(d))
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(viewport={"width": 1080, "height": 1920})
        pg.goto("file://" + page)
        pg.evaluate("document.fonts.ready")
        pg.wait_for_timeout(500)
        check = pg.evaluate("""()=>{const r=document.querySelector('.row').getBoundingClientRect(), c=document.querySelector('.cta').getBoundingClientRect();
              const cut=[...document.querySelectorAll('.tp,.ds,.n,.lead')].filter(x=>x.scrollWidth>x.clientWidth+1).map(x=>x.textContent.trim().slice(0,40));
              return {overlap: r.bottom > c.top - 20, cut}}""")
        pg.screenshot(path=out)
        b.close()
    os.remove(page)
    print(json.dumps({"ok": not check["overlap"] and not check["cut"], "out": out, **check}, ensure_ascii=False))


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
