/* Class notes with formatting (Noa, Dec 29 2026, option A + the ✗→✓ button): bold, italic, underline, strikethrough, 3 highlighters,
   heading, bullets, numbers, checklist, clear, undo / redo, "Fix a mistake", and a keyboard shortcut for each one.
   The <textarea> stays (hidden) with the PLAIN text, so everything that reads notes (summaries, ✨ find words, search, old versions of Hibi) keeps working.
   A saved note = {text: plain, h: formatted}; h is only used while plain(h) === text, so a note edited by an older Hibi never shows old formatting.
   h can come from another person's account (View as) or a paste: it ALWAYS goes through clean(), which writes only the tags below and no attributes of theirs.
   Loads before 016-main-app.js, which calls window.__rn. */
(function(){
  const HL={y:"#F2D21B",p:"#FF9CCB",g:"#A8E07A"}, PH="right version";
  const E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const rgb=c=>{ const m=String(c||"").match(/\d+/g); return m&&m.length>=3&&!(m.length>3&&+m[3]===0)?"#"+m.slice(0,3).map(x=>(+x).toString(16).padStart(2,"0")).join("").toUpperCase():""; };
  const hlOf=el=>{ if(el.tagName==="MARK"){ const k=el.className.replace("rn-",""); return HL[k]?k:"y"; } const c=rgb(el.style&&el.style.backgroundColor); return Object.keys(HL).find(k=>HL[k]===c)||""; };
  const DROP=/^(SCRIPT|STYLE|TEMPLATE|HEAD|TITLE|META|LINK|IFRAME|OBJECT|SVG|MATH|NOSCRIPT|IMG|VIDEO|AUDIO|BUTTON|INPUT|TEXTAREA|SELECT)$/i;
  const doc=h=>new DOMParser().parseFromString("<body>"+String(h||"")+"</body>","text/html").body;
  /* any HTML → only our own tags */
  function clean(html,pasted){
    const kids=(n,d)=>Array.from(n.childNodes).map(c=>one(c,d)).join("");
    function one(n,d){
      if(n.nodeType===3) return E(pasted?n.data.replace(/[ \t\r\n]+/g," "):n.data);
      if(n.nodeType!==1||DROP.test(n.tagName)||d>40) return "";
      const t=n.tagName, st=n.style||{}, inner=()=>kids(n,d+1);
      if(t==="BR") return "<br>";
      if(t==="UL"||t==="OL"){ const li=Array.from(n.children).map(c=>c.tagName==="LI"?one(c,d+1):/^(UL|OL)$/.test(c.tagName)?one(c,d+1):"<li>"+one(c,d+1)+"</li>").join(""); const g=t.toLowerCase(); return li?"<"+g+(g==="ul"&&n.classList.contains("ck")?' class="ck"':"")+">"+li+"</"+g+">":""; }
      if(t==="LI") return "<li"+(n.classList.contains("on")?' class="on"':"")+">"+inner()+"</li>";
      if(/^H[1-6]$/.test(t)) return "<h3>"+inner()+"</h3>";
      if(t==="TD"||t==="TH") return inner()+" ";
      if(/^(DIV|P|SECTION|ARTICLE|TR|BLOCKQUOTE|PRE|DT|DD)$/.test(t)) return "<div>"+inner()+"</div>";
      if(t==="S"&&n.classList.contains("no")) return '<s class="no">'+E(n.textContent)+"</s>";
      if(t==="B"&&n.classList.contains("yes")) return n.textContent?'<b class="yes">'+E(n.textContent)+"</b>":"";
      let h=inner(); if(!h) return "";
      const w=String(st.fontWeight||""), dec=String(st.textDecoration||st.textDecorationLine||"");
      if((/^(B|STRONG)$/.test(t)&&!/^(normal|400)$/.test(w))||/^(bold|[6-9]00)$/.test(w)) h="<b>"+h+"</b>";
      if(/^(I|EM)$/.test(t)||st.fontStyle==="italic") h="<i>"+h+"</i>";
      if(t==="U"||t==="INS"||/underline/.test(dec)&&t!=="A") h="<u>"+h+"</u>";
      if(/^(S|STRIKE|DEL)$/.test(t)||/line-through/.test(dec)) h="<s>"+h+"</s>";
      const k=hlOf(n); if(k) h='<mark class="rn-'+k+'">'+h+"</mark>";
      return h;
    }
    return kids(doc(html),0);
  }
  /* formatted → plain text (lists as "- " / "1. ", a fixed mistake as "wrong → right"). Ticks don't change it, so ticking a box never makes a summary "old" */
  function plain(html){
    let o=""; const nl=()=>{ if(o&&!o.endsWith("\n")) o+="\n"; };
    (function walk(n){ n.childNodes.forEach(c=>{
      if(c.nodeType===3){ o+=c.data; return; } if(c.nodeType!==1) return; const t=c.tagName;
      if(t==="BR"){ o+="\n"; return; }
      const block=/^(DIV|H3|UL|OL|LI)$/.test(t); if(block) nl();
      if(t==="LI") o+=c.parentNode.tagName==="OL"?(Array.from(c.parentNode.children).indexOf(c)+1)+". ":"- ";
      walk(c); if(t==="S"&&c.classList.contains("no")) o+=" →"; if(block) nl();
    }); })(doc(html));
    return o.replace(/\u00a0/g," ").trim();
  }
  const fmt=h=>/<(b|i|u|s|mark|h3|ul|ol)\b/.test(h);
  const fromText=t=>String(t||"").split("\n").map(l=>"<div>"+(l?E(l):"<br>")+"</div>").join("");
  const good=(text,h)=>{ if(!h) return ""; const c=clean(h); return plain(c)===String(text||"").trim()?c:""; };
  /* the editor needs the highlighter as a style (that's what the browser's own command adds and removes) */
  const toEd=h=>h.replace(/<mark class="rn-(.)">/g,(m,k)=>'<span style="background-color:'+HL[k]+'">').replace(/<\/mark>/g,"</span>");

  const mac=/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent), M=mac?"⌘":"Ctrl+", S=mac?"⇧":"Shift+", A=mac?"⌥":"Alt+";
  const ic=p=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+p+"</svg>", sw=k=>'<span class="rn-sw" style="background:'+HL[k]+'"></span>';
  const T={b:["Bold","<b>B</b>",M+"B"],i:["Italic","<i>I</i>",M+"I"],u:["Underline","<u>U</u>",M+"U"],s:["Strikethrough","<s>S</s>",M+S+"X"],
    y:["Yellow highlighter",sw("y"),M+S+"H"],p:["Pink highlighter",sw("p"),""],g:["Green highlighter",sw("g"),""],
    f:["Fix a mistake","✗→✓",M+S+"F"],h:["Heading","H",M+A+"1"],
    ul:["Bullet list",ic('<path d="M9 6h12M9 12h12M9 18h12"/><path d="M3 5h2v2H3zM3 11h2v2H3zM3 17h2v2H3z" fill="currentColor"/>'),M+S+"8"],
    ol:["Numbered list",ic('<path d="M10 6h11M10 12h11M10 18h11"/><path d="M3 4h1.5v5M2.5 14h3l-3 5h3" stroke-width="1.5"/>'),M+S+"7"],
    ck:["Checklist",ic('<path d="M3 4h6v6H3zM13 7h8M3 14h6v6H3zM13 17h8M4.5 7l1.5 1.5L9 5"/>'),M+S+"9"],
    x:["Clear formatting",ic('<path d="M5 5h13M11 5l-3 14M14 14l6 6M20 14l-6 6"/>'),M+"\\"],
    z:["Undo",ic('<path d="M8 5L4 9l4 4M4 9h10a5 5 0 010 10H9"/>'),M+"Z"],r:["Redo",ic('<path d="M16 5l4 4-4 4M20 9H10a5 5 0 000 10h5"/>'),mac?M+S+"Z":"Ctrl+Y"]};
  const BAR=["b","i","u","s","|","y","p","g","|","f","|","h","ul","ol","ck","|","x","z","r"];
  const KEYS=["b","i","u","s","y","f","h","ul","ol","ck","x","z","r"], TYPED=[["Bullet list","- space"],["Numbered list","1. space"],["Checklist","[] space"],["Heading","# space"]];
  const tip=m=>{ if(window.toast) window.toast(m); else { const t=document.getElementById("toast"); if(t){ t.textContent=m; t.classList.add("show"); setTimeout(()=>t.classList.remove("show"),2600); } } };
  let n=0;

  function mount(ta,html){
    const id="rn"+(++n), box=document.createElement("div"); box.className="rn-box";
    box.innerHTML='<div class="rn-bar" role="toolbar" aria-label="Formatting">'+BAR.map(k=>k==="|"?'<span class="rn-sep"></span>':'<button type="button" class="rn-b rn-b-'+k+'" data-rn="'+k+'" aria-label="'+T[k][0]+'" title="'+T[k][0]+(T[k][2]?" ("+E(T[k][2])+")":"")+'">'+T[k][1]+"</button>").join("")+
      '<button type="button" class="rn-b rn-kb" data-rnkeys aria-expanded="false" aria-controls="'+id+'" title="Keyboard shortcuts">⌨ Shortcuts</button></div>'+
      '<div class="rn-keys" id="'+id+'" hidden>'+KEYS.map(k=>"<p>"+T[k][0]+"<kbd>"+E(T[k][2])+"</kbd></p>").join("")+TYPED.map(x=>"<p>"+x[0]+" as you type<kbd>"+x[1]+"</kbd></p>").join("")+"</div>"+
      '<div class="rn rn-ed" contenteditable="true" role="textbox" aria-multiline="true" spellcheck="true"></div>';
    const ed=box.querySelector(".rn-ed"), bar=box.querySelector(".rn-bar"); let last=null;
    ed.setAttribute("aria-label",ta.id==="cnEdit"?"Edit note":"Class notes"); ed.dataset.ph=ta.placeholder||"";
    ta.hidden=true; ta.insertAdjacentElement("afterend",box); ta.focus=()=>ed.focus();
    const sel=()=>getSelection(), inside=()=>{ const s=sel(); return s.rangeCount&&ed.contains(s.anchorNode); };
    const at=q=>{ if(!inside()) return null; let e=sel().anchorNode; e=(e.nodeType===1?e:e.parentElement); e=e&&e.closest(q); return e&&ed.contains(e)&&e!==ed?e:null; };
    const cmd=(c,a)=>{ try{ document.execCommand("defaultParagraphSeparator",false,"div"); document.execCommand("styleWithCSS",false,c==="hiliteColor"); }catch(e){} document.execCommand(c,false,a); };
    const hlNow=()=>{ const e=at("[style*=background]"); return e?hlOf(e):""; };
    const get=()=>clean(ed.innerHTML).replace('<b class="yes">'+PH+"</b>","");
    const empty=()=>ed.classList.toggle("rn-empty",!ed.textContent&&!ed.querySelector("li,h3")&&ed.querySelectorAll("div,br").length<2);
    const push=()=>{ empty(); ta.value=plain(get()); ta.dispatchEvent(new Event("input",{bubbles:true})); };
    function state(){ const q=c=>{ try{ return document.queryCommandState(c); }catch(e){ return false; } }, on={}, i=inside();
      if(i){ const u=at("ul"), h=at("h3"), k=hlNow(); on.b=q("bold")&&!h; on.i=q("italic"); on.u=q("underline"); on.s=q("strikeThrough"); if(k) on[k]=1; on.h=h; on.ul=u&&!u.classList.contains("ck"); on.ck=u&&u.classList.contains("ck"); on.ol=!u&&at("ol"); last=sel().getRangeAt(0).cloneRange(); }
      bar.querySelectorAll("[data-rn]").forEach(b=>{ if(!/^[fxzr]$/.test(b.dataset.rn)) b.setAttribute("aria-pressed",String(!!on[b.dataset.rn])); }); }
    function run(k){
      if(!inside()){ ed.focus(); if(last&&ed.contains(last.startContainer)){ const s=sel(); s.removeAllRanges(); s.addRange(last); } }
      const s=sel();
      if(HL[k]) cmd("hiliteColor",hlNow()===k?"transparent":HL[k]);
      else if(k==="h") cmd("formatBlock",at("h3")?"div":"h3");
      else if(k==="ul"||k==="ck"){ const u=at("ul"), want=k==="ck"; if(u&&u.classList.contains("ck")!==want) u.classList.toggle("ck",want); else { cmd("insertUnorderedList"); const v=at("ul"); if(v) v.classList.toggle("ck",want); } }
      else if(k==="x"){ cmd("removeFormat"); cmd("hiliteColor","transparent"); if(at("h3")) cmd("formatBlock","div");
        const r=s.rangeCount&&s.getRangeAt(0); if(r) ed.querySelectorAll("s.no,b.yes").forEach(e=>{ if(r.intersectsNode(e)) e.replaceWith(document.createTextNode(e.textContent)); }); }
      else if(k==="f"){ const raw=s.toString(), t=raw.trim(); if(!t||!inside()){ tip("Select the mistake first, then press ✗→✓"); return; } if(/\n/.test(t)){ tip("Fix one line at a time"); return; }
        cmd("insertHTML",'<s class="no">'+E(t)+'</s>&nbsp;<b class="yes">'+PH+"</b>"+(/\s$/.test(raw)?"&nbsp;":""));
        const y=Array.from(ed.querySelectorAll("b.yes")).filter(e=>e.textContent===PH).pop(); if(y) s.selectAllChildren(y); }
      else cmd({b:"bold",i:"italic",u:"underline",s:"strikeThrough",ol:"insertOrderedList",z:"undo",r:"redo"}[k]);
      push(); state();
    }
    bar.addEventListener("mousedown",e=>e.preventDefault());
    bar.addEventListener("click",e=>{ const b=e.target.closest("[data-rn]"); if(b){ run(b.dataset.rn); return; } const k=e.target.closest("[data-rnkeys]"); if(k){ const p=box.querySelector(".rn-keys"); p.hidden=!p.hidden; k.setAttribute("aria-expanded",String(!p.hidden)); } });
    ed.addEventListener("keydown",e=>{
      const m=mac?e.metaKey:e.ctrlKey, k=e.key.toLowerCase(); let r="";
      if(m&&e.altKey) r=e.code==="Digit1"?"h":"";
      else if(m&&e.shiftKey) r={KeyX:"s",KeyH:"y",KeyF:"f",Digit8:"ul",Digit7:"ol",Digit9:"ck"}[e.code]||"";
      else if(m) r={b:"b",i:"i",u:"u","\\":"x"}[k]||"";
      if(r){ e.preventDefault(); e.stopPropagation(); run(r); return; }
      if(e.isComposing) return; const s=sel();
      if((e.key==="Enter"||e.key==="Tab")&&!e.shiftKey&&at("b.yes")){ /* the fix is written: go on after it, in normal text */
        e.preventDefault(); const y=at("b.yes"); let nx=y.nextSibling; if(!nx||nx.nodeType!==3){ nx=document.createTextNode("\u00a0"); y.after(nx); }
        const g=document.createRange(); g.setStart(nx,/^\s/.test(nx.data)?1:0); s.removeAllRanges(); s.addRange(g); push(); return; }
      if(e.key===" "&&!m&&s.isCollapsed&&s.anchorNode&&s.anchorNode.nodeType===3&&!at("li,h3")){
        const t=s.anchorNode, z={"-":"ul","*":"ul","1.":"ol","[]":"ck","#":"h"}[t.data.slice(0,s.anchorOffset)];
        if(z&&!(t.previousSibling&&t.previousSibling.nodeName!=="BR"&&!/^(DIV|UL|OL|H3)$/.test(t.previousSibling.nodeName))){ e.preventDefault(); const g=document.createRange(); g.setStart(t,0); g.setEnd(t,s.anchorOffset); s.removeAllRanges(); s.addRange(g); cmd("delete"); run(z); return; } }
      if(e.key==="Enter"&&!e.shiftKey) setTimeout(()=>{ const l=at("li.on"); if(l&&!l.textContent) l.classList.remove("on"); const h=at("h3"); if(h&&!h.textContent) cmd("formatBlock","div"); push(); state(); },0);
    });
    ed.addEventListener("paste",e=>{ const d=e.clipboardData; if(!d) return; e.preventDefault(); const h=d.getData("text/html"), c=h?clean(h,true):""; 
      if(c&&fmt(c)) cmd("insertHTML",toEd(c)); else document.execCommand("insertText",false,d.getData("text/plain")); push(); });
    ed.addEventListener("drop",e=>{ e.preventDefault(); });
    ed.addEventListener("input",push);
    ed.addEventListener("click",e=>{ const l=e.target.closest(".ck>li"); if(l&&e.clientX-l.getBoundingClientRect().left<28){ l.classList.toggle("on"); push(); } });
    document.addEventListener("selectionchange",()=>{ if(ed.isConnected&&(inside()||bar.querySelector('[aria-pressed="true"]'))) state(); });
    const set=(text,h)=>{ const g=good(text,h); ed.innerHTML=text||g?toEd(g||fromText(text)):""; ta.value=String(text||""); empty(); state(); };
    set(ta.value,html);
    const api={set,html:()=>{ const h=get(); return fmt(h)?h:""; },ed}; ta.__rn=api; return api;
  }
  window.__rn={ mount, plain, clean,
    /* a saved note, ready to show */
    note:x=>{ const h=good(x&&x.text,x&&x.h); return h?'<div class="rn">'+h+"</div>":E(x&&x.text||""); },
    /* tick / untick box number i of a saved note */
    tick:(x,i)=>{ const h=good(x&&x.text,x&&x.h); if(!h) return false; const d=doc(h), l=d.querySelectorAll(".ck>li")[i]; if(!l) return false; l.classList.toggle("on"); x.h=clean(d.innerHTML); return true; },
    /* copy with the formatting (Docs, email) and as plain text (everywhere else) */
    copy:async(list,head)=>{ if(!list.some(x=>good(x.text,x.h))||!window.ClipboardItem||!navigator.clipboard||!navigator.clipboard.write) return false;
      const h=list.map(x=>"<p><b>"+E(head(x))+"</b></p>"+toEd(good(x.text,x.h)||fromText(x.text))).join("<br>"), t=list.map(x=>head(x)+"\n"+x.text).join("\n\n");
      try{ await navigator.clipboard.write([new ClipboardItem({"text/html":new Blob([h],{type:"text/html"}),"text/plain":new Blob([t],{type:"text/plain"})})]); return true; }catch(e){ return false; } } };
})();
