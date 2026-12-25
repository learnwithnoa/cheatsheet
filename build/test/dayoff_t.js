// Home's club ticket after the week's last class: skips days off (info.off), knows one-off classes (info.extra). Noa, Dec 25 2026.
const fs=require('fs'),path=require('path'); const dir=path.join(__dirname,'../src/scripts'); const s=fs.readFileSync(path.join(dir,fs.readdirSync(dir).find(x=>x.startsWith('014'))),'utf8');
const a=s.indexOf('window.__csClubNext=function(){'), b=s.indexOf('function classesOf(',a), src=s.slice(a,b);
const sch=[{wd:1,name:'Monday',time:'20:00',dur:90},{wd:3,name:'Wednesday',time:'20:00',dur:90},{wd:5,name:'Friday',time:'14:30',dur:60}];
function next(now,info){ const window={}; const RD=Date; class D extends RD{ constructor(...x){ if(x.length) super(...x); else super(now); } static now(){ return now; } }
  new Function('window','feed','posts','classesOf','TZ','chileAt','Date',src)(window,()=>({info}),()=>[{week:'2026-12-21'}],()=>[],'America/Santiago',(iso,t)=>new RD(iso+'T'+t+':00-03:00'),D);
  const r=window.__csClubNext(); return r&&r.next?r.next.name+' '+r.next.start.toISOString().slice(0,10):'none'; }
const T=x=>new Date(x+'-03:00').getTime(), off=['2026-12-25','2027-01-01']; let bad=0;
[[T('2026-12-25T14:38:00'),{schedule:sch,off},'Monday 2026-12-28'],[T('2026-12-25T14:38:00'),{schedule:sch},'Friday 2026-12-25'],[T('2026-12-31T10:00:00'),{schedule:sch,off},'Monday 2027-01-04'],
 [T('2026-12-26T10:00:00'),{schedule:sch,off,extra:[{date:'2026-12-27',name:'Special',time:'20:00',dur:90}]},'Special 2026-12-27'],[T('2027-01-07T10:00:00'),{schedule:sch,off},'Friday 2027-01-08']]
 .forEach(([n,i,w])=>{ const g=next(n,i); /* 20:00 Chile = 23:00 UTC, same date */ if(g!==w){ bad++; console.log('dayoff FAIL: wanted',w,'got',g); } });
console.log(bad?'dayoff: '+bad+' wrong':'dayoff: all good'); process.exit(bad?1:0);
