import json
pass  # chunks, sil
TOTAL=74.449
speech=[]  # (start,end) segments between S0..S1
pts=[sil[0][1]]
segs=[]
cur=sil[0][1]
for a,b in sil[1:-1]:
    segs.append((cur,a)); cur=b
segs.append((cur,sil[-1][0]))
dur=[b-a for a,b in segs]; Ts=sum(dur)
inner=chunks[1:-1]
chars=[len(c.replace(' ',''))+0 for c in inner]; tc=sum(chars)
def real(sp):  # speech-time -> real
    for (a,b),d in zip(segs,dur):
        if sp<=d: return a+sp
        sp-=d
    return segs[-1][1]
starts=[0.0,sil[0][1]]; acc=0; sp_starts=[]
for k in range(1,len(inner)):
    acc+=chars[k-1]; t=real(acc/tc*Ts)
    # snap to nearest pause end if within 0.9s
    best=min(sil[1:-1],key=lambda s:abs((s[0]+s[1])/2-t))
    if abs((best[0]+best[1])/2-t)<0.9: t=best[1]
    starts.append(max(t,starts[-1]+0.4))
starts.append(sil[-1][1])
caps=[]
for i,t in enumerate(chunks):
    to= starts[i+1] if i+1<len(starts) else TOTAL
    caps.append({"text":t,"from":round(starts[i],2),"to":round(to,2)})
caps[0]["to"]=round(sil[0][1],2)
for i,c in enumerate(caps): print(i,c["from"],c["to"],c["text"][:50])
json.dump({"caps":caps,"total":TOTAL},open("captions.json","w"),ensure_ascii=False)
