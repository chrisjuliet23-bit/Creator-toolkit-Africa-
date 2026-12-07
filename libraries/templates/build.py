import json,re,os
T=json.load(open('t.json'))
KW=[('keyboard','typ'),('typing','typ'),('counter','digital-ticks'),('cash register','notif'),('chime','notif'),('notification','notif'),('rising tone','rise-tone'),('shimmer','whisper-glide'),
('unlock','confirm-tap'),('thud','thud'),('slam','thud'),('swipe','swipe'),('swish','swipe'),('air whoosh','air-whoosh'),('whoosh','swoosh-07'),('light tick','confirm-tap'),('tick per','confirm-tap'),('light ticks','confirm-tap'),
('light click','light-click'),('click','light-click'),('pop','pop-clean')]
LAB={'digital-ticks':'Counter','notif':'Ding','rise-tone':'Rising tone','whisper-glide':'Shimmer','confirm-tap':'Tick','thud':'Thud','swipe':'Swipe','air-whoosh':'Air whoosh','swoosh-07':'Whoosh','light-click':'Click','pop-clean':'Pop'}
M={}
for t in T:
  s=t['snd'].lower();out=[];seen=set()
  for k,i in KW:
    if k in s and i not in seen:
      seen.add(i)
      if i=='typ': out.append([None,'Typing'])
      else:
        if i=='swoosh-07' and 'air-whoosh' in seen: continue
        if i=='light-click' and 'confirm-tap' in seen and 'click' not in s.replace('light tick',''): continue
        out.append([i,LAB[i]])
      s=s.replace(k,'')
  M[t['n']]=out
KIT=[
dict(role='Light click',file='Soft UI hover tick',note='70 ms, crisp, very small.',v='ok',use='Face push-in on "limits" (beat 1), cursor clicks',ids=['light-click']),
dict(role='Light tap / phone tap',file='UI tap soft short',note='Rounder than the click.',v='ok',use='App rows, buttons pressed',ids=['ui-tap']),
dict(role='Soft tick (check)',file='Confirm tap',note='A gentle "yes" tick, not a beep.',v='ok',use='Checklists (beat 8), unlock',ids=['confirm-tap']),
dict(role='Soft pop',file='Clean minimal pop',note='Backup: soft UI pop (slightly longer).',v='ok',use='Pills, chips, pop-up cards',ids=['pop-clean','pop-soft']),
dict(role='Soft notification tick',file='New notification 018',note='A soft two-note ding. Backup: soft alert.',v='ok',use='Beat 1 notifications, money results',ids=['notif','alert-soft']),
dict(role='Soft air whoosh',file='Air whoosh',note='0.35 s, airy, no bass.',v='ok',use='Beat 5 title card, text entrances',ids=['air-whoosh']),
dict(role='Soft swipe-up',file='Swoosh 07',note='Backup: transitional swipe (longer).',v='ok',use='Banking app (beats 6 and 9), cards sliding in',ids=['swoosh-07','swipe']),
dict(role='Soft glide whoosh',file='Whoosh whisper',note='Slow and airy, about 2 s; I trimmed the start.',v='ok',use='His S-curve glide (beats 6 and 9)',ids=['whisper-glide']),
dict(role='Down-swoosh',file='Copyright-free swoosh',note='Low and falling, but not a clear pitch drop.',v='mid',use='Score line dips (beat 10)',ids=['swoosh-low']),
dict(role='Soft low thud / title slam',file='Windy thud',note='Trimmed to 0.7 s so there is no boom tail. Used for both roles.',v='mid',use='20% slam, "40%" zoom (beat 10)',ids=['thud']),
dict(role='Low alert pulse',file='Warning low 2',note='One low, soft tone.',v='ok',use='Beat 11 red zone',ids=['low-alert']),
dict(role='Sci-fi click',file='Sci-fi UI click',note='Very bright and thin. Spare, for selection boxes only.',v='mid',use='Text-selection sweeps',ids=['sci-click']),
dict(role='Counter ticks',file='Clock ticking (trimmed)',note='Real clock ticks: too slow and "clocky" for a counter. Use my digital ticks instead.',v='mid',use='Alternative for countdowns only',ids=['clock-ticks']),
dict(role='Counter ticks',file='Made by me: digital ticks',note='22 soft blips that speed up over 1 s.',v='ok',use='20%, 40%, money and score count-ups',ids=['digital-ticks']),
dict(role='Soft rising tone',file='Made by me: rising tone',note='2 s gentle swell, very quiet.',v='ok',use='Graph growing (beat 10), progress bars',ids=['rise-tone']),
dict(role='Zip / strike',file='Made by me: zip strike',note='0.2 s soft zip.',v='ok',use='Limit struck out (beat 9)',ids=['zip-strike']),
dict(role='Keyboard typing',file='None yet',note='Nothing in this pack or the earlier ones. Needed for typed text (T7, T10, T23, T29, T46).',v='no',use='Typed captions, name tags',ids=[]),
]
d=json.dumps(T,ensure_ascii=False).replace('</','<\\/')
k=json.dumps(dict(map=M,kit=KIT),ensure_ascii=False).replace('</','<\\/')
import sys,shutil
def emit(outdir,cats,title,h1,lead,renum,pfx='T'):
  TT=[dict(x) for x in T if x['cat'] in cats] if cats else T
  MM={}
  for i,x in enumerate(TT):
    MM[i+1]=M[x['n']]
    if renum: x['n']=i+1
  html=open('tpl.html').read().replace('%%DATA%%',json.dumps(TT,ensure_ascii=False).replace('</','<\\/')).replace('%%KIT%%',json.dumps(dict(map=MM if renum else M,kit=KIT),ensure_ascii=False).replace('</','<\\/'))
  html=html.replace('<title>50 motion templates</title>',f'<title>{title}</title>').replace('<h1>50 motion templates from your 8 references</h1>',f'<h1>{h1}</h1>')
  if lead: html=re.sub(r'<p class="lead">Every text placement.*?</p>',lead,html,count=1,flags=re.S)
  html=html.replace('<section class="band" id="kit"></section>','').replace('<body data-grad','<body data-pfx="'+pfx+'" data-grad')
  os.makedirs(outdir+'/sfx',exist_ok=True);open(outdir+'/index.html','w').write(html)
  for f in os.listdir('out/sfx'): shutil.copy('out/sfx/'+f,outdir+'/sfx/'+f)
os.makedirs('out',exist_ok=True)
open('out/index.html','w').write(open('tpl.html').read().replace('%%DATA%%',d).replace('%%KIT%%',k))
emit('cap',['Captions'],'Caption library','Caption library','<p class="lead">My caption styles for talking-head videos: <b>words on the chest while he talks</b>. Each one is live and looping, with where it sits, how it moves, and the sound it needs. Quote the number ("C4") when you brief an edit. Turn the shiny gradient and pop-up glow on or off at the top.</p>',True,'C')
emit('txt',['Titles'],'Text animation library','Text animation library','<p class="lead">My text animations for <b>hooks, titles, chapter cards, names and end cards</b>: bigger type moments between or over talking-head shots. Each is live and looping. Quote the number ("A6") when you brief an edit.</p>',True,'A')

print({n:[x[1] for x in v] for n,v in list(M.items())[:50]})
