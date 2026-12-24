# Runs last (Nov 20 2026): makes Hibi lighter on phones.
# The big inline <script> blocks of index.html are moved into their own files named after their content
# (js/h-<hash>.js; module scripts go next to index.html as m-<hash>.js so their imports still work).
# A file only gets a new name when its content changes, so phones keep the unchanged parts after an update
# and only download what's new. sw.js serves these files from its cache once it has them.
import sys, os, re, hashlib, glob, json
path = sys.argv[1]
root = os.path.dirname(os.path.abspath(path))
s = open(path, encoding="utf-8").read()
MIN = 4000
os.makedirs(os.path.join(root, "js"), exist_ok=True)
os.makedirs(os.path.join(root, "css"), exist_ok=True)
# Dec 7 2026: the big <style> blocks too (about 500 KB of CSS) -> css/s-<hash>.css, so phones keep them cached between updates.
# Only plain top-level <style> tags; anything inside a <script> is skipped.
keep_css, parts, i = set(), [], 0
while True:
    a_st = s.find("<style>", i); a_sc = s.find("<script", i)
    if a_st < 0:
        parts.append(s[i:]); break
    if 0 <= a_sc < a_st:
        e2 = s.lower().find("</script", a_sc); e2 = s.find(">", e2) + 1
        parts.append(s[i:e2]); i = e2; continue
    c2 = s.find("</style>", a_st); body = s[a_st + 7:c2]
    parts.append(s[i:a_st])
    if len(body) >= MIN:
        body = re.sub(r'url\(\s*(["\']?)(img/|fonts/|icons?/)', r'url(\1../\2', body)   # relative to css/ now
        # Dec 24 2026: /*CSSCUT*/ marks where it is cut, so a change in one part doesn't make phones download all of it again (same order as before)
        for piece in [x for x in body.split("/*CSSCUT*/") if x.strip()]:
            h = hashlib.sha256(piece.encode("utf-8")).hexdigest()[:12]; name = f"css/s-{h}.css"; fp = os.path.join(root, name)
            if not os.path.exists(fp): open(fp, "w", encoding="utf-8").write(piece)
            keep_css.add(os.path.abspath(fp)); parts.append(f'<link rel="stylesheet" href="{name}">')
    else:
        parts.append(s[a_st:c2 + 8])
    i = c2 + 8
s = "".join(parts)
out, i, keep, lazy = [], 0, set(), {}
while True:
    a = s.find("<script", i)
    if a < 0:
        out.append(s[i:]); break
    e = s.find(">", a)
    tag = s[a:e + 1]
    c = s.lower().find("</script", e)
    end = s.find(">", c) + 1
    body = s[e + 1:c]
    out.append(s[i:a])
    lz = re.match(r'<script type="text/plain" data-lazy="([a-z]+)">$', tag)
    if lz:   # Dec 24 2026: pieces that load a moment after the page (src/scripts/000-lazy-pieces.js)
        h = hashlib.sha256(body.encode("utf-8")).hexdigest()[:12]; name = f"js/h-{h}.js"; fp = os.path.join(root, name)
        if not os.path.exists(fp): open(fp, "w", encoding="utf-8").write(body)
        keep.add(os.path.abspath(fp)); lazy[lz.group(1)] = name; i = end; continue
    if tag == "<script data-late>":   # Dec 24 2026: extras that Home doesn't wait for (they still run in this order, right after the page is read)
        h = hashlib.sha256(body.encode("utf-8")).hexdigest()[:12]; name = f"js/h-{h}.js"; fp = os.path.join(root, name)
        if not os.path.exists(fp): open(fp, "w", encoding="utf-8").write(body)
        keep.add(os.path.abspath(fp)); out.append(f'<script defer src="{name}"></script>'); i = end; continue
    kind = "classic" if tag == "<script>" else "module" if tag == '<script type="module">' else None
    if kind and len(body) >= MIN and "</script" not in body.lower():
        h = hashlib.sha256(body.encode("utf-8")).hexdigest()[:12]
        if kind == "classic":
            name = f"js/h-{h}.js"; ref = f'<script src="{name}"></script>'
        else:
            name = f"m-{h}.js"; ref = f'<script type="module" src="{name}"></script>'
        fp = os.path.join(root, name)
        if not os.path.exists(fp):
            open(fp, "w", encoding="utf-8").write(body)
        keep.add(os.path.abspath(fp)); out.append(ref)
    else:
        out.append(s[a:end])
    i = end
s2 = "".join(out)
if lazy:
    assert s2.count("/*LZMAP*/{}") == 1
    s2 = s2.replace("/*LZMAP*/{}", json.dumps(lazy))
# the files from older builds are no longer used
for f in glob.glob(os.path.join(root, "js", "h-*.js")) + glob.glob(os.path.join(root, "m-*.js")) + glob.glob(os.path.join(root, "css", "s-*.css")):
    if os.path.abspath(f) not in keep and os.path.abspath(f) not in keep_css:
        os.remove(f)
open(path, "w", encoding="utf-8").write(s2)
print(f"split: index.html {len(s.encode())//1024} KB -> {len(s2.encode())//1024} KB, {len(keep)} cached pieces")
