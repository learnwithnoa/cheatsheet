#!/usr/bin/env python3
"""Hibi's Firestore security rules, kept in this repo (firestore.rules).

Run by .github/workflows/firestore-rules.yml with the FIREBASE_SERVICE_ACCOUNT secret:
  python3 tools/rules_sync.py fetch    -> writes the rules that are live now into firestore.rules (if the file is missing)
  python3 tools/rules_sync.py deploy   -> publishes firestore.rules (only if it differs from what's live)
Writes a short report to tools/rules-log.txt (no secrets)."""
import json, os, sys, datetime
import google.auth.transport.requests
from google.oauth2 import service_account

sa = json.loads(os.environ["FIREBASE_SERVICE_ACCOUNT"])
proj = sa["project_id"]
cred = service_account.Credentials.from_service_account_info(sa, scopes=["https://www.googleapis.com/auth/cloud-platform", "https://www.googleapis.com/auth/firebase"])
sess = google.auth.transport.requests.AuthorizedSession(cred)
API = "https://firebaserules.googleapis.com/v1"
log = [f"{datetime.datetime.utcnow().isoformat()}Z {sys.argv[1]}"]

def check(content):
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    import rules_tests
    r = sess.post(f"{API}/projects/{proj}:test", json={"source": {"files": [{"name": "firestore.rules", "content": content}]}, "testSuite": {"testCases": [c for _, c in rules_tests.CASES]}})
    if r.status_code >= 300: return ["could not test: " + r.text[:600]]
    d = r.json(); out = ["syntax: " + str(i.get("description"))[:200] for i in d.get("issues", []) if i.get("severity") == "ERROR"]
    res = d.get("testResults", [])
    for (name, _), x in zip(rules_tests.CASES, res):
        if x.get("state") != "SUCCESS": out.append(name + ": " + str(x.get("state")) + " " + " ".join(x.get("debugMessages", []))[:200])
    if len(res) != len(rules_tests.CASES): out.append("only %d of %d checks ran" % (len(res), len(rules_tests.CASES)))
    log.append("rule checks: %d of %d passed" % (len(rules_tests.CASES) - len([o for o in out if not o.startswith("syntax")]), len(rules_tests.CASES)))
    return out

def live():
    r = sess.get(f"{API}/projects/{proj}/releases/cloud.firestore"); r.raise_for_status()
    rs = r.json()["rulesetName"]
    r2 = sess.get(f"{API}/{rs}"); r2.raise_for_status()
    files = r2.json()["source"]["files"]
    return rs, files[0]["content"]

try:
    rs, cur = live()
    log.append(f"live ruleset: {rs.rsplit('/', 1)[-1]} ({len(cur)} chars)")
    if sys.argv[1] == "fetch":
        if not os.path.exists("firestore.rules"):
            open("firestore.rules", "w").write(cur); log.append("saved live rules to firestore.rules")
        else:
            log.append("firestore.rules already in the repo: " + ("same as live" if open("firestore.rules").read() == cur else "DIFFERENT from live"))
    elif sys.argv[1] == "deploy":
        new = open("firestore.rules").read()
        if new == cur:
            log.append("no change")
        else:
            open("firestore.rules.previous", "w").write(cur)   # the rules that were live before, to roll back
            bad = check(new)   # Dec 24 2026: a few must-always-be-true checks first (tools/rules_tests.py); nothing is published if one fails
            if bad: raise RuntimeError("NOT PUBLISHED, checks failed: " + "; ".join(bad))
            r = sess.post(f"{API}/projects/{proj}/rulesets", json={"source": {"files": [{"name": "firestore.rules", "content": new}]}})
            if r.status_code >= 300:
                log.append("REJECTED (rules not published): " + r.text[:1500])
            else:
                name = r.json()["name"]
                r2 = sess.patch(f"{API}/projects/{proj}/releases/cloud.firestore", json={"release": {"name": f"projects/{proj}/releases/cloud.firestore", "rulesetName": name}})
                log.append(("published " + name.rsplit('/', 1)[-1]) if r2.status_code < 300 else ("release failed: " + r2.text[:800]))
except Exception as e:
    log.append("ERROR: " + str(e)[:1500])

# Dec 3 2026: Cloud Storage rules too (storage.rules). Hibi stores no files in Storage (club photos live in Firestore),
# so the rules close it completely. The rules that were live before go to storage.rules.previous.
BUCKET = proj + ".firebasestorage.app"
SREL = f"projects/{proj}/releases/firebase.storage/{BUCKET}"
try:
    if os.path.exists("storage.rules") and sys.argv[1] == "deploy":
        new = open("storage.rules").read()
        r = sess.get(f"{API}/{SREL}")
        if r.status_code == 404:
            cur = None; log.append("storage: not in use (no rules ever published, so every request is refused): nothing to lock")
        else:
            r.raise_for_status(); rs = r.json()["rulesetName"]
            r2 = sess.get(f"{API}/{rs}"); r2.raise_for_status(); cur = r2.json()["source"]["files"][0]["content"]
            log.append(f"storage live ruleset: {rs.rsplit('/', 1)[-1]} ({len(cur)} chars)")
        if cur is None:
            pass
        elif cur == new:
            log.append("storage: no change")
        else:
            if cur is not None and not os.path.exists("storage.rules.previous"):
                open("storage.rules.previous", "w").write(cur)
            r = sess.post(f"{API}/projects/{proj}/rulesets", json={"source": {"files": [{"name": "storage.rules", "content": new}]}})
            if r.status_code >= 300:
                log.append("storage REJECTED: " + r.text[:1500])
            else:
                name = r.json()["name"]; body = {"release": {"name": SREL, "rulesetName": name}}
                r3 = sess.patch(f"{API}/{SREL}", json=body) if cur is not None else sess.post(f"{API}/projects/{proj}/releases", json={"name": SREL, "rulesetName": name})
                log.append(("storage published " + name.rsplit('/', 1)[-1]) if r3.status_code < 300 else ("storage release failed: " + r3.text[:800]))
except Exception as e:
    log.append("storage ERROR: " + str(e)[:800])
open("tools/rules-log.txt", "w").write("\n".join(log) + "\n")
print("\n".join(log))
