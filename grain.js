/* Paper grain under every window, automatically (Noa, Dec 23 2026: "make sure this never happens again").
   The page grain (body::after) normally starts UNDER the top bar (iPhone Safari blurs the strip under the clock otherwise), so any window
   that covers the top bar had a paler strip at its top. Before, each window was fixed by hand; now this looks at what is really on screen:
     html.gr-full = something covers the top bar        -> the grain covers the whole screen
     html.gr-nav  = something covers only the menu pills (phones) -> the grain starts right under the top bar
   Nothing to add for a new window. Rules: end of redesign.css and rd-teacher.css. Test: node build/test/grain_t.js (part of ci.sh). */
(function(){
  var R=document.documentElement, q=0; if(window.__csGrain) return;
  function seen(e){ var c=getComputedStyle(e); if(c.visibility==="hidden"||+c.opacity===0) return false; if(c.backgroundImage!=="none") return true;
    var b=c.backgroundColor; if(b==="transparent") return false; var m=/(?:rgba\([^)]*,|\/)\s*([\d.]+)(%?)\s*\)$/.exec(b); return !m||+m[1]/(m[2]?100:1)>.02; }
  /* is the bar (its own box r) covered by something you can see? clear click-catching layers don't count */
  function covered(bar,r,own){ if(!r||r.height<4||r.bottom<4) return false; var W=innerWidth, ys=[.12,.5,.88];
    for(var i=0;i<13;i++) for(var j=0;j<3;j++){ var x=Math.min(W-2,Math.max(1,W*i/12)), y=r.top+r.height*ys[j]; if(y<0||x<r.left||x>r.right) continue;
      var t=document.elementFromPoint(x,y); if(!t||t===R||t===document.body||t.closest(own)) continue;
      var s=document.elementsFromPoint(x,y); if(s.indexOf(bar)<0) continue;   /* the bar isn't really here */
      for(var k=0;k<s.length;k++){ if(s[k].closest(own)) break; if(s[k]!==R&&s[k]!==document.body&&seen(s[k])) return true; } }
    return false; }
  var OWN="header.top,body>header,nav.side,#vaBanner,#guestBar";
  function look(){ q=0; if(document.hidden||!document.body) return; var h=document.querySelector("header.top")||document.querySelector("body>header"), n=document.querySelector("nav.side");
    var f=!!h&&covered(h,h.getBoundingClientRect(),OWN), v=!f&&!!n&&innerWidth<=900&&getComputedStyle(n).position==="sticky"&&covered(n,n.getBoundingClientRect(),OWN);
    if(R.classList.contains("gr-full")!==f) R.classList.toggle("gr-full",f); if(R.classList.contains("gr-nav")!==v) R.classList.toggle("gr-nav",v); }
  function soon(){ if(!q) q=requestAnimationFrame(look); }
  window.__csGrain=look;
  function go(){ setTimeout(look,250);   /* not while the page is still opening (Dec 24 2026) */
    new MutationObserver(look).observe(document.body,{childList:true});                                                         /* a window added to the page: before it's painted */
    new MutationObserver(soon).observe(document.body,{subtree:true,attributes:true,attributeFilter:["hidden","open"]});         /* a window shown or hidden */
    ["click","keyup","resize","scroll","transitionend","animationend","hashchange"].forEach(function(e){ addEventListener(e,soon,{passive:true,capture:true}); });
    setInterval(look,600); }                                                                                                      /* anything else */
  if(document.body&&document.readyState!=="loading") go(); else addEventListener("DOMContentLoaded",go);
})();
