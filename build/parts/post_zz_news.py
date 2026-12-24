# Dec 24 2026: What's new keeps only the updates of the last two weeks (at least 8) in the page; the older ones become a
# "lazy piece" that loads when someone taps "Show older updates" (src/scripts/000-lazy-pieces.js). Runs after post_118.py.
import sys, subprocess, json
p = sys.argv[1]; s = open(p, encoding="utf-8").read()
a = "const CHANGELOG=[\n"; assert s.count(a) == 1
i = s.index(a) + len("const CHANGELOG="); j = s.index("\n];", i) + 2
js = r'''const L=eval(require("fs").readFileSync(0,"utf8")), T=e=>Date.parse(e.date)||0, cut=T(L[0])-14*864e5;
let n=L.findIndex((e,i)=>i>=8&&T(e)&&T(e)<cut); if(n<0) n=L.length; const J=x=>JSON.stringify(x);
process.stdout.write(J([J(L.slice(0,n)),J(L.slice(n)),n,L.length]));'''
new, old, n, tot = json.loads(subprocess.run(["node", "-e", js], input=s[i:j], check=True, capture_output=True, encoding="utf-8").stdout)
s = s[:i] + new + s[j:]
k = s.index('<script type="text/plain" data-lazy="banks">')
s = s[:k] + '<script type="text/plain" data-lazy="news">window.__lzGot("news",function(){ return ' + old + '; });</script>' + s[k:]
open(p, "w", encoding="utf-8").write(s)
print(f"what's new: {n} of {tot} updates in the page")
