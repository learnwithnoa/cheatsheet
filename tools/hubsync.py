#!/usr/bin/env python3
"""Nightly helper for Noa's student hub (no secrets in this file).

Sin Nervios course page (Dec 20 2026):
  course                                   show the course (classes, who's in, notes count)
  course-add '<email>' ['<name>']          add a student (they see the Sin Nervios page once they sign in to Hibi)
  course-remove '<email or full name>'     take someone out (their page disappears)
  course-set '{"zoom":"https://…"}'        change name / zoom / time ["20:00","21:30"] / clubWeeks / hide
  course-class N '{"rec":"…","recap":"…","until":"YYYY-MM-DD"}' add a class's recording link (+ last day to watch, for Zoom) and recap (also title, topic, date)
  course-board N @board.json               the class's live board on the students' page (🧩 Live board, same look as the club's)
  course-note '<email or full name>' '<text>' [YYYY-MM-DD]   a private note for one student (only they and Noa see it)
  course-pay '<email or full name>' '{"amount":78000,"date":"YYYY-MM-DD","method":"Mercado Pago","ref":"<operation id>","fee":2777,"cur":"CLP","note":"…"}'   log a course payment (same ref twice = ignored); counts in Earnings → Money in
  course-duo '<email or full name>' '<who paid for both>|off' ['<new note on that payment>']   their place was paid by someone else (dúo): shows as paid, adds no money
  course-boleta '<email or full name>' '<number|issued|off>'   mark the boleta for their payment (private to Noa)
  course-sync                              rewrite everyone's page (e.g. after they sign in for the first time)

Signs in as the nightly helper account (password from the HUB_PASSWORD env var)
and reads/writes ONLY the hub documents the Firestore rules allow:
users/{teacher}/data/t-hub-<student>, users/{teacher}/data/t-hubmeta and
users/{student}/data/hub-view (the student's read-only copy).

Usage:
  HUB_PASSWORD=... python3 hubsync.py list
  HUB_PASSWORD=... python3 hubsync.py get <student-id>
  HUB_PASSWORD=... python3 hubsync.py add-class <student-id> '<json>'
      json: {"date":"2026-11-09","topics":"...","homework":"...","att":"Present",
             "hour":"Standard"|"Priority"|"", "credits":3 (optional), "pack":"<id>" (optional)}
  HUB_PASSWORD=... python3 hubsync.py add-note <student-id> '<json>'   {"date":..., "topics":...}
  HUB_PASSWORD=... python3 hubsync.py merge <student-id> '<json>'      shallow-merge profile fields
  HUB_PASSWORD=... python3 hubsync.py backup <folder>      full copy of the database (as Noa) into JSON files
  HUB_PASSWORD=... python3 hubsync.py club-sample '{"title":..,"url":<YouTube/Drive link>,"note":..,"wd":3}'   sample class for non-members
  HUB_PASSWORD=... python3 hubsync.py levels                each Hibi member's level (set by Noa) vs their own choice, level check and module results
  HUB_PASSWORD=... python3 hubsync.py set-zrecs <id> '[{"date","url":<Zoom share_url>,"until":<auto_delete_date>,"min":<duration>}]'   their class recordings on My coaching
  HUB_PASSWORD=... python3 hubsync.py stoic-add '{"d":"YYYY-MM-DD","title":..,"idea":..,"todo":..}'   Daily Stoic line on Noa's Home (and members' Home if they turn it on in Settings)
  HUB_PASSWORD=... python3 hubsync.py set-meta '<json>'                e.g. {"upcoming":[{"start":ISO,"student":id,"name":..,"zoom":"https://us06web.zoom.us/j/…"}]}
  HUB_PASSWORD=... python3 hubsync.py add-words <student-id> '[{"w":"word","tr":"meaning","ex":"example"}, ...]'   (skips words already there and the sheet's example rows Leverage/Drawbacks; refuses a batch that is mostly another student's words, add --force to override)
  HUB_PASSWORD=... python3 hubsync.py club <student-id> on|off   (on = private + club member, sits in the middle of the park)
  HUB_PASSWORD=... python3 hubsync.py recommend '{"hub":"laura","name":"Laura Porcile","mod":"pp","stage":6,"title":"Present perfect or past simple?","why":"said 'I have seen it yesterday' twice","from":"private class Nov 9","imp":2}'
      imp = how much it gets in the way (1 small slip, 2 common mistake, 3 blocks understanding). The same tip again (same student + module/page/pack) adds +1 to its count instead of a new tip.
      mod: "ps" (Past simple: 1 Regular verbs, 2 Irregular verbs, 3 Was/were, 4 Negatives, 5 Questions, 6 Mix it up, 7 Tell the story)
           "pp" (Present perfect: 1 Have/has + verb, 2 Irregular participles, 3 Negatives & questions, 4 Ever/never/already/yet/just, 5 For & since, 6 PP or past simple?, 7 Tell the story)
           "prs" (Present simple, A1-A2: 1 I/you/we/they, 2 He/she/it + -s, 3 Spelling: -es/-ies/has, 4 Negatives: don't/doesn't, 5 Questions: do/does, 6 Mix it up, 7 Tell the story)
           "th" (There is / there are, A1-A2 with Spanish help: 1 There is/there are, 2 Negatives: there isn't/aren't, 3 Questions: Is there/Are there, 4 Past: there was/were, 5 Future: there will be, 6 Mix it up, 7 Tell the story)
           "cou" (Could vs was able to, B1: 1 can/could/be able to, 2 could: ability in general, 3 was able to: one specific moment, 4 Negatives: couldn't, 5 Questions: Could you/Were you able to, 6 will be able to/have been able to, 7 Tell the story)
           "iq" (Indirect questions, B1+ to B2: 1 Back to normal order, 2 do/does/did disappear, 3 Yes/no: if or whether, 4 Polite openers, 5 The who/what trap, 6 Real life mix; 7 = ⭐ Advanced)
           "pspp" (Past simple vs present perfect, B1 to B2: 1 Finished or not finished?, 2 Experience → details, 3 Today, this week, this year, 4 News and results: just, already, yet, 5 The Spanish trap: hace, desde, ya; 6 = ⭐ Advanced)
           "fut" (Talking about the future, B1 to B2: 1 will: decide now/offer/promise, 2 going to: plans, 3 Predictions: going to or will, 4 Present continuous: arrangements, 5 Present simple: timetables, 6 Real life mix; 7 = ⭐ Advanced)
           "pcc" (Past continuous vs present perfect continuous, B1: 1 Past continuous: was/were + -ing, 2 Interrupted: when and while, 3 Present perfect continuous: how long, 4 You can see the result, 5 Then or up to now?, 6 Real life mix; 7 = ⭐ Advanced)
           "get" (The verb get, B1: 1 get = receive/buy/bring, 2 get = become: get tired/better, 3 get = arrive or move: get home/up/on, 4 Phrasal verbs: get along/over/back, 5 Everyday expressions: get it/ready, 6 Real life mix; 7 = ⭐ Advanced)
           "wo" (Word order and object pronouns, A2 to B1: 1 Subject + verb + object, 2 Never drop the subject: it and there, 3 Object pronouns: me/him/her/us/them, 4 Where the pronoun goes: after the verb, 5 Two objects: give her the book/give it to her, 6 Real life mix; 7 = ⭐ Advanced)
           "ing" (Verb + -ing, B1: 1 Before/after/without + -ing, 2 Verbs that take -ing, 3 suggest/recommend/propose, 4 good at/interested in/look forward to, 5 -ing or to?, 6 Mix it up, 7 Tell the story)
           "ed" (-ed endings, pronunciation: 1 Extra syllable or not?, 2 The /t/ sound, 3 The /d/ sound, 4 Mix it up, 5 Spelling tricks, 6 Odd one out, 7 Feelings: -ed adjectives)
           "int" (Job interviews, English for Specific Purposes, B1 to C1, no buddy toy: 1 Tell me about yourself, 2 Your experience and results, 3 Telling a work story, 4 Strengths and weaknesses, 5 What would you do if…?, 6 Goals and the future, 7 Buying time and staying calm, 8 Your questions for them; plus the 🎤 Practice interview at #quiz/specific-purposes/practice-interview)
      or instead of mod/stage use "pack": a word pack (expr = Everyday expressions, phrasal = Everyday phrasal verbs, travel = Travel, work = English at work, pairs = Confusing word pairs, pets = Pets and animals, meet = Meetings and workshops)
      or instead of mod/stage use "page": a Cheat Sheet page id (basics, be, tenses, verbs, mistakes, pronouns, time, place, tofor, quantity, frequency,
           compare, gerund, usedto, perfect, modals, conditionals, passive, reported, phrasal, domake, false, pronunciation, numbers, email, interview, linking, opinions,
           articles, questions, edjing, wish, relative, causative, saytell)
  HUB_PASSWORD=... python3 hubsync.py club-post @/tmp/club-post.json   this week's club post, straight to club members' Hibi (Club page + Home card):
      {"week":"2026-11-09" (the Monday),"title":"...","intro":"short hello + announcements (plain text)",
       "classes":[{"day":"Mon","ico":"🐾","name":"Deep Dive Monday","title":"Pets, People & Why Animals Feel Safe","teaser":"1-2 lines"}, ...],
       "closing":"light closing line",
       "challenge":{"title":"The best advice you ever got","prompt":"short writing prompt (3-5 sentences, a grammar point to try)"}   (optional weekly challenge; members answer on Hibi)}
      a special class (Dec 7 2026) also takes "date","time","dur","zoom" and "min" (members needed) + "cut" (hours before, default 6): at the cutoff the pay helper decides once,
      messages everyone who signed up ("It's on" / "Cancelled") and Hibi shows the result (clubStats/_specials)
      (times and Zoom links come from club-info; add "date"/"time"/"zoom" to a class only if it's different that week)
  HUB_PASSWORD=... python3 hubsync.py club-info '{"schedule":[{"wd":1,"ico":"🧠","name":"Deep Dive Monday","time":"20:00","dur":90,"desc":"...","zoom":"https://..."}],"links":[{"title":"...","url":"https://...","note":"..."}]}'
  HUB_PASSWORD=... python3 hubsync.py access-requests   people asking to join Hibi (Noa approves them on Hibi, Home → 🔔)
  HUB_PASSWORD=... python3 hubsync.py access-sync        approve every existing account · access-add <email> ['Name']   approve one email
  HUB_PASSWORD=... python3 hubsync.py club-rec-nowords   recordings still missing "Words from this class" · club-rec-board-words <date>   fill them from that class's live board
      (Noa, Dec 1 2026: EVERY recording gets words: club-add-rec takes "vocab", else uses the live board, else warns; club-board fills them too, only when empty)
  HUB_PASSWORD=... python3 hubsync.py ws-links   ·   ws-links @file.json   video links of Practice → Workshops: show / replace all
  HUB_PASSWORD=... python3 hubsync.py club-recs   ·   club-add-rec '{"url":"https://youtu.be/…","date":"YYYY-MM-DD","wd":3,"topic":"…","summary":"…"}'
      YouTube recordings in the club Library (wd = weekday of the class: 1 Mon, 3 Wed, 4 Thu, 5 Fri). Skips links already there.
      Special classes (Movie Night etc.): add "name":"Special classes","ico":"🎬" → their own filter pill in the Library (Noa, Dec 11 2026); topic = the class's own title.
  HUB_PASSWORD=... python3 hubsync.py club-episodes  ·  club-add-episode '{"url":"https://drive.google.com/file/d/…/view","date":"<week Monday>","title":"…","notes":"what we cover","vocab":[{"w":"word","tr":"Spanish","ex":"example"}]}'  ·  club-del-episode <id>
      the weekly club podcast at the top of the club Library (same week again = replaces it). Drive files must be shared "anyone with the link can view".
  HUB_PASSWORD=... python3 hubsync.py club-plans-todo [days]   club classes that already happened but whose lesson plan isn't on Hibi yet
  HUB_PASSWORD=... python3 hubsync.py club-plan <class date YYYY-MM-DD> @/tmp/plan.json   {"title":"Wildcard Wednesday: The Pitch","md":"<the Notion plan's content, as fetched>"}
      shows that class's lesson plan to members ("📄 Class material"). Refuses before the class has ended: plans are NEVER shown before class.
  HUB_PASSWORD=... python3 hubsync.py club-board <class date YYYY-MM-DD> @/tmp/board.json   the live board Noa shared in class, saved for members ("🧩 Live board"
      next to that class's recording and on This week). Same json as the live board: {"title","subtitle","prompt","countLabel","theme":"light"|"dark","cards":[{"n","emoji","text","meaning",
      "example","english","uk","section","questions":[...],"items":[bullet list],"style":"wrap"}]}. Same date again = replaces it. Refuses before the class has ended.
  HUB_PASSWORD=... python3 hubsync.py club-ideas   members' ideas for future classes (most 👍 first; skips ones marked done)
  HUB_PASSWORD=... python3 hubsync.py club-yt   newest videos in the club's YouTube playlist (refreshed every hour by the pay helper)
  HUB_PASSWORD=... python3 hubsync.py trials [days]   free 2-week club trials ("new": started/ended/joined in the last [days], default 2)
  HUB_PASSWORD=... python3 hubsync.py pay-events [hours]   club payments on Hibi in the last [hours] (default 24): started paying, payment failed, cancelled, back
  HUB_PASSWORD=... python3 hubsync.py club-activity [hours]   new club wall posts/comments/photos (default: last 24 h) + anything members reported
  HUB_PASSWORD=... python3 hubsync.py club-recap <week-monday> '{"recordings":[{"wd":5,"title":"Free Talk Friday","url":"https://zoom.us/rec/share/...","summary":"2-3 lines on what we did"}],
      "notes":"1-2 friendly lines about the class","vocab":[{"w":"word or expression","tr":"Spanish meaning","ex":"example from class"}]}'
      after-class material on that week's club post ("After class": recordings, words members can save). Merges with what's there. No phrases (Noa's rule).
  HUB_PASSWORD=... python3 hubsync.py usage-stats [days=7]   what members use/click on Hibi (people + times per thing), for Noa's questions about what to keep or remove
  HUB_PASSWORD=... python3 hubsync.py prep-sheet            every active private student in a few lines (last classes, homework, reminders, pack, installment), for the morning email
  HUB_PASSWORD=... python3 hubsync.py month-report [YYYY-MM]  money + growth of a month (default: last month): coaching, club, course, new students, renewals, who left, packs ending soon, and what to expect the month after
  HUB_PASSWORD=... python3 hubsync.py money-save            saves those numbers (last 6 months + expected) for Private students → Earnings on Hibi
  HUB_PASSWORD=... python3 hubsync.py quiet-list [seen | later '<name>' YYYY-MM-DD ['why']]   who hasn't been to any class in a while (club 4 weeks; private 3 weeks + nothing booked)
  HUB_PASSWORD=... python3 hubsync.py club-attend <week-monday> '["Laura Porcile","Daniel Soto", ...]'   who came to club classes that week (Zoom names);
      builds streaks + badges on members' Hibi profiles. Prints names it couldn't match.
  HUB_PASSWORD=... python3 hubsync.py club-message @/tmp/msg.txt [--dry] [--to "felipe,cris"]   a Hibi message from Noa to every club member (or only the named ones) ({name} = first name); listed in Noa's 🔔
  HUB_PASSWORD=... python3 hubsync.py club-sync   give/remove club page access (new sign-ups who match the Skool roster, role changes)
  HUB_PASSWORD=... python3 hubsync.py idea '{"kind":"grammar"|"words","title":"Future: will vs going to","why":"what keeps coming up","example":"I will go tomorrow (planned)","student":"Laura Porcile"}'
      an idea for a NEW grammar module / word pack Hibi doesn't have yet; the same title again adds +1 and the student
  HUB_PASSWORD=... python3 hubsync.py ideas      list them
  HUB_PASSWORD=... python3 hubsync.py ideas yes  only the ones Noa marked "Build it" (the weekly builder builds these)
  HUB_PASSWORD=... python3 hubsync.py idea-built '<title or id>' '<link>' ['<one line>']   mark one as built
  HUB_PASSWORD=... python3 hubsync.py idea-set '<title or id>' yes|no|new ['<roadmap card id>']   Noa's answer from the Hibi roadmap (Dec 16 2026: ideas are asked there, not on Hibi members)
  HUB_PASSWORD=... python3 hubsync.py add-payment <student-id> '{"date":"2026-11-09","what":"2nd half of Pack 36","clp":112200,"pack":"p1","paid":"full"}'
  HUB_PASSWORD=... python3 hubsync.py add-guide <student-id> '{"title":"Past simple guide","url":"https://docs.google.com/...","date":"2026-11-09"}'
  HUB_PASSWORD=... python3 hubsync.py set-focus <student-id> '{"focus":"what we're working on (the student sees it, written to them)","objective":"(optional) new goal"}'
  HUB_PASSWORD=... python3 hubsync.py set-recap <student-id> '{"date":"2026-11-09","summary":"2-3 sentences to the student","talked":["topic",...],
      "vocab":[{"w":"word","tr":"meaning","ex":"example"}],"homework":"...","heads":["reminder",...]}'   (mini recap on My coaching; keeps only the newest class)
  HUB_PASSWORD=... python3 hubsync.py resources <student-id> add|remove fabulang|chatterbox|simplified|tedideas|tedtalks|slow
      (class resources on My coaching; until Noa or this sets them, they're guessed from the recent class notes)
  HUB_PASSWORD=... python3 hubsync.py set-level '<Hibi name or email>' B1 ['short reason']   club member's level from club recordings
  HUB_PASSWORD=... python3 hubsync.py add-doc <student-id> '{"title":"Session Zero plan","url":"https://www.notion.so/..."}'   (only Noa sees these)
  HUB_PASSWORD=... python3 hubsync.py add-report <student-id> @/tmp/report.json   progress report on the student's My coaching page (see REPORT below);
      prints the link to put in the student's email. Same "to" date again = replaces that report.
  HUB_PASSWORD=... python3 hubsync.py reports <student-id>             list a student's reports (id, period)
  HUB_PASSWORD=... python3 hubsync.py del-report <student-id> <report-id>
  HUB_PASSWORD=... python3 hubsync.py add-lesson <student-id> @/tmp/lesson.json   class recap / study guide hosted on Hibi with interactive
      exercises (see LESSON below). Prints the link for the email. Same id (or same kind+date+title) again = replaces it.
  HUB_PASSWORD=... python3 hubsync.py club-rec-set <rec id or YYYY-MM-DD> '{"summary":"…","diff":6,"diffWhy":"…","vocab":[{"w":"word","pos":"noun","tr":"🇨🇱 Spanish · short English meaning","ex":"example from class"}]}'
      vocab "tr" is ALWAYS "🇨🇱 <Spanish> · <short English meaning>" (Noa, Dec 8 2026: cards show the English meaning first, then ES Spanish, then the example; max 200 chars; no " · " inside the Spanish)
      vocab = "📚 Words from this class" on that recording: as many as really came up, max 25 (Noa, Dec 23 2026; was 12), THE 12 BEST FIRST (Hibi shows 12, then "Show more" opens 5 at a time). Never just a copy of the live board: a mix of live board words and words from the
      chat/transcript/recording, choosing the ones that were repeated, very useful or specifically taught (incl. what members asked about); only real ones, no padding.
      The live board's words are used on their own only when no vocab is given.
      Updates a Library recording. diff = difficulty 1-10 for club members (1 ≈ A2+, 4 ≈ B1, 6 ≈ B1+/B2, 8 ≈ B2, 10 ≈ C1),
      judged from the topic, vocabulary, speed and abstractness. club-add-rec and club-add-episode also take "diff" and "diffWhy".
  HUB_PASSWORD=... python3 hubsync.py set-map <student-id> @/tmp/map.json   the student's English Map on My coaching (see MAP below).
      Prints the link (?map#coaching). Running it again replaces the map; check-ins already marked done are kept.
  HUB_PASSWORD=... python3 hubsync.py lessons <student-id>   ·   del-lesson <student-id> <lesson-id>
  HUB_PASSWORD=... python3 hubsync.py link-new     link new Hibi accounts to private students (only by the email they sign in with, and only people Noa let in); prints unsure ones (e.g. same name, other email)
  HUB_PASSWORD=... python3 hubsync.py tz-check [YYYY-MM-DD]   clock changes in the next 21 days: Chile, private students abroad, club members (with the Hibi message each would get), and needsTz = people abroad with no time zone saved
  HUB_PASSWORD=... python3 hubsync.py tz-send              queue those club messages for changes in the next 4 days (each once; only if Noa turned them on: t-hubmeta.tzMsgOn)
  HUB_PASSWORD=... python3 hubsync.py tz-add '{"name":"…","email":"…","tz":"America/Sao_Paulo","country":"Brazil","kind":"prospect"|"club"}'   remember someone's time zone (from "Invitee timezone" in the kickoff booking); add-student copies it when they join
  HUB_PASSWORD=... python3 hubsync.py add-student '<json>'   a NEW private student, same as Private students → Add student (+ Add pack):
      {"name":"Matías Abadie","email":"x@gmail.com","level":"B1","schedule":"Mon 7:00pm","objective":"...","alwaysStd":false,"kind":"pack"|"trueque",
       "res":["fabulang","simplified","tedideas"] (homework resources from the welcome email, shown on My coaching from day one: fabulang chatterbox simplified tedideas tedtalks slow),
       "fabLevel":"B2" (Fabulang level, optional; else their level), "slowUrl":"<Slow English playlist>" (optional),
       "pack":{"size":12|36|72,"first":true,"paid":"full"|"half"|"pending","price":85000 (optional, else standard price, -15% if first),"deadline":"YYYY-MM-DD" (optional),"date":"YYYY-MM-DD" (payment date, optional)}}
      Private student only (never adds them to the club). Approves their Hibi sign-in (access list). Refuses if the email is already a student.
      Prints the new student id. They link to their page when they first sign in (or run link-new).

Any '<json>' argument can also be @/path/to/file.json or - (read from stdin).

MAP json (English Map from Session Zero; TO the student, "you"; short lines; never health or private things):
  {"date":"2026-11-09","level":"B2","where":"one or two lines on the level in plain words",
   "power":{"title":"You keep going","quote":"a real sentence they said","note":"why it matters"},
   "focus":[{"t":"Past tense in stories","said":"We go to...","fix":"We went to...","tip":"tiny rule","mod":"ps","stage":2}],   (max 3; mod/stage optional: prs ps pp ed)
   "route":[{"when":"In 1 month","what":"..."},{"when":"In 3 months","what":"..."},{"when":"By January","what":"..."}],
   "goal":"their real goal in a few words",
   "routine":[{"k":"Read","v":"Fabulang A2 story","url":"https://fabulang.com"},{"k":"Listen","v":"..."},{"k":"Words","v":"..."},{"k":"Watch","v":"..."}],
   "how":"pack / schedule line", "dayone":"this class is your day one...",
   "from":"From your kickoff" (optional, default "From Session Zero"), "first":"Juan Pablo" (optional name to greet, default first word of the name),
   "reviews":["2026-12-09","2027-02-09"]}   check-in dates: Noa gets a reminder in Private students 3 days before each.

LESSON json (TO the student, "you", at their level; **bold** and *italic* work; never private things):
  {"kind":"recap" or "guide","date":"2026-11-09","title":"Class recap · November 9, 2026","topic":"one line","nutshell":"1-2 warm sentences",
   "sections":[
     {"type":"list","h":"What we talked about","items":["...", ...]},
     {"type":"list","h":"What you nailed","items":["**Clear structure.** ... *\"quote from class\"*", ...]},
     {"type":"fixes","h":"Watch out for","rows":[{"said":"what they said","try":"better version (**bold** the fix)","why":"short reason"}],"bonus":"optional extra fixes"},
     {"type":"vocab","h":"Vocabulary from today","items":[{"w":"onboarding","pos":"noun","tr":"meaning (Spanish or simple English)","ex":"example from class"}]},
     {"type":"text","h":"Quick grammar reminder: past perfect","body":"paragraphs; lines starting with - are bullets"}],
   "exercises":[   (interactive: Hibi checks the answers; give every accepted answer)
     {"type":"gap","h":"Part 1: ...","items":[{"q":"When I joined, I ___ (never / work) in sales.","a":[["had never worked"]]},
                                             {"q":"I ___ (pass) a C1 in 2023, but then I ___ (stop).","a":[["passed"],["stopped"]]}]},   (one list per ___)
     {"type":"choice","h":"Part 2: Choose the right word.","items":[{"q":"She asked me to ___ the meeting.","opts":["quit","leave"],"a":1,"note":"optional why"}]},
     {"type":"fix","h":"Part 3: Correct the mistake.","items":[{"q":"I didn't missed my phonics.","a":["I didn't miss my phonics.","I didn't lose my phonics."]}]},
     (write = their own sentence: since Dec 22 2026 Hibi's AI scores it (did the task + accuracy) and corrects it, so any good answer is fine; "a" is only an example.
      gap where NO word is needed: use "a":[["nothing"]]; the student gets a "No word needed here" button. fix = your list first, then the AI)
     {"type":"write","h":"Part 4: Rewrite using the word in brackets.","items":[{"q":"My boss trusted me even though it was risky. (bet)","a":["My boss bet on me."]}]}],
   "yourTurn":"a speaking task for next class",
   "replacesUrl":"(optional) the Google Doc link it replaces on their page"}

REPORT json (write everything TO the student, "you", at their level; plain text, no markdown):
  {"from":"2026-10-19","to":"2026-11-09","sessions":5,
   "snapshot":"2-3 sentences",
   "clicking":[{"win":"what's working","example":"real example from class"}, ...]   (3-4),
   "topics":["...", ...],
   "patterns":["...", ...],
   "focus":[{"area":"...","tip":"one concrete tip"}, ...]   (2-3),
   "resource":{"title":"...","url":"https://...","why":"..."},
   "recordings":[{"date":"2026-10-21","url":"https://zoom.us/rec/share/..."}, ...],
   "hibi":["(optional) what they did on Hibi this period, from: hubsync activity <id> <from> <to>", ...]   (0-4 short lines),
   "lang":"en" | "es"   (es: the whole report in Spanish, and Hibi shows the section titles in Spanish),
   "closing":"short warm note"}
  HUB_PASSWORD=... python3 hubsync.py activity <student-id> <from YYYY-MM-DD> <to YYYY-MM-DD>   what the student did on Hibi in that period
      (days active, which pages, words they saved, recap exercises and how they did, modules, flashcards) — for the "Your Hibi" part of a report
"""
import json, os, re, sys, random, string, datetime, urllib.request, urllib.error, urllib.parse

