#!/usr/bin/env python3
"""The security line (Content-Security-Policy) in the head of Noa's two admin pages (Dec 24 2026).
The browser runs only Hibi's own scripts there: every inline <script> has its fingerprint (sha256) in the list, and on…="" attributes never run.
So hidden code inside a member's data can't run, even if a place forgets to escape it.
Run by build/build.sh, so the list always matches the page:  python3 tools/csp.py          (updates the pages)
                                                            python3 tools/csp.py check    (fails if a page is out of date)"""
import base64, hashlib, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGES = ["private-students.html", "members.html"]
bad = 0
for p in PAGES:
    f = os.path.join(ROOT, p); s = open(f, encoding="utf-8").read()
    hs = []
    for m in re.finditer(r"<script(?![^>]*\bsrc=)[^>]*>(.*?)</script>", s, re.S):
        h = "'sha256-" + base64.b64encode(hashlib.sha256(m.group(1).encode("utf-8")).digest()).decode() + "'"
        if h not in hs: hs.append(h)
    src = "script-src 'self' https://apis.google.com https://www.gstatic.com https://www.google.com https://login.hibi.cl " + " ".join(hs)
    tag = f'<meta http-equiv="Content-Security-Policy" content="{src}; object-src \'none\'; base-uri \'self\'">'
    old = re.search(r'<meta http-equiv="Content-Security-Policy"[^>]*>\n?', s)
    new = s.replace(old.group(0), tag + "\n") if old else s.replace('<meta charset="utf-8">\n', '<meta charset="utf-8">\n' + tag + "\n", 1)
    if tag not in new: print("csp: no place for the line in", p); bad = 1; continue
    if new != s:
        if len(sys.argv) > 1 and sys.argv[1] == "check": print("csp: out of date in", p, "(run python3 tools/csp.py)"); bad = 1
        else: open(f, "w", encoding="utf-8").write(new)
if not bad: print("csp: ok")
sys.exit(bad)
