"""Clock changes (tools/hubsync.py tz_changes / tz_club_text): dates and times checked by hand for 2027."""
import datetime, os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "tools"))
import hubsync as h
D = datetime.date; J = D(2027, 1, 1)
got = lambda tz: [(c["d"].isoformat(), c["before"], c["after"]) for c in h.tz_changes(tz, J, 330)]
assert [x[0] for x in got("America/Santiago")] == ["2027-04-04", "2027-09-05"], got("America/Santiago")
assert got("Europe/Berlin") == [("2027-03-28", 4, 5), ("2027-04-04", 5, 6), ("2027-09-05", 6, 5), ("2027-10-31", 5, 4)], got("Europe/Berlin")
assert got("Australia/Sydney") == [("2027-09-05", 14, 13), ("2027-10-03", 13, 14)], got("Australia/Sydney")   # Apr 4: both change, nothing moves
assert got("America/Sao_Paulo") == [("2027-04-04", 0, 1), ("2027-09-05", 1, 0)], got("America/Sao_Paulo")
S = [{"wd": 1, "time": "20:00"}, {"wd": 3, "time": "20:00"}, {"wd": 5, "time": "14:30"}]
c = h.tz_changes("America/Chicago", D(2027, 3, 20), 21)[0]; t = h.tz_club_text("Ana", "America/Chicago", c, S)
assert "Saturday, April 3" in t and "Monday and Wednesday at 7pm, Friday at 1:30pm" in t, t
c = h.tz_changes("America/Santiago", D(2027, 3, 20), 21)[0]; t = h.tz_club_text("Ana", "America/Santiago", c, S)
assert "go back" in t and "same Chile time: Monday and Wednesday at 8pm, Friday at 2:30pm" in t, t
c = h.tz_changes("Europe/Berlin", D(2027, 3, 29), 7)[0]; t = h.tz_club_text("Ana", "Europe/Berlin", c, S)
assert "Tuesday and Thursday at 2am, Friday at 8:30pm" in t, t   # past midnight = the next day
print("tz_t OK")
