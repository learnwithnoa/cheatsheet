#!/bin/bash
# Hibi's automatic check (GitHub runs it on every change before the site updates; you can run it too):
#   bash build/test/ci.sh
# Fails (exit 1) if the page has errors, a practice question has a conflict, or the sign-in gate lets the wrong people in.
cd "$(dirname "$0")/../.." || exit 1
(curl -s -o /dev/null localhost:8768 || (python3 build/test/srv.py >/dev/null 2>&1 &)); sleep 1
fail=0
echo "== page loads (desktop + phone)"; out=$(node build/test/smoke.js 2>&1); echo "$out" | tail -3; echo "$out" | grep -q "^ok: no page errors" || fail=1
echo "== syntax of the hand-written pages"; out=$(node build/test/syntax.js 2>&1); echo "$out" | tail -6; echo "$out" | grep -q "^ok: no syntax errors" || fail=1
echo "== practice questions"; out=$(node build/test/questions.js 2>&1); echo "$out" | head -2; echo "$out" | grep -q "^no conflicts" || fail=1
echo "== sign-in gate"; out=$(node build/test/gate_t.js 2>&1); echo "$out"
echo "$out" | grep -q '^yes  {"gate":false' && echo "$out" | grep -q '^no  {"gate":true' && echo "$out" | grep -q '^gone  {"gate":true' && echo "$out" | grep -q '^down  {"gate":true' && echo "$out" | grep -q "^no errors" || fail=1
echo "== new account on a shared device"; out=$(node build/test/devswitch_t.js 2>&1); echo "$out"
[ "$(echo "$out" | grep -c 'started clean')" = "2" ] && echo "$out" | grep -q "same account -> kept" || fail=1
echo "== paper grain reaches the top of every window"; out=$(node build/test/grain_t.js 2>&1); echo "$out"; echo "$out" | grep -q "^grain: all good" || fail=1
echo "== practice content that loads later"; out=$(node build/test/lazy_t.js 2>&1); echo "$out" | grep -v "^ok"; echo "$out" | grep -q "^lazy: all good" || fail=1
echo "== hidden code in members' data never runs on Noa's pages"; python3 tools/csp.py; out=$(node build/test/safe_t.js 2>&1); echo "$out" | grep -v "^ok"; echo "$out" | grep -q "^safe: all good" || fail=1
echo "== club days off"; node build/test/dayoff_t.js || fail=1
echo "== top windows never shift when you switch tabs"; node build/test/shift_t.js || fail=1
echo "== no name in the helper hides one of its own functions"; python3 build/test/helper_t.py || fail=1
echo "== club tier list"; out=$(node build/test/tiers_t.js 2>&1); echo "$out" | grep -v "^ok"; echo "$out" | grep -q "^tiers: all good" || fail=1
echo "== the odd one out"; out=$(node build/test/odd_t.js 2>&1); echo "$out" | grep -v "^ok"; echo "$out" | grep -q "^odd one out: all good" || fail=1
echo "== quick links on Hibi members"; node build/test/ql_t.js || fail=1
echo "== a paid month is never lost after cancelling"; node build/test/paidmonth_t.js || fail=1
echo "== Today.log only with news"; node build/test/log_t.js || fail=1
echo "== month report on Earnings"; node build/test/money_t.js || fail=1
echo "== club list shows trials"; node build/test/clubtrial_t.js || fail=1
echo "== Sin Nervios label on Hibi members"; node build/test/snlabel_t.js || fail=1
echo "== Student news on Hibi members"; TZ=America/Santiago node build/test/news_t.js || fail=1
echo "== Minutes watched on class recordings"; TZ=America/Santiago node build/test/recmin_t.js || fail=1
echo "== Zoom recordings in the Library + doodles switch"; TZ=America/Santiago node build/test/zoomrec_t.js || fail=1
echo "== Pull down to refresh"; TZ=America/Santiago node build/test/pull_t.js || fail=1
echo "== Send a message opens the chat"; TZ=America/Santiago node build/test/chatto_t.js || fail=1
echo "== Sin Nervios sign-up closes"; node build/test/snclose_t.js || fail=1
echo "== One-time club payments"; node build/test/clubpass_t.js || fail=1
echo "== Class notes with formatting"; out=$(node build/test/notefmt_t.js 2>&1); echo "$out" | grep -v "^ok"; echo "$out" | grep -q "^notes format: all good" || fail=1
echo "== Translator checks itself"; out=$(node build/test/transl_t.js 2>&1); echo "$out" | grep -v "^ok"; echo "$out" | grep -q "^translator: all good" || fail=1
echo "== Clock changes"; python3 build/test/tz_t.py || fail=1
if [ $fail = 0 ]; then echo "ALL GOOD"; else echo "SOMETHING FAILED"; fi
exit $fail
