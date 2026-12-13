# Builds Hibi's page (called by build.sh). Since Nov 20 2026 the source is build/src (see assemble.py),
# plus optional patch steps listed in parts/step19.py.
import re, sys, os, time, json
from assemble import assemble
_bid = time.strftime("%Y%m%d%H%M%S")          # build number: open tabs compare it with version.json to offer a refresh
# Dec 13 2026: normal updates refresh quietly. For a must-have fix, run `date +%Y%m%d%H%M%S > build/MUST_UPDATE` before building:
# open tabs older than that then show the "Hibi just got an update" bar.
try: _must = open('MUST_UPDATE').read().strip()
except Exception: _must = ""
open('../version.json', 'w').write(json.dumps({"v": _bid, **({"must": _must} if _must else {})}) + "\n")
s = assemble(_bid)
def R(old, new, cnt=1):
    global s
    assert s.count(old) == cnt, (s.count(old), old[:80]); s = s.replace(old, new)
exec(open('parts/step19.py').read())

page=s
head='''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<!-- Dec 7 2026 (LIGHT_REDIRECT): visitors who never signed in on this device get the light landing page (bienvenida.html, made by parts/post_zz_light.py),
     so they don't download the whole app. Members, links with a #page or ?option, the installed app and Google's sign-in return all stay here. -->
<script>(function(){try{if(window.top!==window)return;var p=location.pathname;if(!(p.slice(-1)==="/"||p.slice(-11)==="/index.html"))return;if(location.hash&&location.hash!=="#")return;
var q=(location.search||"").slice(1).split("&").filter(function(x){return x&&!/^(utm_[a-z]+|fbclid|igshid|gclid|ref)=/.test(x);});if(q.length)return;
if(localStorage.getItem("ncs-sync-uid")||localStorage.getItem("cs-full")==="1")return;if(sessionStorage.getItem("cs-guest")||sessionStorage.getItem("cs-viewas"))return;
var ra=+sessionStorage.getItem("cs-redir-at")||0;if(Date.now()-ra<6e5)return;if((window.matchMedia&&matchMedia("(display-mode: standalone)").matches)||navigator.standalone)return;
if(/^(localhost|127\\.0\\.0\\.1)$/.test(location.hostname)&&localStorage.getItem("cs-test-light")!=="1")return;
location.replace("bienvenida.html"+location.search);}catch(e){}})();</script>
<meta name="description" content="Clases de inglés online 1:1 por Zoom y un club de conversación en grupos pequeños, con Noa, coach nativo de inglés en Santiago. Kickoff gratis de 30 minutos o 2 semanas gratis en el club.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://hibi.cl/">
<meta property="og:title" content="Habla inglés sin congelarte · Clases 1:1 y club de conversación con Noa">
<meta property="og:description" content="Clases 1:1 por Zoom, un club de conversación (B1–C1) y Hibi, una app para practicar un poco cada día. Kickoff gratis o 2 semanas gratis en el club.">
<meta property="og:image" content="https://hibi.cl/img/lp/noa.jpg">
<meta property="og:locale" content="es_CL">
<meta name="twitter:card" content="summary_large_image">
<!-- Cloudflare Web Analytics (Dec 7 2026; no cookies). Skipped in the teacher pages' top-bar frame (?tb=1) so it isn't counted twice. -->
<script>if(!/[?&]tb=1/.test(location.search)){var s=document.createElement('script');s.type='module';s.src='https://static.cloudflareinsights.com/beacon.min.js';s.setAttribute('data-cf-beacon','{"token": "12c029f614dd42dd95ef2d431d6a284c"}');document.head.appendChild(s);}</script>
<link rel="icon" href="favicon-32.png?v=3" sizes="32x32" type="image/png">
<style>:root{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}body{margin:0;font:14px system-ui,-apple-system,"Segoe UI",sans-serif}img{max-width:100%}[hidden]{display:none!important}</style>
</head>
<body data-auth="out">
<script>try{if(localStorage.getItem("ncs-sync-uid"))document.body.dataset.auth="in";}catch(e){}</script>
'''
cloud=open('cloud.js').read()
head=head.replace('</head>',open('parts/comfort_early.html').read()+'</head>')
out=head+page+'\n<script type="module">\n'+cloud+'\n</script>\n</body>\n</html>\n'
import hibi
out = hibi.rename(out)
out = out.replace('</style>', '.brand-row{font-style:normal;display:flex;align-items:baseline;gap:7px;min-width:0}.kj{font:700 15px "Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans JP","Yu Gothic",sans-serif;color:var(--muted);letter-spacing:.06em;white-space:nowrap}footer .kj{font-size:inherit;font-weight:600}.brand .brand-row>span{font-size:26px}.brand .kj{font-size:17px}@media (max-width:480px){.brand .brand-row>span{font-size:21px}.brand .kj{font-size:14px}}\n</style>', 1)
open('site/index.html','w').write(out)
print("ok", len(out))
