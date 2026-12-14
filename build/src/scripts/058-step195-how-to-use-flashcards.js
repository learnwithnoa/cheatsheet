/* step195: how to use flashcards */
(function(){
  const K="ncs-fchow", shut=()=>{ try{ return localStorage.getItem(K)!=="0"; }catch(e){ return true; } }; /* Dec 14 2026 (Noa): closed by default, opens only for people who opened it */
  const steps={
    words:["<b>Before you flip</b>, try to remember the meaning. Say it out loud or in your head.","<b>Tap the card</b> to flip it and check.","<b>Be honest:</b> tap ✓ <b>I knew it</b> only if you got it without peeking. If you weren't sure, tap ✗ <b>Didn't know</b>.","Words you don't know come back a few cards later. Words you know come back <b>later and later</b> (tomorrow, in 3 days, a week, two weeks, a month), right before you'd forget them. That's called <b>spaced repetition</b>.","<b>📅 To review today</b> shows how many cards are waiting. When it says <b>✅ All caught up</b>, you're done for the day (you can keep practicing if you want). After ✓ <b>3 times</b>, a word counts as <b>learned</b>.","A word with more than one use gets a card for each. On the back, tap <b>🔀 Other uses</b> to see the rest.","Tip: tap <b>Start in Spanish</b> to practice saying the word in English."],
    irr:["<b>Before you flip</b>, say the <b>past simple</b> and <b>past participle</b> out loud (go → went → gone).","<b>Tap the card</b> to flip it and check. Tap 🔊 Listen to hear it.","<b>Be honest:</b> tap ✓ <b>I knew it</b> only if you got both forms right. Otherwise tap ✗ <b>Didn't know</b>.","Verbs you miss go to 📌 <b>Review</b>. After ✓ <b>3 times in a row</b>, you know that verb."]
  };
  window.__fcHow=k=>`<details class="fc-how"${shut()?"":" open"}><summary>💡 How to use flashcards</summary><ol>${(steps[k]||steps.words).map(x=>`<li>${x}</li>`).join("")}</ol><p class="fc-how-tip">A few minutes every day works better than one long session.</p></details>`;
  const fill=()=>document.querySelectorAll("[data-fchow]").forEach(s=>{ if(!s.firstChild) s.innerHTML=window.__fcHow(s.dataset.fchow); });
  document.addEventListener("toggle",e=>{ const d=e.target; if(d&&d.classList&&d.classList.contains("fc-how")){ try{ localStorage.setItem(K,d.open?"0":"1"); }catch(_){}
    document.querySelectorAll(".fc-how").forEach(x=>{ if(x!==d&&x.open!==d.open) x.open=d.open; }); } },true);
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",fill); else fill();
})();
