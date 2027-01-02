#!/usr/bin/env python3
"""Workshops (Noa, Jan 2 2027): build/workshops/*.txt -> ws/index.json + ws/<id>.json (run by build.sh; also checks every question).
Format of a workshop file:
  # Heading + text           a section of the study guide (**bold**, *italic*, lines with "- " are bullets)
  R Title | https://…        an extra link
  %% Heading                 words: word | type | Spanish | example
  !! Heading                 choose: question | RIGHT answer | wrong | wrong | wrong | why      (the order is mixed here, always in the same way)
  __ Heading                 type it: question with ___ | answer / other answer ; second blank | why
  >> Heading                 fix the mistake: sentence | correct / also correct | why
  ~~ Heading                 write your own: task | example answer (Hibi's AI reads it)
  @ text                     a speaking task for the end
_index.txt: == group | emoji | name | intro, then one line per workshop: id | emoji | title | minutes | level | summary | practice slug | practice name | notes pages.
The video links are NOT here (public repo): they live in clubPublic/workshops (hubsync ws-links)."""
import os,re,json,hashlib,sys
H=os.path.dirname(os.path.abspath(__file__)); S=os.path.join(H,"workshops"); O=os.path.join(H,"..","ws")
err=[]
def parts(l,n=None): return [p.strip() for p in l.split(" | ")]
def parse(id,txt):
    sec=[];ex=[];links=[];turn="";cur=None
    for ln,raw in enumerate(txt.split("\n"),1):
        l=raw.rstrip(); bad=lambda m:err.append(f"{id}:{ln} {m}: {l[:90]}")
        if l.startswith("# "): cur={"type":"text","h":l[2:],"body":""}; sec.append(cur); continue
        if l.startswith("%% "): cur={"type":"vocab","h":l[3:],"items":[]}; sec.append(cur); continue
        m=re.match(r"(!!|__|>>|~~) (.+)",l)
        if m: cur={"type":{"!!":"choice","__":"gap",">>":"fix","~~":"write"}[m[1]],"h":m[2],"items":[]}; ex.append(cur); continue
        if l.startswith("R "):
            p=parts(l[2:]); links.append({"t":p[0],"u":p[1]}); continue
        if l.startswith("@ "): turn=l[2:]; continue
        if cur is None: 
            if l: bad("text before the first heading")
            continue
        if cur["type"]=="text": cur["body"]+=l+"\n"; continue
        if not l: continue
        p=parts(l)
        if cur["type"]=="vocab":
            if len(p)!=4: bad("a word needs 4 parts"); continue
            p[2]=p[2].replace("🇨🇱 ",""); cur["items"].append(dict(zip(("w","pos","tr","ex"),p))); continue
        t=cur["type"]; it={"q":p[0]}
        if t=="choice":
            if len(p)<5: bad("choose needs at least 3 options and a why"); continue
            op=p[1:-1]; note=p[-1]
            if len(set(x.lower() for x in op))!=len(op): bad("repeated option")
            k=sorted(range(len(op)),key=lambda i:hashlib.md5((id+p[0]+op[i]).encode()).hexdigest())
            it.update(opts=[op[i] for i in k],a=k.index(0),note=note)
        elif t=="gap":
            if len(p) not in(2,3): bad("type it needs 2 or 3 parts"); continue
            a=[[v.strip() for v in re.split(r" / ",b)] for b in p[1].split(" ; ")]
            if len(re.findall(r"_{2,}",p[0]))!=len(a): bad("blanks and answers don't match")
            it["a"]=a
            if len(p)>2: it["note"]=p[2]
        elif t=="fix":
            if len(p) not in(2,3): bad("fix needs 2 or 3 parts"); continue
            it["a"]=[v.strip() for v in p[1].split(" / ")]
            if p[0] in it["a"]: bad("the mistake is the same as the answer")
            if len(p)>2: it["note"]=p[2]
        else:
            if len(p)!=2: bad("write needs 2 parts"); continue
            it["a"]=[p[1]]
        cur["items"].append(it)
    for s in sec:
        if s["type"]=="text": s["body"]=s["body"].strip("\n"); 
        if not s.get("body") and not s.get("items"): err.append(f"{id}: empty section {s['h']}")
    n=sum(len(x["items"]) for x in ex)
    if n<11: err.append(f"{id}: only {n} questions")
    for x in ex:
        if x["type"]=="choice":
            pos=[i["a"] for i in x["items"]]
            if len(pos)>4 and len(set(pos))<2: err.append(f"{id}: the right answer is always in the same place")
    return {"sections":sec,"exercises":ex,"links":links,"yourTurn":turn},n
def main():
    groups=[];seen=set();tot=0; os.makedirs(O,exist_ok=True)
    for l in open(os.path.join(S,"_index.txt"),encoding="utf8"):
        l=l.rstrip("\n")
        if not l.strip(): continue
        if l.startswith("== "):
            p=parts(l[3:]); groups.append({"id":p[0],"ico":p[1],"name":p[2],"intro":p[3],"list":[]}); continue
        p=[x.strip() for x in l.split("|")]; id=p[0]; seen.add(id)
        if len(p)!=9: err.append(f"_index: {id} has {len(p)} parts, not 9"); continue
        d,n=parse(id,open(os.path.join(S,id+".txt"),encoding="utf8").read()); tot+=n
        it={"id":id,"ico":p[1],"title":p[2],"min":int(p[3]),"lvl":p[4],"summary":p[5],"n":n}
        if p[6]: it["prac"]={"s":p[6],"label":p[7]}
        if p[8]: it["notes"]=p[8].split(",")
        groups[-1]["list"].append(it)
        json.dump({"id":id,**d},open(os.path.join(O,id+".json"),"w",encoding="utf8"),ensure_ascii=False,separators=(",",":"))
    for f in os.listdir(S):
        if f.endswith(".txt") and f!="_index.txt" and f[:-4] not in seen: err.append("not in _index: "+f)
    for f in os.listdir(O):
        if f!="index.json" and f[:-5] not in seen: os.remove(os.path.join(O,f))
    json.dump({"groups":groups},open(os.path.join(O,"index.json"),"w",encoding="utf8"),ensure_ascii=False,separators=(",",":"))
    if err: print("\n".join(err)); sys.exit(1)
    print(f"workshops: {len(seen)}, {tot} questions")
main()
