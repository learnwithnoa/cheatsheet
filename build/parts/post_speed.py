# Dec 16 2026 (Noa, Hibi speed sweep): runs after the live board post script.
# 1. Fonts: only Space Mono up front (Saira comes from 002-theme-early). Lexend was the pre-3.0 font; Nunito is only
#    for the club live board viewer, so it loads the first time a board opens.
# 2. buddy.js loads a moment after the page instead of with it (it catches up on sign-in itself, see buddy.js).
import sys, re
p = sys.argv[1]; s = open(p, encoding="utf-8").read()

old = re.search(r'<link rel="stylesheet" href="https://fonts\.googleapis\.com/css2\?family=Lexend[^"]*">', s)
assert old, "font link not found"
s = s.replace(old.group(0), '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&display=swap">', 1)

m = re.search(r'<script src="(buddy\.js\?v=\d+)" defer></script>', s)
assert m, "buddy.js tag not found"
loader = ('<script>/* buddy.js: after the page has loaded (Dec 16 2026) + Nunito only when a club live board opens */'
          '(function(){ function add(){ if(document.getElementById("bdJs")) return; var x=document.createElement("script"); x.id="bdJs"; x.src="' + m.group(1) + '"; document.body.appendChild(x); }'
          ' function later(){ (window.requestIdleCallback||function(f){ setTimeout(f,300); })(add,{timeout:1500}); }'
          ' if(document.readyState==="complete") later(); else window.addEventListener("load",later);'
          ' var nu=0; try{ new MutationObserver(function(ms){ if(nu) return; if(document.querySelector(".lb-ov")){ nu=1; var l=document.createElement("link"); l.rel="stylesheet"; l.href="https://fonts.googleapis.com/css2?family=Nunito:wght@600;700;800;900&display=swap"; document.head.appendChild(l); } }).observe(document.body,{childList:true}); }catch(e){} })();</script>')
s = s.replace(m.group(0), loader, 1)
open(p, "w", encoding="utf-8").write(s)
