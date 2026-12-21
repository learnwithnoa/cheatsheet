# Dec 7 2026: a light landing page for visitors (bienvenida.html).
# Visitors from Instagram used to download the whole Hibi app (~3 MB, 12,000 page elements) just to see the landing page.
# This writes bienvenida.html: the same landing (the 012 script, unchanged) with only the CSS it uses, and no app.
# index.html sends signed-out visitors there (see LIGHT_REDIRECT in build_site.py); the address bar keeps showing hibi.cl/.
# "Entrar a Hibi" on the light page goes back to the full app with ?entrar=1, which starts the Google sign-in right away.
import sys, os, re, glob
path = sys.argv[1]
root = os.path.dirname(os.path.abspath(path))
B = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
s = open(path, encoding="utf-8").read()

# ---- CSS: keep only the rules the landing uses ----
css = "\n".join(re.findall(r"<style[^>]*>(.*?)</style>", s, re.S))
css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
KEEP_TOK = re.compile(r"\.lp\b|lp-|\bag-|authGate|agNew|agTitle|bd-shiny|cs-out-guess|ag-lock|pkx|\bpk-")
BASE = {"", "body", "*", "*::before", "*::after", "*,*::before,*::after", "button", "a", "input", "select", "textarea", "img", "svg",
        "h1", "h2", "h3", "h4", "p", "ol", "ul", "li", "details", "summary", "::selection", "small", "b", "strong", "label", "form", "[hidden]", "body::before", "body::after", "body :not(img)", "blockquote", "figcaption"}
PREFIX = re.compile(r"^(?:html|:root)?(?:\.rd|\.cs-out-guess|\[data-[\w-]+(?:[~|^$*]?=\"?[\w-]*\"?)?\]|:not\([^)]*\)|:root)*\s*")
def keep_sel(sel):
    sel = sel.strip()
    if KEEP_TOK.search(sel): return True
    rest = PREFIX.sub("", sel, count=1).strip()
    if rest in BASE: return True
    if rest.startswith(("body :not(img)", "body *:not(img)", "input", "select", "details", "button:not")): return True
    if sel in (":root", "html") or re.fullmatch(r"(?:html|:root)(?:\.rd|\[data-[^\]]+\]|:not\([^)]*\))*", sel): return True
    return False
def split_sel(sel):
    out, d, cur = [], 0, ""
    for ch in sel:
        if ch in "([": d += 1
        if ch in ")]": d -= 1
        if ch == "," and d == 0: out.append(cur); cur = ""
        else: cur += ch
    out.append(cur); return out
def walk(t):
    res, i, n = [], 0, len(t)
    while i < n:
        a = t.find("{", i)
        if a < 0: break
        head = t[i:a].strip()
        # find matching brace
        d, j = 1, a + 1
        while j < n and d:
            if t[j] == "{": d += 1
            elif t[j] == "}": d -= 1
            j += 1
        body = t[a + 1:j - 1]
        if head.startswith("@"):
            hl = head.lower()
            if hl.startswith(("@media", "@supports", "@layer", "@container")):
                inner = walk(body)
                if inner: res.append(head + "{" + inner + "}")
            elif hl.startswith(("@font-face", "@keyframes", "@-webkit-keyframes", "@property")):
                res.append(head + "{" + body + "}")
        elif head:
            sels = [x for x in split_sel(head) if keep_sel(x)]
            if sels: res.append(",".join(x.strip() for x in sels) + "{" + body + "}")
        i = j
    return "".join(res)
light_css = walk(css)
light_css = re.sub(r"\s*\n\s*", "\n", light_css)

# ---- head: the same meta tags, icons, fonts and visitor stats as index.html ----
head = s[:s.find("</head>")]
metas = "\n".join(re.findall(r"<meta (?:name|property)=\"(?:description|og:[\w:]+|twitter:\w+|theme-color)\"[^>]*>", head))
icons = "\n".join(re.findall(r"<link rel=\"(?:icon|apple-touch-icon|manifest)\"[^>]*>", s[:s.find("<body")]))
title = re.search(r"<title>.*?</title>", s).group(0)
fonts = "\n".join(sorted(set(re.findall(r"<link rel=\"stylesheet\" href=\"https://fonts\.googleapis[^\"]*\">", s))))
beacon = re.search(r"<!-- Cloudflare Web Analytics.*?</script>", head, re.S)
beacon = beacon.group(0) if beacon else ""

# ---- the landing script itself (unchanged) ----
src = open(glob.glob(os.path.join(B, "src", "scripts", "012-*.js"))[0], encoding="utf-8").read()
F = re.search(r'apiKey: "([^"]+)"', open(os.path.join(B, "cloud.js"), encoding="utf-8").read()).group(1)
proj = re.search(r'projectId: "([^"]+)"', open(os.path.join(B, "cloud.js"), encoding="utf-8").read()).group(1)
early = ("(function(){var d=document.documentElement;"
  # signed in after all, or a member's link: go to the full app (keeps the hash and query)
  "try{if(localStorage.getItem('ncs-sync-uid')){location.replace('./'+location.search+location.hash);return;}}catch(e){}"
  "if(location.pathname.slice(-15)==='bienvenida.html'){try{history.replaceState(null,'',location.pathname.replace(/bienvenida\\.html$/,'')+location.search+location.hash);}catch(e){}}"
  "d.classList.add('cs-out-guess','rd');var lt='';try{lt=(localStorage.getItem('ncs-theme')||'').replace(/\"/g,'');}catch(e){}"
  "var dark=lt&&lt!=='auto'&&['light','unicorn','sepia'].indexOf(lt)<0;d.setAttribute('data-theme','light');d.setAttribute('data-rdt','light');"
  "d.style.background=dark?'#0A1424':'#EEF5FC';var pp='';try{pp=JSON.parse(localStorage.getItem('ncs-pop')||'\"\"');}catch(e){}"
  "var PC={yellow:'#F2D21B',fuchsia:'#FF3EA5',lime:'#C6FF00',blue:'#7D96FF',orange:'#FF7A2F',mint:'#5CE0B0'};d.style.setProperty('--pop',PC[pp]||PC.yellow);})();")
shim = ("window.__csFire={base:'https://firestore.googleapis.com/v1/projects/" + proj + "/databases/(default)/documents',key:'" + F + "'};"
  # sign in happens in the full app: ?entrar=1 starts Google sign-in there
  "document.addEventListener('click',function(e){var b=e.target.closest('[data-signin]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();location.href='./?entrar=1';},true);")
comfort = "\n".join(re.findall(r"<link rel=\"stylesheet\" href=\"comfort\.css[^\"]*\">", s))
page = f"""<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
{title}
<script>{early}</script>
{metas}
<link rel="canonical" href="https://hibi.cl/">
{icons}
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Saira:wght@300;400;500;600;700;800&display=swap">
{fonts}
<link rel="preload" as="image" href="img/lp/noa.jpg">
{comfort}
{beacon}
<style>{light_css}</style>
</head>
<body data-auth="out">
<script>{shim}</script>
<script>{src}</script>
<script src="snow.js?v=2" defer></script>
</body>
</html>
"""
open(os.path.join(root, "bienvenida.html"), "w", encoding="utf-8").write(page)
print("bienvenida.html", len(page), "bytes, css", len(light_css))
