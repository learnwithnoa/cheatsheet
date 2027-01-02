#!/bin/bash
# Hibi's automatic check (GitHub runs it on every change before the site updates; you can run it too):
#   bash build/test/ci.sh
# Fails (exit 1) if the page has errors, a practice question has a conflict, or the sign-in gate lets the wrong people in.
cd "$(dirname "$0")/../.." || exit 1
(curl -s -o /dev/null localhost:8768 || (python3 build/test/srv.py >/dev/null 2>&1 &)); sleep 1
fail=0
# Jan 2 2027: GitHub's computers are sometimes slow and one check times out though nothing is broken, so every check gets a second try.
# A real problem fails both times and still stops the publishing.
again() { "$@" && return 0; echo "(failed once, trying again)"; sleep 5; "$@"; }
# must "<line that means OK>" command…  → runs it (twice if needed) and leaves what it printed in $out
must() { local ok="$1"; shift; out=$("$@" 2>&1); echo "$out" | grep -q "$ok" && return 0; echo "$out" | tail -5; echo "(failed once, trying again)"; sleep 5; out=$("$@" 2>&1); }
echo "== page loads (desktop + phone)"; must "^ok: no page errors" node build/test/smoke.js; echo "$out" | tail -3; echo "$out" | grep -q "^ok: no page errors" || fail=1
echo "== syntax of the hand-written pages"; must "^ok: no syntax errors" node build/test/syntax.js; echo "$out" | tail -6; echo "$out" | grep -q "^ok: no syntax errors" || fail=1
echo "== practice questions"; must "^no conflicts" node build/test/questions.js; echo "$out" | head -2; echo "$out" | grep -q "^no conflicts" || fail=1
echo "== sign-in gate"; must "^no errors" node build/test/gate_t.js; echo "$out"
echo "$out" | grep -q '^yes  {"gate":false' && echo "$out" | grep -q '^no  {"gate":true' && echo "$out" | grep -q '^gone  {"gate":true' && echo "$out" | grep -q '^down  {"gate":true' && echo "$out" | grep -q "^no errors" || fail=1
echo "== new account on a shared device"; must "same account -> kept" node build/test/devswitch_t.js; echo "$out"
[ "$(echo "$out" | grep -c 'started clean')" = "2" ] && echo "$out" | grep -q "same account -> kept" || fail=1
echo "== paper grain reaches the top of every window"; must "^grain: all good" node build/test/grain_t.js; echo "$out"; echo "$out" | grep -q "^grain: all good" || fail=1
echo "== practice content that loads later"; must "^lazy: all good" node build/test/lazy_t.js; echo "$out" | grep -v "^ok"; echo "$out" | grep -q "^lazy: all good" || fail=1
echo "== hidden code in members' data never runs on Noa's pages"; python3 tools/csp.py; must "^safe: all good" node build/test/safe_t.js; echo "$out" | grep -v "^ok"; echo "$out" | grep -q "^safe: all good" || fail=1
echo "== club days off"; again node build/test/dayoff_t.js || fail=1
echo "== top windows never shift when you switch tabs"; again node build/test/shift_t.js || fail=1
echo "== no name in the helper hides one of its own functions"; again python3 build/test/helper_t.py || fail=1
echo "== club tier list"; must "^tiers: all good" node build/test/tiers_t.js; echo "$out" | grep -v "^ok"; echo "$out" | grep -q "^tiers: all good" || fail=1
echo "== the odd one out"; must "^odd one out: all good" node build/test/odd_t.js; echo "$out" | grep -v "^ok"; echo "$out" | grep -q "^odd one out: all good" || fail=1
echo "== quick links on Hibi members"; again node build/test/ql_t.js || fail=1
echo "== a paid month is never lost after cancelling"; again node build/test/paidmonth_t.js || fail=1
echo "== Today.log only with news"; again node build/test/log_t.js || fail=1
echo "== month report on Earnings"; again node build/test/money_t.js || fail=1
echo "== club list shows trials"; again node build/test/clubtrial_t.js || fail=1
echo "== Sin Nervios label on Hibi members"; again node build/test/snlabel_t.js || fail=1
echo "== Student news on Hibi members"; TZ=America/Santiago again node build/test/news_t.js || fail=1
echo "== Minutes watched on class recordings"; TZ=America/Santiago again node build/test/recmin_t.js || fail=1
echo "== Workshops in the club Library"; again node build/test/ws_t.js || fail=1
echo "== Zoom recordings in the Library + doodles switch"; TZ=America/Santiago again node build/test/zoomrec_t.js || fail=1
echo "== Pull down to refresh"; TZ=America/Santiago again node build/test/pull_t.js || fail=1
echo "== Send a message opens the chat"; TZ=America/Santiago again node build/test/chatto_t.js || fail=1
echo "== Sin Nervios sign-up closes"; again node build/test/snclose_t.js || fail=1
echo "== Sin Nervios live board + recording end"; again node build/test/snboard_t.js || fail=1
echo "== One-time club payments"; again node build/test/clubpass_t.js || fail=1
echo "== Class notes with formatting"; must "^notes format: all good" node build/test/notefmt_t.js; echo "$out" | grep -v "^ok"; echo "$out" | grep -q "^notes format: all good" || fail=1
echo "== Translator checks itself"; must "^translator: all good" node build/test/transl_t.js; echo "$out" | grep -v "^ok"; echo "$out" | grep -q "^translator: all good" || fail=1
echo "== Clock changes"; again python3 build/test/tz_t.py || fail=1
if [ $fail = 0 ]; then echo "ALL GOOD"; else echo "SOMETHING FAILED"; fi
exit $fail
