import json,subprocess,os,html as H
e=H.escape
D='/tmp/claude-0/s/332741741929/scratchpad/sfxlib/'
def dur(f): return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',D+'sfx/'+f+'.mp3'],capture_output=True,text=True).stdout)
K1='Kit v1 (your SFX pack)';K2='Sounds pack 2';ME='Made by Claude'
R=[# file, name, group, use, source, licence note
('01_Popup_Click','Pop-up click','Clicks & taps','Most pop-ups: cards, pills, chips',K1,'Your pack'),
('light-click','Light click','Clicks & taps','Cursor clicks, face push-ins',K2,'Pixabay-style file'),
('03_UI_Tap','UI tap','Clicks & taps','Buttons, app rows',K1,'Motion Array'),
('ui-tap','Soft UI tap','Clicks & taps','Phone taps, app rows',K2,'Pixabay-style file'),
('confirm-tap','Confirm tap','Clicks & taps','Checklists, "yes" moments, unlocks',K2,'Pixabay-style file'),
('04_Confirm_Beep','Confirm beep','Clicks & taps','Ticks with a tone',K1,'Motion Array'),
('sci-click','Sci-fi click','Clicks & taps','Text-selection boxes (bright, use rarely)',K2,'Pixabay-style file'),
('23_Flash_Click','Flash click','Clicks & taps','Shutter-style click',K1,'Your pack'),
('02_Soft_Pop_Captions','Caption pop','Pops','Caption words landing',K1,'Mountain Audio (Motion Array)'),
('pop-clean','Clean minimal pop','Pops','Pills, chips, keyword pops',K2,'Pixabay-style file'),
('pop-soft','Soft UI pop','Pops','Softer, longer pop for cards',K2,'Pixabay-style file'),
('air-whoosh','Air whoosh','Whooshes & swipes','Text entrances, title cards',K2,'Pixabay-style file'),
('swoosh-07','Swoosh 07','Whooshes & swipes','Cards sliding in, swipe-ups',K2,'Pixabay-style file'),
('swipe','Transitional swipe','Whooshes & swipes','Longer panel slides',K2,'Pixabay-style file'),
('whisper-glide','Whoosh whisper (glide)','Whooshes & swipes','Slow glides, S-curve moves',K2,'Pixabay-style file'),
('swoosh-low','Low swoosh','Whooshes & swipes','Falling moves, lines dipping',K2,'Pixabay-style file'),
('05_Screen_Sweep','Screen sweep-in','Whooshes & swipes','Full-screen graphic entering',K1,'Motion Array'),
('19_Whip','Whip','Whooshes & swipes','Fast swipes, whip pans',K1,'Your pack'),
('20_Scene_Change','Scene change','Transitions','Big section changes',K1,'Your pack'),
('21_Dark_Transition','Dark transition','Transitions','Moody, heavy changes',K1,'Your pack'),
('22_Glitch_Transition','Glitch transition','Transitions','Tech or error moments',K1,'Your pack'),
('15_Zoom_Punch','Zoom punch','Zooms','Fast punch-in on a word',K1,'Motion Array'),
('16_Zoom_Slow_Push','Slow push-in','Zooms','Slow push on the face',K1,'Your pack'),
('17_Zoom_Out','Zoom out','Zooms','Pulling back',K1,'Your pack'),
('18_Zoom_Land_Hard','Zoom lands hard','Zooms','Zoom that hits on a big word',K1,'Your pack'),
('07_Title_Slam','Title slam','Hits & slams','Big titles, big numbers (2–3 per video)',K1,'Your pack'),
('thud','Soft thud','Hits & slams','Numbers landing, softer slams',K2,'Pixabay-style file'),
('08_Stamp','Stamp','Hits & slams','Stamps, labels, verdicts',K1,'Your pack'),
('09_Ding','Ding','Dings & alerts','Rewards, good results',K1,'Your pack'),
('notif','Notification ding','Dings & alerts','Notifications, money results',K2,'Pixabay-style file'),
('alert-soft','Soft alert','Dings & alerts','Gentle alerts',K2,'Pixabay-style file'),
('low-alert','Low alert','Dings & alerts','Warnings, red zones',K2,'Pixabay-style file'),
('10_Money','Money / cash register','Dings & alerts','Payments, prices',K1,'Your pack'),
('11_Counter','Counter','Counters & ticks','Number count-ups',K1,'Your pack'),
('digital-ticks','Digital ticks','Counters & ticks','Count-ups (speeds up over 1 s)',ME,'Free to use'),
('clock-ticks','Clock ticks','Counters & ticks','Countdowns, deadlines',K2,'Pixabay-style file'),
('06_Riser','Riser (placeholder)','Risers & tones','Into big reveals',K1,'Your pack'),
('rise-tone','Soft rising tone','Risers & tones','Graphs growing, progress bars',ME,'Free to use'),
('zip-strike','Zip strike','Risers & tones','Strike-throughs, crossing out',ME,'Free to use'),
('12_Typing','Typing (placeholder)','Typing & glitch','Typed text (digital, not a real keyboard)',K1,'Your pack'),
('13_Glitch','Glitch accent','Typing & glitch','Errors, tech accents',K1,'Your pack'),
('14_Camera_Flash','Camera flash','Typing & glitch','Screenshots, photo moments',K1,'Your pack'),
]
for r in R: assert os.path.exists(D+'sfx/'+r[0]+'.mp3'),r
G=[];[G.append(r[2]) for r in R if r[2] not in G]
rows=''
for g in G:
  rows+=f'<h2>{e(g)}</h2><div class="list">'
  for f,n,_,u,s,l in [r for r in R if r[2]==g]:
    rows+=f'<div class="it"><button type="button" class="pb" data-s="{f}" aria-label="Play {e(n)}">▶</button><div class="tx"><b>{e(n)}</b><span>{e(u)}</span><small>{e(s)} · {dur(f):.2f} s · {e(l)}</small></div><button type="button" class="dl" data-f="{f}" hidden aria-label="Download {e(n)}">↓</button></div>'
  rows+='</div>'
html=open(D+'tpl.html').read().replace('%%ROWS%%',rows).replace('%%N%%',str(len(R)))
open(D+'index.html','w').write(html)
print(len(R))
