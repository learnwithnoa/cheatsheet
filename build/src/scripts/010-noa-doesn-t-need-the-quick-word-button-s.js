
/* "+ Word" in the top bar: everyone has it, Noa too (Dec 4 2026, Noa asked for it back; it used to be hidden on his account) */
(function(){ function t(){ const b=document.getElementById("hdrWord"); if(b) b.hidden=false; }
  document.addEventListener("cs-teacher",t); document.addEventListener("cs-preview",t); setTimeout(t,1500); })();
