"""Checks that Hibi's database rules must always pass before they're published (Dec 24 2026). Made-up people only.
Run by tools/rules_sync.py with Google's own rules tester. Each one: (what it checks, test case)."""
R = "/databases/(default)/documents/"
NOA = "J8D2tjQmBaaA2QN730tSfSrjfm73"
def tok(email, prov="google.com", ver=True): return {"email": email, "email_verified": ver, "firebase": {"sign_in_provider": prov}}
def case(want, method, path, uid=None, token=None, new=None, old=None, access=None):
    q = {"method": method, "path": R + path, "time": "2027-01-01T00:00:00Z"}
    if uid: q["auth"] = {"uid": uid, "token": token or {}}
    if new is not None: q["resource"] = {"data": new}
    c = {"expectation": want, "request": q, "functionMocks": []}
    if old is not None: c["resource"] = {"data": old}
    for p, ok in (access or {}).items():
        c["functionMocks"] += [{"function": "exists", "args": [{"exactValue": R + p}], "result": {"value": ok}},
                               {"function": "get", "args": [{"exactValue": R + p}], "result": {"value": {"data": {"name": "x"}} if ok else {}}}]
    return c
A, B = "ana@example.com", "beto@example.com"
IN = {"access/" + A: True}; OUT = {"access/" + A: False}
CASES = [
    ("own account, own email", case("ALLOW", "create", "users/ua", "ua", tok(A), {"name": "Ana", "email": A})),
    ("own account, own email in capitals", case("ALLOW", "update", "users/ua", "ua", tok(A), {"name": "Ana", "email": "Ana@example.com"}, {"name": "Ana"})),
    ("own account without an email", case("ALLOW", "update", "users/ua", "ua", tok(A), {"nick": "Ani"}, {})),
    ("someone else's email", case("DENY", "update", "users/ua", "ua", tok(A), {"name": "Beto", "email": B}, {"name": "Ana", "email": A})),
    ("an email without Google's sign-in", case("DENY", "create", "users/ua", "ua", tok(A, "password", False), {"name": "Ana", "email": A})),
    ("own words", case("ALLOW", "update", "users/ua/data/ncs-words", "ua", tok(A), {"json": "[]"}, {"json": "[]"})),
    ("reading own words", case("ALLOW", "get", "users/ua/data/ncs-words", "ua", tok(A), None, {"json": "[]"})),
    ("someone else's words", case("DENY", "get", "users/ub/data/ncs-words", "ua", tok(A), None, {"json": "[]"})),
    ("Noa's private data", case("DENY", "get", "users/" + NOA + "/data/t-policies", "ua", tok(A), None, {"json": "[]"})),
    ("own role", case("ALLOW", "get", "roles/ua", "ua", tok(A), None, {"club": True})),
    ("someone else's role", case("DENY", "get", "roles/ub", "ua", tok(A), None, {"club": True}, IN)),
    ("Noa reads every role", case("ALLOW", "list", "roles/ub", NOA, tok("learnwithnoa@gmail.com"))),
    ("changing own role", case("DENY", "update", "roles/ua", "ua", tok(A), {"club": True}, {}, IN)),
    ("park, let in", case("ALLOW", "get", "park/ub", "ua", tok(A), None, {"on": True}, IN)),
    ("park, not let in", case("DENY", "get", "park/ub", "ua", tok(A), None, {"on": True}, OUT)),
    ("park, let-in email but no Google sign-in", case("DENY", "get", "park/ub", "ua", tok(A, "password", False), None, {"on": True}, IN)),
    ("giving yourself access", case("DENY", "create", "access/" + A, "ua", tok(A), {"name": "x"})),
    ("giving yourself the club", case("DENY", "create", "clubAccess/ua", "ua", tok(A), {"on": True})),
    ("a stranger", case("DENY", "get", "users/ua")),
]