API_KEY = "AIzaSyAPhkFh-6mMzlILQh_-RVq6aJJ2o2Q7Raw"
PROJECT = "learnwithnoa-cheatsheet"
EMAIL = "nightly-helper@learnwithnoa-cheatsheet.firebaseapp.com"
TEACHER_FIRST = "Noa"
BASE = f"https://firestore.googleapis.com/v1/projects/{PROJECT}/databases/(default)/documents"
COUNTS = {"Present", "Late cancellation", "Absent"}
MES = {"enero": 1, "febrero": 2, "marzo": 3, "abril": 4, "mayo": 5, "junio": 6, "julio": 7, "agosto": 8, "septiembre": 9, "setiembre": 9, "octubre": 10, "noviembre": 11, "diciembre": 12}


def http(method, url, body=None, token=None):
    data = json.dumps(body).encode() if body is not None else None
    req = urllib.request.Request(url, data=data, method=method, headers={"Content-Type": "application/json"})
    if token:
        req.add_header("Authorization", "Bearer " + token)
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return json.loads(r.read() or b"{}")
    except urllib.error.HTTPError as e:
        if e.code == 404:
            return None
        raise SystemExit(f"HTTP {e.code} on {method} {url.split('?')[0]}: {e.read().decode()[:400]}")


TOKEN_CACHE = os.path.join(os.environ.get("TMPDIR", "/tmp"), "hubsync-token.json")


def login():
    """Sign in once and reuse the token (~55 min) so many commands in a row don't hit Firebase's sign-in limit."""
    import time
    try:
        with open(TOKEN_CACHE) as f:
            c = json.load(f)
        if c.get("exp", 0) > time.time() + 60:
            return c["tok"]
        if c.get("refresh"):
            r = http("POST", f"https://securetoken.googleapis.com/v1/token?key={API_KEY}", {"grant_type": "refresh_token", "refresh_token": c["refresh"]})
            if r and r.get("id_token"):
                _cache(r["id_token"], r.get("refresh_token", c["refresh"]), int(r.get("expires_in", 3600)))
                return r["id_token"]
    except (OSError, ValueError, SystemExit):
        pass
    pw = os.environ.get("HUB_PASSWORD")
    if not pw:
        raise SystemExit("Set HUB_PASSWORD")
    r = http("POST", f"https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key={API_KEY}",
             {"email": EMAIL, "password": pw, "returnSecureToken": True})
    _cache(r["idToken"], r.get("refreshToken", ""), int(r.get("expiresIn", 3600)))
    return r["idToken"]


