# Builds smooth-flow captions: words grouped into short phrases, each word with its own start time.
import json,re,os
D=os.path.dirname(os.path.abspath(__file__))
B=json.load(open(D+'/beats.json'));tr=json.load(open(D+'/tr.json'))
W=[]
for s in tr:
  for w in s['w']:
    t=w['w'].strip()
    if W and (t.startswith(',') or t=='%'): W[-1]['w']+=t; continue
    if t=='car': t='card'
    W.append(dict(w=t,s=w['s'],e=w.get('e',w['s']+.3)))
def norm(t): return re.sub(r'[^\w$%]','',t.lower())
STOP={'the','a','to','is','that','you','your','and','of','on','in','so','me','it','its'}
cuts=[0,2.78,8.3,13.88,20.3,21.7,26.84,31.18,38.18,43.04,48.7,99]
for i,b in enumerate(B):
  ws=[dict(w) for w in W if cuts[i]-0.02<=w['s']<cuts[i+1]-0.02]
  phs=[[norm(x) for x in ph.split()] for ph in re.findall(r'\[(.*?)\]',b['line'])]
  for w in ws: w['p']=None
  for k,ph in enumerate(phs):
    for j in range(len(ws)-len(ph)+1):
      if [norm(x['w']) for x in ws[j:j+len(ph)]]==ph:
        for x in ws[j:j+len(ph)]: x['p']=k
        break
  items=[]
  for j,x in enumerate(ws):
    key=1 if (x['p'] is not None and norm(x['w']) not in STOP) else 0
    stop=bool(re.search(r'[.?!]$',x['w'])) or (j+1<len(ws) and ws[j+1]['s']-x['s']>0.7)
    items.append(dict(w=re.sub(r'[.,]$','',x['w']).upper(),k=key,t=round(x['s']-b['o'],3),stop=stop))
  # segments of same kind, also split after sentence ends / long pauses
  segs=[]
  for it in items:
    if segs and segs[-1][0]==it['k'] and not segs[-1][1][-1]['stop']: segs[-1][1].append(it)
    else: segs.append([it['k'],[it]])
  def chunks(ws):
    n=len(ws);c=max(1,-(-n//3));out=[];i=0
    for q in range(c):
      m=n//c+(1 if q<n%c else 0);out.append(ws[i:i+m]);i+=m
    return out
  P=[]
  for si,(k,ws2) in enumerate(segs):
    if k==1:
      for ch in chunks(ws2):
        if P and P[-1] and P[-1][-1].get('lead'): P[-1]+=ch
        else: P.append(list(ch))
    else:
      ch=chunks(ws2)
      nxt=segs[si+1][0] if si+1<len(segs) else 0
      for q,c in enumerate(ch):
        c=[dict(x) for x in c]
        if q==len(ch)-1 and nxt==1 and not c[-1]['stop'] and len(c)<=3:
          c[-1]['lead']=1
        P.append(c)
  for ph in P:
    for x in ph: x.pop('lead',None); x.pop('stop',None)
  b['phrases']=P
json.dump(B,open(D+'/beats.json','w'))
for b in B: print(b['id'],[' '.join(x['w'] for x in p) for p in b['phrases']])
