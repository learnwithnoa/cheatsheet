# after ext patches: buddy.js cache version + What's new entry for the two new modules
import sys, re
p=sys.argv[1]; s=open(p,encoding="utf-8").read()
s=re.sub(r'buddy\.js\?v=\d+','buddy.js?v=113',s)
a='const CHANGELOG=[\n'
assert s.count(a)==1
if '2026-1113-mods' not in s:
    s=s.replace(a,a+'''  {id:"2026-1113-mods", date:"November 13, 2026", title:"Two new grammar modules", items:[
    ["💪","New: Could vs was able to","<b>I could swim</b> (always) vs <b>I was able to fix it</b> (that one time), <b>couldn't</b>, <b>will be able to</b>… 7 stages in <b>Practice → Grammar</b>. Finish it for a 🔑 golden key for your buddy.","quiz"],
    ["🏠","New: There is / there are","<b>hay, había, habrá</b> in English: <b>there is / there are</b>, <b>there was / there were</b>, <b>there will be</b>, negatives and questions. 7 short stages with Spanish help, in <b>Practice → Grammar</b>. Finish it for a 🏠 little house for your buddy.","quiz"]
  ]},
''',1)
open(p,"w",encoding="utf-8").write(s)
# Nov 13 evening: What's new for the club library / Instagram / bell window
s=open(p,encoding="utf-8").read()
if '2026-1113-clublib' not in s:
    s=s.replace(a,a+'''  {id:"2026-1113-clublib", date:"November 13, 2026", title:"Club Library filters and a smoother 🔔 window", items:[
    ["🎬","Library: filter by class","In <b>Club → Library</b>, tap <b>Deep Dive Monday</b>, <b>Wildcard Wednesday</b>, <b>Word Up Thursday</b> or <b>Free Talk Friday</b> to see only those recordings. The newest 8 show first, then <b>Show more</b>.","club"],
    ["📸","Instagram group, always at the top","The <b>Instagram group</b> button is back at the top right of the club page, on every tab.","club"],
    ["🔔","Notifications and Messages: one window","The 🔔 opens one window with two tabs, like Profile and Settings. The tabs always switch, and the 🔔 closes it again.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Nov 14: typing is safe from refreshes, practice feedback box fix
s=open(p,encoding="utf-8").read()
if '2026-1114-typing' not in s:
    s=s.replace(a,a+'''  {id:"2026-1114-typing", date:"November 14, 2026", title:"Your typing is safe", items:[
    ["✍️","No surprise refreshes","Hibi never refreshes by itself while you're typing or in the middle of a practice round. If you tap <b>Refresh</b> while writing a note, your text comes back.",""],
    ["💪","Clearer practice feedback","When an answer is wrong, the explanation is easy to read again (it was crossed out by mistake). Three <b>will be able to</b> questions in <b>Could vs was able to</b> are clearer now.","quiz"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Nov 15: fairer grammar answers
s=open(p,encoding="utf-8").read()
if '2026-1115-answers' not in s:
    s=s.replace(a,a+'''  {id:"2026-1115-answers", date:"November 15, 2026", title:"Fairer grammar practice", items:[
    ["✅","More right answers count","Noa checked every question in <b>Practice → Grammar</b>. If there's more than one correct answer (like <b>managed to</b> or <b>was able to</b>), they all count now, and some questions got a clearer time word (<b>yesterday</b>, <b>last night</b>…).","quiz"],
    ["👍","\\"That's also correct!\\"","Wrote something that's correct English but isn't the form the stage is practicing? It won't be marked wrong. Hibi tells you, and you can try the other form.","quiz"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Nov 15: sweep (phone + Word, windows)
s=open(p,encoding="utf-8").read()
if '2026-1115-sweep' not in s:
    s=s.replace(a,a+'''  {id:"2026-1115-sweep", date:"November 15, 2026", title:"Tidier top bar", items:[
    ["＋","Save words on your phone","The green <b>＋</b> button is now at the top on phones too, next to search. Tap it on any page to save a new word.",""],
    ["🪟","One window at a time","Music, timer, notifications, messages and your profile each open right under their own button, and opening one closes the others.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Nov 15: new address hibi.cl
s=open(p,encoding="utf-8").read()
if '2026-1115-domain' not in s:
    s=s.replace(a,a+'''  {id:"2026-1115-domain", date:"November 15, 2026", title:"Hibi has its own address: hibi.cl", items:[
    ["🏠","hibi.cl","Hibi now lives at <b>hibi.cl</b>. Old links still work and bring you here.",""],
    ["🔑","Sign in once more","Because the address is new, you may need to sign in again. All your notes, words and progress are saved to your account, so everything is still here.",""],
    ["📲","Installed the app?","If you added Hibi to your phone or computer, add it again from <b>hibi.cl</b> (Install the app, at the bottom of any page) and remove the old icon.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Nov 15: free 2-week club trial
s=open(p,encoding="utf-8").read()
if '2026-1115-trial' not in s:
    s=s.replace(a,a+'''  {id:"2026-1115-trial", date:"November 15, 2026", title:"Try the club free for 2 weeks", items:[
    ["🎁","Free 2-week trial","Not in Noa’s English Club yet? Open <b>Club</b> and tap <b>Try it free for 2 weeks</b>. No card needed: you get the classes, recordings and community wall right away.",""],
    ["💛","Then you decide","Your trial shows how many days are left at the top of the Club page. Want to stay? Tap <b>I want to stay</b> and Noa will help you join.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Nov 16: translator fallback
s=open(p,encoding="utf-8").read()
if '2026-1116-translate' not in s:
    s=s.replace(a,a+'''  {id:"2026-1116-translate", date:"November 16, 2026", title:"The translator always answers", items:[
    ["🌐","No more “busy”","When the smart translator is busy, the Translator now gives you a quick translation anyway, so you’re never stuck.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Nov 16: pet the buddy in the study room
s=open(p,encoding="utf-8").read()
if '2026-1116-studypet' not in s:
    s=s.replace(a,a+'''  {id:"2026-1116-studypet", date:"November 16, 2026", title:"Pet your buddy while you study", items:[
    ["🎧","Study room","In the music window, tap your buddy to pet it. Tap anywhere else in the room to play or pause the music.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Nov 16: Noa's notes in the bell
s=open(p,encoding="utf-8").read()
if '2026-1116-kudosbell' not in s:
    s=s.replace(a,a+'''  {id:"2026-1116-kudosbell", date:"November 16, 2026", title:"Notes from Noa in your notifications", items:[
    ["💌","Easier to find","Little notes from Noa now also appear in your 🔔 notifications, with a <b>Reply to Noa</b> button that opens your chat with him. Tap ✕ to hide one (you can still find it under <b>See all</b>).",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Nov 16: club payments on Hibi (v2.0)
s=open(p,encoding="utf-8").read()
if '2026-1116-clubpay' not in s:
    s=s.replace(a,a+'''  {id:"2026-1116-clubpay", date:"November 16, 2026", title:"Hibi 2.0: the club lives here now", items:[
    ["💛","Your membership, on Hibi","Noa's English Club is leaving Skool. Club members keep their same price and switch at the top of the <b>Club</b> page: your first payment waits until the day Skool would have charged you, so you never pay twice.",""],
    ["💳","Pesos or dollars","Pay with <b>Mercado Pago</b> in pesos or <b>PayPal</b> in US dollars. You can see, change or cancel your membership anytime on Hibi.",""],
    ["🔖","New address","Hibi lives at <b>hibi.cl</b> now. If you installed the app on your phone, install it again from hibi.cl.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Nov 16: unread message emails
s=open(p,encoding="utf-8").read()
if '2026-1116-mailnotif' not in s:
    s=s.replace(a,a+'''  {id:"2026-1116-mailnotif", date:"November 16, 2026", title:"Never miss a message", items:[
    ["📧","A little email if a message waits","If someone sends you a message on Hibi and it waits unread for 12 hours, Hibi sends you one short email so you don't miss it. Never more than one a day. You can turn it off in Settings.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Nov 16: community count, polls in the post box
s=open(p,encoding="utf-8").read()
if '2026-1116-community' not in s:
    s=s.replace(a,a+'''  {id:"2026-1116-community", date:"November 16, 2026", title:"Community: see what's new", items:[
    ["🔢","New posts counter","The <b>Community</b> tab shows how many posts and comments you haven't seen. They count as read as you scroll past them, or tap <b>Mark all as read</b>.",""],
    ["📊","Polls in the post box","To start a poll, tap <b>📊 Poll</b> right in the box where you write a post.",""],
    ["🎬","Library: Show less","After <b>Show more</b> in the Library, tap <b>Show less</b> to keep the list short.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Nov 16: Daily Stoic for members (optional)
s=open(p,encoding="utf-8").read()
if '2026-1116-stoic' not in s:
    s=s.replace(a,a+'''  {id:"2026-1116-stoic", date:"November 16, 2026", title:"A little Stoic idea each day", items:[
    ["🏛️","Daily Stoic (optional)","Want one short idea a day from the Stoics, with a small thing to try? Turn on <b>🏛️ Daily Stoic on Home</b> in <b>Settings</b>, and it shows up at the top of Home. It's off unless you turn it on.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Nov 16: react to messages
s=open(p,encoding="utf-8").read()
if '2026-1116-dmreact' not in s:
    s=s.replace(a,a+'''  {id:"2026-1116-dmreact", date:"November 16, 2026", title:"React to messages", items:[
    ["❤️","Reactions in Messages","When someone sends you a message, tap the little <b>☺</b> next to it and pick an emoji, or <b>double-tap</b> the message for a ❤️. Tap your reaction again to remove it.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Nov 17: grammar lessons (pilot)
s=open(p,encoding="utf-8").read()
if '2026-1117-lesson' not in s:
    s=s.replace(a,a+'''  {id:"2026-1117-lesson", date:"November 17, 2026", title:"Learn it first: grammar lessons", items:[
    ["📖","Present perfect lesson","Open <b>Practice → Present perfect</b> and you'll find a short lesson before the stages: <b>Basics</b> (how to make it and when to use it, with examples and common mistakes) and <b>Advanced</b> for B2–C1. Switch it to <b>Español</b> anytime. More topics coming soon.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Nov 17: lessons for every grammar module + advanced stages
s=open(p,encoding="utf-8").read()
if '2026-1117-lessons-all' not in s:
    s=s.replace(a,a+'''  {id:"2026-1117-lessons-all", date:"November 17, 2026", title:"Lessons for every grammar module + an Advanced stage", items:[
    ["📖","Learn it first, everywhere","Every grammar module now starts with a short lesson: <b>Basics</b> (A1–B1) and <b>Advanced</b> (B2–C1), in English or <b>Español</b>, with 🔊 examples and common mistakes.",""],
    ["⭐","Stage 8: Advanced","Each module has a new bonus stage for B2–C1. It opens when you pass stage 7 (or test out). You don't need it to finish the module.",""],
    ["🗂️","Verb tenses in one folder","In <b>Practice → Grammar</b>, the present simple, past simple and present perfect now live together in a <b>Verb tenses</b> folder, so the list stays tidy as more topics arrive.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Nov 17: advanced-stage buddy toys
s=open(p,encoding="utf-8").read()
if '2026-1117-advtoys' not in s:
    s=s.replace(a,a+'''  {id:"2026-1117-advtoys", date:"November 17, 2026", title:"New toys for your study buddy", items:[
    ["🎁","A toy for every Advanced stage","Pass the ⭐ Advanced stage of a grammar module and your buddy gets a new toy: ⏰ alarm clock, 📷 old camera, ✈️ paper plane, 🗺️ treasure map, 🥇 gold medal, 🎧 headphones and 🔭 telescope. See them all in your buddy's <b>Progress</b>.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Nov 17: focus mode menu button
s=open(p,encoding="utf-8").read()
if '2026-1117-focusmenu' not in s:
    s=s.replace(a,a+'''  {id:"2026-1117-focusmenu", date:"November 17, 2026", title:"Focus mode: a menu button", items:[
    ["☰","Change pages in focus mode","In focus mode there's now a <b>☰ Menu</b> button at the top left. It opens the menu on the side, so you can jump to another page without leaving focus mode.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Nov 17: indirect questions module
s=open(p,encoding="utf-8").read()
if '2026-1117-iq' not in s:
    s=s.replace(a,a+'''  {id:"2026-1117-iq", date:"November 17, 2026", title:"New grammar module: Indirect questions", items:[
    ["❓","Do you know where it is?","A new module in <b>Practice → Grammar</b> (B1+ and up) for polite questions like <i>Do you know where the station is?</i> (not <i>where is the station</i>). A short lesson, 6 stages, an ⭐ Advanced stage and a test out.",""],
    ["🧭","Two new toys","Finish it for a 🧭 <b>compass</b> for your study buddy, and pass its Advanced stage for a 🔍 <b>detective's magnifying glass</b>.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Nov 17: practice links
s=open(p,encoding="utf-8").read()
if '2026-1117-links' not in s:
    s=s.replace(a,a+'''  {id:"2026-1117-links", date:"November 17, 2026", title:"Links that take you to the right place", items:[
    ["🔗","The address follows you","When you open a grammar module, a Club tab or a page of My coaching, the address at the top changes too (like <b>hibi.cl/#quiz/grammar/past-simple</b> or <b>hibi.cl/#club/library</b>). Refresh, bookmark it or share it, and it opens right there.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Nov 17: switch to yearly
s=open(p,encoding="utf-8").read()
if '2026-1117-yearly' not in s:
    s=s.replace(a,a+'''  {id:"2026-1117-yearly", date:"November 17, 2026", title:"Switch to the yearly plan", items:[
    ["📅","Monthly member? You can switch to yearly","In <b>Club → Your membership</b>, tap <b>Switch to yearly</b>. The yearly plan costs half of 12 monthly payments. Your paid month stays as it is: the yearly payment starts the day it ends, and the monthly payments stop.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Nov 17: weekly goal 2.0 + translator starred
s=open(p,encoding="utf-8").read()
if '2026-1117-goal2' not in s:
    s=s.replace(a,a+'''  {id:"2026-1117-goal2", date:"November 17, 2026", title:"A weekly goal that fits you", items:[
    ["🎯","Choose your goal","In <b>Practice</b>, pick <b>Easy</b> (3 rounds), <b>Steady</b> (5) or <b>Strong</b> (8) a week. Bigger goal, bigger reward: up to +12 🍪 and +12 friendship.",""],
    ["📖","More things count","Reading a <b>Learn it first</b> lesson and saying phrases out loud now count toward your goal too, not only practice rounds.",""],
    ["🔥","Keep the streak","Do your goal 4 weeks in a row and your study buddy gets a <b>campfire</b>.",""],
    ["⭐","Translator, one click away","The Translator is now in your ★ Starred list in the menu. Don't need it there? Un-star it on its page.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
if '2026-1117-notebook' not in s:
    s=s.replace(a,a+'''  {id:"2026-1117-notebook", date:"November 17, 2026", title:"Meet My notebook", items:[
    ["📒","Words + class notes, together","<b>My words</b> and <b>My class notes</b> are now one place in the menu: <b>My notebook</b>. Nothing was lost.","words"],
    ["🗂️","Three tabs","<b>Aa Words</b> (everything you save), <b>✏️ Class notes</b> (write during class, ✨ Hibi finds the new words) and <b>📓 Summaries</b> (each week, summed up).","classnotes"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
if '2026-1117-world' not in s:
    s=s.replace(a,a+'''  {id:"2026-1117-world", date:"November 17, 2026", title:"Around the world today", items:[
    ["🌍","Little good news, every day","On your <b>Home</b> page: three small things happening in the world each day (a celebration, space or tech, and good news), presented by some random study buddies.","notes"],
    ["📖","Learn a word, read more","Tap the <b>underlined word</b> to learn it and save it, and tap a title to open the full story. Missed a day? Tap <b>‹ Yesterday</b>.","notes"],
    ["✏️","Make Home yours","Tap <b>✏️ Arrange</b> at the top of Home to move sections up or down, or hide the ones you don't need.","notes"],
    ["💛","Reactions everyone sees","React with 💛 🤯 😂 and see who else did. In the club you can now also tap the faces to see <b>who's going</b> to a class, who <b>enjoyed a recording</b>, and 👀 who reacted to a post or comment.","club"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
if '2026-1117-buddytalk' not in s:
    s=s.replace(a,a+'''  {id:"2026-1117-buddytalk", date:"November 17, 2026", title:"Your study buddy has more to say", items:[
    ["🐾","Smarter hellos","Your buddy now says something different each time: \\"welcome back\\" after a few days away, a reminder on club class days, Noa's recommended module, how close you are to your weekly goal, today's word and much more.",""],
    ["🔁","No more repeats","It won't say the same thing over and over, and it only says hi when you arrive, not every time you refresh.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Nov 17: Simple mode
s=open(p,encoding="utf-8").read()
if '2026-1117-simple' not in s:
    s=s.replace(a,a+'''  {id:"2026-1117-simple", date:"November 17, 2026", title:"Simple mode 🧩", items:[
    ["🧩","Less on the screen","Too much on Hibi? Turn on <b>Simple mode</b> in <b>Settings</b>: the menu shows only Home, My coaching, Club, My notebook and Practice, with bigger buttons, and Home starts with big buttons to get where you want to go.",""],
    ["☰","Everything is still there","Tap <b>☰ More</b> in the menu to see every page, and <b>Simple menu</b> to go back. Noa can turn it on for you, and you can always turn it off.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
if '2026-1117-fewer' not in s:
    s=s.replace(a,a+'''  {id:"2026-1117-fewer", date:"November 17, 2026", title:"Fewer pop-ups, tidier Settings", items:[
    ["🔕","Fewer of these pop-ups","Use Hibi a lot? Tap <b>See fewer of these</b> under this window to get one summary a week instead, or choose <b>Never</b> in Settings → Home &amp; notifications. Everything new is always listed in What's new.",""],
    ["⚙️","Tidier Settings","Settings now has clearer groups: Make Hibi easier, Look &amp; feel, Text &amp; reading, Focus &amp; comfort, and Home &amp; notifications.",""],
    ["⇄","Translator in Simple mode","Simple mode now has the <b>Translator</b> as one of its main buttons.","translate"],
    ["📒","Long word lists load faster","If you have lots of words, My notebook shows them 60 at a time. Scroll down and more appear by themselves (or tap <b>Show more words</b>). Search still looks through all of them.","words"],
    ["✨","Make it yours from the start","The welcome tour now lets new members pick their colors, text size, Simple mode and Calm mode right away. (You can replay the tour from <b>How this page works</b>.)",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Nov 18: future module + confusing word pairs (from Noa's Ideas to build)
s=open(p,encoding="utf-8").read()
if '2026-1118-future' not in s:
    s=s.replace(a,a+'''  {id:"2026-1118-future", date:"November 18, 2026", title:"New: the future, and confusing word pairs", items:[
    ["🔮","Talking about the future","A new module in <b>Practice → Grammar → Verb tenses</b> (B1 and up): when to use <i>will</i>, <i>going to</i>, <i>I'm meeting…</i> and <i>the train leaves at 7</i>. A short lesson, 6 stages, an ⭐ Advanced stage and a test out.",""],
    ["🔀","Confusing word pairs","A new word pack in <b>Practice → Word packs</b>: <i>fun or funny</i>, <i>say or tell</i>, <i>borrow or lend</i>, <i>lose or miss</i> and more.",""],
    ["🚀","Two new toys","Finish the future module for a 🔮 <b>crystal ball</b> for your study buddy, and pass its Advanced stage for a 🚀 <b>rocket</b>.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Nov 18: bullet lists on saved live boards
s=open(p,encoding="utf-8").read()
if '2026-1118-lbitems' not in s:
    s=s.replace(a,a+'''  {id:"2026-1118-lbitems", date:"November 18, 2026", title:"Easier-to-read live boards", items:[
    ["🧩","Lists on the live board","When a card on a class's <b>🧩 Live board</b> has a list (like the options in a game or the things a group chose), it now shows as bullet points, one per line, just like in class.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Nov 19: live board save buttons only on language; unread emails don't repeat
s=open(p,encoding="utf-8").read()
if '2026-1119-lbsave' not in s:
    s=s.replace(a,a+'''  {id:"2026-1119-lbsave", date:"November 19, 2026", title:"Smarter live boards", items:[
    ["🧩","Save only the useful stuff","On a class's <b>🧩 Live board</b>, <b>+ My notebook</b> now shows only on new expressions and useful phrases (not on game rules or instructions), and every phrase in a list has its own little <b>＋</b>.",""],
    ["📧","Fewer emails","If you get an email about an unread message, Hibi won't email you again until you've read it.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Nov 19: irregular verbs flashcards
s=open(p,encoding="utf-8").read()
if '2026-1119-irr' not in s:
    s=s.replace(a,a+'''  {id:"2026-1119-irr", date:"November 19, 2026", title:"Irregular verbs, all in one place", items:[
    ["🔁","Irregular verbs: all in one place","<b>Practice → Grammar → Irregular verbs</b> now has everything: pick <b>⭐ Essential</b> (the 60 you'll use every day) or <b>All</b>, then 🃏 flashcards in random order (✓ I knew it / ✗ Didn't know), a ✏️ quiz, the ⌨️ writing drill, and 📌 Review for the ones you missed. Hibi remembers your progress. You can also start from the buttons at the top of the Irregular verbs page.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Nov 19: grammar progress you can see
s=open(p,encoding="utf-8").read()
if '2026-1119-tries' not in s:
    s=s.replace(a,a+'''  {id:"2026-1119-tries", date:"November 19, 2026", title:"See all your practice, even without stars", items:[
    ["📜","Your tries","Every grammar module now shows your <b>best score, how many tries and when</b>, even if you didn't get a star yet, plus a <b>📜 Your tries</b> history at the bottom.",""],
    ["⏸","Stop and continue later","If you tap <b>Stop this round</b>, Hibi remembers where you were. Tap <b>Continue</b> to pick up from the same question.",""],
    ["🎓","Your test out score","The test out box shows your last score and how many more you need to pass. Stars: ★ 7/10 · ★★ 9/10 · ★★★ 10/10.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
s=open(p,encoding="utf-8").read()
if '2026-1119-duels' not in s:
    s=s.replace(a,a+'''  {id:"2026-1119-duels", date:"November 19, 2026", title:"Follow your duels", items:[
    ["⚔️","Your duels on Home","When you have a duel, <b>⚔️ Your duels</b> sits at the top of Home. Tap it to see the score, accept a challenge or check who you're waiting for.",""],
    ["🔔","Duel news in the bell","The 🔔 tells you when someone challenges you, accepts, takes the lead, when there's 1 day left and who won.",""],
    ["📜","Your past duels","Buddy park now keeps a list of your duels and results. After a practice round that counts for a duel, you'll see the new score.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
s=open(p,encoding="utf-8").read()
if '2026-1119-profpet' not in s:
    s=s.replace(a,a+'''  {id:"2026-1119-profpet", date:"November 19, 2026", title:"Profiles show your photo and your buddy", items:[
    ["🐾","Meet their buddy","A member's profile now shows the same photo as the members list, with their study buddy in the corner. Hover over it (or tap it on your phone) to see its name, friendship level, what it's wearing and more.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
s=open(p,encoding="utf-8").read()
if '2026-1119-fchow' not in s:
    s=s.replace(a,a+'''  {id:"2026-1119-fchow", date:"November 19, 2026", title:"How to use flashcards", items:[
    ["💡","Flashcard tips","Flashcards now have a short <b>💡 How to use flashcards</b> guide: try to remember before you flip, be honest with ✓ / ✗, and a word is learned after ✓ 3 times in a row. Close it once and it stays closed.","quiz"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
s=open(p,encoding="utf-8").read()
if '2026-1119-editgif' not in s:
    s=s.replace(a,a+'''  {id:"2026-1119-editgif", date:"November 19, 2026", title:"Edit your GIFs and photos", items:[
    ["✏️","Fix a post after you share it","Tap ✏️ on your post, comment or weekly challenge answer to change the text, remove a photo, or remove or change the GIF.","club"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
s=open(p,encoding="utf-8").read()
if '2026-1120-autofill' not in s:
    s=s.replace(a,a+'''  {id:"2026-1120-autofill", date:"November 20, 2026", title:"Choose what Hibi fills in for your words", items:[
    ["⚙️","Auto-fill, your way","When you save a word, Hibi fills in the Spanish, a simple meaning, the word type, how to say it and an example by itself. In <b>My notebook</b>, tap <b>⚙️ Auto-fill</b> to choose which ones (untick <b>Example sentence</b> if you like writing your own).","words"],
    ["✨","Only when something's missing","The <b>✨ Fill in missing details</b> button now shows up only when some of your words are missing something, with how many.","words"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
s=open(p,encoding="utf-8").read()
if '2026-1121-esp' not in s:
    s=s.replace(a,a+'''  {id:"2026-1121-esp", date:"November 21, 2026", title:"New: English for Specific Purposes 🎯", items:[
    ["👔","Job interviews","A new section in <b>Practice</b>: <b>English for Specific Purposes</b>. The first module is <b>Job interviews</b>: 8 stages with the English you need for any interview (talking about your experience, results, stories, strengths and weaknesses, “what would you do if…”, buying time and your questions at the end).","quiz"],
    ["🎤","Practice interview","Answer 12 real interview questions in writing and Hibi checks your <b>English</b>: mistakes, a more natural version and useful phrases. It never judges the content, because that depends on your job.","quiz"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
s=open(p,encoding="utf-8").read()
if '2026-1122-sweep' not in s:
    s=s.replace(a,a+'''  {id:"2026-1122-sweep", date:"November 22, 2026", title:"Small fixes and tidy-ups", items:[
    ["🎤","Interview practice counts","Each question you check in the <b>🎤 Practice interview</b> now counts as a round for your weekly goal (once per question each week).","quiz"],
    ["✏️","Clearer class notes","The help text in <b>My notebook → Class notes</b> now matches how it works: write in the box, <b>Save draft</b> during class, then <b>Move to my notes</b>.","classnotes"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
s=open(p,encoding="utf-8").read()
if '2026-1122-duels-all' not in s:
    s=s.replace(a,a+'''  {id:"2026-1122-duels-all", date:"November 22, 2026", title:"Duels for everyone ⚔️", items:[
    ["⚔️","Duel anyone on Hibi","You don't need to be in the club anymore: everyone on Hibi can challenge anyone else to a 7-day duel. Tap someone's buddy in the <b>Buddy park</b>, then <b>⚔️ Duel</b>.","park"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
s=open(p,encoding="utf-8").read()
if '2026-1123-simple-search' not in s:
    s=s.replace(a,a+'''  {id:"2026-1123-simple-search", date:"November 23, 2026", title:"Search in Simple mode 🔎", items:[
    ["🔎","Search is back in Simple mode","If you use <b>Simple mode</b>, the search bar at the top is back, so you can find your words, lessons and practice in a second.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
s=open(p,encoding="utf-8").read()
if '2026-1123-wordnums' not in s:
    s=s.replace(a,a+'''  {id:"2026-1123-wordnums", date:"November 23, 2026", title:"Numbered words 🔢", items:[
    ["🔢","Every word has a number","In <b>My notebook</b>, each word now shows a number like <b>#65</b> (#1 is the first word you saved). Want Noa to look at a word? Just tell him the number. You can also type <b>#65</b> in the search box to find it.","words"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
s=open(p,encoding="utf-8").read()
if '2026-1123-print' not in s:
    s=s.replace(a,a+'''  {id:"2026-1123-print", date:"November 23, 2026", title:"Print a whole module 🖨️", items:[
    ["🖨️","Print it or save it as a PDF","Like studying on paper? Open any grammar module (or Job interviews) and tap <b>🖨️ Print or save as PDF</b> at the top. You get the whole thing: the 📖 Learn it lesson (basics and advanced), every stage with a line to write your answer, the final test and an answer key at the end.","quiz"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
s=open(p,encoding="utf-8").read()
if '2026-1123-board-undo' not in s:
    s=s.replace(a,a+'''  {id:"2026-1123-board-undo", date:"November 23, 2026", title:"Live board words, tidier 🧩", items:[
    ["↩️","See what you saved (and undo it)","On a class's <b>🧩 Live board</b>, <b>＋ Save all</b> now shows exactly which words went to My notebook, with an <b>Undo</b> button if you change your mind.","club"],
    ["📚","Each recording has its own words","In the Club <b>Library</b>, a recording now shows the words from <i>that</i> class (from its live board), not the same list for the whole week.","club"],
    ["🌈","Colors that mean something","Words are colored by type, the same everywhere on Hibi (My notebook, flashcards, word packs, the word look-up, and the word cards in the Library and podcast): 🔴 nouns, 🟠 verbs, 🟡 phrasal verbs, 🟢 adjectives, 🩵 adverbs, 🟣 expressions. In My notebook you can also sort your words by <b>🌈 Type of word</b>.","words"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
s=open(p,encoding="utf-8").read()
if '2026-1123-park-active' not in s:
    s=s.replace(a,a+'''  {id:"2026-1123-park-active", date:"November 23, 2026", title:"A livelier Buddy park 🌳", items:[
    ["🌳","Only buddies people are visiting","The <b>Buddy park</b> now shows the buddies of people who've been on Hibi in the last 30 days, so it's easier to find someone to send love to or challenge to a duel. Away for a while? Your buddy comes back to the park as soon as you open Hibi.","park"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
s=open(p,encoding="utf-8").read()
if '2026-1123-fill-retry' not in s:
    s=s.replace(a,a+'''  {id:"2026-1123-fill-retry", date:"November 23, 2026", title:"Auto-fill tries again ✨", items:[
    ["✨","If a word didn't get its details","Sometimes the AI helper can't connect for a moment. Now Hibi tells you clearly when that happens, and words that are still missing something fill in by themselves the next time you open Hibi.","words"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
s=open(p,encoding="utf-8").read()
if '2026-1124-tidy-room' not in s:
    s=s.replace(a,a+'''  {id:"2026-1124-tidy-room", date:"November 24, 2026", title:"A tidier buddy room 🏠", items:[
    ["✨","Tidy up puts every toy in its place","Floor toys go on the floor, the banner, clock and map go on the wall, and the bell, plane and rocket hang or fly up high, spread around the whole room instead of piled next to your buddy.","notes"],
    ["🧸","A cleaner Toys list","Every toy you can win is listed now, grouped by how you get it, with a count of how many are in the room."]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
s=open(p,encoding="utf-8").read()
if '2026-1124-recs' not in s:
    s=s.replace(a,a+'''  {id:"2026-1124-recs", date:"November 24, 2026", title:"Find what Noa recommends ⭐", items:[
    ["⭐","Noa recommends for you","Everything Noa recommends to you now shows at the top of Practice, with how far you got and an Open button.","quiz"],
    ["🔔","Messages that take you there","When Noa's message is about a module, tap it in your 🔔 (or Open it in Messages from Noa) and it takes you straight to it.","quiz"],
    ["🗂️","Easier to spot","Module cards and the Verb tenses folder show Noa's recommendation on its own line.","quiz"],
    ["🎧","Music button","The music button shows the headphones, and the little bars only while music is playing.","notes"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
s=open(p,encoding="utf-8").read()
if '2026-1124-landing' not in s:
    s=s.replace(a,a+'''  {id:"2026-1124-landing", date:"November 24, 2026", title:"A new front page for hibi.cl 🏡", items:[
    ["👋","For people who aren't in Hibi yet","hibi.cl now opens with a real page about Noa, his 1:1 classes and the club, what Hibi is, and what students say. Share the link with friends who want to learn with Noa!"],
    ["🔑","Signing in is the same","If you ever sign out, tap Student sign in at the top (or Continue with Google at the bottom)."]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Nov 25: word order module + pets word pack (from Noa's Ideas to build)
s=open(p,encoding="utf-8").read()
if '2026-1125-wordorder' not in s:
    s=s.replace(a,a+'''  {id:"2026-1125-wordorder", date:"November 25, 2026", title:"New: word order, and pets and animals", items:[
    ["🧱","Word order and object pronouns","A new module in <b>Practice → Grammar</b> (A2 to B1): <i>It's raining</i> (not <i>Is raining</i>), <i>I saw him</i> (not <i>I him saw</i>), <i>give it to me</i>, <i>explain it to me</i>. A short lesson, 6 stages, an ⭐ Advanced bonus and a test, all with Spanish help.","quiz"],
    ["🐶","Pets and animals","A new word pack in <b>Practice → Word packs</b>: <i>fur</i> (not hair!), <i>paw</i>, <i>leash</i>, <i>vet</i>, <i>groomer</i>, <i>adopt</i> and more, for talking about your dog or cat.","quiz"],
    ["🧩","Two new toys","Finish the word order module for 🧱 <b>building blocks</b> for your study buddy, and pass its Advanced stage for a 🧩 <b>puzzle piece</b>.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
s=open(p,encoding="utf-8").read()
if '2026-1125-sweep' not in s:
    s=s.replace(a,a+'''  {id:"2026-1125-sweep", date:"November 25, 2026", title:"Small fixes all over Hibi 🧹", items:[
    ["📊","Wide tables on your phone","tables that don't fit on the screen now show <b>Swipe the table →</b>, so you know there's more to the right."],
    ["🐾","Your buddy steps aside","on your phone, your study buddy fades while you scroll so it never covers what you're reading."],
    ["🔤","Easier to read","the level badges next to each lesson (A1, B1…) are clear again in light mode, and small labels are a bit bigger."]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
s=open(p,encoding="utf-8").read()
if '2026-1126-small' not in s:
    s=s.replace(a,a+'''  {id:"2026-1126-small", date:"November 26, 2026", title:"Little things on Home", items:[
    ["🎬","Club recordings from Home","in <b>This week in the club</b> on Home, every class that already happened has a <b>🎬 Recording</b> button when its video is up.","notes"],
    ["✅","Word of the day: already saved?","if today's word is already in My notebook, the button now says <b>✓ Saved to My notebook</b>.","notes"],
    ["🌐","A simpler Translator","the page-wide 🔊 Listen button is gone from the Translator. You can still hear each translation with its own 🔊 button.","translate"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
s=open(p,encoding="utf-8").read()
if '2026-1126-past' not in s:
    s=s.replace(a,a+'''  {id:"2026-1126-past", date:"November 26, 2026", title:"Your coaching history stays with you", items:[
    ["🎓","After your classes end","if you stop your private classes with Noa, <b>My coaching</b> stays: your class history, recaps, study guides, progress reports, English Map and words are all still there. Want to start again? Tap <b>💬 Write to Noa</b>.","coaching"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
s=open(p,encoding="utf-8").read()
if '2026-1126-tour' not in s:
    s=s.replace(a,a+'''  {id:"2026-1126-tour", date:"November 26, 2026", title:"A shorter welcome tour", items:[
    ["🐢","Less to read","<b>How this page works</b> is now a few short cards per step instead of long lists. Take your time: there's a lot to explore, one thing a day is perfect.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
s=open(p,encoding="utf-8").read()
if '2026-1127-words' not in s:
    s=s.replace(a,a+'''  {id:"2026-1127-words", date:"November 27, 2026", title:"Clearer word cards", items:[
    ["🔤","Spanish and meaning, apart","in <b>Words from this class</b>, the Spanish translation (with a small <b>ES</b> tag) and the English meaning now look different, so they're easy to tell apart.","club"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
s=open(p,encoding="utf-8").read()
if '2026-1127-park' not in s:
    s=s.replace(a,a+'''  {id:"2026-1127-park", date:"November 27, 2026", title:"Who's in the Buddy park", items:[
    ["🌳","The park's regulars","the <b>Buddy park</b> now shows the buddies of club members and Noa's private students. If you take a break, your buddy rests at home and comes back to the park when you do.","park"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
s=open(p,encoding="utf-8").read()
if '2026-1127-zoom' not in s:
    s=s.replace(a,a+'''  {id:"2026-1127-zoom", date:"November 27, 2026", title:"Easier zoom in your buddy's home", items:[
    ["🔍","Zoom buttons moved","the <b>+</b> and <b>−</b> buttons now sit next to the room (under it on phones), so they're easy to see.","bdhome"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
s=open(p,encoding="utf-8").read()
if '2026-1127-wordedit' not in s:
    s=s.replace(a,a+'''  {id:"2026-1127-wordedit", date:"November 27, 2026", title:"Editing a word updates its meaning", items:[
    ["✏️","Fix a word, the meaning follows","in <b>My notebook</b>, if you change a word or its Spanish translation, Hibi rewrites the English meaning so it matches (great for words with more than one meaning). You can also edit the English meaning yourself.","words"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
s=open(p,encoding="utf-8").read()
if '2026-1127-senses' not in s:
    s=s.replace(a,a+'''  {id:"2026-1127-senses", date:"November 27, 2026", title:"Words with more than one meaning", items:[
    ["🔀","Other uses","editing a word in <b>My notebook</b>? Tap <b>🔀 Other uses</b> to see its other common uses. Swap to the one you meant.","words"],
    ["💡","Easy to mix up","new words now warn you about look-alikes Spanish speakers often confuse, like <i>catch on</i> and <i>catch up</i>.","words"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
s=open(p,encoding="utf-8").read()
if '2026-1128-libwords' not in s:
    s=s.replace(a,a+'''  {id:"2026-1128-libwords", date:"November 28, 2026", title:"Word cards for Free Talk Friday", items:[
    ["📚","Words from this class","Free Talk Friday recordings in the club <b>Library</b> now come with swipeable word cards too, ready to save to My notebook.","club"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
s=open(p,encoding="utf-8").read()
if '2026-1128-sweep' not in s:
    s=s.replace(a,a+'''  {id:"2026-1128-sweep", date:"November 28, 2026", title:"Little fixes all around", items:[
    ["🎧","The podcast remembers your place","stop the club podcast anytime and it picks up where you left off, even after closing Hibi. Going to another page doesn't stop it either.","club"],
    ["🥚","A quieter buddy","your buddy doesn't talk over a window you've just opened (+ Word, music, the bell, the timer or your profile).",null],
    ["👔","Job interviews, linked","the Job interviews page now points to the interview practice in Practice, and back.","interview"],
    ["🗺️","A fuller tour","<b>How this page works</b> now shows Home, the Translator, I'm stuck! and job interview practice too.",null]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
s=open(p,encoding="utf-8").read()
if '2026-1129-wordfam' not in s:
    s=s.replace(a,a+'''  {id:"2026-1129-wordfam", date:"November 29, 2026", title:"Your words: other uses + word family", items:[
    ["🔀","Other uses","words that are used in more than one way (run, a run, run out of…) get little pills on top of their card in <b>My notebook</b>. Tap one to see that use: it's already part of your words.","words"],
    ["🌳","Word family","tap <b>🌳 Word family</b> on any word: its noun, verb, adjective, adverb and opposite, plus common chunks to save. Then <b>Try them all</b>: say or type one sentence with them and Hibi checks your English.","words"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
s=open(p,encoding="utf-8").read()
if '2026-1130-summer' not in s:
    s=s.replace(a,a+'''  {id:"2026-1130-summer", date:"November 30, 2026", aud:"club", title:"Club summer schedule", items:[
    ["☀️","Word Up Thursday is taking a break","For the next few months the club runs on a summer schedule: <b>Deep Dive Monday</b>, <b>Wildcard Wednesday</b> and <b>Free Talk Friday</b>. You still get new vocabulary and expressions in every class, and Thursday recordings stay in the Library.","club"],
    ["💻","New: the Focus Room","we're testing a co-working space: <b>Wednesdays at 10:00</b> (Chile time), 90 minutes of working together on Zoom. Cameras on, mics off, with a short chat break in English. The link is on the club page.","club"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
s=open(p,encoding="utf-8").read()
if '2026-1130-uses' not in s:
    s=s.replace(a,a+'''  {id:"2026-1130-uses", date:"November 30, 2026", title:"Every use of a word, already saved", items:[
    ["🔀","Other uses are part of your word","when a word has more than one use (like <i>fart</i> as a noun and a verb), the pills on its card in <b>My notebook</b> show each use with the same details: how to say it, Spanish, meaning and example. No need to save it again.","words"],
    ["✍️","Your own sentence for each use","tap <b>✍️ Write my own sentence</b> under any use to practice that meaning too.","words"],
    ["🃏","Flashcards for every use","each use gets its own flashcard, with a tag that says which one it tests (noun, verb…). Flip it and tap <b>🔀 Other uses</b> to see the rest.","quiz"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
s=open(p,encoding="utf-8").read()
if '2026-1201-seas' not in s:
    s=s.replace(a,a+'''  {id:"2026-1201-seas", date:"December 1, 2026", title:"Holiday outfits, your choice", items:[
    ["🎅","Your buddy dresses up for the holidays","in December your study buddy wears a Santa hat. Don't want it? Open your buddy's home and tap <b>Take it off</b> (or turn off <b>🎄 Holiday outfits</b> in your buddy's ⚙️ settings). It works for every holiday outfit.","bdhome"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
s=open(p,encoding="utf-8").read()
if '2026-1201-fix' not in s:
    s=s.replace(a,a+'''  {id:"2026-1201-fix", date:"December 1, 2026", title:"A more reliable translator", items:[
    ["🌐","The translator is more reliable","when the smart translator was busy, Hibi only gave a quick translation and word families said \\"Couldn't look that up\\". Now Hibi has a second way to ask, so it works much more often.","translate"]
  ]},
  {id:"2026-1201-rec", aud:"club", date:"December 1, 2026", title:"Recordings play with one tap", items:[
    ["▶️","One tap to watch","in the club Library, tap a class recording and it starts right away.","club"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
s=open(p,encoding="utf-8").read()
if '2026-1201-tidy' not in s:
    s=s.replace(a,a+'''  {id:"2026-1201-tidy", date:"December 1, 2026", title:"Little things, tidier", items:[
    ["📖","Word of the day → straight to it","already saved today's word? Tap <b>✓ Saved · see it in My notebook</b> and Hibi takes you right to it.","notes"],
    ["🐾","A shorter Progress for your buddy","your buddy's 📈 Progress now shows just the main things. Tap <b>See every grammar toy</b> or <b>How friendship and treats work</b> for the details. The + and − zoom buttons moved to the left side of the room.","bdhome-progress"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
s=open(p,encoding="utf-8").read()
if '2026-1202-sweep' not in s:
    s=s.replace(a,a+'''  {id:"2026-1202-sweep", date:"December 2, 2026", title:"A tidy-up across Hibi", items:[
    ["🔀","Easier to tell uses apart","the pills on a word's card now say <b>verb</b>, <b>verb 2</b>, <b>noun</b>… instead of \\"other meaning\\" every time. Flashcards use the same names. On a phone, a fade shows when there are more pills to scroll to.","words"],
    ["⭐","Learned words counted once","a word with several uses counts as one learned word for your buddy, not one for each card.","quiz"],
    ["📱","Small fixes on phones","pop-up windows all have the same margins, the top bar lines up with the page, and the ← back button no longer covers the bottom of the page.",null]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
s=open(p,encoding="utf-8").read()
if '2026-1202-nb' not in s:
    s=s.replace(a,a+'''  {id:"2026-1202-nb", date:"December 2, 2026", title:"A calmer notebook", items:[
    ["🧹","One button to tidy up your words","in My notebook, <b>🧹 Tidy up my words</b> opens one checklist: choose the words (the ones you picked with ✓, or all of them), what to fill in where it's missing, and which mistakes to fix. You see every fix before anything changes.","words"],
    ["🔢","Always newest first","if you sort your words another way, My notebook goes back to <b>Newest first</b> the next time you come back.","words"],
    ["⭐","Fold your Starred list","the ★ Starred group in the menu now folds and opens like the others.","notes"],
    ["🗣️","Say it right on your flashcards","when you flip a flashcard, you now see how to say the word too (CAPITALS = the strong part), just like in My notebook.","quiz"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
s=open(p,encoding="utf-8").read()
if 'id:"2026-3.0"' not in s:
    s=s.replace(a,a+'''  {id:"2026-3.0", date:"December 3, 2026", title:"Hibi 3.0: a whole new look", items:[
    ["🖤","A brand-new look","Hibi has a new style: paper, bold type and a pop of color. Everything is where it was, it just looks (and feels) fresher.","notes"],
    ["🎨","Pick your vibe","tap the <b>☀</b> button in the top bar to choose <b>Light</b>, <b>Night</b>, <b>Sepia</b> or <b>Unicorn</b>, and your pop color (yellow, fuchsia, lime, blue, orange or mint).","notes"],
    ["🏠","A new Home","your next class, what to practice today and your words, all in one place.","notes"],
    ["🐧","Meet Waddles","a new study buddy: a penguin in formal dress, every day. Try the Humboldt look, he's from Chile!","notes"],
    ["🧸","Pixel buddies, refreshed","every buddy got new shading, and Max, Miki and Don Capi got little legs.","notes"],
    ["📱","A new app icon","if you added Hibi to your phone, the icon is new too. You may need to remove it and add it again to see it.","notes"],
    ["🧘","Simple mode stays simple","Simple mode keeps Home calm: your name, your next class and I'm stuck.","notes"],
    ["👀","Try looks before you choose","in Settings → Look &amp; feel, tap a theme or a pop color and Settings stays open, so you can try them all.","notes"],
    ["★","Fold your starred pages","tap the little arrow next to <b>★ Starred</b> in the menu to fold the list away.","notes"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
s=open(p,encoding="utf-8").read()
if '2026-1203-grammar' not in s:
    s=s.replace(a,a+'''  {id:"2026-1203-grammar", date:"December 3, 2026", title:"Smarter flashcards and 7 new grammar notes", items:[
    ["📅","Flashcards with spaced repetition","words you know come back later and later (tomorrow, in 3 days, a week…), right before you'd forget them. Do the cards <b>to review today</b> and you're <b>all caught up</b>.","quiz"],
    ["📘","7 new grammar notes","<b>A, an, the</b>, <b>Questions</b>, <b>Bored or boring?</b>, <b>Wish and if only</b>, <b>Who, which, that</b>, <b>Make, let, have</b> and <b>Say, tell, speak, talk</b>. Find them in the menu.","articles"],
    ["⏳","Verb tenses: when to use which","a card for each tense with examples and time words, plus the classic mix-ups (past simple or present perfect? for or since?).","tenses"],
    ["🔀","More in Conditionals","mixed conditionals, <i>unless</i>, <i>in case</i>, <i>as long as</i>, <i>even if</i> and <i>If I were you</i>.","conditionals"],
    ["🗣️","More in Pronunciation","words that change their stress, the th sounds, and how people really talk (gonna, wanna, gotta…).","pronunciation"],
    ["🔗","Bigger lists","more linking words (with examples and tips), false friends, phrasal verbs and common mistakes.","linking"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
s=open(p,encoding="utf-8").read()
if '2026-1203-saved' not in s:
    s=s.replace(a,a+'''  {id:"2026-1203-saved", date:"December 3, 2026", title:"See which words you already saved", items:[
    ["✓","Saved words show as saved","in class recordings, live boards and the podcast, words that are already in My notebook now say <b>✓ In your notebook</b>. Saving a word twice never adds it twice, and <b>Save all</b> only counts the new ones.","words"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
s=open(p,encoding="utf-8").read()
if '2026-1204-navmode' not in s:
    s=s.replace(a,a+'''  {id:"2026-1204-navmode", date:"December 4, 2026", title:"More room on a computer", items:[
    ["◧","Shrink or hide the menu","on a computer, <b>« Shrink</b> at the top of the left menu shrinks it to icons (point at a folder to see its pages), then hides it. The <b>»</b> tab on the left edge brings it back. Hibi remembers your choice on that computer.","notes"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
s=open(p,encoding="utf-8").read()
if '2026-1204-parkhats' not in s:
    s=s.replace(a,a+'''  {id:"2026-1204-parkhats", date:"December 4, 2026", title:"Holiday hats in Buddy park", items:[
    ["🎅","Santa hats in the park too","study buddies now wear their holiday hat in <b>Buddy park</b>, not just at home. (You can turn it off in your buddy's window.)","park"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
s=open(p,encoding="utf-8").read()
if '2026-1204-parkzoom' not in s:
    s=s.replace(a,a+'''  {id:"2026-1204-parkzoom", date:"December 4, 2026", title:"A bigger Buddy park and small fixes", items:[
    ["🔭","Zoom out in Buddy park","<b>−</b> now shows a bigger park, and the buddies wander out to explore it. Zoom back in and they walk back.","park"],
    ["📱","Easier on phones","the menu row lights up the folder of the page you're on, all three notebook tabs fit, and the timer buttons stay on one line.",null]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
s=open(p,encoding="utf-8").read()
if '2026-1204-tour' not in s:
    s=s.replace(a,a+'''  {id:"2026-1204-tour", date:"December 4, 2026", title:"A new tour of Hibi", items:[
    ["🧭","See where everything is","<b>How this page works</b> (at the bottom of every page) now walks you around the real page: it lights up + Word, your notebook, Practice, the Club, your buddy and more, one at a time.",null],
    ["☀️","Your city and weather","the top line of Home now shows your city and the temperature right now, with a tiny weather icon.","notes"],
    ["💻","Focus Room in the calendar","the Wednesday morning <b>Focus Room</b> now shows up every week in the club calendar.","club"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Dec 4: past continuous vs present perfect continuous module + meetings word pack (from Noa's Ideas to build)
s=open(p,encoding="utf-8").read()
if '2026-1204-pcc' not in s:
    s=s.replace(a,a+'''  {id:"2026-1204-pcc", date:"December 4, 2026", title:"New: I was waiting or I've been waiting?, and meetings", items:[
    ["🌧️","Past continuous vs present perfect continuous","A new module in <b>Practice → Grammar → Verb tenses</b> (B1): <i>I was waiting</i> (at that moment, it's over) or <i>I've been waiting</i> (up to now). Plus <i>when</i> and <i>while</i>, and <i>Have you been running?</i> when you can see the result. A short lesson, 6 stages, an ⭐ Advanced bonus and a test, all with Spanish help.","quiz"],
    ["📋","Meetings and workshops","A new word pack in <b>Practice → Word packs</b>: <i>Sorry to interrupt</i>, <i>jump in</i>, <i>let's move on</i>, <i>you're on mute</i>, <i>wrap up</i> and more, for meetings in English, in the room or online.","quiz"],
    ["☂️","Two new toys","Finish the new module for an ☂️ <b>umbrella</b> for your study buddy, and pass its Advanced stage for a ⏱️ <b>stopwatch</b>.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Dec 4: the verb get module (Noa promised it to a student), and the progress report bell opens the report
s=open(p,encoding="utf-8").read()
if '2026-1204-get' not in s:
    s=s.replace(a,a+'''  {id:"2026-1204-get", date:"December 4, 2026", title:"New: the verb get", items:[
    ["🎁","The verb get","A new module in <b>Practice → Grammar</b> (B1): <i>get an email</i>, <i>get tired</i>, <i>get home</i>, <i>get along</i>, <i>I don't get it</i>… all the ways English uses <i>get</i>. A short lesson, 6 stages, an ⭐ Advanced bonus (<i>I got my car fixed</i>, <i>get used to</i>) and a test, all with Spanish help.","quiz"],
    ["🎈","Two new toys","Finish the new module for a 🎈 <b>balloon</b> for your study buddy, and pass its Advanced stage for a 🎁 <b>gift box</b>.",""],
    ["📈","Progress reports, one tap away","When Noa writes your progress report, the 🔔 tells you, and tapping it opens the report right away.","coaching"],
    ["🎄","Christmas on Home","Little pixel lights along the top of Home and a countdown to Christmas, until December 25.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Dec 5: saved club live boards on Hibi get the Hibi 3.0 look (club only)
s=open(p,encoding="utf-8").read()
if 'id:"2026-1205-boards"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1205-boards", date:"December 5, 2026", aud:"club", title:"Live boards, new look", items:[
    ["🧩","Live boards match Hibi now","The live board from each club class (🧩 next to the class and its recording) has Hibi's new notebook look, the same one you see in class.","club"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Dec 7: three new grammar modules (short answers, articles, conditionals) + a "not get" stage in the verb get
s=open(p,encoding="utf-8").read()
if 'id:"2026-1207-mods"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1207-mods", date:"December 7, 2026", title:"Three new grammar modules", items:[
    ["🙋","Short answers","<i>Do you like it?</i> → <b>Yes, I do</b> (not “Yes, I like”). <i>Did</i>, <i>have</i>, <i>can</i>, <i>will</i>… and in the ⭐ Advanced stage, <b>So do I</b> / <b>Neither can I</b>. In <b>Practice → Grammar</b>.","quiz"],
    ["🅰️","Articles: a, an, the","<b>an hour</b>, <b>a university</b>, <b>the sun</b>, and the big one for Spanish speakers: <b>I love dogs</b> (not “the dogs”) when you talk in general.","quiz"],
    ["🔀","Conditionals","All four: <i>If you heat ice, it melts</i> · <i>If it rains, I'll stay home</i> · <i>If I were you…</i> · <b>If I had studied, I would have passed</b>.","quiz"],
    ["🎁","The verb get: when it's NOT get","A new stage: <b>reach</b> an agreement, <b>make</b> a decision, <b>take</b> advantage.","quiz"],
    ["🪄","Six new toys","Finish each new module for a 🪀 yo-yo, a 🧸 teddy bear or a 🪄 magic wand for your study buddy, and pass its Advanced stage for a 🎲 dice, a 🪁 kite or a 🍀 four-leaf clover.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Dec 7: special club classes (movie night, game night) need a minimum number of sign-ups
s=open(p,encoding="utf-8").read()
if 'id:"2026-1207-special"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1207-special", aud:"club", date:"December 7, 2026", title:"Special classes: sign up to make them happen", items:[
    ["🎬","Movie night & game night","New fun extra classes in the evenings. The first one: <b>Movie Night</b> this Thursday at 8pm, with a double feature of two short thrillers: <i>Small Arms</i> and <i>Trunk Space</i>.","club"],
    ["🙋","Tap “I'm going”","Special classes only happen if enough people sign up (at least 4). The class card shows how many are in and the deadline (6 hours before).","club"],
    ["💬","You'll get a message","At the deadline, everyone who signed up gets a Hibi message: <b>it's on</b> 🎉 or, if not enough people joined, cancelled this time.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Dec 8: vocabulary cards in the club Library
s=open(p,encoding="utf-8").read()
if 'id:"2026-1208-vocab"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1208-vocab", aud:"club", date:"December 8, 2026", title:"Better word cards in the Library", items:[
    ["📚","Vocabulary from this class","Every recording's word cards now show the <b>English meaning first</b>, then the <b>Spanish</b>, then an example from class. Same for the podcast episodes.","club"],
    ["🧩","On the board","A small 🧩 on a card means that word was also on the class live board. Hover over it to see.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Dec 9: Focus Room paused
s=open(p,encoding="utf-8").read()
if 'id:"2026-1209-focus"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1209-focus", aud:"club", date:"December 9, 2026", title:"Focus Room on pause", items:[
    ["💻","Focus Room paused","The Wednesday morning <b>Focus Room</b> is taking a break, so it's no longer in the club calendar. Wildcard Wednesday at 8pm stays the same.","club"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Dec 9: club Secret Santa
s=open(p,encoding="utf-8").read()
if 'id:"2026-1209-santa"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1209-santa", aud:"club", big:true, date:"December 9, 2026", title:"🎅 Club Secret Santa", items:[
    ["🎁","Secret Santa, English edition","Join from the Christmas card on Home (or the Club page) by <b>Tuesday Dec 15, 8pm</b>. Hibi secretly picks a club member for you.","club"],
    ["✍️","A gift that costs nothing","Write them a <b>short poem</b> and recommend a <b>series, book or podcast</b> picked just for them. Send it on Hibi by Saturday Dec 19.",""],
    ["🎉","Reveal party","<b>Monday Dec 21, 8pm</b> (Deep Dive Monday): we read the gifts and guess who each Santa was. At least 6 people need to join.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Dec 9: ON AIR sign for live classes
s=open(p,encoding="utf-8").read()
if 'id:"2026-1209-onair"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1209-onair", date:"December 9, 2026", title:"🔴 On air", items:[
    ["🔴","Live classes stand out","When your class is live (from 10 minutes before), a red <b>ON AIR</b> sign appears on your class ticket on Home and on the class card in the Club, and the Join button turns red. Tap it and you're in!",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Dec 10: pocket pet on phones
s=open(p,encoding="utf-8").read()
if 'id:"2026-1210-pet"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1210-pet", date:"December 10, 2026", title:"Tidier on phones", items:[
    ["🥚","Your pocket pet steps aside","On phones your buddy's pocket pet is a bit smaller, sits closer to the corner and turns see-through while you scroll, so it doesn't cover what you're reading.","notes"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Dec 11: Verb tenses looks like a folder
s=open(p,encoding="utf-8").read()
if 'id:"2026-1211-folder"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1211-folder", date:"December 11, 2026", title:"Verb tenses is a folder", items:[
    ["📂","Easier to spot","In Practice → Grammar, <b>Verb tenses</b> now has a folder tab on top, so it's clear it opens 5 modules inside (present simple, past simple, present perfect and more), not just one.","quiz/grammar"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
if 'id:"2026-1213-calm"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1213-calm", date:"December 13, 2026", title:"Fewer pop-ups", items:[
    ["🤫","Calmer Hibi","Small fixes no longer interrupt you: Hibi updates itself quietly in the background, and only big news (like a new Practice module or a club activity) pops up. Everything else is here in What's new."],
    ["💬","Short messages fixed","The little confirmation messages (like \\"Comment added ✓\\") now show on every page, not just My notebook."]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
if 'id:"2026-1213-pspp"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1213-pspp", big:true, date:"December 13, 2026", title:"New in Practice: Past simple vs present perfect", items:[
    ["🔁","Past simple vs present perfect","I went or I've been? A new grammar module in Practice → Verb tenses: finished time vs up to now, experience → details, today/this week, just/already/yet, and the Spanish trap (vivo aquí hace 2 años → I've lived here for 2 years). 5 short stages + a ⭐ Advanced one."],
    ["📔","New toys for your buddy","Finish it to win a Photo album, and the ⭐ Advanced stage for a Picture frame."]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
if 'id:"2026-1214-wotd"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1214-wotd", date:"December 14, 2026", title:"Word of the day: one word a day + previous words", items:[
    ["📖","One word a day","The Word of the day no longer changes when you restart your computer: you get the same word all day. Thanks, Laura!","notes"],
    ["📅","Previous words","Missed one? Use the <b>‹ ›</b> arrows on the Word of the day card to see the words from the last 30 days, and save any of them to My notebook.","notes"],
    ["🗂️","New look for Flashcards","In <b>Practice → Your words</b>, the Flashcards tile now looks like a real stack of index cards.","quiz"],
    ["▾","Arrows on the right","Everything you can open and close now has its little arrow on the right, like the sections on Home. The <b>💡 How to use flashcards</b> tips start closed.",""]
  ]},
''',1)
if 'id:"2026-1214-holidays"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1214-holidays", aud:"club", date:"December 14, 2026", title:"Club holiday schedule", items:[
    ["🗓️","Holiday schedule on the club calendar","Mon Dec 21 is the 🎅 Secret Santa reveal party, Tue Dec 22 is a 🎬 Movie Night (8pm), and Wed Dec 23 is Wildcard Wednesday. No class on Fri Dec 25, Wed Dec 30 or Fri Jan 1: the week of Dec 28 is just Monday. Regular classes come back the week of Jan 4."]
  ]},
''',1)
if 'id:"2026-1214-sweep"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1214-sweep", date:"December 14, 2026", title:"Small fixes on phones", items:[
    ["↔️","Wide tables","Tables that are wider than your phone now show a yellow <b>Swipe the table →</b> tag, so you know there's more to the right.",""],
    ["📏","Tidier page tops","The text under each page's title and buttons (Listen, Star…) now has the same space on every page, so nothing sits squashed under the buttons.",""],
    ["🥚","Your pocket pet moves out of the way","On phones, your buddy slides to the edge while you scroll, and there's extra space at the bottom of each page so it never covers the last lines.",""]
  ]},
''',1)
if 'id:"2026-1216-practice"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1216-practice", date:"December 16, 2026", title:"Practice questions checked", items:[
    ["✅","More right answers count","We checked every practice question. When you type another answer that's also correct English (like <b>has been raining</b> or <b>per hour</b>), Hibi now accepts it.",""],
    ["🧩","The verb get is a real challenge now","The hints in The verb get now give you the meaning in Spanish (like <i>llevarse bien</i>), so you have to think of the right phrase.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
if 'id:"2026-1216-tidy"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1216-tidy", date:"December 16, 2026", title:"A tidier, lighter Hibi", items:[
    ["🧹","Less repeated stuff","Home's Today log now only shows what's new for you (like a new recap or words to review). The word of the day, the club week and Around the world keep their own cards.",""],
    ["🗂️","Home on computers","The stamps on Home now only show on phones. On a computer the same pages are already in the menu on the left. Around the world's day buttons now look and sit just like Word of the day's (‹ Today ›, on the right).",""],
    ["🎯","Weekly goal in one line","In Practice, your weekly goal is now one line (<b>This week: 1/3 rounds</b>). Tap it to see the details or change the goal. The timer card is gone: the ⏱ button at the top does the same.",""],
    ["📊","Your class stats","In My coaching, your stats (classes, hours, streak) now live in the Progress reports tab. News from Noa shows up in Home's Today log and the 🔔 (no more blue box on My coaching).",""],
    ["📖","Grammar reference","The grammar notes are now called <b>Grammar reference</b>. Each one has a <b>📝 Practice this</b> button at the bottom that takes you to the matching Practice module, and the modules link back to them. On computers the translator box left Home (it's still in <b>+ Word</b>, the menu and the search); on phones it stays on Home.",""],
    ["⚡","Faster start","Hibi downloads less when it opens, so it starts a bit faster, especially on phones.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Dec 18: club Movie Night card (next to Secret Santa)
s=open(p,encoding="utf-8").read()
if 'id:"2026-1218-movie"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1218-movie", aud:"club", big:true, date:"December 18, 2026", title:"🍿 Movie Night sign-ups are open", items:[
    ["🎬","Movie Night","<b>Tuesday Dec 22, 8pm</b> (Chile time), 90 minutes on Zoom. We watch together, then talk about it in English.","club"],
    ["🎟️","Save your seat","Tap <b>Save my seat</b> on the Movie Night card on Home (or the Club page). It happens if at least 4 people sign up by Tuesday 2pm.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Dec 18: phone fixes (quiet: no pop-up)
s=open(p,encoding="utf-8").read()
if 'id:"2026-1218-phone"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1218-phone", date:"December 18, 2026", title:"Smoother on phones", items:[
    ["📱","No more sliding sideways","Home no longer slides left and right on some phones.",""],
    ["🔔","Notifications","Tapping a notification closes the window and takes you straight to that post.",""],
    ["📄","Paper look","The top windows (notifications, messages, profile, music, timer) have the same paper grain all the way to the top.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Dec 19: Practice → Pronunciation → 🗣️ Sound natural (big news: a new Practice module)
s=open(p,encoding="utf-8").read()
if 'id:"2026-1219-natural"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1219-natural", big:true, date:"December 19, 2026", title:"🗣️ New: Sound natural", items:[
    ["🗣️","Sound natural","Read a sentence, say it out loud the natural way, then hear how people really say it: <i>What are you going to do?</i> → <b>Whatcha gonna do?</b> It's in Practice → Pronunciation.","quiz"],
    ["🔁","Comes back when you need it","12 lessons in 3 parts (from <i>gonna, wanna, gotta</i> to intonation and fillers), all open. Rate each card and the hard ones come back in <b>Today’s review</b>. 🎧 Listen mode trains your ear.",""],
    ["🎤","A toy for each part","Learn every card in a part and your study buddy gets a new toy: a 🎤 microphone, a 📻 retro radio and a 📣 megaphone.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Dec 20: buddy on phones + male voice (quiet: no pop-up)
s=open(p,encoding="utf-8").read()
if 'id:"2026-1220-buddy"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1220-buddy", date:"December 20, 2026", title:"Buddy, voice and tidier windows", items:[
    ["🐾","Bigger buddy on phones","Your pocket pet is bigger on phones, slides smoothly out of the way while you scroll, and its speech bubble is shorter so it covers less of the page. Hunger and progress are still in your buddy’s home.",""],
    ["🔊","A new voice","The 🔊 Listen buttons now use the same AI voice on every device.",""],
    ["✖️","One close button","Every pop-up and window now closes with the same × in the top-right corner, and your buddy’s speech bubble has one too.",""],
    ["📅","Club week on phones","On Home, “This week in the club” is easier to read on phones: each class has a date stamp, and recordings have a ▶ button.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Dec 20: two new practice modules (big: pop-up)
s=open(p,encoding="utf-8").read()
if 'id:"2026-1220-prep"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1220-prep", big:true, date:"December 20, 2026", title:"📍 New: Prepositions and Confused words", items:[
    ["📍","Prepositions","<b>at</b> 8, <b>on</b> Monday, <b>in</b> July, <b>arrive in</b> Santiago, <b>married to</b>, <b>depends on</b>… 9 stages plus a ⭐ Advanced one, with the classic Spanish traps. It's in Practice → Grammar.","quiz"],
    ["⚖️","Confused words","<b>make</b> or <b>do</b>? <b>say</b> or <b>tell</b>? <b>borrow</b> or <b>lend</b>? <b>lose</b> or <b>miss</b>? The pairs Spanish mixes up because it uses one word for both. It's in Practice → Word packs.","quiz"],
    ["🧳","New toys","Finish them and your study buddy gets a 🧳 suitcase and a 🪞 mirror (and a ⛵ sailboat and a 🎩 top hat for the Advanced stages).",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Dec 20: design review fixes (quiet: no pop-up)
s=open(p,encoding="utf-8").read()
if 'id:"2026-1220-tidy"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1220-tidy", date:"December 20, 2026", title:"Easier to read and tap", items:[
    ["📖","Easier to read","The short explanation at the top of each page is now normal text, bigger and easier to read.",""],
    ["👆","Easier to tap","The buttons at the top and the links at the bottom are easier to hit on a phone, and your study buddy steps aside while you type.",""],
    ["⬛","Tidier settings","Settings switches and colour picks are square like the rest of Hibi.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Dec 20: five more Practice modules from the CEFR review (big: pop-up)
s=open(p,encoding="utf-8").read()
if 'id:"2026-1220-cefr"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1220-cefr", big:true, date:"December 20, 2026", title:"🎬 5 new grammar modules", items:[
    ["🎬","Present continuous","<i>I'm working</i>, <i>are you coming?</i>, and when to use it instead of the present simple. In Practice → Grammar → Verb tenses.","quiz"],
    ["🚦","Modal verbs","<b>can, have to, must, should, might</b> and polite requests like <i>Could you…?</i>","quiz"],
    ["📏","Comparatives and superlatives","<i>bigger, more expensive, the best</i>, and <i>the more you practice, the better</i>.","quiz"],
    ["🫙","Some, any, much, many","<i>some / any</i>, <i>much / many</i>, <i>a few / a little</i>, <i>too many</i> and <i>enough</i>.","quiz"],
    ["📜","Past perfect and telling stories","<i>When I arrived, the class had started</i>: tell a story with the right past tenses. In Verb tenses.","quiz"],
    ["🙋","Plus: question tags","Short answers has a new stage: <i>It's cold, isn't it?</i>",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Dec 20: write a review (quiet: no pop-up)
s=open(p,encoding="utf-8").read()
if 'id:"2026-1220-review"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1220-review", date:"December 20, 2026", title:"Tell other people how it's going", items:[
    ["⭐","Write a review","After a couple of weeks, My coaching and the Club page ask you for a short review: three quick questions and up to two badges. Noa reads every review before it goes on hibi.cl, and you choose the name it shows.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
# Dec 20: Hibi 3.1 = batch 2 of the CEFR review (big: pop-up)
s=open(p,encoding="utf-8").read()
if 'id:"2026-1220-v31"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1220-v31", big:true, date:"December 20, 2026", title:"Hibi 3.1: 3 more grammar modules", items:[
    ["🏗️","The passive","<i>English is spoken here</i>, <i>it was built in 1920</i>, <i>it will be fixed</i>, and when to use it.","quiz"],
    ["🔗","Relative clauses","<b>who, which, that, where, whose</b>: <i>the friend who lives in Canada</i>, <i>the café where we met</i>.","quiz"],
    ["💬","Reported speech","<i>She said she was tired</i>, <i>he asked where I lived</i>, <i>she told me to wait</i>.","quiz"],
    ["🧸","New toys","Each one has a toy for your study buddy, and a second one for its ⭐ Advanced stage.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)

# Dec 21: Duels card can be folded (quiet: no pop-up)
s=open(p,encoding="utf-8").read()
if 'id:"2026-1221-duelfold"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1221-duelfold", date:"December 21, 2026", title:"Fold the Duels card", items:[
    ["⚔️","Hide or show Duels","In the Study Park, the Duels card has a <b>Hide</b> button now, so it takes less room when you don't need it. Challenges waiting for you always stay visible.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)

# Dec 21: "Learn it first" explains every rule (quiet: no pop-up)
s=open(p,encoding="utf-8").read()
if 'id:"2026-1221-learn"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1221-learn", date:"December 21, 2026", title:"Learn it first, explained", items:[
    ["📖","Clearer lessons","Every grammar module's <b>Learn it first</b> now explains each point: what it means, when to use it and how to choose, with more examples. Big changes in Prepositions, Confused words, Present continuous, Modal verbs, Comparatives, Some/any, Past perfect, the Passive, Relative clauses and Reported speech.","quiz"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)

# Dec 21: snow switch in the footer (quiet: no pop-up)
s=open(p,encoding="utf-8").read()
if 'id:"2026-1221-snow"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1221-snow", date:"December 21, 2026", title:"Let it snow", items:[
    ["❄️","Snow on Hibi","For the holidays, a little snow fell over Hibi. It's over for this year.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)

# Dec 21: "In short" boxes retired (quiet: no pop-up); music bars follow the pop color
s=open(p,encoding="utf-8").read()
if 'id:"2026-1221-tidy"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1221-tidy", date:"December 21, 2026", title:"Tidying up", items:[
    ["🧹","Fewer boxes","The one-line “In short” boxes and their switch in Settings are gone. They still show in Spanish if you use beginner mode.",""],
    ["🎵","Music icon","When music plays, its little bars now use three shades of your pop color.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)

# Dec 21: flashcards redesign (quiet: no pop-up)
s=open(p,encoding="utf-8").read()
if 'id:"2026-1221-flash"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1221-flash", date:"December 21, 2026", title:"Flashcards, a few minutes a day", items:[
    ["🗂️","A daily session","Flashcards now start with <b>Today</b>: the cards due today plus up to 10 new words, with a bar that shows how much is left. When it's empty, you're done for the day.","quiz/my-words/flashcards"],
    ["🎚️","Four answers","After <b>Show answer</b>, tell Hibi how well you knew it: <b>Missed</b>, <b>Hard</b>, <b>Got it</b> or <b>Easy</b>. Easy words wait longer, hard ones come back sooner.","quiz/my-words/flashcards"],
    ["🔊","Hear it, switch it","Tap 🔊 to hear the English word, and tap <b>English → Español ⇄</b> to practice the other way. On a computer, Space flips and 1–4 answer.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)

# Dec 21: Home star hint (quiet: no pop-up)
s=open(p,encoding="utf-8").read()
if 'id:"2026-1221-star"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1221-star", date:"December 21, 2026", title:"Did you know?", items:[
    ["✶","The Home picture changes","The big star at the top of Home is yours to play with: tap it to switch between a star, a sparkle, a sun, a planet and more. Hibi remembers the one you leave.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)

# Dec 21: club polish (quiet: no pop-up)
s=open(p,encoding="utf-8").read()
if 'id:"2026-1221-clubtidy"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1221-clubtidy", date:"December 21, 2026", aud:"club", title:"Club page, tidier", items:[
    ["🧽","Small fixes","Every class card on <b>This week</b> has its own colour now (Wildcard Wednesday was missing one), the <b>🧩 Live board</b> button always sits at the bottom of the card, the small → buttons are easier to tap, and the dates in <b>Past weeks</b> line up.","club"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)

# Dec 21: pocket pet colour screen (quiet: no pop-up)
s=open(p,encoding="utf-8").read()
if 'id:"2026-1221-tamacolor"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1221-tamacolor", date:"December 21, 2026", title:"Your buddy, in colour", items:[
    ["🌈","Colour screen","The little pocket pet that holds your study buddy can now show it in its real colours, outfit and all, on a pixel screen. Turn it on in your buddy's <b>⚙ Settings → Colour screen</b>.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)

# Dec 21: doodles next to Secret Santa (quiet: no pop-up)
s=open(p,encoding="utf-8").read()
if 'id:"2026-1221-doodles"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1221-doodles", date:"December 21, 2026", aud:"club", title:"Doodles", items:[
    ["✏️","Margin doodles","On a computer, the Movie Night card is shorter now, and the space under it has a few pencil doodles. Rub your mouse over one and the pencil smudges. 👀",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)

# Dec 21: buddy + snow touches (quiet: no pop-up)
s=open(p,encoding="utf-8").read()
if 'id:"2026-1221-bdtouch"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1221-bdtouch", date:"December 21, 2026", title:"Little buddy touches", items:[
    ["⤢","Normal size again","In your buddy's window, the new <b>⤢</b> button between <b>＋</b> and <b>－</b> puts the zoom back to normal.",""],
    ["❄️","Softer snow switch","Turning the snow off now lets it fade away, and the flakes are easier to see on light pages.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)

# Dec 21: twin-loop binding (quiet: no pop-up)
s=open(p,encoding="utf-8").read()
if 'id:"2026-1221-binding"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1221-binding", date:"December 21, 2026", title:"A new binding", items:[
    ["📓","Twin-loop wire","Hibi's notebook page now has thin twin-loop wire instead of the big rings, like a planner.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)

# Dec 21: Hibi 3.2 — who's studying right now (quiet: no pop-up)
s=open(p,encoding="utf-8").read()
if 'id:"2026-1221-online"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1221-online", date:"December 21, 2026", title:"Hibi 3.2: studying together", items:[
    ["🟢","Who's here now","See how many people are studying on Hibi right now: on a computer it's the button with the green dot at the top, on a phone it's on Home, under the date. Tap it to see who's here.",""],
    ["🐾","Glowing buddies","In the <b>Buddy park</b>, the buddies of people who are on Hibi right now glow green.","park"],
    ["🗂️","Also new today","Daily flashcards with four answers, a colour screen for your pocket pet, a new notebook binding and a few pencil doodles.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)

# Dec 21: members map in the Buddy park (quiet)
s=open(p,encoding="utf-8").read()
if 'id:"2026-1221-map"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1221-map", date:"December 21, 2026", title:"A map of where we study from", items:[
    ["🗺️","Members map","Under the <b>Buddy park</b> there's now a map of where everyone on Hibi studies from. It opens on the whole world, by country; switch to our part of the world or Chile up close to see the cities. Tap a square to see who's there. Green squares have someone studying right now.","park"],
    ["📍","Your spot","The first time you open the park, Hibi asks where you study from: say yes to the city it has for you, pick another one, or hide yourself. You can change it anytime right under the map. Only the city shows, never an address.","park"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)

# Dec 21: Hibi 3.3 — word packs become stage modules (quiet: no pop-up)
s=open(p,encoding="utf-8").read()
if 'id:"2026-1221-packs"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1221-packs", big:true, date:"December 21, 2026", title:"Hibi 3.3: word packs with real exercises", items:[
    ["📦","Seven new practice packs","Everyday expressions, Everyday phrasal verbs, More word pairs, Travel, English at work, Meetings and workshops, and Pets and animals now work like Grammar: a short lesson to read first, stages with exercises, a test and a ⭐ Advanced stage. Find them in <b>Practice → Word packs</b>.",""],
    ["🧸","Fourteen new toys","Finish a pack to get a toy for your study buddy, and pass its ⭐ Advanced stage for a second one.",""],
    ["📋","Word lists","The plain word lists with flashcards are still there, under the packs.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)
if 'id:"2026-1221-health"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1221-health", date:"December 21, 2026", title:"New word pack: Health and medical words", items:[
    ["🩺","Health and medical words","A new pack for the doctor's, the pharmacy and the hospital: make an appointment, explain your symptoms, take (not drink!) your medicine, and understand tests like an ultrasound or a blood test. It's in Practice → Word packs.","quiz/word-packs/health-and-medical-words"],
    ["🩹","Two more toys","Finish it to get a first-aid kit for your study buddy, and pass its ⭐ Advanced stage for a stethoscope.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)

# Dec 22: Secret Santa tidied up into a small button on the Club page (quiet, club only)
s=open(p,encoding="utf-8").read()
if 'id:"2026-1222-santa"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1222-santa", aud:"club", date:"December 22, 2026", title:"Your Secret Santa letter", items:[
    ["🎁","My gift","After Movie Night, the Secret Santa card moves out of the way. If you played, your gift is behind the <b>🎁 My gift</b> button at the top of the <b>Club</b> page, next to the Instagram group, until December 31.","club"],
    ["💌","Say thank you","Your letter has a button that opens a private message to your Santa, already written. Change it if you like, then send it.","club"]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)

# Dec 22: the theme follows the account (quiet: no pop-up)
s=open(p,encoding="utf-8").read()
if 'id:"2026-1222-theme"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1222-theme", date:"December 22, 2026", title:"Your theme follows you", items:[
    ["🎨","Same theme everywhere","Pick Light, Night, Sepia or Unicorn once and Hibi uses it on every device where you sign in, like your pop color already did.",""],
    ["💻","Want a different one on this device?","Go to <b>Settings → Look &amp; feel</b> and turn on <b>Different theme on this device</b>.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)

# Dec 22: written answers in recaps/guides are scored, never marked wrong (quiet: no pop-up)
s=open(p,encoding="utf-8").read()
if 'id:"2026-1222-write"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1222-write", date:"December 22, 2026", title:"Better feedback on your own sentences", items:[
    ["✍️","No more red ✗ for your own ideas","In your class recaps and study guides, when you write your own sentence, Hibi now gives you two scores (did you do the task, and how accurate your English is), corrects your sentence and gives you one thing to remember. You can improve your answer and check it again.",""],
    ["💬","Notes from Noa","Noa can leave a note under any of your answers. You'll see it in the recap or study guide.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)

# Dec 23: mini Buddy park in the who's-here window + smaller top buttons (quiet: no pop-up)
s=open(p,encoding="utf-8").read()
if 'id:"2026-1223-mini"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1223-mini", date:"December 23, 2026", title:"See who's here", items:[
    ["🐾","A mini Buddy park","Tap the number with the green dot (at the top on a computer, on Home on a phone) to see the study buddies of the people on Hibi. The big ones are here right now, the small ones studied earlier today. Hover over a buddy, or tap it, to see its name and whose it is.",""],
    ["🌅","The park follows your day","The Buddy park now has five skies: dawn, day, sunset, twilight and night, with the real sunrise and sunset where you are. You see it in <b>See who's here</b>, in the Buddy park (scene <b>✨ Auto</b>) and through the window of the study music room.",""],
    ["🥚","Eggs","Someone on Hibi doesn't have a study buddy yet? In <b>See who's here</b> they're an egg. If it's you, tap your egg to adopt one.",""],
    ["📓","Add a word","The <b>+ Word</b> button at the top is now a small notebook with a +. It does exactly the same thing.",""],
    ["📚","More words from each class","In <b>Club → Library</b>, a class can now have up to 25 words and expressions. You see the first 12, and the <b>Show more</b> card at the end of the row opens a few more each time.","club"],
    ["🎧","Tap to pause","In <b>Study music</b>, tap the music or sound that's playing to pause it. Tap it again to go on.",""],
    ["📄","Paper look","Every window now has the same paper texture all the way to the top.",""],
    ["✏️","More doodles","On a computer, more of the empty paper on every page now gets pencil doodles, scattered in a new random way every day. They also stay in place now when you open or close a card.",""],
    ["🏠","A calmer Home","Home no longer jumps around while it opens, and the folder names in the menu are easier to read.",""]
  ]},
''',1)
    open(p,"w",encoding="utf-8").write(s)

# Dec 24: faster on phones + bigger small text + the I'm stuck strip (quiet: no pop-up)
s=open(p,encoding="utf-8").read()
if 'id:"2026-1224-fast"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1224-fast", date:"December 24, 2026", title:"Faster and easier to read", items:[
    ["⚡","Hibi opens faster","Home shows up sooner, especially on phones and slow internet.",""],
    ["🔎","No more tiny text","The smallest labels and buttons are bigger now, on every page.",""],
    ["❓","I'm stuck! moved to the menu","Home is a bit cleaner now. When you don't know how to say something, open <b>Tools → I'm stuck!</b> in the menu.","stuck"],
    ["👋","See when Noa is online","Tap the green dot at the top (on phones, <b>studying now</b> on Home) to see if he's here too.",""],
    ["🔒","Safer","Hibi had a full security check: accounts are linked only by the Google email you sign in with, and less about each member is shared behind the scenes.",""],
    ["💬","Easier feedback","<b>Send feedback</b> now has a few clear choices instead of a very long list.","feedback"]
  ], quiet:1},
''',1)
    open(p,"w",encoding="utf-8").write(s)

# Dec 25: a better review form (quiet: no pop-up)
s=open(p,encoding="utf-8").read()
if 'id:"2026-1225-review"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1225-review", date:"December 25, 2026", title:"An easier review form", items:[
    ["⭐","Your review","You can fill in the form in English or in Spanish, and it shows what's required. If you close it halfway, what you wrote is still there when you open it again on the same device.",""]
  ], quiet:1},
''',1)
    open(p,"w",encoding="utf-8").write(s)

# Dec 25: Home ticket respects days off + holiday sign (club only, quiet: no pop-up)
s=open(p,encoding="utf-8").read()
if 'id:"2026-1225-dayoff"' not in s:
    s=s.replace(a,a+'''  {id:"2026-1225-dayoff", date:"December 25, 2026", title:"No class on holidays", aud:"club", items:[
    ["🎟️","The Home ticket knows about days off","When the club has a day off, like today or January 1, the ticket on Home skips it and shows the next real class.","club"]
  ], quiet:1},
''',1)
    open(p,"w",encoding="utf-8").write(s)

# Dec 25 2026 (Noa): top windows don't shift when you switch tabs
s=open(p,encoding="utf-8").read()
if 'id:"2026-1225-shift"' not in s:
    assert s.count(a)==1
    s=s.replace(a,a+'''  {id:"2026-1225-shift", date:"December 25, 2026", title:"Steadier windows", items:[
    ["📌","Windows stay where they are","Switching between Profile and Settings, or Notifications and Messages, no longer nudges the window to the side."]
  ], quiet:1},
''')
    open(p,"w",encoding="utf-8").write(s)

# Dec 25 2026 (Noa): Today.log only when there's something new
s=open(p,encoding="utf-8").read()
if 'id:"2026-1225-log"' not in s:
    assert s.count(a)==1
    s=s.replace(a,a+'''  {id:"2026-1225-log", date:"December 25, 2026", title:"A calmer Home", items:[
    ["🗒️","Today.log only shows up with news","You see it when Noa adds something new for you, like a class recap or a guide. Your words to review are in their own card, as always."]
  ], quiet:1},
''')
    open(p,"w",encoding="utf-8").write(s)

# Dec 25 2026 (Noa): no new podcast episodes; the old ones stay at the bottom of the Library
s=open(p,encoding="utf-8").read()
if 'id:"2026-1225-pod"' not in s:
    assert s.count(a)==1
    s=s.replace(a,a+'''  {id:"2026-1225-pod", date:"December 25, 2026", title:"The club podcast", aud:"club", items:[
    ["🎧","No new episodes for now","The earlier episodes are still there, with their words, at the bottom of Club → Library.","club"]
  ], quiet:1},
''')
    open(p,"w",encoding="utf-8").write(s)

# Dec 29 2026 (Noa): Zoom recordings in the Library, doodles switch, pull down to refresh
s=open(p,encoding="utf-8").read()
if 'id:"2026-1229-zoomrec"' not in s:
    assert s.count(a)==1
    s=s.replace(a,a+'''  {id:"2026-1229-zoomrec", date:"December 29, 2026", title:"Class recordings", aud:"club", items:[
    ["🎬","New recordings stay for a week","New class recordings now come straight from Zoom and play right in <b>Club → Library</b>. Each one shows the last day you can watch it. After that only the video goes: the summary, the words and the live board stay. Older recordings aren't changing.","club"]
  ], quiet:1},
  {id:"2026-1229-pull", date:"December 29, 2026", title:"Pull to refresh and a doodles switch", items:[
    ["🔄","Pull down to refresh","On your phone, at the top of any page, pull down with your finger and let go: Hibi refreshes."],
    ["✏️","Turn off the pencil doodles","Not a fan of the little drawings? Switch them off in <b>Settings → Look & feel → Pencil doodles</b>."]
  ], quiet:1},
''')
    open(p,"w",encoding="utf-8").write(s)

# Dec 29 2026 (Noa): sweep
s=open(p,encoding="utf-8").read()
if 'id:"2026-1229-sweep"' not in s:
    assert s.count(a)==1
    s=s.replace(a,a+'''  {id:"2026-1229-sweep", date:"December 29, 2026", title:"An easier menu on phones", items:[
    ["📱","Menu names you can read","On phones and tablets, the name of the folder you're in was dark on black. Now it's easy to read."]
  ], quiet:1},
''')
    open(p,"w",encoding="utf-8").write(s)

# Dec 29 2026 (Noa): class notes with formatting
s=open(p,encoding="utf-8").read()
if 'id:"2026-1229-notes"' not in s:
    assert s.count(a)==1
    s=s.replace(a,a+'''  {id:"2026-1229-notes", date:"December 29, 2026", title:"Class notes with bold, colors and lists", items:[
    ["✏️","Format your class notes","In <b>My notebook → Class notes</b> you now have <b>bold</b>, <i>italic</i>, underline, strikethrough, three highlighters, headings, bullets, numbers and checklists. The notes you already have stay the same.","classnotes"],
    ["✅","Fix a mistake","Select what you got wrong and press <b>✗→✓</b>. It gets crossed out and you write the right version next to it.","classnotes"],
    ["⌨️","Keyboard shortcuts","On a computer, tap <b>Shortcuts</b> above your notes to see them all. You can also type <b>-</b> and a space for a list, or <b>[]</b> and a space for a checklist.","classnotes"]
  ], quiet:1},
''')
    open(p,"w",encoding="utf-8").write(s)

# Dec 30 2026 (Noa): the translator checks itself
s=open(p,encoding="utf-8").read()
if 'id:"2026-1230-translator"' not in s:
    assert s.count(a)==1
    s=s.replace(a,a+'''  {id:"2026-1230-translator", date:"December 30, 2026", title:"A smarter Translator", items:[
    ["🔁","It checks itself","If the <b>Translator</b> gives you back the same word you wrote, it now tries again in the other language. Words like <i>hotel</i> say they're the same in both.","translate"],
    ["💡","Looks wrong?","Add more words or write the whole sentence. One word can mean many things: <i>banco</i> can be a bank or a bench.","translate"]
  ], quiet:1},
''')
    open(p,"w",encoding="utf-8").write(s)
s=open(p,encoding="utf-8").read()
if 'id:"2027-0102-workshops2"' not in s:
    assert s.count(a)==1
    s=s.replace(a,a+'''  {id:"2027-0102-workshops2", date:"January 2, 2027", title:"Workshops with Noa, for everyone", items:[
    ["🎬","37 short video workshops","Grammar, vocabulary, fluency and pronunciation. Noa explains each topic in 2 to 18 minutes, in Spanish with lots of examples in English. Find them in <b>Practice → Workshops</b>.","quiz"],
    ["✏️","Each one with a study guide and exercises","Hibi checks your answers, and when you write your own sentences you get feedback on them. You'll also see a link to the workshop on the notes about the same topic."]
  ]},
''')
    open(p,"w",encoding="utf-8").write(s)
