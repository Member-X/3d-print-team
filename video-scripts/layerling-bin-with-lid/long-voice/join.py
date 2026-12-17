# join.py - glue part1 (trimmed), part2 (footage length 110.7 s) and part3 into ../layerling-lids-long-voiceover.wav/.srt/.sections.json
import wave, re, json
SR=24000
def rd(p):
    w=wave.open(p); return w.readframes(w.getnframes())
p1=rd('part1-voiceover.wav'); p2=rd('part2-voiceover.wav'); p3=rd('part3-voiceover.wav')
end1=json.load(open('part1-voiceover.sections.json'))['end']; end3=json.load(open('part3-voiceover.sections.json'))['end']
c1=int((end1+0.6)*SR)*2; p1=p1[:c1]+b'\0'*max(0,c1-len(p1))
p2=p2[:int(110.7*SR)*2]
c3=int((end3+1.2)*SR)*2; p3=p3[:c3]+b'\0'*max(0,c3-len(p3))
offs=[0,len(p1)/2/SR,(len(p1)+len(p2))/2/SR]
w=wave.open('../layerling-lids-long-voiceover.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(p1+p2+p3); w.close()
def ts2s(t): h,m,s=t.split(':'); s,ms=s.split(','); return int(h)*3600+int(m)*60+int(s)+int(ms)/1000
def s2ts(x): ms=int(round(x*1000)); return f"{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}"
out=[];n=0;secs=[]
for f,o in zip(['part1','part2','part3'],offs):
    for blk in open(f+'-voiceover.srt',encoding='utf8').read().strip().split('\n\n'):
        L=blk.split('\n'); a,b=L[1].split(' --> '); n+=1
        out.append(f"{n}\n{s2ts(ts2s(a)+o)} --> {s2ts(ts2s(b)+o)}\n"+'\n'.join(L[2:])+'\n')
    secs+=[[round(s[0]+o,2),round(s[1]+o,2)] for s in json.load(open(f+'-voiceover.sections.json'))['sections']]
open('../layerling-lids-long-voiceover.srt','w',encoding='utf8').write('\n'.join(out))
names=re.findall(r'^## (.*?) @',open('../layerling-lids-long.md',encoding='utf8').read(),re.M)
json.dump({'offsets':offs,'sections':[[nm]+s for nm,s in zip(names,secs)]},open('../layerling-lids-long-voiceover.sections.json','w'),indent=1)
print('total %.1fs' % ((len(p1)+len(p2)+len(p3))/2/SR))
