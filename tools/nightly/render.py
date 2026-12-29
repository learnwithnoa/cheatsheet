"""Turns a summary for Noa into the picture at the top of the email.

    python3 tools/nightly/render.py summary.json out.png

Look: Hibi Tech Grunge notebook. Light paper if it's between 6:00 and 19:59 in Chile when this runs, night paper after that
(Noa, Dec 22 2026: the picture matches the time the email arrives). "theme": "day" | "night" forces one.

summary.json:
{"kind": "nightly" | "afternoon" | "club" | "kickoffs" | "ideas" | "sweep" | "backup" | "morning" | "money",   (title, icon and box names; missing = nightly)
 "date": "Thursday, November 19",
 "forYou":  [{"t": "action, short", "d": "detail (optional)", "msg": "a message he can copy (optional)", "link": "short note on where the link is (optional)"}],
 "failed":  [{"t": "step", "d": "what went wrong"}],
 "coming":  [{"when": "Fri 20", "t": "heads-up"}],              (short day like "Fri 20"; same day in a row = one box)
 "done":    [{"k": "Classes", "v": "3 logged (Pascal, Laura, Jhon)"}],   (k = one short word)
 "checked": ["payments", "access requests"]}
Club ideas (kind "ideas"): "note": one short line about the week, "ideas": [{"when": "Mon 21", "name": "Deep Dive Monday", "d": "short note (optional)",
   "options": [{"k": "A", "t": "short title", "d": "one or two short lines"}]}]   (no options = already decided, dashed box)
Sweep (kind "sweep"): "count": changes since the last sweep (on the yellow note); "done" = the biggest changes (k = one word like Practice, Club, Home).
Morning (kind "morning", Dec 26 2026): "note": one short line, "classes": [{"when": "8:00", "name": "Bayron", "tag": "A2–B1", "kind": "class" | "kickoff",
   "rows": [{"k": "Last class", "v": "one or two short lines"}, {"k": "Homework", ...}, {"k": "Promised", "v": "...", "hot": true}, {"k": "Start with", ...}]}] in time order (hot = yellow, only for
   what he must not forget; k max 10 letters), "done": [{"k": "Club", "v": "20:00 Deep Dive Monday"}]. Money (kind "money"): forYou = what needs him, "done" = the month's numbers (k = one word).
Always comes out under 4 MB (Gmail takes 10 MB at most; on Dec 29 2026 a day with 9 meetings went over and the email had no picture): fewer colours first, then a smaller size.
Empty lists are left out. Nothing in the picture can be copied or clicked: repeat messages and links as text under it.
"""
import datetime, json, os, sys
from zoneinfo import ZoneInfo
from playwright.sync_api import sync_playwright

here = os.path.dirname(os.path.abspath(__file__))
data = json.load(open(sys.argv[1], encoding="utf-8"))
out = os.path.abspath(sys.argv[2])
data.setdefault("kind", "nightly")
hour = datetime.datetime.now(ZoneInfo("America/Santiago")).hour
night = data["theme"] == "night" if data.get("theme") in ("day", "night") else not 6 <= hour < 20
LIMIT = 4_000_000
def lighter(path):   # the paper grain makes a full-colour PNG huge; a palette looks the same and weighs a fraction
    try: from PIL import Image
    except ImportError: return
    im = Image.open(path).convert("RGB")
    for n in (256, 128, 64):
        im.quantize(n, dither=Image.Dither.NONE).save(path, optimize=True)
        if os.path.getsize(path) <= LIMIT: return
def draw(b, scale):
    pg = b.new_page(viewport={"width": 600, "height": 400}, device_scale_factor=scale)
    errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.add_init_script("window.DATA = " + json.dumps(data, ensure_ascii=False) + "; window.NIGHT = " + json.dumps(night) + ";")
    pg.goto("file://" + os.path.join(here, "card.html"))
    pg.wait_for_function("document.fonts.status === 'loaded'")
    pg.wait_for_timeout(300)
    wide = pg.evaluate("document.documentElement.scrollWidth > 600")
    pg.screenshot(path=out, full_page=True)
    pg.close(); lighter(out)
    return errs, wide
with sync_playwright() as p:
    b = p.chromium.launch()
    for scale in (2, 1.5, 1.2, 1):
        errs, wide = draw(b, scale)
        if errs or os.path.getsize(out) <= LIMIT: break
    b.close()
if errs: sys.exit("error: " + errs[0])
print("ok:", out, "night" if night else "day", f"{os.path.getsize(out)/1e6:.1f} MB", "(something is too wide)" if wide else "")