def _cache(tok, refresh, ttl):
    import time
    try:
        fd = os.open(TOKEN_CACHE, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
        with os.fdopen(fd, "w") as f:
            json.dump({"tok": tok, "refresh": refresh, "exp": time.time() + ttl - 300}, f)
    except OSError:
        pass


def teacher_uid(tok):
    if os.environ.get("HUB_TEACHER_UID"):
        return os.environ["HUB_TEACHER_UID"]
    r = http("GET", f"{BASE}/park?pageSize=300&mask.fieldPaths=first", token=tok) or {}
    for d in r.get("documents", []):
        uid = d["name"].rsplit("/", 1)[1]
        if d.get("fields", {}).get("first", {}).get("stringValue") == TEACHER_FIRST:
            if get_doc(tok, uid, "t-hub-laura") is not None or get_doc(tok, uid, "t-hubmeta") is not None:
                return uid
    raise SystemExit("Couldn't find the teacher's hub. Set HUB_TEACHER_UID.")


def get_doc(tok, uid, key):
    r = http("GET", f"{BASE}/users/{uid}/data/{key}", token=tok)
    if not r:
        return None
    f = r.get("fields", {})
    if f.get("deleted", {}).get("booleanValue"):
        return None
    return json.loads(f.get("json", {}).get("stringValue", "null"))


def set_doc(tok, uid, key, obj):
    if key == "t-hubmeta" and not (isinstance(obj, dict) and obj.get("ids")):
        raise SystemExit("Refusing to save t-hubmeta without its student list (it would wipe Hibi's settings). Read it again and retry.")
    now = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.%fZ")
    http("PATCH", f"{BASE}/users/{uid}/data/{key}", {"fields": {
        "json": {"stringValue": json.dumps(obj, ensure_ascii=False)},
        "deleted": {"booleanValue": False},
        "at": {"timestampValue": now}}}, token=tok)


def list_students(tok, tu):
    # the hub keeps its student ids in t-hubmeta (the helper can't list the whole folder)
    m = get_doc(tok, tu, "t-hubmeta") or {}
    out = []
    for sid in m.get("ids", []):
        s = get_doc(tok, tu, "t-hub-" + sid)
        if s:
            out.append(s)
    return out


# ---- pack maths (same as hubview.js) ----
def pack_stats(s, p):
    cl = [c for c in s.get("classes", []) if c.get("kind") != "note" and c.get("pack") == p["id"] and (c.get("att") or "Present") in COUNTS]
    used = sum(int(c.get("credits") or 0) for c in cl) if p.get("unit") == "credits" else len(cl)
    size = p.get("size") or 0
    left = size - used if size else None
    first = min([c["date"] for c in cl if c.get("date")] or [""])
    pri = (sum(1 for c in cl if c.get("hour") == "Priority") > len(cl) / 2) if cl else ("priority" in (p.get("label") or "").lower())
    per = (4 if pri else 3) if p.get("unit") == "credits" else 1
    return {"done": len(cl), "used": used, "size": size, "left": left, "first": first, "per": per,
            "classesLeft": None if left is None else max(0, left) // per, "pri": pri}


PACK_WEEKS = {12: 4, 36: 10, 72: 16}


def pack_weeks(p):
    import re
    m = re.search(r"(\d+)\s*(semanas|weeks)", p.get("label") or "", re.I)
    return int(m.group(1)) if m else PACK_WEEKS.get(p.get("size"), 0)


def pack_start(p, first):
    # Noa's rule (Nov 26 2026): the clock starts at the pack's first class, or 7 days after payment (p["created"]) if no class that week
    if not p.get("created"):
        return ""
    wk = (datetime.date.fromisoformat(p["created"][:10]) + datetime.timedelta(days=7)).isoformat()
    return first if first and first < wk else wk


def deadline(p, first):
    if p.get("deadlineISO"):
        return p["deadlineISO"]
    if not p.get("deadline"):
        w = pack_weeks(p)
        st = pack_start(p, first) if w and p.get("unit") != "classes" else ""
        return (datetime.date.fromisoformat(st) + datetime.timedelta(days=w * 7)).isoformat() if st else ""
    import re
    m = re.search(r"(\d{1,2})\s+(?:de\s+)?([a-záéíóú]+)", (p.get("deadline") or "").lower())
    if not m or m.group(2) not in MES:
        return ""
    base = first or p.get("created") or datetime.date.today().isoformat()
    iso = f"{base[:4]}-{MES[m.group(2)]:02d}-{int(m.group(1)):02d}"
    if iso < base:
        iso = f"{int(base[:4]) + 1}{iso[4:]}"
    return iso


def cur_pack(s):
    ps = [p for p in s.get("packs", []) if not p.get("archived")]
    return ps[-1] if ps else None


def inst_at(p, st):
    if p.get("size") == 36:
        return 5 if st["pri"] else 7
    if p.get("size") == 72:
        return 9 if st["pri"] else 12
    return None


def _recent_text(s):
    return " | ".join((c.get("topics") or "") + " " + (c.get("homework") or "") for c in [c for c in s.get("classes", []) if c and c.get("kind") != "note"][-12:]).lower()


RES_KEYS = ["fabulang", "chatterbox", "simplified", "tedideas", "tedtalks", "slow"]


def res_detect(s):
    t = _recent_text(s); out = []
    if "fabulang" in t: out.append("fabulang")
    if re.search(r"chatter ?box", t): out.append("chatterbox")
    adv = bool(re.match(r"(b2|c1|c2)", str(s.get("level") or "").strip(), re.I))   # Dec 3 2026: plain "Culips" = Chatterbox for B2 and up
    if "simplified" in t: out.append("simplified")
    elif "culips" in t and not re.search(r"chatter ?box", t): out.append("chatterbox" if adv else "simplified")
    if re.search(r"ideas\.?\s?ted|ted ideas", t): out.append("tedideas")
    if re.search(r"ted talk|\bted\.com/talks", t): out.append("tedtalks")
    if "slow english" in t or s.get("slowUrl"): out.append("slow")
    return out


def res_keys(s):
    return list(s["res"]) if isinstance(s.get("res"), list) else res_detect(s)


def fab_level(s):
    def lv(x):
        m = re.search(r"\b([abc][12])\b", str(x or ""), re.I)
        return m.group(1).lower() if m else ""
    if s.get("fabLevel"):
        return lv(s["fabLevel"])
    said = re.findall(r"fabulang\s*\(?\s*([abc][12])\b", _recent_text(s))
    return said[-1] if said else lv(s.get("cefr") or s.get("level"))


def res_for(s):
    lv = fab_level(s); keep = set(res_keys(s))
    out = [
        {"k": "fabulang", "ico": "📖", "name": "Fabulang", "note": ("Stories at your level (" + lv.upper() + ")") if lv else "Short stories to read and listen to", "url": "https://www.fabulang.com/en/en" + ("/" + lv if lv else "")},
        {"k": "chatterbox", "ico": "🎧", "name": "Culips · Chatterbox", "note": "Natural conversations", "url": "https://esl.culips.com/category/chatter-box/"},
        {"k": "simplified", "ico": "🎧", "name": "Culips · Simplified Speech", "note": "Clear, slower English", "url": "https://esl.culips.com/category/simplified-speech/"},
        {"k": "tedideas", "ico": "💡", "name": "TED Ideas", "note": "Short articles", "url": "https://ideas.ted.com/"},
        {"k": "tedtalks", "ico": "🎤", "name": "TED Talks", "note": "Talks with subtitles", "url": "https://www.ted.com/talks"},
        {"k": "slow", "ico": "🐢", "name": "Slow English Podcast", "note": "Your playlist" if s.get("slowUrl") else "Pick the playlist for your level", "url": s.get("slowUrl") or "https://www.youtube.com/@Slow_English_Podcast/playlists"},
    ]
    return [r for r in out if r["k"] in keep]


def make_view(s, meta=None):
    meta = meta or {}
    cp = cur_pack(s)
    cst = pack_stats(s, cp) if cp else None
    due = None
    if cp and cst and s.get("kind") != "trueque" and cp.get("size"):
        due = {"label": cp.get("label", ""), "half": cp.get("paid") == "half", "pending": cp.get("paid") == "pending",
               "instAt": inst_at(cp, cst) if cp.get("paid") == "half" else None, "nextNo": cst["done"] + 1,
               "left": cst["left"], "classesLeft": cst["classesLeft"], "unit": cp.get("unit")}
    now = datetime.datetime.now(datetime.timezone.utc)
    def ts(x):
        try:
            return datetime.datetime.fromisoformat(x.replace("Z", "+00:00"))
        except Exception:
            return None
    ups = sorted([u for u in meta.get("upcoming", []) if u and u.get("student") == s["id"] and ts(u.get("start", "")) and ts(u["start"]) > now - datetime.timedelta(hours=1)], key=lambda u: ts(u["start"]))
    tips = [r for r in meta.get("recs", []) if r and r.get("hub") == s["id"] and not r.get("done")][-5:]
    packs = []
    for p in s.get("packs", []):
        st = pack_stats(s, p)
        packs.append({"id": p["id"], "label": p.get("label", ""), "size": p.get("size"), "unit": p.get("unit"), "used": st["used"], "done": st["done"],
                      "left": st["left"], "deadline": deadline(p, st["first"]), "paid": p.get("paid"), "current": not p.get("archived"), "color": p.get("color", "")})
    v = {"v": 1, "name": s["name"], "level": s.get("cefr") or s.get("level", ""), "schedule": s.get("schedule", ""), "objective": s.get("objective", ""), "kind": s.get("kind", "pack"),
            "packs": packs,
            "classes": [{k: c.get(k, "" if k != "credits" else None) for k in ("date", "dateText", "topics", "homework", "att", "hour", "credits", "pack")}
                        for c in s.get("classes", []) if c.get("kind") != "note"],
            "payments": [{"date": p.get("date", ""), "what": p.get("what", ""), "amount": p.get("amount", "")} for p in s.get("payments", [])],
            "words": [{"w": w.get("w", ""), "tr": w.get("tr", ""), "ex": w.get("ex", ""), "i": i} for i, w in enumerate(s.get("words", []))],
            "focus": s.get("focus", ""), "recap": s.get("recap") or None, "resources": res_for(s), "tz": s.get("tz", ""), "country": s.get("country", ""), "next": ups[0]["start"] if ups else "", "nextZoom": (ups[0].get("zoom") or "") if ups and re.match(r"^https://[\w.-]*zoom\.us/", ups[0].get("zoom") or "") else "", "book": BOOK_URL if re.search(r"flexib", s.get("schedule", ""), re.I) else "", "due": due,
            "club": (meta.get("clubFeed") or None) if s.get("uid") and s.get("uid") in (meta.get("clubUids") or []) else None,
            "reports": [view_report(r) for r in (s.get("reports") or [])[-12:] if r and r.get("id")],
            "guides": [{"title": g.get("title") or "Guide", "url": g["url"], "date": g.get("date", ""), "kind": g.get("kind", "")} for g in s.get("guides", []) if g and g.get("url")],
            "lessons": [x for x in (s.get("lessons") or [])[-30:] if x and x.get("id")],
            "map": s.get("map") or None,
            "folder": s.get("folderId", ""),
            "zrecs": [{"date": r.get("date", ""), "url": r["url"], "until": r.get("until", ""), "min": r.get("min", 0), "title": r.get("title", "")}
                      for r in (s.get("zrecs") or []) if r.get("url") and (not r.get("until") or r["until"] >= datetime.date.today().isoformat())][-8:],
            "tips": [{"title": r.get("title", ""), "mod": r.get("mod", ""), "stage": r.get("stage"), "page": r.get("page", ""), "pack": r.get("pack", ""), "why": r.get("why", ""), "date": r.get("date", "")} for r in tips],
            "updated": int(datetime.datetime.now().timestamp() * 1000)}
    return past_view(v, s)


def past_view(v, s):
    """Past student (Archived on Private students): My coaching keeps their classes, recaps, guides, reports, map and words;
    drops next class / Zoom / booking / pack / payments / check-ins (all still saved on Noa's side), and shows "Want to come back?".
    Same as makeView in hubview.js."""
    if s.get("status") not in ("inactive", "past"):
        return v
    v.update({"past": {"book": BOOK_URL}, "packs": [], "payments": [], "due": None, "next": "", "nextZoom": "", "book": "", "schedule": ""})
    if v.get("map"):
        v["map"] = {k: x for k, x in v["map"].items() if k not in ("reviews", "reviewed")}
    return v


SITE = "https://hibi.cl/"


def _strs(xs, n, m=600):
    return [str(x).strip()[:m] for x in (xs or []) if str(x).strip()][:n]


def clean_lesson(d):
    """a class recap or study guide hosted on Hibi (My coaching), with interactive exercises"""
    date = str(d.get("date") or datetime.date.today().isoformat())[:10]
    datetime.date.fromisoformat(date)
    kind = "guide" if d.get("kind") == "guide" else "recap"
    title = _txt(d.get("title"), 140) or ("Class recap · " + date)
    lid = re.sub(r"[^a-z0-9]+", "-", (d.get("id") or f"{kind}-{date}-{title}").lower()).strip("-")[:60]
    secs = []
    for x in (d.get("sections") or [])[:12]:
        t = x.get("type") or "list"
        sec = {"type": t, "h": _txt(x.get("h"), 120)}
        if t == "list":
            sec["items"] = _strs(x.get("items"), 12)
        elif t == "fixes":
            sec["rows"] = [{"said": str(r.get("said", ""))[:300], "try": str(r.get("try", ""))[:300], "why": str(r.get("why", ""))[:400]} for r in (x.get("rows") or [])[:15]]
            sec["bonus"] = str(x.get("bonus") or "")[:500]
        elif t == "vocab":
            sec["items"] = [{"w": _txt(v.get("w"), 80), "pos": _txt(v.get("pos"), 30), "tr": str(v.get("tr", ""))[:200], "ex": str(v.get("ex", ""))[:300]} for v in (x.get("items") or [])[:24] if v.get("w")]
        else:
            sec["type"] = "text"; sec["body"] = str(x.get("body") or "")[:3000]
        secs.append(sec)
    exs = []
    for x in (d.get("exercises") or [])[:8]:
        t = x.get("type")
        if t not in ("gap", "choice", "fix", "write"):
            continue
        items = []
        for it in (x.get("items") or [])[:12]:
            q = str(it.get("q") or "")[:500]
            if t == "choice":
                opts = _strs(it.get("opts"), 6, 120)
                if len(opts) < 2:
                    continue
                items.append({"q": q, "opts": opts, "a": max(0, min(int(it.get("a") or 0), len(opts) - 1)), "note": str(it.get("note") or "")[:300]})
            elif t == "gap":
                ans = it.get("a") or []
                ans = [[str(v)[:120] for v in (a if isinstance(a, list) else [a])] for a in ans]
                items.append({"q": q, "a": ans, "note": str(it.get("note") or "")[:300]})
            else:
                items.append({"q": q, "a": _strs(it.get("a"), 6, 300), "note": str(it.get("note") or "")[:300]})
        if items:
            exs.append({"type": t, "h": _txt(x.get("h"), 160), "items": items})
    return {"id": lid, "kind": kind, "title": title, "date": date, "topic": str(d.get("topic") or "")[:300], "nutshell": str(d.get("nutshell") or "")[:600],
            "sections": secs, "exercises": exs, "yourTurn": str(d.get("yourTurn") or "")[:600], "at": datetime.date.today().isoformat()}


def lesson_link(lid):
    return SITE + "?lesson=" + urllib.parse.quote(lid) + "#coaching"
PACKS = ["expr", "phrasal", "travel", "work", "meet", "pairs", "pets"]   # word packs on Hibi (Practice → Word packs)


def _txt(x, n=1200):
    return re.sub(r"[ \t]+", " ", str(x or "")).strip()[:n]


# Dec 1 2026 (Noa): every club recording in the Library gets "Words from this class". When there's no vocab yet, take it from that class's
# saved live board: the word cards (part of speech at the start of the meaning, or a words/expressions/video section), Spanish from
# "Spanish: …" / "🇨🇱 …", first example sentence.
_POS = re.compile(r"^\s*(?:🇨🇱[^·]*·\s*)?\(?(noun|verb|adjective|adverb|idiom|phrasal verb|expression|phrase|preposition|interjection|slang)\b", re.I)
def board_clean(d):
    """A live board from class, cleaned for members (club-board and course-board)."""
    cards = []
    for c in (d.get("cards") or [])[:120]:
        if not isinstance(c, dict) or c.get("hidden") or not _txt(c.get("text"), 200):
            continue
        x = {k: _txt(c.get(k), n) for k, n in (("emoji", 16), ("text", 200), ("meaning", 600), ("example", 400), ("english", 200), ("uk", 200), ("section", 80), ("who", 60)) if c.get(k)}
        x["n"] = float(c.get("n") or len(cards) + 1)
        qs = [_txt(q, 320) for q in (c.get("questions") or []) if _txt(q, 320)][:6]
        if qs: x["questions"] = qs
        its = [_txt(t, 200) for t in (c.get("items") or []) if isinstance(t, str) and _txt(t, 200)][:12]
        if its: x["items"] = its                                          # bullet list, one item per line
        if isinstance(c.get("save"), bool): x["save"] = c["save"]          # force "+ My notebook" on (true) or off (false)
        if c.get("style") in ("wrap", "chip"): x["style"] = c["style"]   # chip = small pill in the "Your words" panel
        if c.get("nocount"): x["nocount"] = True                          # not counted in the board's number
        cards.append(x)
    return {"title": _txt(d.get("title"), 120), "subtitle": _txt(d.get("subtitle"), 200), "prompt": _txt(d.get("prompt"), 200),
            "countLabel": _txt(d.get("countLabel"), 40), "theme": "dark" if d.get("theme") == "dark" else "light", "cards": cards}


def _board_vocab(tok, date):
    day = datetime.date.fromisoformat(str(date)[:10]); wd = (day.weekday() + 1) % 7
    wk = (day - datetime.timedelta(days=day.weekday())).isoformat()
    r = http("GET", f"{BASE}/clubStats/_boards_" + wk.replace("-", ""), token=tok) or {}
    try:
        b = (json.loads(r.get("fields", {}).get("json", {}).get("stringValue") or "{}").get("boards") or {}).get(str(wd)) or {}
    except ValueError:
        b = {}
    out = []
    for c in b.get("cards") or []:
        t, mean, sec = (c.get("text") or "").strip(), c.get("meaning") or "", (c.get("section") or "")
        if not t or c.get("style") == "wrap" or not mean or t.endswith("?") or re.search(r"your task|catch at least", (c.get("example") or "") + mean, re.I):
            continue
        if c.get("english") and re.search(r"spanish|🇨🇱", sec, re.I):   # a Spanish/Chilean idiom: the English version is the word to learn
            out.append({"w": _txt(c["english"], 120), "pos": "expression", "tr": _txt(t, 200), "ex": _txt(mean.split("\n")[0], 300)}); continue
        posm = _POS.search(mean) or re.search(r"\((noun|verb|adjective|adverb|idiom|phrasal verb|expression|phrase)", t, re.I)
        es = re.search(r"Spanish:\s*([^\n]+)", mean) or re.search(r"🇨🇱\s*([^·\n]+)", mean)
        if not (posm or es or (re.search(r"word|expression|vocab|caught|phrasal|idiom|slang", sec, re.I) and len(t) <= 60)):
            continue
        defn = re.sub(r"^\s*(?:🇨🇱[^·]*·\s*)?", "", mean.split("\n")[0]).strip()
        defn = re.sub(r"^\(?(noun|verb|adjective|adverb|idiom|phrasal verb|expression|phrase)[^·]*·\s*", "", defn, flags=re.I)
        defn = re.sub(r"^\((?:noun|verbs?|adjective|adverb|idiom|phrasal verb|expression|phrase)\)\s*", "", defn, flags=re.I)
        if not es and len(defn) > 140: defn = re.split(r"(?<=[.!?])\s", defn)[0]
        tr = (es.group(1).strip() if es else "") or defn
        ex = re.split(r"\s+·\s+|\s+/\s+", (c.get("example") or "").strip())[0]
        w = re.sub(r"\s*\((?:noun|verb|adjective|adverb|idiom|phrasal verb|expression|phrase)[^)]*\)\s*$", "", t, flags=re.I) or t
        pm = (posm.group(1) if posm else "").lower()
        pos = {"phrase": "expression", "idiom": "idiom"}.get(pm, pm)
        if not pos and re.search(r"idiom|expression", sec, re.I): pos = "expression"
        if not pos and re.search(r"phrasal", sec, re.I): pos = "phrasal verb"
        if not pos and re.search(r"slang", sec, re.I): pos = "slang"
        out.append({k: v for k, v in {"w": _txt(w, 120), "pos": pos, "tr": _txt(tr, 200), "ex": _txt(ex, 300)}.items() if v})
    return out[:40]
def _summ(t, n=900):
    """A class summary for the Library. Dec 8 2026: it used to be cut at 500 characters mid-word ("Christmas traditio").
    Now up to 900, and if longer it ends at the last full sentence (never in the middle of a word)."""
    t = re.sub(r"\s+", " ", str(t or "")).strip()
    if len(t) <= n:
        return t
    cut = t[:n]
    m = max(cut.rfind(". "), cut.rfind("! "), cut.rfind("? "))
    if m > n // 2:
        return cut[:m + 1]
    return cut[:cut.rfind(" ")].rstrip(",;:") + "…"


def _merge_vocab(*lists):
    # board words first, then extra words from the chat/transcript, no repeats (same word, case-insensitive)
    out, seen = [], set()
    for l in lists:
        for v in l or []:
            k = re.sub(r"\W+", " ", str(v.get("w", "")).lower()).strip()
            if k and k not in seen: seen.add(k); out.append(v)
    return out[:40]
def _url(x):
    x = str(x or "").strip()
    if not re.match(r"^https://", x):
        return ""
    # Zoom share/play links always end in "<long id>.<key>"; a link without the ".<key>" part was retyped or cut
    # and opens "This recording does not exist (3,301)" (Free Talk Friday, Dec 18 2026). Copy share_url exactly from recordings_list.
    z = re.match(r"^https://[\w.-]*zoom\.us/rec/(share|play)/(.+)$", x)
    if z and not re.fullmatch(r"[\w-]{20,}\.[\w-]{8,}", z.group(2).split("?")[0]):
        raise SystemExit("Broken Zoom link (cut or retyped): " + x + "\nCopy the recording's share_url exactly as Zoom's recordings_list returns it (it ends in '.<key>'). Nothing was saved.")
    return x


def clean_report(d):
    def day(x):
        x = str(x or "").strip()[:10]
        datetime.date.fromisoformat(x)  # raises on a bad date
        return x
    out = {"id": "r" + day(d["to"]).replace("-", ""), "from": day(d["from"]), "to": day(d["to"]),
           "sessions": int(d.get("sessions") or len(d.get("recordings") or [])),
           "snapshot": _txt(d.get("snapshot"), 900),
           "clicking": [], "topics": [_txt(x, 200) for x in (d.get("topics") or []) if _txt(x)][:12],
           "patterns": [_txt(x, 500) for x in (d.get("patterns") or []) if _txt(x)][:6],
           "focus": [], "resource": None, "recordings": [],
           "month": _txt(d.get("month"), 1500), "closing": _txt(d.get("closing"), 600),
           "hibi": [_txt(x, 300) for x in (d.get("hibi") or []) if _txt(x)][:6],   # "Your Hibi": what they did on Hibi this period (from the activity command)
           "lang": "es" if str(d.get("lang", "")).lower().startswith("es") else "en",
           "at": datetime.date.today().isoformat()}
    for c in (d.get("clicking") or [])[:6]:
        c = c if isinstance(c, dict) else {"win": c}
        if _txt(c.get("win")):
            out["clicking"].append({"win": _txt(c.get("win"), 400), "example": _txt(c.get("example"), 400)})
    for f in (d.get("focus") or [])[:4]:
        f = f if isinstance(f, dict) else {"area": f}
        if _txt(f.get("area")):
            out["focus"].append({"area": _txt(f.get("area"), 300), "tip": _txt(f.get("tip"), 500)})
    r = d.get("resource") or {}
    if isinstance(r, dict) and _txt(r.get("title")):
        out["resource"] = {"title": _txt(r.get("title"), 200), "url": _url(r.get("url")), "why": _txt(r.get("why"), 400)}
    for x in (d.get("recordings") or [])[:20]:
        if isinstance(x, dict) and _url(x.get("url")):
            out["recordings"].append({"date": str(x.get("date") or "")[:10], "url": _url(x["url"]), "label": _txt(x.get("label"), 80)})
    if not out["snapshot"]:
        raise SystemExit("A report needs at least a snapshot.")
    if out["from"] > out["to"]:
        raise SystemExit("from is after to")
    return out


def view_report(r):
    return {k: r.get(k) for k in ("id", "from", "to", "sessions", "snapshot", "clicking", "topics", "patterns", "focus", "resource", "recordings", "month", "closing", "hibi", "lang", "at")}


def club_member_uids(tok, tu, m, students=None):
    """Who gets the club page: explicit club role, 'both' private students, or a Hibi account whose sign-in email is on the
    club list and that Noa let in (Dec 24 2026: never by name, people type their own). Noa too."""
    roles, accounts, access = get_roles(tok), get_accounts(tok), get_access(tok)
    roster = (m.get("club") or {}).get("members") or []
    r_emails = {norm_email(x.get("email", "")) for x in roster if x.get("email")}
    out = {tu}
    for acc in accounts:
        uid = acc["uid"]; r = roles.get(uid) or {}
        if r.get("club") is True:
            out.add(uid); continue
        if r.get("club") is False:
            continue
        if r.get("hub"):
            if r["hub"] in BOTH_DEFAULT:
                out.add(uid)
            continue
        if (acc.get("email") or "").strip().lower() in access and norm_email(acc["email"]) in r_emails:
            out.add(uid)
    return sorted(out), roles


def club_sync(tok, tu, m=None, quiet=False):
    m = m or get_doc(tok, tu, "t-hubmeta") or {}
    uids, roles = club_member_uids(tok, tu, m)
    before = set(m.get("clubUids") or [])
    m["clubUids"] = uids; set_doc(tok, tu, "t-hubmeta", m)
    feed = m.get("clubFeed") or {}
    hub_of = {u: (r or {}).get("hub") for u, r in roles.items() if (r or {}).get("hub")}
    # who's in the club (Hibi accounts marked club/both), so the Members tab isn't empty before people open it
    try:
        names = {x["uid"]: x.get("name", "") for x in get_accounts(tok)}
        feed["roster"] = sorted([{"uid": u, "name": names.get(u, "")} for u in uids if names.get(u)], key=lambda x: x["name"].lower())
        m["clubFeed"] = feed; set_doc(tok, tu, "t-hubmeta", m)
    except SystemExit:
        pass
    now = int(datetime.datetime.now().timestamp() * 1000)
    added, removed = [], []
    for uid in sorted(set(uids) | before):
        on = uid in uids
        if hub_of.get(uid):
            s = get_doc(tok, tu, "t-hub-" + hub_of[uid])
            if s and s.get("uid") == uid:
                publish(tok, tu, s, m)
                (added if on and uid not in before else removed if not on else []).append(uid)
                continue
        if on:
            set_doc(tok, uid, "hub-view", {"v": 1, "clubOnly": True, "club": feed, "updated": now})
            if uid not in before: added.append(uid)
        else:
            now_s = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.%fZ")
            http("PATCH", f"{BASE}/users/{uid}/data/hub-view", {"fields": {"json": {"stringValue": "null"}, "deleted": {"booleanValue": True}, "at": {"timestampValue": now_s}}}, token=tok)
            removed.append(uid)
    # a members-only-safe preview for everyone else on Hibi: this week's topics + schedule, never Zoom links
    try:
        ps = sorted(feed.get("posts") or [], key=lambda x: x.get("week", ""))
        last = ps[-1] if ps else None
        pub = {"info": {"schedule": [{k: v for k, v in s.items() if k != "zoom"} for s in ((feed.get("info") or {}).get("schedule") or [])]},
               "post": {"week": last["week"], "title": last.get("title", ""), "classes": [{k: v for k, v in c.items() if k != "zoom"} for c in last.get("classes", [])]} if last else None}
        http("PATCH", f"{BASE}/clubPublic/week", {"fields": {"json": {"stringValue": json.dumps(pub, ensure_ascii=False)}}}, token=tok)
    except SystemExit:
        pass
    # the club list the database's security rules check for the community wall (clubAccess/{uid})
    acc_note = "ok"
    try:
        accts = {a["uid"]: a for a in get_accounts(tok)}
        for uid in uids:
            http("PATCH", f"{BASE}/clubAccess/{uid}", {"fields": {"on": {"booleanValue": True}, "name": {"stringValue": (accts.get(uid) or {}).get("name", "")}}}, token=tok)
        for uid in before - set(uids):
            try:
                http("DELETE", f"{BASE}/clubAccess/{uid}", token=tok)
            except SystemExit:
                pass
    except SystemExit as e:
        acc_note = "community wall not switched on yet (database rules missing): " + str(e)[:80]
    if not quiet:
        print(json.dumps({"members": len(uids), "added": len(added), "removed": len(removed), "wall": acc_note}))
    return uids


def clean_club_post(d):
    week = str(d.get("week") or "")[:10]; datetime.date.fromisoformat(week)
    cls = []
    for c in (d.get("classes") or [])[:8]:
        if not isinstance(c, dict):
            continue
        x = {"day": _txt(c.get("day"), 10), "ico": _txt(c.get("ico"), 8), "name": _txt(c.get("name"), 80), "title": _txt(c.get("title"), 140), "teaser": _txt(c.get("teaser"), 600)}
        if c.get("date"):
            x["date"] = str(c["date"])[:10]; datetime.date.fromisoformat(x["date"])
        if c.get("time"):
            x["time"] = _txt(c["time"], 5)
        if c.get("wd") is not None:
            x["wd"] = int(c["wd"])
        if _url(c.get("zoom")):
            x["zoom"] = _url(c["zoom"])
        if c.get("dur"):
            x["dur"] = int(c["dur"])
        if c.get("min"):   # special class: happens only if at least this many members tap "I'm going" before the cutoff (Dec 7 2026)
            x["min"] = max(1, int(c["min"])); x["cut"] = float(c.get("cut") or 6)   # cutoff, in hours before the class (the pay helper decides then)
        cls.append(x)
    out = {"id": "w" + week.replace("-", ""), "week": week, "title": _txt(d.get("title"), 160), "intro": str(d.get("intro") or "").strip()[:2500],
           "classes": cls, "closing": str(d.get("closing") or "").strip()[:800], "at": datetime.date.today().isoformat()}
    ch = d.get("challenge")
    if isinstance(ch, dict) and (ch.get("title") or ch.get("prompt")):
        out["challenge"] = {"title": _txt(ch.get("title"), 120), "prompt": str(ch.get("prompt") or "").strip()[:600]}
    return out


def clean_recap(d, old=None):
    """after-class material for a week: recordings, a short note, words and phrases (merged into what's there)"""
    old = dict(old or {})
    recs = list(old.get("recordings") or [])
    for x in d.get("recordings") or []:
        u = _url(x.get("url"))
        if not u:
            continue
        recs = [r for r in recs if r.get("url") != u]
        r = {"title": _txt(x.get("title"), 80), "url": u}
        if x.get("summary"):
            r["summary"] = _summ(x["summary"])  # 2-3 lines on what happened in that class (the class page in the Recordings tab)
        if x.get("wd") is not None:
            r["wd"] = int(x["wd"])
        recs.append(r)
    voc = list(old.get("vocab") or [])
    have = {v.get("w", "").lower() for v in voc}
    for v in d.get("vocab") or []:
        w = _txt(v.get("w"), 60)
        if w and w.lower() not in have:
            voc.append({"w": w, "tr": _txt(v.get("tr"), 80), "ex": _txt(v.get("ex"), 200)}); have.add(w.lower())
    # no "Useful phrases" (Noa, Nov 28 2026): words and expressions all go in vocab (word cards in the Library)
    out = {"recordings": recs[-8:], "vocab": voc[-24:], "phrases": []}
    note = d.get("notes") if d.get("notes") is not None else old.get("notes")
    if note:
        out["notes"] = str(note).strip()[:600]
    return out


def report_link(rid):
    return SITE + "?report=" + rid + "#coaching"


def save(tok, tu, s, meta=None):
    s["updatedAt"] = int(datetime.datetime.now().timestamp() * 1000)
    set_doc(tok, tu, "t-hub-" + s["id"], s)
    publish(tok, tu, s, meta)


def publish(tok, tu, s, meta=None):
    """Refresh the student's read-only copy (needs Noa's meta for next class + tips)."""
    if s.get("uid"):
        if meta is None:
            meta = get_doc(tok, tu, "t-hubmeta") or {}
        set_doc(tok, s["uid"], "hub-view", make_view(s, meta))


def publish_all(tok, tu, meta, only=None):
    for sid in (meta.get("ids") or []):
        if only and sid not in only:
            continue
        s = get_doc(tok, tu, "t-hub-" + sid)
        if s and s.get("uid"):
            publish(tok, tu, s, meta)


def rid():
    return "".join(random.choice(string.ascii_lowercase + string.digits) for _ in range(7))


def summary(s):
    p = cur_pack(s)
    st = pack_stats(s, p) if p else None
    last = max([c["date"] for c in s.get("classes", []) if c.get("kind") != "note" and c.get("date")] or [""])
    return {"id": s["id"], "name": s["name"], "status": s.get("status"), "kind": s.get("kind"), "email": s.get("email", ""), "zoomKey": s.get("zoomKey", ""),
            "lastClass": last, "pack": p and {"id": p["id"], "label": p.get("label"), "paid": p.get("paid"), "allStd": p.get("allStd", False), **(st or {}),
                                              "deadline": deadline(p, st["first"]) if st else ""}}


# ---- linking (same rules as hubview.js matchAccounts) ----
import unicodedata, re as _re
BOOK_URL = "https://cal.com/learn-with-noa/english-coaching-session"   # booking page for students with a flexible schedule
BOTH_DEFAULT = ["laura", "felipe-torres", "belen"]
HELPER_EMAIL = EMAIL


def norm_email(e):
    e = (e or "").strip().lower()
    if "@" not in e:
        return e
    u, d = e.split("@", 1)
    return u.split("+")[0].replace(".", "") + "@gmail.com" if d in ("gmail.com", "googlemail.com") else e


def norm_name(n):
    n = unicodedata.normalize("NFD", (n or "").lower())
    n = "".join(c for c in n if not unicodedata.combining(c))
    return _re.sub(r"\s+", " ", _re.sub(r"[^a-z ]", " ", n)).strip()


def tz_off(tz, d):
    """Hours from UTC at noon UTC on day d."""
    from zoneinfo import ZoneInfo
    return datetime.datetime(d.year, d.month, d.day, 12, tzinfo=datetime.timezone.utc).astimezone(ZoneInfo(tz)).utcoffset().total_seconds() / 3600


def tz_changes(tz, today, days):
    """Days in (today, today+days] when the clocks in tz, or in Chile, move and the difference between them is not the same as before.
    Chile itself: every change. d = the first day on the new time (a Sunday)."""
    CL = "America/Santiago"; out = []
    for i in range(1, days + 1):
        d = today + datetime.timedelta(days=i); p_ = d - datetime.timedelta(days=1)
        cl = tz_off(CL, d) != tz_off(CL, p_); th = tz_off(tz, d) != tz_off(tz, p_)
        b4 = tz_off(tz, p_) - tz_off(CL, p_); af = tz_off(tz, d) - tz_off(CL, d)
        if (tz == CL and cl) or b4 != af:
            out.append({"d": d, "chile": cl, "there": th and tz != CL, "before": b4, "after": af, "back": tz_off(CL, d) < tz_off(CL, p_)})
    return out


def tz_local(hm, day, tz):
    """A Chile time ("20:00") on a day, in tz: ("7pm", 0 / 1 / -1 days away)."""
    from zoneinfo import ZoneInfo
    h_, m_ = [int(x) for x in hm.split(":")]
    t = datetime.datetime(day.year, day.month, day.day, h_, m_, tzinfo=ZoneInfo("America/Santiago")).astimezone(ZoneInfo(tz))
    return f"{t.hour % 12 or 12}" + (f":{t.minute:02d}" if t.minute else "") + ("am" if t.hour < 12 else "pm"), (t.date() - day).days


def tz_club_text(first, tz, c, sched):
    """The Hibi message a club member gets before a clock change."""
    DN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
    d = c["d"]; MN = lambda x: x.strftime("%B ") + str(x.day); groups = []
    for x in sorted(sched, key=lambda y: y["wd"]):
        day = d + datetime.timedelta(days=(int(x["wd"]) - d.isoweekday() % 7) % 7)
        t, k = tz_local(x["time"], day, tz); w = DN[(int(x["wd"]) + k) % 7]
        for g in groups:
            if g[0] == t: g[1].append(w); break
        else: groups.append([t, [w]])
    when = ", ".join(" and ".join(g[1]) + " at " + g[0] for g in groups)
    if c["chile"]:
        s_ = f"the clocks {'go back' if c['back'] else 'go forward'} one hour in Chile on the night of Saturday, {MN(d - datetime.timedelta(days=1))}"
    else:
        s_ = f"the clocks change where you live on Sunday, {MN(d)}, but not in Chile"
    if tz == "America/Santiago":
        return f"Hi {first}! Quick heads-up: {s_}. Club classes stay at the same Chile time: {when}. See you in class! ✨"
    return f"Hi {first}! Quick heads-up: {s_}, so club classes will be at a different time for you. From then on, in your time: {when}. See you in class! ✨"


def tz_report(tok, tu, meta, today, days):
    CL = "America/Santiago"; out = {"chile": [], "private": [], "club": [], "needsTz": []}
    for c in tz_changes(CL, today, days):
        out["chile"].append({"date": c["d"].isoformat(), "clocks": "back 1 hour" if c["back"] else "forward 1 hour"})
    where = lambda c, country: " + ".join((["Chile"] if c["chile"] else []) + ([country] if c["there"] else []))
    known = {norm_email(x.get("email") or ""): x for x in meta.get("tzPeople") or []}
    hubs = {}
    for sid in meta.get("ids") or []:
        s = get_doc(tok, tu, "t-hub-" + sid)
        if not s: continue
        ems = [norm_email(e) for e in [s.get("email")] + (s.get("emails") or []) if e]
        for e in ems: hubs[e] = s
        if s.get("status") != "active": continue
        if not s.get("tz"):
            k = next((known[e] for e in ems if e in known), None)
            if k and k["tz"] != CL: out["needsTz"].append({"name": s["name"], "id": sid, "private": True, "tz": k["tz"]})
            continue
        if s["tz"] == CL: continue
        for c in tz_changes(s["tz"], today, days):
            out["private"].append({"student": s["name"], "date": c["d"].isoformat(), "where": where(c, s.get("country") or s["tz"]), "schedule": s.get("schedule", ""),
                                   "hours_ahead_of_chile_before": c["before"], "after": c["after"]})
    acc = {x["uid"]: x for x in get_accounts(tok)}
    sched = ((meta.get("clubFeed") or {}).get("info") or {}).get("schedule") or []
    for uid in meta.get("clubUids") or []:
        if uid == tu or uid not in acc: continue
        em = norm_email(acc[uid]["email"])
        def loc(col):
            try: r = http("GET", f"{BASE}/{col}/{uid}", token=tok) or {}
            except SystemExit: r = {}
            l = r.get("fields", {}).get("loc", {}).get("mapValue", {}).get("fields", {})
            return {k: v.get("stringValue", "") for k, v in l.items()}
        rl, pk = loc("roles"), loc("park")
        k = known.get(em) or {}; h_ = hubs.get(em) or {}
        tz = k.get("tz") or h_.get("tz") or CL; country = k.get("country") or h_.get("country") or ""
        cc = pk.get("cc") or rl.get("cc")
        if tz == CL and cc and cc != "CL":
            out["needsTz"].append({"name": acc[uid]["name"], "email": em, "private": False, "place": (pk if pk.get("cc") else rl).get("n", "") + ", " + cc}); continue
        first = rl.get("first") or (acc[uid]["name"] or "").split(" ")[0].capitalize()
        for c in tz_changes(tz, today, days):
            out["club"].append({"uid": uid, "name": acc[uid]["name"], "date": c["d"].isoformat(), "where": where(c, country or tz), "text": tz_club_text(first, tz, c, sched)})
    return out


def get_accounts(tok):
    out, page = [], ""
    while True:
        r = http("GET", f"{BASE}/users?pageSize=300" + (f"&pageToken={page}" if page else ""), token=tok) or {}
        for d in r.get("documents", []):
            f = d.get("fields", {})
            out.append({"uid": d["name"].rsplit("/", 1)[1], "name": f.get("name", {}).get("stringValue", ""), "email": f.get("email", {}).get("stringValue", "")})
        page = r.get("nextPageToken")
        if not page:
            return out


def get_access(tok):
    """Emails Noa let in (access/{email}, without the removed ones)."""
    out, page = set(), ""
    while True:
        r = http("GET", f"{BASE}/access?pageSize=300" + (f"&pageToken={page}" if page else ""), token=tok) or {}
        for d in r.get("documents", []):
            if not ((d.get("fields") or {}).get("gone") or {}).get("booleanValue"):
                out.add(urllib.parse.unquote(d["name"].rsplit("/", 1)[1]).lower())
        page = r.get("nextPageToken")
        if not page:
            return out


def get_roles(tok):
    r = http("GET", f"{BASE}/roles?pageSize=300", token=tok) or {}
    out = {}
    for d in r.get("documents", []):
        f = d.get("fields", {})
        out[d["name"].rsplit("/", 1)[1]] = {k: list(v.values())[0] for k, v in f.items() if k != "at"}
    return out


def match_accounts(students, accounts, roles, access):
    """Dec 24 2026 (security check): only the email they sign in with links an account by itself, and only for people Noa let in.
    A name is typed by the person, so a matching name is only a "maybe" for Noa to check."""
    linked = {r.get("hub") for r in roles.values() if r.get("hub")}
    free = [s for s in students if s["id"] not in linked and s.get("status") != "inactive"]
    sure, maybe = [], []
    for a in accounts:
        if (roles.get(a["uid"]) or {}).get("hub") or norm_email(a["email"]) == "learnwithnoa@gmail.com":
            continue
        if (a["email"] or "").strip().lower() not in access:
            continue
        em, nm = norm_email(a["email"]), norm_name(a["name"])
        by_e = [s for s in free if any(norm_email(e) == em for e in [s.get("email")] + (s.get("emails") or []) if e)]
        if len(by_e) == 1:
            sure.append({"uid": a["uid"], "hub": by_e[0]["id"], "why": "email"}); continue
        def full(s):
            sn = norm_name(s["name"])
            return sn and nm and (sn == nm or (len(sn.split()) > 1 and sn in nm) or (len(nm.split()) > 1 and nm in sn))
        f = [s for s in free if full(s)]
        if f:
            maybe += [{"uid": a["uid"], "hub": s["id"], "name": a["name"], "email": a["email"], "why": "same name, different email"} for s in f]; continue
        first = nm.split(" ")[0] if nm else ""
        # Dec 18 2026 (Noa): a shared first name alone is not a match when both have a different last name
        # (Sebastian Rivas, a club trialist, was suggested as Sebastián Guzmán, a private student). Only same first name + a missing last name stays a "maybe" for Noa to check.
        def last_differs(s):
            a_rest, s_rest = nm.split(" ")[1:], norm_name(s["name"]).split(" ")[1:]
            return bool(a_rest and s_rest and not (set(a_rest) & set(s_rest)))
        for s in free:
            if first and norm_name(s["name"]).split(" ")[0] == first and not last_differs(s):
                maybe.append({"uid": a["uid"], "hub": s["id"], "name": a["name"], "email": a["email"]})
    cnt = {}
    for x in sure:
        cnt[x["hub"]] = cnt.get(x["hub"], 0) + 1
    return [x for x in sure if cnt[x["hub"]] == 1], maybe + [x for x in sure if cnt[x["hub"]] > 1]


def set_role(tok, uid, role):
    now = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.%fZ")
    fields = {"club": {"booleanValue": role["club"]}, "private": {"booleanValue": True}, "hub": {"stringValue": role["hub"]}, "at": {"timestampValue": now}}
    mask = "&".join("updateMask.fieldPaths=" + k for k in fields)
    http("PATCH", f"{BASE}/roles/{uid}?{mask}", {"fields": fields}, token=tok)


# ---------- Sin Nervios course page (Dec 20 2026): master copy in t-hubmeta.snCourse, each student gets users/{uid}/data/sn-view ----------
SN_DEFAULT = {"id": "sinnervios-2027-01", "name": "Sin Nervios", "zoom": "", "time": ["20:00", "21:30"], "clubWeeks": 2,
    "classes": [
        {"n": 1, "date": "2027-01-05", "title": "Small talk without freezing", "topic": "Start a conversation, keep it going, and the rescue phrases for when your mind goes blank."},
        {"n": 2, "date": "2027-01-12", "title": "Saying what you think", "topic": "Give your opinion, agree and disagree, and buy time while you think."},
        {"n": 3, "date": "2027-01-19", "title": "Improvising", "topic": "Answer questions you didn't expect, and keep talking when you don't know a word."},
        {"n": 4, "date": "2027-01-26", "title": "Your mini talk", "topic": "A short talk about something you love, in front of the group. Then we look back at day one."}],
    "members": [], "notes": {}}

def sn_get(tok, tu):
    m = get_doc(tok, tu, "t-hubmeta") or {}
    c = m.get("snCourse")
    if not c:
        c = json.loads(json.dumps(SN_DEFAULT))
    return m, c

def sn_find(c, who):
    w = (who or "").strip()
    ms = c.get("members", [])
    hit = [x for x in ms if w and norm_email(x.get("email")) == norm_email(w)] if "@" in w else [x for x in ms if norm_name(x.get("name")) == norm_name(w)]
    if not hit and "@" not in w:   # full-name match only (never a first name alone, Noa Dec 18 2026)
        hit = [x for x in ms if len(norm_name(w).split()) > 1 and norm_name(w) in norm_name(x.get("name"))]
    if len(hit) != 1:
        raise SystemExit(f"Couldn't find exactly one course student for '{who}'. Use their email. Students: " + ", ".join((x.get("name") or x.get("email")) for x in ms))
    return hit[0]

def sn_sync(tok, tu, m, c, quiet=False):
    """Saves the master copy and writes each student's own view (course + classes + only their notes)."""
    removed = c.pop("_removed", None) or []
    accts = okm = None
    for x in c.get("members", []):
        if not x.get("uid") and x.get("email"):
            accts = accts if accts is not None else get_accounts(tok)
            okm = okm if okm is not None else get_access(tok)   # only people Noa let in
            a = [y for y in accts if norm_email(y["email"]) == norm_email(x["email"]) and (y["email"] or "").strip().lower() in okm]
            if len(a) == 1:
                x["uid"] = a[0]["uid"]
                if not x.get("name"): x["name"] = a[0]["name"]
    m["snCourse"] = c
    set_doc(tok, tu, "t-hubmeta", m)
    base = {k: c.get(k) for k in ("id", "name", "zoom", "time", "clubWeeks", "classes")}
    done = []
    for x in c.get("members", []):
        if not x.get("uid"): continue
        v = dict(base); v["me"] = x.get("name", ""); v["myNotes"] = (c.get("notes") or {}).get(x["uid"], [])
        set_doc(tok, x["uid"], "sn-view", v); done.append(x.get("name") or x["uid"])
    for uid in removed:
        set_doc(tok, uid, "sn-view", {"hide": True})
    if not quiet:
        print(json.dumps({"ok": True, "synced": done, "notSignedInYet": [x.get("email") for x in c.get("members", []) if not x.get("uid")]}, ensure_ascii=False))

def course_cmd(tok, tu, a):
    cmd = a[0]
    m, c = sn_get(tok, tu)
    if cmd == "course":
        out = {k: c.get(k) for k in ("name", "zoom", "time", "clubWeeks")}
        out["classes"] = [{"n": x["n"], "date": x["date"], "title": x.get("title"), "rec": bool(x.get("rec")), "recap": bool(x.get("recap"))} for x in c.get("classes", [])]
        out["members"] = [{"name": x.get("name"), "email": x.get("email"), "onHibi": bool(x.get("uid")), "notes": len((c.get("notes") or {}).get(x.get("uid") or "-", [])), "paid": sum(float(p.get("amount") or 0) for p in x.get("pay", [])), "paidBy": x.get("paidBy"), "boleta": x.get("boleta", False)} for x in c.get("members", [])]
        out["saved"] = bool(m.get("snCourse"))
        print(json.dumps(out, ensure_ascii=False, indent=1)); return
    if cmd == "course-add":       # course-add '<email>' ['<name>']
        em = a[1].strip()
        if "@" not in em: raise SystemExit("course-add needs the student's email.")
        if any(norm_email(x.get("email")) == norm_email(em) for x in c["members"]):
            raise SystemExit("Already in the course.")
        c["members"].append({"email": em, "name": a[2] if len(a) > 2 else ""})
    elif cmd == "course-remove":  # course-remove '<email or full name>'
        x = sn_find(c, a[1]); c["members"].remove(x)
        if x.get("uid"): c["_removed"] = [x["uid"]]
    elif cmd == "course-set":     # course-set '{"zoom":"https://…"}'  (name, zoom, time, clubWeeks, hide)
        o = json.loads(a[1])
        for k in ("name", "zoom", "time", "clubWeeks", "hide"):
            if k in o: c[k] = o[k]
    elif cmd == "course-class":   # course-class N '{"rec":"https://youtu.be/…","recap":"text with **bold** and - bullets","title":…,"topic":…,"date":…}'
        n, o = int(a[1]), json.loads(a[2])
        cl = [x for x in c["classes"] if x["n"] == n]
        if not cl: raise SystemExit("No class number %d." % n)
        for k in ("rec", "recap", "title", "topic", "date", "until"):   # until = last day to watch a Zoom recording (YYYY-MM-DD)
            if k in o: cl[0][k] = o[k]
    elif cmd == "course-board":   # course-board N @board.json  (Jan 2 2027, Noa: the class's live board on the students' Sin Nervios page, same look as the club's)
        n = int(a[1]); d = json.load(open(a[2][1:], encoding="utf-8")) if a[2].startswith("@") else json.loads(a[2])
        cl = [x for x in c["classes"] if x["n"] == n]
        if not cl: raise SystemExit("No class number %d." % n)
        b = board_clean(d)
        if not b["cards"]: raise SystemExit("need the board's cards")
        b["date"] = cl[0].get("date", ""); b["label"] = "Sin Nervios"; cl[0]["board"] = b
    elif cmd == "course-note":    # course-note '<email or full name>' '<text>' [YYYY-MM-DD]
        x = sn_find(c, a[1])
        if not x.get("uid"): raise SystemExit("They haven't signed in to Hibi yet, so the note has nowhere to go. Add it after they sign in.")
        c.setdefault("notes", {}).setdefault(x["uid"], []).append({"date": a[3] if len(a) > 3 else datetime.date.today().isoformat(), "text": a[2]})
    elif cmd == "course-pay":     # course-pay '<who>' '{"amount":78000,"date":"2026-12-20","method":"Mercado Pago","ref":"195401891647","fee":2777}'
        x = sn_find(c, a[1]); o = json.loads(a[2])
        if not o.get("amount") or not o.get("date"): raise SystemExit("course-pay needs amount and date.")
        pay = x.setdefault("pay", [])
        if o.get("ref") and any(str(p.get("ref")) == str(o["ref"]) for p in pay):
            print(json.dumps({"ok": True, "note": "already logged"})); return
        pay.append({k: o[k] for k in ("amount", "date", "cur", "method", "ref", "fee", "note") if k in o})
    elif cmd == "course-duo":     # course-duo '<who>' '<payer>|off' ['<note>']
        x = sn_find(c, a[1])
        if a[2].strip().lower() in ("off", "-"): x.pop("paidBy", None)
        else:
            y = sn_find(c, a[2])
            if y is x or not y.get("pay"): raise SystemExit("The other person has no payment logged.")
            x["paidBy"] = y.get("name") or y.get("email")
            if len(a) > 3: y["pay"][-1]["note"] = a[3]
    elif cmd == "course-boleta":  # course-boleta '<who>' '<number|issued|off>'
        x = sn_find(c, a[1]); v = (a[2] if len(a) > 2 else "issued").strip()
        if v.lower() in ("off", "no", "-"): x.pop("boleta", None)
        else: x["boleta"] = True if v.lower() == "issued" else v
    elif cmd == "course-sync":
        pass
    else:
        raise SystemExit("Unknown course command.")
    sn_sync(tok, tu, m, c)


def main():
    a = sys.argv[1:]
    if not a:
        print(__doc__); return
    tok = login()
    tu = teacher_uid(tok)
    cmd = a[0]
    if cmd == "course" or cmd.startswith("course-"):
        course_cmd(tok, tu, a); return
    if cmd == "whoami":
        print(json.dumps({"teacherUid": tu})); return
    if cmd == "backup" and (len(a) < 2 or a[1].endswith(".gz")):
        # Full copy of Hibi's database (everything the teacher account can read) into one gzipped JSON file.
        # Only for a path ending in .gz (the weekly Drive backup). "backup <folder>" (the nightly GitHub backup) uses the folder version further down.
        # backup /tmp/hibi-backup.json.gz  -> prints a short summary (collections, docs, size). Read only: changes nothing.
        import gzip
        out_path = a[1] if len(a) > 1 else "/tmp/hibi-backup.json.gz"
        def listall(path):
            docs, pt = [], ""
            while True:
                try:
                    x = http("GET", f"{BASE}/{path}?pageSize=300" + (f"&pageToken={pt}" if pt else ""), token=tok)
                except BaseException:
                    return None
                docs += x.get("documents", []); pt = x.get("nextPageToken")
                if not pt: return docs
        TOP = ["users", "roles", "access", "accessRequests", "park", "clubPosts", "clubProfiles", "clubPublic", "clubStats",
               "clubAccess", "clubActivity", "clubImgs", "clubReports", "clubVotes", "clubNotes", "inbox", "dms"]
        SUB = {"users": ["data"], "park": ["hearts"], "clubPosts": ["comments", "likes"], "inbox": ["msgs"], "dms": ["msgs"]}
        dump, counts, skipped = {}, {}, []
        for c in TOP:
            docs = listall(c)
            if docs is None:
                skipped.append(c); continue
            for d in docs:
                rel = d["name"].split("/documents/", 1)[1]
                dump[rel] = {"fields": d.get("fields", {}), "updateTime": d.get("updateTime")}
                for sc in SUB.get(c, []):
                    for sd in (listall(rel + "/" + sc) or []):
                        dump[sd["name"].split("/documents/", 1)[1]] = {"fields": sd.get("fields", {}), "updateTime": sd.get("updateTime")}
            counts[c] = sum(1 for k in dump if k.split("/")[0] == c)
        blob = json.dumps({"project": "learnwithnoa-cheatsheet", "at": datetime.datetime.now(datetime.timezone.utc).isoformat(),
                           "docs": dump}, ensure_ascii=False).encode("utf-8")
        with gzip.open(out_path, "wb") as f:
            f.write(blob)
        print(json.dumps({"ok": True, "file": out_path, "docs": len(dump), "collections": counts, "skipped": skipped,
                          "mb": round(os.path.getsize(out_path) / 1e6, 2), "mbUncompressed": round(len(blob) / 1e6, 2)})); return
    if cmd == "list":
        roles = get_roles(tok); by_hub = {r.get("hub"): (u, r) for u, r in roles.items() if r.get("hub")}
        out = []
        for s in list_students(tok, tu):
            x = summary(s); u, r = by_hub.get(s["id"], (None, {}))
            x["cheatSheet"] = bool(u); x["role"] = ("both" if r.get("club") else "private") if u else None
            out.append(x)
        print(json.dumps(out, ensure_ascii=False, indent=1)); return
    if cmd == "club":
        sid, on = a[1], a[2] == "on"
        roles = get_roles(tok); u = next((u for u, r in roles.items() if r.get("hub") == sid), None)
        if not u:
            raise SystemExit(f"{sid} isn't linked to a Cheat Sheet account")
        set_role(tok, u, {"club": on, "hub": sid}); print("ok"); return
    if cmd == "link-new":
        students = list_students(tok, tu)
        accounts, roles = get_accounts(tok), get_roles(tok)
        sure, maybe = match_accounts(students, accounts, roles, get_access(tok))
        done = []
        for x in sure:
            s = next(s for s in students if s["id"] == x["hub"])
            old = roles.get(x["uid"]) or {}
            club = old["club"] if isinstance(old.get("club"), bool) else (s["id"] in BOTH_DEFAULT)
            set_role(tok, x["uid"], {"club": club, "hub": s["id"]})
            s["uid"] = x["uid"]
            acc = next(a for a in accounts if a["uid"] == x["uid"])
            if acc["email"] and acc["email"].lower() not in [e.lower() for e in [s.get("email")] + (s.get("emails") or []) if e]:
                if not s.get("email"): s["email"] = acc["email"]
                else: s["emails"] = (s.get("emails") or []) + [acc["email"]]
            save(tok, tu, s)
            done.append({"student": s["name"], "account": acc["email"], "by": x["why"]})
        linked = {r.get("hub") for r in roles.values() if r.get("hub")} | {d["student"] for d in done}
        m = get_doc(tok, tu, "t-hubmeta") or {}
        dism = set(m.get("dismissed", []))
        unsure = [x for x in maybe if x["uid"] not in dism]
        print(json.dumps({"linked": done, "needs_noa": unsure}, ensure_ascii=False, indent=1)); return
    if cmd == "recommend":
        r = json.loads(a[1]); m = get_doc(tok, tu, "t-hubmeta") or {}
        recs = m.get("recs", []); today_s = datetime.date.today().isoformat()
        cutoff = (datetime.date.today() - datetime.timedelta(days=14)).isoformat()
        if r.get("pack") and r["pack"] not in PACKS:
            print("unknown word pack; use one of", PACKS); return
        same = [x for x in recs if x.get("hub") == r.get("hub") and x.get("mod") == r.get("mod") and x.get("page") == r.get("page") and x.get("pack") == r.get("pack") and (x.get("date", "") >= cutoff or not x.get("done"))]
        if same:
            # the same mistake came up again: count it on the open tip (Noa sees the most frequent / important first)
            x = same[-1]; x["count"] = int(x.get("count", 1)) + 1; x["last"] = today_s
            if r.get("imp"): x["imp"] = max(int(x.get("imp", 1)), int(r["imp"]))
            if r.get("why") and r["why"] != x.get("why"): x["why2"] = r["why"]
            m["recs"] = recs[-120:]; set_doc(tok, tu, "t-hubmeta", m)
            print("counted: came up %d times" % x["count"]); return
        r.update({"id": rid(), "date": today_s}); recs.append(r); m["recs"] = recs[-120:]
        set_doc(tok, tu, "t-hubmeta", m)
        if r.get("hub"):
            publish_all(tok, tu, m, only={r["hub"]})
        print("ok"); return
    if cmd == "club-info":
        # the weekly schedule (with Zoom links) and useful links on the club page
        d = json.loads(a[1]) if not a[1].startswith("@") else json.load(open(a[1][1:], encoding="utf-8"))
        m = get_doc(tok, tu, "t-hubmeta") or {}
        feed = m.get("clubFeed") or {}
        info = feed.get("info") or {}
        if "schedule" in d:
            info["schedule"] = [{"wd": int(x["wd"]), "ico": _txt(x.get("ico"), 8), "name": _txt(x.get("name"), 80), "time": _txt(x.get("time") or "20:00", 5), "dur": int(x.get("dur") or 90),
                                 "host": _txt(x.get("host"), 60), "desc": _txt(x.get("desc"), 300), "zoom": _url(x.get("zoom"))} for x in d["schedule"]]
        if "links" in d:
            info["links"] = [{"ico": _txt(x.get("ico"), 8), "title": _txt(x.get("title"), 80), "url": _url(x.get("url")), "note": _txt(x.get("note"), 200)} for x in d["links"] if _url(x.get("url"))]
        if "off" in d:  # cancelled dates (holidays) for weeks that don't have a post yet: the club calendar skips them (Dec 14 2026)
            info["off"] = sorted({_txt(x, 10) for x in d["off"] if re.match(r"^\d{4}-\d\d-\d\d$", str(x))})
        if "extra" in d:  # one-off classes on the club calendar before their week's post exists (e.g. a Tuesday Movie Night)
            info["extra"] = [{"date": _txt(x.get("date"), 10), "time": _txt(x.get("time") or "20:00", 5), "dur": int(x.get("dur") or 90), "ico": _txt(x.get("ico"), 8),
                              "name": _txt(x.get("name"), 80), "title": _txt(x.get("title"), 120), "desc": _txt(x.get("desc"), 300), "zoom": _url(x.get("zoom"))}
                             for x in d["extra"] if re.match(r"^\d{4}-\d\d-\d\d$", str(x.get("date") or ""))]
        if "rules" in d:  # club guidelines shown to members (welcome card + Schedule & links)
            info["rules"] = [_txt(x, 200) for x in d["rules"] if _txt(x, 200)][:10]
        feed["info"] = info; m["clubFeed"] = feed
        club_sync(tok, tu, m); return
    if cmd == "club-post":
        # this week's post, straight to every club member's Hibi (Club page + Home card). Same week again = replaces it.
        raw = a[1]
        d = json.load(sys.stdin) if raw == "-" else json.load(open(raw[1:], encoding="utf-8")) if raw.startswith("@") else json.loads(raw)
        post = clean_club_post(d)
        m = get_doc(tok, tu, "t-hubmeta") or {}
        feed = m.get("clubFeed") or {}
        prev = next((x for x in (feed.get("posts") or []) if x.get("id") == post["id"]), None)
        if prev and prev.get("recap"):
            post["recap"] = prev["recap"]  # keep recordings/words already added to this week
        ps = [x for x in (feed.get("posts") or []) if x.get("id") != post["id"]]
        replaced = len(ps) != len(feed.get("posts") or [])
        ps.append(post); ps.sort(key=lambda x: x.get("week", "")); feed["posts"] = ps[-12:]
        m["clubFeed"] = feed
        uids = club_sync(tok, tu, m, quiet=True)
        print(json.dumps({"ok": True, "replaced": replaced, "id": post["id"], "members": len(uids), "link": SITE + "#club"})); return
    if cmd == "club-message":
        # a Hibi message from Noa to every club member (🔔 → 💬 Messages; the hourly unread-message email follows after 12 h). {name} = first name.
        # club-message @/tmp/msg.txt [--dry]   (Dec 7 2026: first used for the Movie Night sign-ups)
        raw = a[1]; text = open(raw[1:], encoding="utf-8").read().strip() if raw.startswith("@") else raw
        dry = "--dry" in a
        m = get_doc(tok, tu, "t-hubmeta") or {}
        removed = set((m.get("removed") or {}).keys())
        names = {x["uid"]: x.get("name", "") for x in get_accounts(tok)}
        uids = [u for u in (m.get("clubUids") or []) if u != tu and u not in removed]
        if "--to" in a:   # only these members: --to "felipe,cris" (parts of their names, any case)
            want = [w.strip().lower() for w in a[a.index("--to") + 1].split(",") if w.strip()]
            hit = lambda nm, w: nm == w[1:] if w.startswith("=") else w in nm   # "=cris" = exactly that name
            uids = [u for u in uids if any(hit((names.get(u, "") or "").lower(), w) for w in want)]
        sent, log = 0, []
        for uid in uids:
            nm = names.get(uid, ""); first = (nm.split() or ["there"])[0]
            body = text.replace("{name}", first)
            if dry:
                print(first, "|", body[:80]); continue
            now = int(datetime.datetime.now().timestamp() * 1000); tid = "_".join(sorted([tu, uid]))
            S = lambda v: {"stringValue": str(v)}; I = lambda v: {"integerValue": str(v)}
            http("PATCH", f"{BASE}/dms/{tid}?updateMask.fieldPaths=members&updateMask.fieldPaths=json&updateMask.fieldPaths=at&updateMask.fieldPaths=r_{tu}",
                 {"fields": {"members": {"arrayValue": {"values": [S(x) for x in sorted([tu, uid])]}},
                             "json": S(json.dumps({"names": {tu: "Noa", uid: nm}, "last": {"text": body[:120], "from": tu, "at": now}}, ensure_ascii=False)),
                             "at": I(now), "r_" + tu: I(now)}}, token=tok)
            mid = format(now, "x") + "c" + "".join(random.choice(string.ascii_lowercase + string.digits) for _ in range(5))
            http("POST", f"{BASE}/dms/{tid}/msgs?documentId={mid}", {"fields": {"from": S(tu), "at": I(now), "json": S(json.dumps({"text": body}, ensure_ascii=False))}}, token=tok)
            sent += 1; log.append({"uid": uid, "name": nm, "from": "Noa", "at": now, "why": "Club message: " + body[:60]})
        if log:
            cur = get_doc(tok, tu, "t-mailsent") or []
            set_doc(tok, tu, "t-mailsent", (log + cur)[:100])
        print(json.dumps({"sent": sent, "members": len(uids), "dry": dry})); return
    if cmd == "club-sync":
        club_sync(tok, tu); return
    if cmd == "club-recs":
        # recordings in the club Library that came from YouTube (clubStats/_recordings)
        r = http("GET", f"{BASE}/clubStats/_recordings", token=tok) or {}
        try:
            lst = json.loads(r.get("fields", {}).get("json", {}).get("stringValue") or "{}").get("list") or []
        except ValueError:
            lst = []
        print(json.dumps(lst, ensure_ascii=False)); return
    if cmd == "ws-links":
        # the video links of Practice -> Workshops (clubPublic/workshops: everyone Noa let in can read it; the links are never in the public repo)
        # ws-links = show, ws-links @file.json = replace all ({"<workshop id>": "https://www.loom.com/share/..."})
        r = http("GET", f"{BASE}/clubPublic/workshops", token=tok) or {}
        cur = json.loads(r.get("fields", {}).get("json", {}).get("stringValue") or "{}")
        if len(a) < 2: print(json.dumps(cur, ensure_ascii=False, indent=1)); return
        new = json.load(open(a[1][1:], encoding="utf-8")) if a[1].startswith("@") else json.loads(a[1])
        for k, u in new.items():
            if not re.match(r"https://www\.loom\.com/share/[a-f0-9]{32}$", u): raise SystemExit("not a clean Loom link: " + k)
        http("PATCH", f"{BASE}/clubPublic/workshops", {"fields": {"json": {"stringValue": json.dumps({"links": new, "at": int(datetime.datetime.now().timestamp() * 1000)}, ensure_ascii=False)}}}, token=tok)
        print(json.dumps({"ok": True, "links": len(new)})); return
    if cmd == "club-add-rec":
        # add a recording to the club Library: club-add-rec '{"url":"https://us06web.zoom.us/rec/share/…","until":"<auto_delete_date>","date":"2026-11-11","wd":3,"topic":"…","summary":"…"}'
        d = json.loads(a[1]) if not a[1].startswith("@") else json.load(open(a[1][1:], encoding="utf-8"))
        url = _url(d.get("url"))
        zoom = bool(url and re.match(r"https://([\w-]+\.)*zoom\.us/rec/share/", url))
        if not url or not (zoom or re.search(r"youtu\.?be", url)):
            raise SystemExit("need a Zoom share link (zoom.us/rec/share/…) or a YouTube url")
        if zoom:
            # Noa, Dec 29 2026: no more YouTube uploads. Zoom deletes its videos after a week: "until" = Zoom's auto_delete_date, shown on the card; the video leaves Hibi after it
            datetime.date.fromisoformat(str(d.get("until") or "")[:10])
        datetime.date.fromisoformat(str(d.get("date"))[:10])
        r = http("GET", f"{BASE}/clubStats/_recordings", token=tok) or {}
        try:
            lst = json.loads(r.get("fields", {}).get("json", {}).get("stringValue") or "{}").get("list") or []
        except ValueError:
            lst = []
        vid = re.search(r"(?:v=|youtu\.be/|embed/|shorts/|live/)([\w-]{11})", url)
        if any((vid and vid.group(1) in (x.get("url") or "")) or x.get("url") == url or (zoom and x.get("date") == str(d["date"])[:10] and str(x.get("wd")) == str(d.get("wd"))) for x in lst):
            print(json.dumps({"skip": "already in the Library"})); return
        rec = {"id": "".join(random.choice(string.ascii_lowercase + string.digits) for _ in range(10)), "url": url, **({"until": str(d["until"])[:10]} if zoom else {}), "date": str(d["date"])[:10],
               "wd": int(d["wd"]) if d.get("wd") is not None else None, "topic": _txt(d.get("topic"), 120), "summary": _summ(d.get("summary")),
               "at": int(datetime.datetime.now().timestamp() * 1000)}
        if d.get("name"):
            rec["name"] = _txt(d["name"], 80)   # also the Library filter pill, e.g. "Special classes" (Noa, Dec 11 2026)
        if d.get("ico"):
            rec["ico"] = _txt(d["ico"], 8)      # icon for that pill / card, e.g. 🎬 for special classes
        if d.get("diff"):
            rec["diff"] = max(1, min(10, int(d["diff"]))); rec["diffWhy"] = _txt(d.get("diffWhy"), 160)
        voc = [{k: _txt(v.get(k), n) for k, n in (("w", 120), ("pos", 30), ("tr", 200), ("ex", 300)) if v.get(k)} for v in (d.get("vocab") or []) if isinstance(v, dict) and _txt(v.get("w"), 120)][:40]
        # Noa, Dec 23 2026: max 25 (was 12), best 12 first, chosen from the live board AND the chat/transcript/recording (repeated, very useful or specifically taught);
        # the live board's words on their own are only a fallback when none were given
        voc = voc[:25] or _board_vocab(tok, rec["date"])[:25]
        if voc: rec["vocab"] = voc
        else: print("WARNING: no 'Words from this class' for this recording. Add them now: club-rec-set " + rec["date"] + " '{\"vocab\":[…]}' (from the chat, transcript or recording)", file=sys.stderr)
        lst.append(rec)
        http("PATCH", f"{BASE}/clubStats/_recordings", {"fields": {"uid": {"stringValue": "_recordings"}, "json": {"stringValue": json.dumps({"list": lst}, ensure_ascii=False)}}}, token=tok)
        print(json.dumps({"ok": True, "id": rec["id"], "count": len(lst)})); return
    if cmd in ("club-plan", "club-plans-todo"):
        # club lesson plans go to members only AFTER the class has ended (never before): club-plan <class date> @plan.json
        from zoneinfo import ZoneInfo
        cl = ZoneInfo("America/Santiago"); now = datetime.datetime.now(cl)
        m = get_doc(tok, tu, "t-hubmeta") or {}
        sch = {int(x["wd"]): x for x in ((m.get("clubFeed") or {}).get("info") or {}).get("schedule") or []}
        def ended(day):
            wd = (day.weekday() + 1) % 7; s0 = sch.get(wd) or {}
            hh, mm = (s0.get("time") or "20:00").split(":")
            end = datetime.datetime(day.year, day.month, day.day, int(hh), int(mm), tzinfo=cl) + datetime.timedelta(minutes=int(s0.get("dur") or 90))
            return now >= end, wd
        idx = http("GET", f"{BASE}/clubStats/_plans", token=tok) or {}
        try:
            weeks = json.loads(idx.get("fields", {}).get("json", {}).get("stringValue") or "{}").get("weeks") or {}
        except ValueError:
            weeks = {}
        if cmd == "club-plans-todo":
            # classes with a lesson plan (Mon/Wed/Thu) that have ended in the last N days (default 8) and aren't on Hibi yet
            out = []
            for i in range(int(a[1]) if len(a) > 1 else 8, -1, -1):
                day = now.date() - datetime.timedelta(days=i); done, wd = ended(day)
                if wd not in (1, 3, 4) or not done:
                    continue
                wk = (day - datetime.timedelta(days=day.weekday())).isoformat()
                if wd not in (weeks.get(wk) or []):
                    out.append({"date": day.isoformat(), "wd": wd, "class": (sch.get(wd) or {}).get("name", "")})
            print(json.dumps(out, ensure_ascii=False)); return
        day = datetime.date.fromisoformat(a[1][:10]); done, wd = ended(day)
        if not done:
            raise SystemExit("not yet: lesson plans only go to members after the class has ended")
        d = json.load(open(a[2][1:], encoding="utf-8")) if a[2].startswith("@") else json.loads(a[2])
        md = str(d.get("md") or "")
        md = re.split(r"(?im)^#+\s*.*(notes? for noa|teacher'?s? notes?|for noa only).*$", md)[0][:60000]  # drop a Noa-only section at the end
        if len(md.strip()) < 50:
            raise SystemExit("need the plan text in md")
        wk = (day - datetime.timedelta(days=day.weekday())).isoformat(); path = f"{BASE}/clubStats/_plans_{wk.replace('-', '')}"
        r = http("GET", path, token=tok) or {}
        try:
            doc = json.loads(r.get("fields", {}).get("json", {}).get("stringValue") or "{}")
        except ValueError:
            doc = {}
        doc.setdefault("plans", {})[str(wd)] = {"title": _txt(d.get("title"), 140), "date": day.isoformat(), "md": md, "at": int(now.timestamp() * 1000)}
        http("PATCH", path, {"fields": {"uid": {"stringValue": f"_plans_{wk.replace('-', '')}"}, "json": {"stringValue": json.dumps(doc, ensure_ascii=False)}}}, token=tok)
        weeks[wk] = sorted(set((weeks.get(wk) or []) + [wd]))
        http("PATCH", f"{BASE}/clubStats/_plans", {"fields": {"uid": {"stringValue": "_plans"}, "json": {"stringValue": json.dumps({"weeks": weeks})}}}, token=tok)
        print(json.dumps({"ok": True, "week": wk, "wd": wd})); return
    if cmd == "club-board":
        # the live board from class (the one Noa screen-shares), shown to members after class: club-board <class date> @board.json
        from zoneinfo import ZoneInfo
        cl = ZoneInfo("America/Santiago"); now = datetime.datetime.now(cl)
        m = get_doc(tok, tu, "t-hubmeta") or {}
        sch = {int(x["wd"]): x for x in ((m.get("clubFeed") or {}).get("info") or {}).get("schedule") or []}
        day = datetime.date.fromisoformat(a[1][:10]); wd = (day.weekday() + 1) % 7; s0 = sch.get(wd) or {}
        hh, mm = (s0.get("time") or "20:00").split(":")
        if now < datetime.datetime(day.year, day.month, day.day, int(hh), int(mm), tzinfo=cl) + datetime.timedelta(minutes=int(s0.get("dur") or 90)):
            raise SystemExit("not yet: the board only goes to members after the class has ended")
        d = json.load(open(a[2][1:], encoding="utf-8")) if a[2].startswith("@") else json.loads(a[2])
        cards = board_clean(d)["cards"]
        if not cards:
            raise SystemExit("need the board's cards")
        board = {"title": _txt(d.get("title"), 120), "subtitle": _txt(d.get("subtitle"), 200), "prompt": _txt(d.get("prompt"), 200),
                 "countLabel": _txt(d.get("countLabel"), 40), "theme": "dark" if d.get("theme") == "dark" else "light",
                 "date": day.isoformat(), "cards": cards, "at": int(now.timestamp() * 1000)}
        wk = (day - datetime.timedelta(days=day.weekday())).isoformat(); key = "_boards_" + wk.replace("-", ""); path = f"{BASE}/clubStats/{key}"
        r = http("GET", path, token=tok) or {}
        try:
            doc = json.loads(r.get("fields", {}).get("json", {}).get("stringValue") or "{}")
        except ValueError:
            doc = {}
        doc.setdefault("boards", {})[str(wd)] = board
        http("PATCH", path, {"fields": {"uid": {"stringValue": key}, "json": {"stringValue": json.dumps(doc, ensure_ascii=False)}}}, token=tok)
        idx = http("GET", f"{BASE}/clubStats/_boards", token=tok) or {}
        try:
            weeks = json.loads(idx.get("fields", {}).get("json", {}).get("stringValue") or "{}").get("weeks") or {}
        except ValueError:
            weeks = {}
        weeks[wk] = sorted(set((weeks.get(wk) or []) + [wd]))
        http("PATCH", f"{BASE}/clubStats/_boards", {"fields": {"uid": {"stringValue": "_boards"}, "json": {"stringValue": json.dumps({"weeks": weeks})}}}, token=tok)
        # the recording of this class (if it's already in the Library) gets its "Words from this class" from the board when it has none
        rr = http("GET", f"{BASE}/clubStats/_recordings", token=tok) or {}
        rl = json.loads(rr.get("fields", {}).get("json", {}).get("stringValue") or "{}").get("list") or []
        bv = _board_vocab(tok, day.isoformat()); filled = 0
        for x in rl:
            if x.get("date") == day.isoformat() and bv and not x.get("vocab"): x["vocab"] = bv[:25]; filled += 1   # only when the recording has no words yet (Noa, Dec 10 2026)
        if filled:
            http("PATCH", f"{BASE}/clubStats/_recordings", {"fields": {"uid": {"stringValue": "_recordings"}, "json": {"stringValue": json.dumps({"list": rl}, ensure_ascii=False)}}}, token=tok)
        print(json.dumps({"ok": True, "week": wk, "wd": wd, "cards": len(cards), "recordingWords": filled, "link": SITE + "#club"})); return
    if cmd in ("club-rec-nowords", "club-rec-board-words"):
        # club-rec-nowords: Library recordings still missing "Words from this class" (for the nightly email) · club-rec-board-words <date>: fill them from that class's live board
        r = http("GET", f"{BASE}/clubStats/_recordings", token=tok) or {}
        lst = json.loads(r.get("fields", {}).get("json", {}).get("stringValue") or "{}").get("list") or []
        if cmd == "club-rec-nowords":
            print(json.dumps([{"date": x.get("date"), "wd": x.get("wd"), "topic": x.get("topic")} for x in lst if not x.get("vocab")], ensure_ascii=False)); return
        hit = [x for x in lst if x.get("date") == a[1]]
        v = _board_vocab(tok, a[1])
        if not hit or not v:
            raise SystemExit("no recording on that date" if not hit else "no saved live board with words for that date")
        for x in hit: x["vocab"] = x.get("vocab") or v[:25]   # only fills an empty one: new words from the chat/transcript come first (Noa, Dec 10 2026)
        http("PATCH", f"{BASE}/clubStats/_recordings", {"fields": {"uid": {"stringValue": "_recordings"}, "json": {"stringValue": json.dumps({"list": lst}, ensure_ascii=False)}}}, token=tok)
        print(json.dumps({"ok": True, "words": [x["w"] for x in v]}, ensure_ascii=False)); return
    if cmd == "club-rec-set":
        # change a Library recording: club-rec-set <id or YYYY-MM-DD> '{"summary":"…","diff":6,"diffWhy":"…","topic":"…"}'
        d = json.loads(a[2]) if not a[2].startswith("@") else json.load(open(a[2][1:], encoding="utf-8"))
        r = http("GET", f"{BASE}/clubStats/_recordings", token=tok) or {}
        lst = json.loads(r.get("fields", {}).get("json", {}).get("stringValue") or "{}").get("list") or []
        hit = [x for x in lst if x.get("id") == a[1] or x.get("date") == a[1]]
        if not hit:
            raise SystemExit("no recording with that id/date")
        for x in hit:
            if "summary" in d: x["summary"] = _summ(d["summary"])
            if "topic" in d: x["topic"] = _txt(d["topic"], 120)
            if d.get("until"): x["until"] = datetime.date.fromisoformat(str(d["until"])[:10]).isoformat()   # Zoom's deletion date changed
            if d.get("diff"): x["diff"] = max(1, min(10, int(d["diff"]))); x["diffWhy"] = _txt(d.get("diffWhy"), 160)
            if "vocab" in d:  # "Words from this class" from the chat/transcript/recording (no live board needed); [] removes them
                x["vocab"] = [{k: _txt(v.get(k), n) for k, n in (("w", 120), ("pos", 30), ("tr", 200), ("ex", 300)) if v.get(k)} for v in (d.get("vocab") or []) if isinstance(v, dict) and _txt(v.get("w"), 120)][:25]
                if not x["vocab"]: x.pop("vocab")
        http("PATCH", f"{BASE}/clubStats/_recordings", {"fields": {"uid": {"stringValue": "_recordings"}, "json": {"stringValue": json.dumps({"list": lst}, ensure_ascii=False)}}}, token=tok)
        print(json.dumps({"ok": True, "updated": len(hit)})); return
    if cmd in ("club-episodes", "club-add-episode", "club-del-episode"):
        # the weekly club podcast (NotebookLM audio overview) in the club Library: Noa/helper add, members listen
        r = http("GET", f"{BASE}/clubStats/_podcast", token=tok) or {}
        try:
            lst = json.loads(r.get("fields", {}).get("json", {}).get("stringValue") or "{}").get("list") or []
        except ValueError:
            lst = []
        if cmd == "club-episodes":
            print(json.dumps(lst, ensure_ascii=False, indent=1)); return
        if cmd == "club-del-episode":
            lst = [x for x in lst if x.get("id") != a[1]]
        else:
            d = json.loads(a[1]) if not a[1].startswith("@") else json.load(open(a[1][1:], encoding="utf-8"))
            url = _url(d.get("url"))
            if not url:
                raise SystemExit("need the episode link (Google Drive file shared 'anyone with the link', YouTube or Spotify)")
            wk = str(d.get("date"))[:10]; datetime.date.fromisoformat(wk)
            fid = re.search(r"/d/([\w-]{20,})|id=([\w-]{20,})", url)
            key = (fid.group(1) or fid.group(2)) if fid else url
            old = [x for x in lst if x.get("date") == wk or key in (x.get("url") or "")]
            ep = {"id": old[0]["id"] if old else "".join(random.choice(string.ascii_lowercase + string.digits) for _ in range(10)), "url": url, "date": wk,
                  "title": _txt(d.get("title"), 120), "notes": str(d.get("notes") or "")[:1500], "at": int(datetime.datetime.now().timestamp() * 1000),
                  "vocab": [{"w": _txt(v.get("w"), 80), "tr": _txt(v.get("tr"), 120), "ex": _txt(v.get("ex"), 220)} for v in (d.get("vocab") or []) if isinstance(v, dict) and v.get("w")][:16]}
            if d.get("diff"):
                ep["diff"] = max(1, min(10, int(d["diff"]))); ep["diffWhy"] = _txt(d.get("diffWhy"), 160)
            elif old and old[0].get("diff"):
                ep["diff"] = old[0]["diff"]; ep["diffWhy"] = old[0].get("diffWhy", "")
            lst = [x for x in lst if x not in old] + [ep]
        http("PATCH", f"{BASE}/clubStats/_podcast", {"fields": {"uid": {"stringValue": "_podcast"}, "json": {"stringValue": json.dumps({"list": lst}, ensure_ascii=False)}}}, token=tok)
        print(json.dumps({"ok": True, "count": len(lst)})); return
    if cmd == "access-sync":
        # Hibi is invite-only: approve every account that already exists (access/{email}). One-off from Nov 2026; Dec 24 2026: needs "everyone" typed on purpose,
        # because it also lets in people who only signed in and are waiting for Noa.
        if len(a) < 2 or a[1] != "everyone":
            raise SystemExit("access-sync lets in EVERY account that ever signed in, also people waiting for Noa's OK. Use access-add <email> for one person.")
        n = 0
        removed = (get_doc(tok, tu, "t-hubmeta") or {}).get("removed") or {}   # people Noa removed from Hibi stay out
        for x in get_accounts(tok):
            em = (x.get("email") or "").strip().lower()
            if not em or x.get("uid") in removed:
                continue
            http("PATCH", f"{BASE}/access/{urllib.parse.quote(em)}", {"fields": {"name": {"stringValue": x.get("name", "")}, "at": {"integerValue": str(int(datetime.datetime.now().timestamp() * 1000))}, "by": {"stringValue": "existing account"}}}, token=tok)
            n += 1
        print(json.dumps({"approved": n})); return
    if cmd == "trials":
        # free 2-week club trials (started on Hibi; the pay helper keeps this list): who started, ended or joined in the last [days] (default 2)
        days = int(a[1]) if len(a) > 1 else 2
        since = (datetime.datetime.now().timestamp() - days * 86400) * 1000
        out = []
        for t in get_doc(tok, tu, "t-trials") or []:
            when = max(t.get("start") or 0, t.get("ended") or 0, t.get("joined") or 0)
            out.append({"name": t.get("name"), "email": t.get("email"), "status": t.get("status"), "started": datetime.datetime.fromtimestamp((t.get("start") or 0) / 1000).strftime("%Y-%m-%d"),
                        "ends": t.get("until"), "new": when >= since})
        print(json.dumps(out, ensure_ascii=False)); return
    if cmd == "pay-events":
        # [pay-events [hours]] club payments on Hibi in the last [hours] (default 24), newest first, from the pay helper's t-pays list:
        # kind start = started paying (first payment set up), back = a failed payment went through, failed = payment failed (grace), cancel = cancelled
        hours = float(a[1]) if len(a) > 1 else 24
        since = (datetime.datetime.now().timestamp() - hours * 3600) * 1000
        out = []
        for x in get_doc(tok, tu, "t-pays") or []:
            if (x.get("at") or 0) < since:
                continue
            amt = x.get("amount")
            out.append({"name": x.get("name"), "email": x.get("email"), "kind": x.get("kind"),
                        "amount": (("US$" + str(amt)) if x.get("currency") == "USD" else ("$" + f"{int(amt):,}".replace(",", "."))) + "/" + (x.get("per") or "month") if amt else None,
                        "via": {"mp": "Mercado Pago", "pass": "Mercado Pago (one payment)", "paypal": "PayPal"}.get(x.get("provider") or "", x.get("provider")), "until": x.get("until"),
                        "when": datetime.datetime.fromtimestamp(x["at"] / 1000).strftime("%Y-%m-%d %H:%M")})
        print(json.dumps(out, ensure_ascii=False)); return
    if cmd == "prep-sheet":
        # Read only (Noa, Dec 26 2026). The nightly saves this text in his Drive; the morning email (Mon-Fri 7:35) reads it there, so that task never needs the password.
        meta = get_doc(tok, tu, "t-hubmeta") or {}; ups = [u for u in meta.get("upcoming") or [] if u]
        cl_now = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=-3)))
        read = get_doc(tok, tu, "t-lesread") or {}
        out = [f"PREP SHEET · made {cl_now:%Y-%m-%d %H:%M} Chile time · private, for Noa only"]
        for st in list_students(tok, tu):
            if st.get("status") != "active": continue
            cls = sorted([c for c in st.get("classes", []) if c.get("date") and c.get("kind") != "note"], key=lambda c: c["date"])[-3:]
            out += ["", f"## {st['name']} (id {st['id']}, calendar name: {st.get('zoomKey') or st['name'].split()[0]}, email: {st.get('email') or '-'})",
                    f"Level: {st.get('cefr') or st.get('level') or '-'} · Goal: {st.get('objective') or '-'}"]
            for c in cls: out.append(f"Class {c['date']} · {c.get('att') or 'Present'} · Topics: {c.get('topics') or '-'} · Homework: {c.get('homework') or '-'}")
            if not cls: out.append("No classes yet: the next one is the first")
            r = st.get("recap") or {}
            if r.get("date"): out.append(f"Recap {r['date']}: {r.get('summary') or ''} · Told the student: {' / '.join(r.get('heads') or []) or '-'}")
            prog = (get_doc(tok, st["uid"], "ncs-lesson-prog") if st.get("uid") else None) or {}
            for g in (st.get("lessons") or [])[-4:]:   # same counting as lesStats() in private-students.html
                p, r0 = prog.get(g.get("id")) or {}, (read.get(st["id"]) or {}).get(g.get("id")) or {}; tot = ans = 0; new = []
                for i, x in enumerate(g.get("exercises") or []):
                    for j, _ in enumerate(x.get("items") or []):
                        k = f"{i}-{j}"; tot += 1
                        if k not in (p.get("ok") or {}) and not (p.get("wait") or {}).get(k): continue
                        ans += 1; v = (p.get("ans") or {}).get(k); v = " ".join(map(str, v)) if isinstance(v, list) else str(v or "")
                        if x.get("type") == "write" and v.strip() and r0.get(k) != v.strip(): new.append(v.strip()[:160])
                out.append(f"On Hibi: {g.get('title')} ({g.get('date')}) · {ans}/{tot} exercises answered" + (f" · {len(new)} written answers Noa hasn't read, e.g. \"{new[0]}\"" if new else ""))
            for x in st.get("pins") or []: out.append(f"Noa's note: {x.get('text')}")
            for u in ups:
                if u.get("student") == st["id"] and u.get("note"): out.append(f"Prep note for {u['start'][:10]}: {u['note']}"); break
            p = cur_pack(st)
            if p:
                k = pack_stats(st, p); at = inst_at(p, k)
                out.append(f"Pack: {p.get('label')} · {k['done']} classes done · classes left (counting the next one): {k['classesLeft']} · ends {deadline(p, k['first']) or '-'} · paid: {p.get('paid')}"
                           + (f" · 2nd half due at class {at} (next class is number {k['done'] + 1})" if p.get("paid") == "half" and at else ""))
        print("\n".join(out)); return
    if cmd in ("month-report", "money-save"):
        # Read only (Noa, Dec 26 2026): numbers for his monthly "Money and growth" email. Club charges are worked out from each member's paid-until date
        # (Mercado Pago sends no email for monthly charges), before the platform's fee.
        D = datetime.date; today = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=-3))).date()
        mon = a[1] if len(a) > 1 else (today.replace(day=1) - datetime.timedelta(days=1)).strftime("%Y-%m")
        def back(d, n):
            y, m = divmod(d.year * 12 + d.month - 1 - n, 12); last = ((D(y + (m == 11), (m + 1) % 12 + 1, 1)) - datetime.timedelta(days=1)).day
            return D(y, m + 1, min(d.day, last))
        STD = {12: 100000, 36: 264000, 72: 480000}; studs = list_students(tok, tu); meta = get_doc(tok, tu, "t-hubmeta") or {}; pays = get_doc(tok, tu, "t-pays") or []
        def coaching(m):
            L = [(s0, p) for s0 in studs for p in s0.get("payments") or [] if (p.get("date") or "")[:7] == m]
            return {"clp": sum(int(p.get("clp") or 0) for _, p in L), "usd": round(sum(float(p.get("usd") or 0) for _, p in L if not p.get("clp")), 2),
                    "payments": [{"name": s0["name"], "date": p["date"], "what": p.get("what"), "amount": p.get("amount")} for s0, p in sorted(L, key=lambda t: t[1]["date"])]}
        accs = get_accounts(tok); mem = {}
        for acc in accs:
            b = get_doc(tok, acc["uid"], "membership")
            if b and b.get("provider") in ("mp", "paypal"): mem[acc["uid"]] = (acc.get("name") or "", b)
        ev = lambda kind, m: [{"name": x.get("name"), "amount": x.get("amount"), "cur": x.get("currency")} for x in pays if x.get("kind") == kind and datetime.datetime.fromtimestamp(x["at"] / 1000 - 3 * 3600, datetime.timezone.utc).strftime("%Y-%m") == m]
        started = {x["uid"]: datetime.datetime.fromtimestamp(x["at"] / 1000 - 3 * 3600, datetime.timezone.utc).date() for x in reversed(pays) if x.get("kind") == "start"}
        def club(m):
            L = []
            for u, (n, b) in mem.items():
                if not b.get("paidThrough"): continue
                end = D.fromisoformat(b["paidThrough"][:10])
                for k in range(1, 25):
                    d = back(end, k * (12 if b.get("kind") == "y" else 1))
                    if d.strftime("%Y-%m") < m or (u in started and d < started[u] - datetime.timedelta(days=3)): break   # 3 days: Mercado Pago can date the charge the day before Hibi hears about it (cris, Dec 28 2026)
                    if d.strftime("%Y-%m") == m: L.append({"name": n, "date": d.isoformat(), "amount": b.get("amount"), "cur": b.get("currency")})
            for x in pays:   # one-time passes (Noa, Dec 29 2026): counted once, the day they paid
                if x.get("kind") == "start" and x.get("provider") == "pass":
                    d = datetime.datetime.fromtimestamp(x["at"] / 1000 - 3 * 3600, datetime.timezone.utc).strftime("%Y-%m-%d")
                    if d[:7] == m: L.append({"name": x.get("name"), "date": d, "amount": x.get("amount"), "cur": x.get("currency")})
            return {"clp": sum(x["amount"] or 0 for x in L if x["cur"] != "USD"), "usd": sum(x["amount"] or 0 for x in L if x["cur"] == "USD"), "charges": sorted(L, key=lambda x: x["date"])}
        def report(mon):
            prev = (D.fromisoformat(mon + "-01") - datetime.timedelta(days=1)).strftime("%Y-%m")
            course = [{"name": x.get("name"), **{k: y.get(k) for k in ("amount", "date", "cur")}} for x in (meta.get("snCourse") or {}).get("members") or [] for y in (x["pay"] if isinstance(x.get("pay"), list) else [x["pay"]] if x.get("pay") else []) if (y.get("date") or "")[:7] == mon]
            new, renew, left, soon = [], [], [], []
            for s0 in studs:
                ps = sorted(s0.get("payments") or [], key=lambda p: p.get("date") or ""); seen = [c["date"] for c in s0.get("classes", []) if c.get("date") and c.get("kind") != "note"]
                here = [p for p in ps if (p.get("date") or "")[:7] == mon]
                if here and not any((p.get("date") or "")[:7] < mon for p in ps) and not any(c[:7] < mon for c in seen): new.append(s0["name"])
                elif any("2nd half" not in (p.get("what") or "") for p in here): renew.append(s0["name"])
                x = summary(s0); p = x.get("pack") or {}
                if x["status"] == "inactive" and (x["lastClass"] or "")[:7] == mon: left.append(s0["name"])
                if x["status"] == "active" and p:
                    q = cur_pack(s0); at = inst_at(q, p); item = {"name": x["name"], "classesLeft": p.get("classesLeft"), "ends": p.get("deadline") or None}
                    if p.get("paid") == "half" and at and p["done"] + 3 >= at: item["secondHalfDueAtClass"], item["classesDone"] = at, p["done"]
                    if (p.get("classesLeft") is not None and p["classesLeft"] <= 2) or (p.get("deadline") and p["deadline"] <= (today + datetime.timedelta(days=30)).isoformat()) or "secondHalfDueAtClass" in item: soon.append(item)
            return {"month": mon, "coaching": coaching(mon), "club": club(mon), "sinNervios": course, "before": {"month": prev, "coachingClp": coaching(prev)["clp"], "coachingUsd": coaching(prev)["usd"], "clubClp": club(prev)["clp"], "clubUsd": club(prev)["usd"]},
                   "newStudents": new, "renewed": renew, "stoppedStudents": left, "activeStudentsNow": sum(1 for s0 in studs if s0.get("status") == "active"),
                   "clubStarted": ev("start", mon), "clubCancelled": ev("cancel", mon), "clubFailedNow": [{"name": n, "until": b.get("graceUntil")} for n, b in mem.values() if b.get("status") == "grace"],
                   "clubPayingNow": sum(1 for _, b in mem.values() if b.get("status") in ("active", "grace")), "packsEndingSoon": soon}
        def expect(mon):
            """What should come in during a month (Noa, Dec 26 2026): received = already in; sure = agreed (packs waiting for payment, 2nd halves, club renewals);
            likely = students who'd renew at their usual pace; notCounted = too uncertain to add. No promises: new students are never guessed."""
            a0 = D.fromisoformat(mon + "-01"); a1 = back(a0, -1); lo = max(a0, today); sure, likely, no = [], [], []
            ups = {}
            for u in meta.get("upcoming") or []:
                if u and (u.get("start") or "")[:10] >= today.isoformat(): ups.setdefault(u.get("student"), []).append(D.fromisoformat(u["start"][:10]))
            for st in studs:
                q = cur_pack(st)
                if st.get("status") != "active" or st.get("kind") == "trueque" or not q or not q.get("size"): continue
                k = pack_stats(st, q); at = inst_at(q, k); size = q["size"]; price = int(re.sub(r"\D", "", str(q.get("price") or "")) or 0) or STD.get(size, 0)
                ds = sorted(D.fromisoformat(c["date"]) for c in st.get("classes", []) if c.get("date") and c.get("kind") != "note" and (c.get("att") or "Present") in COUNTS)
                bk = sorted(ups.get(st["id"], [])); al = sorted(set(ds[-6:] + bk)); own = pack_weeks(q) * 7 / max(1, size / (k["per"] or 1))
                pace = (al[-1] - al[0]).days / (len(al) - 1) if len(al) > 1 else own or 7   # days between classes: average of the last ones + the booked ones
                if len(al) < 5: pace = max(pace, own)   # too few classes to know their pace: at least the pace the pack is made for
                pace = max(2.5, min(14, pace))
                def nth(n):   # date of the n-th next class: the calendar first, then their usual pace
                    if n <= len(bk): return bk[n - 1]
                    base = bk[-1] if bk else max(today + datetime.timedelta(days=1 - round(pace)), ds[-1] if ds else today)
                    return base + datetime.timedelta(days=round(pace * (n - len(bk))))
                def add(L, d, what, v):
                    if lo <= d < a1: L.append({"name": st["name"], "date": d.isoformat(), "what": what, "clp": v})
                quiet = not bk and (not ds or (today - ds[-1]).days > 21)
                halves = [p for p in sorted(st.get("payments") or [], key=lambda p: p.get("date") or "")[-1:] if re.search(r"half|1st payment|^rest", p.get("what") or "", re.I)]   # they pay in 2 parts
                if q.get("paid") == "pending":
                    if quiet: no.append({"name": st["name"], "why": "pack not paid yet and no class booked"}); continue
                    add(sure, nth(1), "Pack payment" + (", 1st half" if at else ""), price // 2 if at else price)
                    if at: add(sure, nth(max(1, at - k["done"])), "2nd half", price // 2)
                if q.get("paid") == "half" and at: add(sure, nth(max(1, at - k["done"])), "2nd half", int(halves[-1].get("clp") or 0) if halves and halves[-1].get("clp") else price // 2)
                if quiet or (not bk and not (k.get("classesLeft") or 0)):
                    if (k.get("classesLeft") or 0) <= 2: no.append({"name": st["name"], "why": "pack finished and nothing booked" if not k.get("classesLeft") else "nothing booked and no class in 3 weeks"})
                    continue
                d = max(today, nth((k.get("classesLeft") or 0) + 1) - datetime.timedelta(days=2)); two = size >= 36 and bool(q.get("paid") == "half" or halves)
                add(likely, d, "Renewal" + (", 1st half" if two else ""), STD.get(size, price) // 2 if two else STD.get(size, price))
            promo = {norm_email(e): v for e, v in (meta.get("clubPrices") or {}).items() if isinstance(v, dict) and v.get("promo")}; mail = {x["uid"]: norm_email(x.get("email", "")) for x in accs}
            for u, (n, m) in mem.items():
                if m.get("status") == "grace": no.append({"name": n, "why": "club payment failed"})
                if m.get("status") != "active" or not m.get("paidThrough"): continue
                end = D.fromisoformat(m["paidThrough"][:10])
                for t in range(0, 14):
                    d = back(end, -t * (12 if m.get("kind") == "y" else 1))
                    if d >= a1: break
                    if d < lo: continue
                    v, pr = m.get("amount") or 0, (promo.get(mail.get(u)) or {}).get("promo")
                    if pr and u in started and d >= back(started[u], -int(pr.get("months") or 0)): v = pr.get("then") or v
                    sure.append({"name": n, "date": d.isoformat(), "what": "Club", ("usd" if m.get("currency") == "USD" else "clp"): v})
            for L in (sure, likely): L.sort(key=lambda x: x["date"])
            r = report(mon); add_ = lambda L, c: sum(x.get(c) or 0 for x in L); got = r["coaching"]["clp"] + r["club"]["clp"] + sum(x["amount"] or 0 for x in r["sinNervios"] if x.get("cur") != "USD")
            gotU = r["coaching"]["usd"] + r["club"]["usd"] + sum(x["amount"] or 0 for x in r["sinNervios"] if x.get("cur") == "USD")
            return {"month": mon, "receivedClp": got, "receivedUsd": gotU, "sure": sure, "likely": likely, "notCounted": no, "sureTotalClp": got + add_(sure, "clp"), "sureTotalUsd": gotU + add_(sure, "usd"),
                    "withRenewalsClp": got + add_(sure, "clp") + add_(likely, "clp"), "withRenewalsUsd": gotU + add_(sure, "usd")}
        nxt = lambda m: back(D.fromisoformat(m + "-01"), -1).strftime("%Y-%m")
        if cmd == "money-save":   # Hibi → Private students → Earnings shows this (t-hubmeta is Noa's own; students can't read it)
            cur = today.strftime("%Y-%m"); ms = [back(today.replace(day=1), n).strftime("%Y-%m") for n in range(5, -1, -1)]
            box = {"at": datetime.datetime.now(datetime.timezone.utc).isoformat()[:19] + "Z", "months": [report(m) for m in ms], "expected": [expect(cur), expect(nxt(cur))]}
            m2 = get_doc(tok, tu, "t-hubmeta") or {}; m2["money"] = box; set_doc(tok, tu, "t-hubmeta", m2); print("ok", ms[0], "to", cur, "+ expected", nxt(cur)); return
        out = report(mon); out["expected"] = expect(nxt(mon))
        print(json.dumps(out, ensure_ascii=False, indent=1)); return
    if cmd == "quiet-list":
        # Who hasn't been to any class in a while, so Noa can decide whether to archive them or write to them (Noa, Dec 25 2026; Monday nightly).
        # Read only: it never archives anyone. Club: 4 weeks without a class, only people who are not paying on Hibi; private: 3 weeks without a class and nothing booked.
        #   quiet-list                                   everyone who needs a look now
        #   quiet-list seen                              the same, and remember them: not listed again for 4 weeks unless they come and go quiet again
        #   quiet-list later '<name>' YYYY-MM-DD ['why'] don't list this person until that date
        meta = get_doc(tok, tu, "t-hubmeta") or {}; q = meta.get("quiet") or {}; q.setdefault("seen", {}); q.setdefault("later", {})
        today = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=-3))).date(); D = datetime.date.fromisoformat
        roster = (meta.get("club") or {}).get("members") or []; studs = list_students(tok, tu)
        def save_quiet():   # never call it "save": inside main() that hides save() and breaks every student update (Dec 25 2026)
            # read again right before writing, so nothing else in t-hubmeta is overwritten
            m2 = get_doc(tok, tu, "t-hubmeta") or {}; m2["quiet"] = q; set_doc(tok, tu, "t-hubmeta", m2)
        if len(a) > 1 and a[1] == "later":
            names = {norm_name(x.get("name", "")): x["name"] for x in list(studs) + roster if x.get("name")}; hit = names.get(norm_name(a[2]))
            if not hit: raise SystemExit("no student or club member with exactly that name: " + a[2])
            q["later"][norm_name(hit)] = {"until": D(a[3]).isoformat(), "why": a[4] if len(a) > 4 else ""}
            save_quiet(); print("ok", hit, "until", a[3]); return
        def ask(name, key, last):
            l = q["later"].get(norm_name(name)) or {}
            if l.get("until", "") > today.isoformat(): return False
            sn = q["seen"].get(key) or {}
            return not (sn.get("last") == last and (today - D(sn["at"])).days < 27)
        weeks, page = {}, ""
        while True:
            r = http("GET", f"{BASE}/clubStats?pageSize=300" + (f"&pageToken={page}" if page else ""), token=tok) or {}
            for d in r.get("documents", []):
                try: weeks[d["name"].rsplit("/", 1)[1]] = json.loads(d["fields"]["json"]["stringValue"]).get("weeks") or []
                except (KeyError, ValueError): pass
            page = r.get("nextPageToken")
            if not page: break
        allw = [w for ws in weeks.values() for w in ws]; first, newest = min(allw, default=None), max(allw, default=None)
        out = {"club": [], "private": [], "cantCheck": [], "attendanceUpTo": newest}
        if not newest or (today - D(newest)).days > 20:
            out["warning"] = "club attendance hasn't been saved lately, so the club part was skipped"
        else:
            by = {}
            for acc in get_accounts(tok): by.setdefault(norm_email(acc.get("email", "")), []).append(acc["uid"])
            for m in roster:
                if m.get("arch") or m.get("status") in ("trial", "leaving"): continue
                ids = by.get(norm_email(m.get("email", ""))) if m.get("email") else None
                if not ids: out["cantCheck"].append(m["name"]); continue
                if any((get_doc(tok, i, "membership") or {}).get("status") in ("active", "grace", "canceling") for i in ids): continue   # paying on Hibi: they stay, even if they never come (Noa, Dec 25 2026)
                ws = sorted({w for i in ids for w in weeks.get(i, [])}); last = ws[-1] if ws else ""
                base = D(last) + datetime.timedelta(days=6) if last else max(D(first), D((m.get("joined") or first)[:10]))
                if (today - base).days >= 28 and ask(m["name"], "c:" + norm_name(m["name"]), last):
                    out["club"].append({"name": m["name"], "status": m.get("status"), "lastWeek": last or None, "noClassSince": base.isoformat()})
        booked = {u.get("student") for u in meta.get("upcoming") or [] if u and (u.get("start") or "")[:10] >= today.isoformat()}
        for s in studs:
            x = summary(s)
            if x.get("status") != "active" or s["id"] in booked: continue
            last = x.get("lastClass") or ""
            if last and (today - D(last)).days < 21: continue
            if ask(x["name"], "p:" + s["id"], last):
                p = x.get("pack") or {}
                out["private"].append({"name": x["name"], "lastClass": last or None, "creditsLeft": p.get("left"), "packEnds": p.get("deadline") or None, "paid": p.get("paid")})
        if len(a) > 1 and a[1] == "seen":
            for x in out["club"]: q["seen"]["c:" + norm_name(x["name"])] = {"last": x["lastWeek"] or "", "at": today.isoformat()}
            ids = {summary(s)["name"]: s["id"] for s in studs}
            for x in out["private"]: q["seen"]["p:" + ids[x["name"]]] = {"last": x["lastClass"] or "", "at": today.isoformat()}
            save_quiet()
        print(json.dumps(out, ensure_ascii=False, indent=1)); return
    if cmd == "skool-ends":
        # Skool members moving to Hibi (Noa cancelled Skool renewals on Nov 16, 2026): each one's Skool end date, the day the pay helper's
        # nightly check (6:00 Chile) removes their club access if they haven't started paying on Hibi, and whether they already switched.
        # end = Noa's own date (club list "end", set in Hibi members → Club members → Skool ends) or the export's renewal date moved forward to Nov 16 or later.
        # No grace (Noa, Nov 22 2026): they lose access the morning after their end date. Monthly and yearly alike; free / pays-directly members are never removed.
        # [skool-ends set '<name>' YYYY-MM-DD|-]  sets (or with - clears) someone's end date
        meta = get_doc(tok, tu, "t-hubmeta") or {}; ms = (meta.get("club") or {}).get("members") or []
        if len(a) > 1 and a[1] == "set":
            m = next((x for x in ms if x.get("name", "").lower() == a[2].lower()), None) or next((x for x in ms if a[2].lower() in x.get("name", "").lower()), None)
            if not m: print("not on the club list:", a[2]); return
            if a[3] == "-": m.pop("end", None)
            else: datetime.date.fromisoformat(a[3]); m["end"] = a[3]
            set_doc(tok, tu, "t-hubmeta", meta)
            print("ok", m["name"], m.get("end") or "(from the export)"); return
        def endOf(m):
            if re.match(r"^\d{4}-\d{2}-\d{2}$", m.get("end") or ""): return m["end"]
            if not re.match(r"^\d{4}-\d{2}-\d{2}", m.get("renew") or ""): return None
            y, mo, d = map(int, m["renew"][:10].split("-")); r = m["renew"][:10]
            for _ in range(24):
                if r >= "2026-11-16": break
                mo += 1
                if mo > 12: mo, y = 1, y + 1
                last = (datetime.date(y + (mo == 12), mo % 12 + 1, 1) - datetime.timedelta(days=1)).day
                r = f"{y}-{mo:02d}-{min(d, last):02d}"
            return r
        users = http("GET", f"{BASE}/users?pageSize=300", token=tok) or {}; byEmail = {}
        for d in users.get("documents", []):
            em = ((d.get("fields", {}).get("email") or {}).get("stringValue") or "").lower()
            if em: byEmail[em] = d["name"].split("/")[-1]
        prices = meta.get("clubPrices") or {}; clubUids = set(meta.get("clubUids") or []); today = datetime.date.today().isoformat(); out = []
        for m in ms:
            e = endOf(m); em = (m.get("email") or "").lower()
            if not e or not (float(m.get("price") or 0) > 0 or prices.get(em)) or m.get("status") in ("free", "direct"): continue
            grace = 0
            removal = (datetime.date.fromisoformat(e) + datetime.timedelta(days=grace + 1)).isoformat()
            uid = byEmail.get(em); mem = None
            if uid:
                try: mem = get_doc(tok, uid, "membership")
                except SystemExit: mem = None
            st = (mem or {}).get("status") or "none"
            out.append({"name": m.get("name"), "status": m.get("status") or "paying", "skoolEnds": e, "losesAccess": removal, "graceDays": grace,
                        "onHibi": bool(uid), "inClub": bool(uid and uid in clubUids), "hibiMembership": st,
                        "switched": st in ("active", "grace", "canceling", "trial"), "endSetByNoa": bool(m.get("end"))})
        out.sort(key=lambda x: x["losesAccess"])
        print(json.dumps({"today": today, "members": out}, ensure_ascii=False, indent=1)); return
    if cmd == "club-yt":
        # newest videos in Noa's English Club YouTube playlist (the pay helper reads its public feed every hour; YouTube itself is blocked here)
        f = get_doc(tok, tu, "t-ytfeed") or {}
        print(json.dumps({"checked": f.get("checked"), "videos": [{"url": "https://youtu.be/" + v["id"], "title": v.get("title"), "published": (v.get("published") or "")[:10], "description": v.get("description", "")} for v in f.get("videos", [])]}, ensure_ascii=False)); return
    if cmd == "access-requests":
        # people asking to join Hibi (Noa approves them on Hibi: Home → 🔔)
        out = []
        r = http("GET", f"{BASE}/accessRequests?pageSize=100", token=tok) or {}
        for d in r.get("documents", []):
            f = {k: (v.get("stringValue") if "stringValue" in v else v.get("integerValue")) for k, v in d.get("fields", {}).items()}
            em = (f.get("email") or "").strip().lower()
            prev = next((o for o in out if o["email"] == em), None)
            if prev: prev["times"] += 1; continue   # the same person asking twice = one request
            out.append({"name": f.get("name"), "email": em, "who": f.get("who"), "msg": f.get("msg"), "times": 1,
                        "when": datetime.datetime.fromtimestamp(int(f.get("at") or 0) / 1000).strftime("%a %b %d")})
        print(json.dumps(out, ensure_ascii=False)); return
    if cmd == "access-add":
        # approve one email: access-add someone@gmail.com 'Their Name'
        em = a[1].strip().lower()
        http("PATCH", f"{BASE}/access/{urllib.parse.quote(em)}", {"fields": {"name": {"stringValue": a[2] if len(a) > 2 else ""}, "at": {"integerValue": str(int(datetime.datetime.now().timestamp() * 1000))}, "by": {"stringValue": "helper"}}}, token=tok)
        print("ok"); return
    if cmd == "add-student":
        d = json.loads(open(a[1][1:], encoding="utf-8").read() if a[1].startswith("@") else (sys.stdin.read() if a[1] == "-" else a[1]))
        name = str(d.get("name") or "").strip()
        if not name:
            raise SystemExit("add-student needs a name")
        em = norm_email(d.get("email") or "")
        if em and not _re.match(r"^[^@\s]+@[^@\s]+\.[a-z]{2,}$", em):
            raise SystemExit(f"That email doesn't look right: {em}")
        m = get_doc(tok, tu, "t-hubmeta") or {}
        ids = list(m.get("ids") or [])
        if em:
            for sid0 in ids:
                o = get_doc(tok, tu, "t-hub-" + sid0) or {}
                if em in [norm_email(e) for e in [o.get("email")] + (o.get("emails") or []) if e]:
                    raise SystemExit(f"{em} is already a student: {sid0} ({o.get('name')})")
        sid = unicodedata.normalize("NFD", name.lower())
        sid = "".join(ch for ch in sid if not unicodedata.combining(ch))
        sid = _re.sub(r"[^a-z0-9]+", "-", sid).strip("-")
        rnd = lambda n=7: "".join(random.choice(string.ascii_lowercase + string.digits) for _ in range(n))
        if sid in ids or get_doc(tok, tu, "t-hub-" + sid) is not None:
            sid += "-" + rnd(3)
        today_ = datetime.date.today().isoformat()
        kind = "trueque" if d.get("kind") == "trueque" else "pack"
        st = {"id": sid, "name": name, "status": "active", "kind": kind, "email": d.get("email", "").strip(), "level": str(d.get("level") or "").strip(),
              "schedule": str(d.get("schedule") or "").strip(), "objective": str(d.get("objective") or "").strip(), "about": "", "zoomKey": name.split(" ")[0],
              "sheetId": "", "folderId": str(d.get("folderId") or ""), "boleta": "", "info": {}, "packs": [], "classes": [], "payments": [], "words": [], "other": [], "created": today_}
        # Dec 14 2026 (Noa): the homework resources from the welcome email show on My coaching from day one
        RES_OK = ("fabulang", "chatterbox", "simplified", "tedideas", "tedtalks", "slow")
        if isinstance(d.get("res"), list):
            st["res"] = [k for k in d["res"] if k in RES_OK]
        if d.get("fabLevel"):
            st["fabLevel"] = str(d["fabLevel"]).strip()
        if d.get("slowUrl"):
            st["slowUrl"] = str(d["slowUrl"]).strip()
        # Dec 28 2026: the time zone, given here or remembered from their kickoff booking (tz-add)
        k0 = next((x for x in (m.get("tzPeople") or []) if em and norm_email(x.get("email") or "") == em), {})
        if d.get("tz") or k0.get("tz"):
            tz0 = d.get("tz") or k0["tz"]
            if tz0 != "America/Santiago":
                st["tz"] = tz0; st["country"] = str(d.get("country") or k0.get("country") or "")
        if d.get("alwaysStd"):
            st["alwaysStd"] = True
        pk = d.get("pack")
        if pk:   # same as the Add pack form in private-students.html
            STD = {12: 100000, 36: 264000, 72: 480000}
            NAMES = {12: "Pack Básico 12 créditos", 36: "Pack Intermedio 36 créditos", 72: "Pack Intensivo 72 créditos"}
            clp = lambda n: "$" + f"{int(round(n)):,}".replace(",", ".")
            first = bool(pk.get("first"))
            if kind == "trueque":
                label, size, unit = "Trueque", None, "classes"
            else:
                size = int(pk.get("size") or 12); unit = "credits"
                if size not in NAMES:
                    raise SystemExit("pack size must be 12, 36 or 72")
                label = NAMES[size]
            price = int(pk.get("price") or 0) or (round(STD[size] * (0.85 if first else 1)) if size in STD else 0)
            if first and kind != "trueque":
                label += " (15% off, first pack)"
            paid = "n/a" if kind == "trueque" else (pk.get("paid") or "full")
            st["packs"].append({"id": "p" + rnd(), "label": label, "size": size, "unit": unit, "price": clp(price) if price else "", "deadline": "",
                                "deadlineISO": str(pk.get("deadline") or ""), "color": "#d5a6bd", "paid": paid, "archived": False, "created": today_,
                                "allStd": first and size == 12})
            if kind != "trueque" and paid != "pending":
                v = round(price / 2) if paid == "half" else price
                st["payments"].append({"id": rnd(), "date": str(pk.get("date") or today_), "what": ("Half of " if paid == "half" else "") + label,
                                       "amount": clp(v) if v else "", "clp": v or None, "method": str(pk.get("method") or "")})
        st["updatedAt"] = int(datetime.datetime.now().timestamp() * 1000)
        set_doc(tok, tu, "t-hub-" + sid, st)
        if get_doc(tok, tu, "t-hub-" + sid) is None:
            raise SystemExit("Couldn't save the student (nothing changed in the list)")
        m = get_doc(tok, tu, "t-hubmeta") or {}
        m["ids"] = sorted(set((m.get("ids") or []) + [sid]))
        set_doc(tok, tu, "t-hubmeta", m)
        if em:   # sign-in list, like the hub's grantAccess(); club access is never given here
            if http("GET", f"{BASE}/access/{urllib.parse.quote(em)}", token=tok) is None:
                http("PATCH", f"{BASE}/access/{urllib.parse.quote(em)}", {"fields": {"name": {"stringValue": name}, "at": {"integerValue": str(int(datetime.datetime.now().timestamp() * 1000))}, "by": {"stringValue": "hub"}}}, token=tok)
        print(json.dumps({"ok": True, "id": sid, "name": name, "email": em, "access": bool(em), "club": False, "packs": [p["label"] for p in st["packs"]]}, ensure_ascii=False)); return
    if cmd == "club-ideas":
        # members' ideas for future classes (Club → Polls & ideas), most supported first; skips ones Noa marked done
        q = {"structuredQuery": {"from": [{"collectionId": "clubPosts"}], "limit": 300}}
        st = {}
        try:
            pins = http("GET", f"{BASE}/clubPublic/pins", token=tok) or {}
            st = json.loads(pins.get("fields", {}).get("json", {}).get("stringValue") or "{}").get("ideas") or {}
        except (SystemExit, ValueError):
            pass
        out = []
        for r in http("POST", f"{BASE}:runQuery", q, token=tok) or []:
            d = r.get("document")
            if not d:
                continue
            f = d.get("fields", {})
            try:
                j = json.loads(f.get("json", {}).get("stringValue") or "{}")
            except ValueError:
                continue
            if not j.get("idea"):
                continue
            pid = d["name"].split("/")[-1]
            if st.get(pid) == "done":
                continue
            likes = [v.get("stringValue", "") for v in f.get("likes", {}).get("arrayValue", {}).get("values", [])]
            out.append({"idea": j.get("text", ""), "kind": (j.get("idea") or {}).get("k", "other"), "by": f.get("name", {}).get("stringValue", ""),
                        "supporters": sum(1 for x in likes if x.endswith("|👍")), "status": st.get(pid, "new"),
                        "date": datetime.datetime.fromtimestamp(int(f.get("at", {}).get("integerValue") or 0) / 1000).strftime("%b %d")})
        out.sort(key=lambda x: (-x["supporters"], x["date"]))
        print(json.dumps(out, ensure_ascii=False)); return
    if cmd == "club-recap":
        # after class: add recordings / words / phrases / a short note to a week's club post (members see it under "After class")
        week = str(a[1])[:10]; datetime.date.fromisoformat(week)
        raw = a[2]
        d = json.load(sys.stdin) if raw == "-" else json.load(open(raw[1:], encoding="utf-8")) if raw.startswith("@") else json.loads(raw)
        m = get_doc(tok, tu, "t-hubmeta") or {}
        feed = m.get("clubFeed") or {}
        post = next((x for x in (feed.get("posts") or []) if x.get("week") == week), None)
        if not post:
            raise SystemExit(f"No club post for the week of {week}. Weeks: " + ", ".join(x.get("week", "") for x in feed.get("posts") or []))
        post["recap"] = clean_recap(d, post.get("recap"))
        m["clubFeed"] = feed
        uids = club_sync(tok, tu, m, quiet=True)
        r = post["recap"]
        print(json.dumps({"ok": True, "week": week, "recordings": len(r["recordings"]), "words": len(r["vocab"]), "phrases": len(r["phrases"]), "members": len(uids)})); return
    if cmd == "usage-stats":
        # usage-stats [days=7]: what all members used on Hibi (same counts as Hibi members → 📊 Usage): {key: {"people", "times"}}, most people first.
        # Keys: c:* clicks (c:stuck, c:ticket-home…), b:* buddy, pr:* practice tiles, m:<module> rounds, p:<page> pages opened, club:<tab>, plus word/flash/gram/ai…
        # Page and click counts started Nov 6 / Dec 19, 2026. Each member keeps the last 35 days.
        days = int(a[1]) if len(a) > 1 else 7
        cut = datetime.date.today() - datetime.timedelta(days=days - 1)
        removed = set(((get_doc(tok, tu, "t-hubmeta") or {}).get("removed") or {}).keys())
        tot, who, active, n = {}, {}, 0, 0
        for x in get_accounts(tok):
            if x["uid"] == tu or x["uid"] in removed:
                continue
            n += 1
            try:
                u = get_doc(tok, x["uid"], "ncs-usage") or {}
            except SystemExit:
                continue
            mine = {}
            for d, v in u.items():
                m = re.match(r"^(\d{4})-(\d{1,2})-(\d{1,2})$", str(d))
                if not m or datetime.date(int(m[1]), int(m[2]), int(m[3])) < cut:
                    continue
                for k, c in (v or {}).items():
                    mine[k] = mine.get(k, 0) + int(c or 0)
            if mine:
                active += 1
            for k, c in mine.items():
                tot[k] = tot.get(k, 0) + c; who[k] = who.get(k, 0) + 1
        out = {k: {"people": who[k], "times": tot[k]} for k in sorted(tot, key=lambda k: (-who[k], -tot[k]))}
        print(json.dumps({"days": days, "members": n, "active": active, "usage": out}, ensure_ascii=False)); return
    if cmd == "club-attend":
        # who came to club classes in a week (from Zoom): builds streaks and badges on members' Hibi profiles
        week = str(a[1])[:10]; wd = datetime.date.fromisoformat(week)
        week = (wd - datetime.timedelta(days=wd.weekday())).isoformat()  # the Monday
        names = json.loads(a[2]) if not a[2].startswith("@") else json.load(open(a[2][1:], encoding="utf-8"))
        m = get_doc(tok, tu, "t-hubmeta") or {}
        club = set(m.get("clubUids") or [])
        accts = [x for x in get_accounts(tok) if x["uid"] in club and x["uid"] != tu]
        # Noa's club list (full names + emails): a Zoom name that matches a list name exactly is linked by email,
        # so members whose Hibi account has a nickname (e.g. "Vale Voyage") still count
        by_mail = {(x.get("email") or "").strip().lower(): x for x in accts if x.get("email")}
        list_hit = {}
        for mm in ((m.get("club") or {}).get("members") or []):
            ln, le = norm_name(mm.get("name", "")), (mm.get("email") or "").strip().lower()
            if ln and le in by_mail:
                list_hit.setdefault(ln, []).append(by_mail[le])
        matched, unmatched = [], []
        for raw_name in names:
            n = norm_name(raw_name)
            if not n:
                continue
            hit = [x for x in accts if norm_name(x.get("name", "")) == n]
            if not hit and len(list_hit.get(n, [])) == 1:
                hit = list_hit[n]
            if not hit:
                parts = n.split()
                hit = [x for x in accts if norm_name(x.get("name", "")).split()[:1] == parts[:1]]
                if len(parts) > 1:
                    hit = [x for x in hit if parts[1][:1] in [w[:1] for w in norm_name(x.get("name", "")).split()[1:]]] or (hit if len(hit) == 1 else [])
            if len(hit) != 1:
                unmatched.append(raw_name); continue
            uid = hit[0]["uid"]
            cur = http("GET", f"{BASE}/clubStats/{uid}", token=tok) or {}
            try:
                st = json.loads(cur.get("fields", {}).get("json", {}).get("stringValue") or "{}")
            except ValueError:
                st = {}
            ws = sorted(set((st.get("weeks") or []) + [week]))
            http("PATCH", f"{BASE}/clubStats/{uid}", {"fields": {"uid": {"stringValue": uid}, "json": {"stringValue": json.dumps({"weeks": ws[-104:]})}}}, token=tok)
            matched.append(hit[0].get("name"))
        # Dec 25 2026 (Noa): someone archived on the club list ("arch": date) who shows up in a later week is back on the list by themselves
        back = []
        came = {norm_name(n) for n in list(names) + matched if n}
        for mm in ((m.get("club") or {}).get("members") or []):
            if not mm.get("arch"):
                continue
            ad = datetime.date.fromisoformat(mm["arch"][:10]); amon = (ad - datetime.timedelta(days=ad.weekday())).isoformat()
            acct = by_mail.get((mm.get("email") or "").strip().lower())
            if week > amon and (norm_name(mm.get("name", "")) in came or (acct and acct.get("name") in matched)):
                back.append(mm["name"])
        if back:
            m2 = get_doc(tok, tu, "t-hubmeta") or {}
            for mm in ((m2.get("club") or {}).get("members") or []):
                if mm.get("name") in back:
                    mm.pop("arch", None)
            set_doc(tok, tu, "t-hubmeta", m2)
        print(json.dumps({"week": week, "matched": matched, "unmatched": unmatched, "backOnTheList": back}, ensure_ascii=False)); return
    if cmd == "club-activity":
        # new posts/comments/photos on the club community wall in the last N hours (default 24), for the nightly email
        hours = float(a[1]) if len(a) > 1 else 24
        since = int((datetime.datetime.now().timestamp() - hours * 3600) * 1000)
        q = {"structuredQuery": {"from": [{"collectionId": "clubActivity"}], "where": {"fieldFilter": {"field": {"fieldPath": "at"}, "op": "GREATER_THAN", "value": {"integerValue": str(since)}}},
                                 "orderBy": [{"field": {"fieldPath": "at"}, "direction": "DESCENDING"}], "limit": 100}}
        try:
            res = http("POST", f"{BASE}:runQuery", q, token=tok) or []
        except SystemExit as e:
            print(json.dumps({"error": "can't read the club wall yet (database rules missing?)", "detail": str(e)[:120]})); return
        out = []
        for r in res:
            d = r.get("document")
            if not d:
                continue
            f = {k: (v.get("stringValue") if "stringValue" in v else v.get("integerValue") if "integerValue" in v else v.get("booleanValue")) for k, v in d.get("fields", {}).items()}
            out.append({"when": datetime.datetime.fromtimestamp(int(f.get("at") or 0) / 1000).strftime("%a %b %d %H:%M"), "who": f.get("name"), "kind": f.get("kind"),
                        "where": "weekly post" if re.match(r"^w\d{8}$", f.get("pid") or "") else "wall", "photo": bool(f.get("img")), "text": f.get("text")})
        # anything members reported to Noa (stays until he marks it done on Hibi)
        reps = []
        try:
            q2 = {"structuredQuery": {"from": [{"collectionId": "clubReports"}], "limit": 50}}
            for r in http("POST", f"{BASE}:runQuery", q2, token=tok) or []:
                d = r.get("document")
                if d:
                    f = {k: (v.get("stringValue") if "stringValue" in v else v.get("integerValue")) for k, v in d.get("fields", {}).items()}
                    reps.append({"reported_by": f.get("name"), "author": f.get("author"), "text": f.get("text"), "why": f.get("why"),
                                 "when": datetime.datetime.fromtimestamp(int(f.get("at") or 0) / 1000).strftime("%a %b %d")})
        except SystemExit:
            pass
        if reps:
            out.append({"REPORTS_for_Noa": reps})
        print(json.dumps(out, ensure_ascii=False)); return
    if cmd == "idea":
        # an idea for a NEW grammar module or word pack, from what keeps coming up in classes (Noa sees them on Hibi members)
        d = json.loads(a[1]); m = get_doc(tok, tu, "t-hubmeta") or {}
        kind = d.get("kind") if d.get("kind") in ("grammar", "words") else "grammar"
        title = _txt(d.get("title"), 80)
        if not title:
            raise SystemExit("idea needs a title")
        key = norm_name(title).replace(" ", "")
        ideas = m.get("ideas", [])
        cur = next((x for x in ideas if x.get("key") == key), None)
        who = _txt(d.get("student"), 60); today_s = datetime.date.today().isoformat()
        if cur:
            if cur.get("status") == "no":
                print("skip: Noa said not now to this one"); return
            if cur.get("status") == "done":
                print("skip: already built on Hibi (" + str(cur.get("built")) + ")"); return
            if who and who not in cur.get("students", []):
                cur.setdefault("students", []).append(who)
            ex = _txt(d.get("example"), 160)
            if ex and ex not in cur.get("examples", []):
                cur.setdefault("examples", []).append(ex); cur["examples"] = cur["examples"][-6:]
            cur["count"] = cur.get("count", 1) + 1; cur["last"] = today_s
            print("ok: +1 for", cur["title"], "(", cur["count"], ")")
        else:
            ideas.append({"id": rid(), "key": key, "kind": kind, "title": title, "why": _txt(d.get("why"), 300),
                          "examples": [x for x in [_txt(d.get("example"), 160)] if x], "students": [who] if who else [],
                          "count": 1, "first": today_s, "last": today_s, "status": "new"})
            print("ok: new idea", title)
        m["ideas"] = ideas[-80:]; set_doc(tok, tu, "t-hubmeta", m); return
    if cmd == "ideas":
        # ideas [yes]   all ideas, or only the ones Noa marked "Build it" (status yes) for the weekly builder
        m = get_doc(tok, tu, "t-hubmeta") or {}; only = a[1] if len(a) > 1 else ""
        keys = ("id", "key", "kind", "title", "why", "examples", "count", "status", "asked", "built", "link") if only else ("kind", "title", "count", "students", "status", "asked", "built")
        print(json.dumps([{k: x.get(k) for k in keys if x.get(k) is not None} for x in m.get("ideas", []) if not only or x.get("status") == only], ensure_ascii=False)); return
    if cmd == "idea-built":
        # idea-built '<title, key or id>' '<link>' ['<what was built, one line>']   marks a "Build it" idea as built (Noa sees ✅ Built on Hibi members)
        m = get_doc(tok, tu, "t-hubmeta") or {}; q = a[1]; qk = norm_name(q).replace(" ", "")
        x = next((i for i in m.get("ideas", []) if i.get("id") == q or i.get("key") == qk or norm_name(i.get("title")) == norm_name(q)), None)
        if not x:
            raise SystemExit("no idea matches " + q)
        x["status"] = "done"; x["built"] = datetime.date.today().isoformat(); x["link"] = _txt(a[2] if len(a) > 2 else "", 300)
        if len(a) > 3:
            x["builtNote"] = _txt(a[3], 200)
        set_doc(tok, tu, "t-hubmeta", m); print("ok: built", x["title"]); return
    if cmd == "idea-set":
        # idea-set '<title, key or id>' yes|no|new ['<roadmap card id>']   (Dec 16 2026: Noa answers ideas on the Hibi roadmap now)
        m = get_doc(tok, tu, "t-hubmeta") or {}; q = a[1]; qk = norm_name(q).replace(" ", "")
        x = next((i for i in m.get("ideas", []) if i.get("id") == q or i.get("key") == qk or norm_name(i.get("title")) == norm_name(q)), None)
        if not x:
            raise SystemExit("no idea matches " + q)
        st = a[2] if len(a) > 2 else ""
        if st not in ("yes", "no", "new"):
            raise SystemExit("status must be yes, no or new")
        x["status"] = st
        if st == "yes":
            x["asked"] = datetime.date.today().isoformat()
        if len(a) > 3:
            x["card"] = _txt(a[3], 80)
        set_doc(tok, tu, "t-hubmeta", m); print("ok:", x["title"], "->", st); return
    if cmd == "set-level":
        # set-level '<name or email>' B1 ['why']   club member's English level (from club class recordings); their Hibi adapts feedback to it
        who, lv = a[1], a[2].upper().replace(" ", "")
        if not re.fullmatch(r"[ABC][12]([–-][ABC][12])?", lv):
            print("level must look like B1 or A2-B1"); return
        lv = lv.replace("-", "–")   # the Hibi members page writes ranges with an en dash
        accts = get_accounts(tok); w = who.lower().strip()
        hit = [x for x in accts if (x.get("email") or "").lower() == w] or [x for x in accts if norm_name(x.get("name")) == norm_name(who)]
        if not hit:
            fn = norm_name(who).split(" ")
            hit = [x for x in accts if fn and norm_name(x.get("name")).split(" ")[:len(fn)] == fn]
        if len(hit) != 1:
            print(json.dumps({"error": "no single Hibi account matches", "candidates": [{"name": x.get("name"), "email": x.get("email")} for x in hit][:8]}, ensure_ascii=False)); return
        u = hit[0]
        now = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.%fZ")
        fields = {"lv": {"stringValue": lv}, "lvWhy": {"stringValue": (a[3] if len(a) > 3 else "")[:200]}, "lvAt": {"stringValue": datetime.date.today().isoformat()}, "at": {"timestampValue": now}}
        mask = "&".join("updateMask.fieldPaths=" + k for k in fields)
        http("PATCH", f"{BASE}/roles/{u['uid']}?{mask}", {"fields": fields}, token=tok)
        # one level per person: a private student's coaching page (cefr + the old free-text level) gets the same one
        meta = get_doc(tok, tu, "t-hubmeta") or {}
        for sid in meta.get("ids") or []:
            s = get_doc(tok, tu, "t-hub-" + sid)
            if s and s.get("uid") == u["uid"]:
                s["cefr"] = lv.replace("–", "-"); s["level"] = lv.replace("-", "–"); save(tok, tu, s, meta)
                print("coaching page too:", s.get("name"))
        print("ok", u.get("name"), lv); return
    if cmd in ("tz-check", "tz-send"):
        # clock changes in Chile or in a student's / club member's country (Noa, Dec 28 2026). tz-check only reads; tz-send queues the club messages once Noa approved the text (t-hubmeta.tzMsgOn)
        from zoneinfo import ZoneInfo
        CL = "America/Santiago"
        meta = get_doc(tok, tu, "t-hubmeta") or {}
        opt = [x for x in a[1:] if x]
        today = datetime.date.fromisoformat(opt[0]) if opt and cmd == "tz-check" else datetime.datetime.now(ZoneInfo(CL)).date()
        rep = tz_report(tok, tu, meta, today, 21 if cmd == "tz-check" else 4)
        if cmd == "tz-check":
            print(json.dumps(rep, ensure_ascii=False, indent=1)); return
        if not meta.get("tzMsgOn"):
            print("off: Noa hasn't approved the club messages yet (t-hubmeta.tzMsgOn)"); return
        sent = dict(meta.get("tzSent") or {}); q = list(meta.get("noaMsgQueue") or []); n = []
        for c in rep["club"]:
            key = c["uid"] + "_" + c["date"]
            if key in sent: continue
            q.append({"uid": c["uid"], "name": c["name"], "text": c["text"]}); sent[key] = today.isoformat(); n.append(c["name"])
        if n:
            m = get_doc(tok, tu, "t-hubmeta") or {}
            m["noaMsgQueue"] = q; m["tzSent"] = {k: v for k, v in sent.items() if v >= (today - datetime.timedelta(days=400)).isoformat()}
            m["at"] = datetime.datetime.now(datetime.timezone.utc).isoformat()
            set_doc(tok, tu, "t-hubmeta", m)
        print(json.dumps({"queued": n}, ensure_ascii=False)); return
    if cmd == "tz-add":
        # tz-add '{"name","email","tz","country","kind":"prospect"|"club"}': remember someone's time zone (from the kickoff booking); add-student copies it when they join
        from zoneinfo import ZoneInfo
        d = json.loads(a[1]); ZoneInfo(d["tz"]); em = norm_email(d.get("email") or "")
        if not em: raise SystemExit("tz-add needs the email")
        m = get_doc(tok, tu, "t-hubmeta") or {}
        L = [x for x in (m.get("tzPeople") or []) if norm_email(x.get("email") or "") != em]
        L.append({"name": d.get("name", ""), "email": em, "tz": d["tz"], "country": d.get("country", ""), "kind": d.get("kind") or "prospect", "at": datetime.date.today().isoformat()})
        m["tzPeople"] = L[-200:]; m["at"] = datetime.datetime.now(datetime.timezone.utc).isoformat()
        set_doc(tok, tu, "t-hubmeta", m); print("ok"); return
    if cmd == "backup":  # full copy of everything Noa's account can read, to a folder of JSON files
        out = a[1] if len(a) > 1 else "backup"; os.makedirs(out, exist_ok=True)
        TOP = {"users": ["data"], "roles": [], "access": [], "accessRequests": [], "inbox": ["msgs"], "park": ["hearts"],
               "clubPosts": ["comments"], "clubImgs": [], "clubActivity": [], "clubPublic": [], "clubProfiles": [], "clubStats": [],
               "clubVotes": [], "clubNotes": [], "clubAccess": [], "clubReports": [], "dms": ["msgs"]}
        def lst(path):
            docs, pt = [], ""
            while True:
                try: r = http("GET", f"{BASE}/{path}?pageSize=300" + (f"&pageToken={pt}" if pt else ""), token=tok)
                except SystemExit as e:
                    if "HTTP 403" in str(e): return None
                    raise
                docs += (r or {}).get("documents", []); pt = (r or {}).get("nextPageToken")
                if not pt: return docs
        total, skipped = 0, []
        for col, subs in TOP.items():
            ds = lst(col)
            if ds is None: skipped.append(col); continue
            res = []
            for d in ds:
                item = {"name": d["name"].split("/documents/")[1], "fields": d.get("fields", {}), "updateTime": d.get("updateTime")}
                for sub in subs:
                    sd = lst(item["name"] + "/" + sub)
                    if sd: item[sub] = [{"name": x["name"].split("/documents/")[1], "fields": x.get("fields", {}), "updateTime": x.get("updateTime")} for x in sd]; total += len(sd)
                res.append(item)
            total += len(res)
            with open(os.path.join(out, col + ".json"), "w") as f: json.dump(res, f, ensure_ascii=False, indent=0, sort_keys=True)
        # Noa's private-student hub (the helper can read these one by one, not list the folder)
        meta = get_doc(tok, tu, "t-hubmeta") or {}; hub = {"t-hubmeta": meta}
        for sid in meta.get("ids", []):
            d = get_doc(tok, tu, "t-hub-" + sid)
            if d is not None: hub["t-hub-" + sid] = d
        total += len(hub)
        with open(os.path.join(out, "private-students.json"), "w") as f: json.dump(hub, f, ensure_ascii=False, indent=0, sort_keys=True)
        print(f"ok {total} documents" + (f"; no access to: {', '.join(skipped)}" if skipped else "")); return
    if cmd == "club-sample":  # the sample class recording shown to people who aren't in the club yet; '{}' removes it
        e = json.loads(a[1]) if len(a) > 1 else {}
        http("PATCH", f"{BASE}/clubPublic/sample", {"fields": {"json": {"stringValue": json.dumps(e, ensure_ascii=False)}}}, token=tok); print("ok"); return
    if cmd == "levels":  # level Noa set (roles.lv) next to what each Hibi member's own data says, for the weekly level check
        users = http("GET", f"{BASE}/users?pageSize=300", token=tok) or {}
        roles = {}
        for d in (http("GET", f"{BASE}/roles?pageSize=300", token=tok) or {}).get("documents", []):
            f = d.get("fields", {}); roles[d["name"].split("/")[-1]] = (f.get("lv") or {}).get("stringValue", "")
        MODN = {"ps": "past simple", "pp": "present perfect", "prs": "present simple", "th": "there is / there are", "ing": "verb + -ing", "cou": "could vs was able to", "iq": "indirect questions", "fut": "talking about the future", "pcc": "past continuous vs present perfect continuous", "get": "the verb get", "wo": "word order and object pronouns", "ed": "-ed endings", "int": "job interviews", "sa": "short answers", "art": "articles: a, an, the", "cond": "conditionals", "pspp": "past simple vs present perfect", "prep": "prepositions", "cw": "confused words", "vex": "everyday expressions", "vph": "everyday phrasal verbs", "vtr": "travel", "vwk": "english at work", "vpr": "more word pairs", "vpt": "pets and animals", "vmt": "meetings and workshops", "vhl": "health and medical words", "prc": "present continuous", "mod": "modal verbs", "cmp": "comparatives and superlatives", "qty": "some, any, much, many", "pf": "past perfect and telling stories", "pas": "the passive", "rel": "relative clauses", "rep": "reported speech"}
        out = []
        for d in users.get("documents", []):
            uid = d["name"].split("/")[-1]; f = d.get("fields", {}); g = lambda k: (f.get(k) or {}).get("stringValue", "")
            if uid == tu: continue
            def rd(k):
                try: return get_doc(tok, uid, k)
                except SystemExit: return None
            my, beg, mods = rd("ncs-mylevel"), rd("ncs-level"), rd("ncs-mods") or {}
            ms = {}
            for k, v in (mods or {}).items():
                if isinstance(v, dict) and (v.get("b") or {}):
                    best = v.get("b") or {}; ms[MODN.get(k, k)] = {"stagesDone": len(best), "bestScores": best, "reached": v.get("r")}
            out.append({"name": g("name"), "email": g("email"), "setByNoa": roles.get(uid, ""), "theirChoice": (my or {}).get("lv", "") if isinstance(my, dict) else "",
                        "choiceSource": (my or {}).get("src", "") if isinstance(my, dict) else "", "levelCheckScore": (my or {}).get("score") if isinstance(my, dict) else None,
                        "beginnerMode": beg == "beginner", "modules": ms})
        print(json.dumps(sorted(out, key=lambda x: x["name"].lower()), ensure_ascii=False, indent=1)); return
    if cmd == "stoic-add":  # one Daily Stoic entry {"d","title","idea","todo"}; replaces the same date
        e = json.loads(a[1]); m = get_doc(tok, tu, "t-hubmeta") or {}
        L = [x for x in (m.get("stoic") or []) if x.get("d") != e["d"]] + [e]
        m["stoic"] = sorted(L, key=lambda x: x["d"])[-60:]
        set_doc(tok, tu, "t-hubmeta", m)
        # members who turned on "Daily Stoic" in Settings read this copy (Home, at the top)
        http("PATCH", f"{BASE}/clubPublic/stoic", {"fields": {"json": {"stringValue": json.dumps({"list": m["stoic"][-14:]}, ensure_ascii=False)}}}, token=tok)
        print("ok", len(m["stoic"])); return
    if cmd == "set-meta":
        m = get_doc(tok, tu, "t-hubmeta") or {}
        upd = json.loads(a[1]); m.update(upd); m["at"] = datetime.datetime.now(datetime.timezone.utc).isoformat()
        set_doc(tok, tu, "t-hubmeta", m)
        if "upcoming" in upd:
            publish_all(tok, tu, m)  # students see their next class
        print("ok"); return
    sid = a[1]
    s = get_doc(tok, tu, "t-hub-" + sid)
    if s is None:
        raise SystemExit(f"No hub student '{sid}'")
    if cmd == "get":
        print(json.dumps(s, ensure_ascii=False, indent=1)); return
    raw = a[2] if len(a) > 2 and cmd not in ("resources", "del-report", "activity") else ""
    if raw == "-":
        raw = sys.stdin.read()          # json from stdin (avoids shell quoting trouble with apostrophes)
    elif raw.startswith("@"):
        raw = open(raw[1:], encoding="utf-8").read()   # json from a file: @/tmp/report.json
    data = json.loads(raw) if raw else {}
    if cmd == "merge":
        s.update(data); save(tok, tu, s); print("ok"); return
    if cmd == "add-payment":
        # {"date":"YYYY-MM-DD","what":"2nd half of pack 36","clp":112200,"usd":null,"method":"transfer","pack":"<pack id or empty>","paid":"full|half|"}
        amt = data.get("clp")
        if any(p.get("date") == data["date"] and (p.get("clp") == amt or not amt) for p in s.get("payments", [])):
            print("skip: a payment on that date with that amount is already there"); return
        pay = {"id": rid(), "date": data["date"], "what": data.get("what", "Payment"), "clp": amt,
               "amount": ("$" + format(int(amt), ",").replace(",", ".")) if amt else (("US$" + str(data["usd"])) if data.get("usd") else ""),
               "cur": "USD" if data.get("usd") and not amt else "CLP", "method": data.get("method", "transfer"), "src": "nightly"}
        if data.get("usd") and not amt:
            pay["usd"] = data["usd"]
        s.setdefault("payments", []).append(pay)
        if data.get("pack") and data.get("paid"):
            for p in s.get("packs", []):
                if p.get("id") == data["pack"]:
                    p["paid"] = data["paid"]
        save(tok, tu, s); print("ok"); return
    if cmd == "add-guide":
        g = {"title": data.get("title", "Guide"), "url": data["url"], "date": data.get("date") or datetime.date.today().isoformat()}
        # "recap" = a class recap / class notes (Class Recaps folder); "guide" = a study guide (Study Guides folder)
        kind = (data.get("kind") or "").lower()
        if kind not in ("recap", "guide"):
            kind = "recap" if re.search(r"recap|class notes|notes from|resumen", g["title"], re.I) else "guide"
        g["kind"] = kind
        old = next((x for x in s.get("guides", []) if x.get("url") == g["url"]), None)
        if old:
            if data.get("kind") and old.get("kind") != g["kind"]:
                old["kind"] = g["kind"]; save(tok, tu, s); print("ok: kind updated"); return
            print("skip: guide already listed"); return
        s.setdefault("guides", []).append(g); save(tok, tu, s); print("ok"); return
    if cmd == "set-map":
        old = s.get("map") or {}
        m = {k: data.get(k) for k in ("date", "level", "where", "power", "focus", "route", "goal", "routine", "how", "dayone", "reviews", "from", "first") if data.get(k) not in (None, "", [])}
        m["focus"] = (m.get("focus") or [])[:3]
        m["reviewed"] = [d for d in old.get("reviewed", []) if d in (m.get("reviews") or [])]
        s["map"] = m; save(tok, tu, s)
        print(json.dumps({"ok": True, "link": SITE + "?map#coaching", "onHibi": bool(s.get("uid"))})); return
    if cmd == "set-recap":
        # mini recap of the latest class, shown on the student's My coaching page
        if s.get("recap") and (s["recap"].get("date") or "") > data.get("date", ""):
            print("skip: a newer recap is already there"); return
        s["recap"] = {"date": data["date"], "summary": data.get("summary", ""),
                      "talked": [t for t in data.get("talked", []) if t][:6],
                      "vocab": [{"w": w["w"], "tr": w.get("tr", ""), "ex": w.get("ex", "")} for w in data.get("vocab", []) if w.get("w")][:10],
                      "homework": data.get("homework", ""), "heads": [t for t in data.get("heads", []) if t][:4]}
        save(tok, tu, s); print("ok"); return
    if cmd == "resources":
        # resources <id> add|remove <key>   (keys: fabulang chatterbox simplified tedideas tedtalks slow)
        op, key = a[2], a[3]
        if key not in RES_KEYS:
            print("unknown key; use one of", RES_KEYS); return
        cur = res_keys(s)
        if op == "add" and key not in cur: cur.append(key)
        elif op == "remove" and key in cur: cur.remove(key)
        else:
            print("no change:", cur); return
        s["res"] = [k for k in RES_KEYS if k in cur]; save(tok, tu, s); print("ok", s["res"]); return
    if cmd == "activity":  # what a student did on Hibi between two dates (for progress reports)
        d0, d1 = a[2][:10], a[3][:10]
        if not s.get("uid"):
            print(json.dumps({"onHibi": False}, ensure_ascii=False)); return
        u = s["uid"]
        def rd(k):
            try: return get_doc(tok, u, k)
            except SystemExit: return None
        def nd(k):
            m = re.match(r"^(\d{4})-(\d{1,2})-(\d{1,2})$", str(k)); return f"{m[1]}-{int(m[2]):02d}-{int(m[3]):02d}" if m else str(k)
        t0 = int(datetime.datetime.fromisoformat(d0).timestamp() * 1000); t1 = int((datetime.datetime.fromisoformat(d1) + datetime.timedelta(days=1)).timestamp() * 1000)
        usage = {nd(k): v for k, v in (rd("ncs-usage") or {}).items() if d0 <= nd(k) <= d1}
        PN = {"words": "My words", "quiz": "Practice", "coaching": "My coaching", "classnotes": "My class notes", "notes": "Home", "park": "Buddy park", "club": "Club", "translate": "Translator", "flash": "Flashcards", "grammar": "Grammar"}
        pages = {}
        for v in usage.values():
            for k, n in (v or {}).items():
                if k.startswith("p:"): nm = PN.get(k[2:], "Grammar: " + k[2:]); pages[nm] = pages.get(nm, 0) + n
        words = rd("ncs-words") or []
        # words they saved themselves: not imports (from their sheet, or many saved in the same instant)
        sheetw = {norm_name(w.get("w", "")).replace(" ", "") for w in s.get("words", [])}
        same = {}
        for w in words:
            if isinstance(w, dict): same[int(w.get("t") or 0)] = same.get(int(w.get("t") or 0), 0) + 1
        mine = [w for w in words if isinstance(w, dict) and w.get("src") != "sheet" and t0 <= int(w.get("t") or 0) < t1
                and same.get(int(w.get("t") or 0), 0) < 5 and norm_name(w.get("w", "")).replace(" ", "") not in sheetw
                and not re.match(r"^(leverage|drawbacks)\b", str(w.get("w", "")).strip(), re.I)]   # the sheet template's two examples
        prog = rd("ncs-lesson-prog") or {}
        les = []
        for L in s.get("lessons") or []:
            if not (d0 <= str(L.get("date", ""))[:10] <= d1) and L.get("id") not in prog: continue
            p = prog.get(L.get("id")) or {}
            ok = sum(1 for v in (p.get("ok") or {}).values() if v is True); tried = len([1 for v in (p.get("ans") or {}).values() if v not in ("", [""], None)])
            les.append({"date": L.get("date"), "title": L.get("title", ""), "kind": L.get("kind", ""), "answered": tried, "right": ok, "done": bool(p.get("done"))})
        mods = {}
        for k, v in (rd("ncs-mods") or {}).items():
            if isinstance(v, dict) and (v.get("b") or {}): mods[k] = {"stagesDone": len(v["b"]), "bestScores": v["b"]}
        fc = rd("ncs-fc") or {}
        pt = rd("ncs-ptime") or {}
        out = {"onHibi": True, "from": d0, "to": d1, "daysActive": len([d for d, v in usage.items() if v]),
               "pages": dict(sorted(pages.items(), key=lambda x: -x[1])), "aiHelps": sum(int((v or {}).get("ai") or 0) for v in usage.values()),
               "wordsTotal": len(words), "wordsSavedThisPeriod": len(mine), "wordsSavedExamples": [w.get("w") for w in mine[-8:]],
               "recaps": les, "modules": mods, "flashcardsPracticed": len({str(k).split("~")[0] for k in fc}),
               "minutesOnHibiTotal": round((pt.get("s") or 0) / 60), "note": "Use this for the 'hibi' lines only where it's meaningful for this student; never shame low use."}
        print(json.dumps(out, ensure_ascii=False, indent=1)); return
    if cmd == "add-report":
        r = clean_report(data)
        reps = [x for x in (s.get("reports") or []) if x.get("id") != r["id"]]
        replaced = len(reps) != len(s.get("reports") or [])
        reps.append(r); reps.sort(key=lambda x: x.get("to", ""))
        s["reports"] = reps; save(tok, tu, s)
        print(json.dumps({"ok": True, "replaced": replaced, "id": r["id"], "link": report_link(r["id"]),
                          "onHibi": bool(s.get("uid")),
                          "note": "" if s.get("uid") else "This student isn't linked to a Hibi account yet, so they can't see it until they sign in. Use the Google Doc fallback for the email."}, ensure_ascii=False)); return
    if cmd == "add-lesson":
        # a class recap / study guide hosted on Hibi with interactive exercises (replaces the Google Doc when the student is on Hibi)
        L = clean_lesson(data)
        ls = [x for x in (s.get("lessons") or []) if x.get("id") != L["id"]]
        replaced = len(ls) != len(s.get("lessons") or [])
        ls.append(L); ls.sort(key=lambda x: x.get("date", "")); s["lessons"] = ls[-40:]
        if data.get("replacesUrl"):
            _rid = re.search(r"/d/([\w-]{20,})", data["replacesUrl"]); _rid = _rid.group(1) if _rid else None
            s["guides"] = [g for g in s.get("guides", []) if g.get("url") != data["replacesUrl"] and not (_rid and _rid in (g.get("url") or ""))]
        save(tok, tu, s)
        print(json.dumps({"ok": True, "replaced": replaced, "id": L["id"], "link": lesson_link(L["id"]), "onHibi": bool(s.get("uid")),
                          "exercises": sum(len(x["items"]) for x in L["exercises"]),
                          "note": "" if s.get("uid") else "This student isn't on Hibi yet: also make the Google Doc version and link that in the email."}, ensure_ascii=False)); return
    if cmd == "lessons":
        print(json.dumps([{"id": x["id"], "kind": x.get("kind"), "title": x.get("title"), "date": x.get("date"), "link": lesson_link(x["id"])} for x in s.get("lessons") or []], ensure_ascii=False)); return
    if cmd == "del-lesson":
        before = len(s.get("lessons") or [])
        s["lessons"] = [x for x in (s.get("lessons") or []) if x.get("id") != a[2]]
        if len(s["lessons"]) == before:
            print("no lesson with id", a[2]); return
        save(tok, tu, s); print("ok"); return
    if cmd == "reports":
        print(json.dumps([{"id": x["id"], "from": x.get("from"), "to": x.get("to"), "sessions": x.get("sessions"), "link": report_link(x["id"])} for x in s.get("reports") or []], ensure_ascii=False)); return
    if cmd == "del-report":
        before = len(s.get("reports") or [])
        s["reports"] = [x for x in (s.get("reports") or []) if x.get("id") != a[2]]
        if len(s["reports"]) == before:
            print("no report with id", a[2]); return
        save(tok, tu, s); print("ok"); return
    if cmd == "add-doc":
        # Noa-only document link (Notion lesson plan etc.) on the student's hub page; students never see these
        d = {"title": data.get("title", "Document"), "url": data["url"], "date": data.get("date") or datetime.date.today().isoformat()}
        if any(x.get("url") == d["url"] for x in s.get("docs", [])):
            print("skip: already listed"); return
        s.setdefault("docs", []).append(d); save(tok, tu, s); print("ok"); return
    if cmd == "set-focus":
        s["focus"] = data.get("focus", s.get("focus", ""))
        if data.get("objective"):
            s["objective"] = data["objective"]
        save(tok, tu, s); print("ok"); return
    if cmd == "add-words":
        have = {norm_name(w.get("w", "")).replace(" ", "") for w in s.get("words", [])}
        # Dec 14 2026 (Noa): Pascal's whole word list once landed in Noelia's notebook. Guard: if most of the NEW words in this batch
        # already belong to ONE other student, it's almost surely the wrong student's sheet: refuse (add --force as the last argument if it's really right).
        # Also skip the 2 example rows every English Journey sheet starts with.
        TEMPLATE = {"leverage", "drawbacks"}
        data = [w for w in data if norm_name(w.get("w", "")).split(" (")[0].split("(")[0].strip() not in TEMPLATE]
        fresh = {norm_name(w.get("w", "")).replace(" ", "") for w in data} - have - {""}
        if len(fresh) >= 3 and "--force" not in a:
            for o in list_students(tok, tu):
                if o.get("id") == sid:
                    continue
                theirs = {norm_name(w.get("w", "")).replace(" ", "") for w in o.get("words", [])}
                hit = fresh & theirs
                if len(hit) >= 3 and len(hit) >= 0.6 * len(fresh):
                    print(json.dumps({"error": f"refused: {len(hit)} of these {len(fresh)} new words are already {o.get('name') or o.get('id')}'s words. Wrong student's sheet? Nothing was added. If it's really right, run again with --force at the end."}, ensure_ascii=False))
                    sys.exit(1)
        now = int(datetime.datetime.now().timestamp() * 1000)
        added = []
        for w in data:
            k = norm_name(w.get("w", "")).replace(" ", "")
            if not k or k in have:
                continue
            have.add(k)
            s.setdefault("words", []).append({"w": w["w"].strip(), "tr": (w.get("tr") or "").strip(), "ex": (w.get("ex") or "").strip(), "t": now})
            added.append(w["w"])
        # also copy new sheet words straight into the student's My notebook on Hibi (same rule as the Private students page:
        # once each, so a word they delete there stays deleted), so it doesn't wait until Noa opens that page
        pushed = []
        if s.get("uid"):
            try:
                cur = get_doc(tok, s["uid"], "ncs-words")
                cur = cur if isinstance(cur, list) else []
                inbook = {norm_name(str((w or {}).get("w", ""))).replace(" ", "") for w in cur if isinstance(w, dict)}
                done = {norm_name(x).replace(" ", "") for x in (s.get("pushedWords") or [])}
                todo = [w for w in s.get("words", []) if w.get("w") and norm_name(w["w"]).replace(" ", "") not in inbook | done]
                if todo:
                    now2 = int(datetime.datetime.now().timestamp() * 1000)
                    for i, w in enumerate(todo):
                        cur.append({"id": format(now2, "x") + format(i, "x") + format(random.randint(0, 46655), "x"), "w": w["w"].strip(), "m": (w.get("tr") or "").strip(), "e": (w.get("ex") or "").strip(), "t": now2, "src": "sheet"})
                    set_doc(tok, s["uid"], "ncs-words", cur)
                    s["pushedWords"] = (s.get("pushedWords") or []) + [w["w"] for w in todo]; pushed = [w["w"] for w in todo]; added = added or ["(notebook only)"]
            except SystemExit:
                pass
        if added:
            save(tok, tu, s)
        print(json.dumps({"added": [a for a in added if a != "(notebook only)"], "toNotebook": pushed}, ensure_ascii=False)); return
    if cmd == "set-zrecs":  # this student's Zoom class recordings: [{"date","url","until","min","title"}] (newest last); replaces the list
        L = json.loads(a[2]) if a[2].strip().startswith("[") else json.load(open(a[2].lstrip("@")))
        s["zrecs"] = sorted([{"date": str(r.get("date", ""))[:10], "url": r["url"], "until": str(r.get("until", ""))[:10], "min": int(r.get("min") or 0), "title": str(r.get("title", ""))[:120]} for r in L if r.get("url")], key=lambda r: r["date"])[-12:]
        save(tok, tu, s); print("ok", len(s["zrecs"])); return
    if cmd in ("add-class", "add-note"):
        if cmd == "add-class":
            if any(c.get("kind") != "note" and c.get("date") == data["date"] for c in s.get("classes", [])):
                print("skip: a class on", data["date"], "is already logged"); return
            p = cur_pack(s)
            pack = data.get("pack") or (p["id"] if p else "")
            pk = next((x for x in s.get("packs", []) if x["id"] == pack), None)
            hour = data.get("hour", "")
            if (pk and pk.get("allStd") or s.get("alwaysStd")) and hour:
                hour = "Standard"  # first Pack Básico, or a student who always pays standard (Laura, José)
                if data.get("credits") == 4:
                    data["credits"] = 3
            att = data.get("att") or "Present"
            cr = data.get("credits")
            if cr is None and s.get("kind") != "trueque" and att in COUNTS and not (pk and pk.get("unit") == "classes"):
                cr = 4 if hour == "Priority" else 3 if hour == "Standard" else None
            if att == "Cancelled on time":
                cr = 0
            item = {"id": rid(), "kind": "class", "date": data["date"], "dateText": "", "topics": data.get("topics", ""), "homework": data.get("homework", ""),
                    "att": att, "hour": hour, "credits": cr, "pack": pack, "tab": "Class Log", "by": "nightly"}
        else:
            item = {"id": rid(), "kind": "note", "date": data.get("date", ""), "topics": data.get("topics", ""), "homework": "", "by": "nightly"}
        s.setdefault("classes", []).append(item)
        s["classes"].sort(key=lambda c: c.get("date") or "0")
        save(tok, tu, s)
        print(json.dumps({"ok": True, "student": summary(s)}, ensure_ascii=False)); return
    raise SystemExit("Unknown command " + cmd)


if __name__ == "__main__":
    main()
