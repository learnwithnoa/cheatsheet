"""tools/hubsync.py: a name set inside a function must never hide one of the file's own functions.
On Dec 25 2026 a small `def save()` inside main() made every student update crash. Run: python3 build/test/helper_t.py"""
import ast, os, sys
tree = ast.parse(open(os.path.join(os.path.dirname(__file__), "../../tools/hubsync.py"), encoding="utf-8").read())
funcs = {n.name for n in tree.body if isinstance(n, ast.FunctionDef)}
bad = []
for fn in [n for n in ast.walk(tree) if isinstance(n, ast.FunctionDef)]:
    todo = list(fn.body)
    while todo:
        x = todo.pop()
        name = None
        if isinstance(x, (ast.FunctionDef, ast.ClassDef)): name = x.name
        elif isinstance(x, ast.Name) and isinstance(x.ctx, ast.Store): name = x.id
        if name in funcs: bad.append(f"line {x.lineno}: {name} in {fn.name}()")
        if not isinstance(x, (ast.FunctionDef, ast.ClassDef, ast.Lambda, ast.ListComp, ast.SetComp, ast.DictComp, ast.GeneratorExp)): todo.extend(ast.iter_child_nodes(x))
print("FAIL " + "; ".join(bad) if bad else "helper: all good"); sys.exit(1 if bad else 0)
