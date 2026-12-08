import os
D=os.path.dirname(os.path.abspath(__file__))
fonts=sorted(os.listdir(D+'/fonts'))
def ff(f):
  n=f.replace('.woff2','');parts=n.split('-latin-');fam=parts[0];w,st=parts[1].split('-')
  name={'archivo':'Archivo','abril-fatface':'Abril Fatface','oswald':'Oswald','shadows-into-light':'Shadows Into Light','arimo':'Arimo','archivo-black':'Archivo Black','hanken-grotesk':'Hanken Grotesk','tinos':'Tinos','anton':'Anton','crimson-pro':'Crimson Pro','inter':'Inter','great-vibes':'Great Vibes','playfair-display':'Playfair Display','poppins':'Poppins','dm-serif-display':'DM Serif Display'}[fam]
  return f"@font-face{{font-family:'{name}';src:url(fonts/{f}) format('woff2');font-weight:{w};font-style:{st};font-display:block}}"
FACE='\n'.join(ff(f) for f in fonts)
# code, mood, screenshot pair, main(stack,weight,label,src), comp(stack,weight,style,label,src), numbers font, use, hero/label words
P=[
('N1','Editorial bold','Archivo + Abril',("'Archivo'",800,'Archivo','Free (Google): the exact font'),("'Abril Fatface'",400,'normal','Abril Fatface','Free (Google): the exact font'),("'Abril Fatface'",400),'Finance, business and news explainers. Bold but classy.'),
('N2','Handwritten creator','Shadow Light + Balboa',("'Oswald'",700,'Oswald (stand-in for Balboa)','Balboa is on Adobe Fonts (paid). Oswald is the closest free match'),("'Shadows Into Light'",400,'normal','Shadows Into Light','Free (Google): the exact font'),("'Oswald'",700),'Lifestyle, travel, personal stories. Casual and human.'),
('N3','Loud and clean','Arial Bold + Sans Uber',("'Arimo'",700,'Arimo (stand-in for Arial)','Arial is licensed (Monotype). Arimo has identical letter widths and is free'),("'Archivo Black'",400,'normal','Archivo Black (stand-in for Sans Uber)','Sans Uber is commercial. Archivo Black is the closest free heavy sans'),("'Archivo Black'",400),'Hooks, results, tips. Maximum punch.'),
('N4','Newsroom','ID Grotesk + Times',("'Hanken Grotesk'",700,'Hanken Grotesk (stand-in for ID Grotesk)','ID Grotesk is commercial. Hanken Grotesk is a close free grotesk'),("'Tinos'",700,'normal','Tinos (stand-in for Times)','Times is licensed. Tinos has identical letter widths and is free'),("'Tinos'",700),'Serious topics: money, law, health. Trustworthy.'),
('N5','Bold storyteller','Athelas + Moara',("'Anton'",400,'Anton (stand-in for Moara)','Moara is commercial. Anton is the closest free tall heavy sans'),("'Crimson Pro'",500,'italic','Crimson Pro italic (stand-in for Athelas)','Athelas is an Apple system font, so only licensed on Apple devices. Crimson Pro is a free book serif'),("'Anton'",400),'Motivation, story-led videos, big statements.'),
('N6','Elegant contrast','Tempting + Inter',("'Inter'",800,'Inter','Free (Google): the exact font. Also the best free stand-in for SF Pro and Helvetica'),("'Great Vibes'",400,'normal','Great Vibes (stand-in for Tempting)','Tempting is a commercial script (free for personal use only). Great Vibes is a free script with the same feel'),("'Inter'",800),'Beauty, fashion, luxury, weddings. Soft and premium.'),
('N7','Friendly premium','Poppins + Playfair Display (from your list)',("'Poppins'",700,'Poppins','Free (Google): the exact font'),("'Playfair Display'",700,'italic','Playfair Display italic','Free (Google): the exact font'),("'Poppins'",700),'Coaching, education, personal brand. Warm and polished.'),
('F5','Current (credit limit Reel)','Poppins + DM Serif Display',("'Poppins'",700,'Poppins','Free (Google)'),("'DM Serif Display'",400,'normal','DM Serif Display','Free (Google)'),("'DM Serif Display'",400),'What the current video uses, for comparison.'),
]
cards=[]
for code,mood,shot,m,c,n,use in P:
  ms=f"font-family:{m[0]},sans-serif;font-weight:{m[1]}";cs=f"font-family:{c[0]},serif;font-weight:{c[1]};font-style:{c[2]}";ns=f"font-family:{n[0]},sans-serif;font-weight:{n[1]}"
  cards.append(f'''<article class="card">
 <div class="spec"><div class="sp-c" style="{cs}">{c[3].split(' (')[0].split(' italic')[0]}</div><div class="sp-m" style="{ms};font-size:{44 if len(m[2].split(" (")[0])<=9 else 30}px">{m[2].split(' (')[0].upper()}</div><div class="sp-l" style="{ms};font-weight:600">{m[2].split(' (')[0]} + {c[3].split(' (')[0]}</div></div>
 <div class="stage"><img src="img/still.jpg" alt=""><div class="cap"><span style="{ms}">LET'S BREAK</span><b style="{cs}">it down.</b></div>
  <div class="num"><small style="{ms}">UTILIZATION</small><b style="{ns}">20%</b><i><s></s></i></div></div>
 <div class="meta"><div class="code"><b>{code}</b> {mood}</div><div class="from">From your screenshot: {shot}</div>
 <dl><dt>Main</dt><dd><b>{m[2]}</b><br><span>{m[3]}</span></dd><dt>Complementary</dt><dd><b>{c[3]}</b><br><span>{c[4]}</span></dd></dl>
 <p class="use">{use}</p></div></article>''')
html=open(D+'/tpl.html').read().replace('%%FACE%%',FACE).replace('%%CARDS%%','\n'.join(cards))
open(D+'/index.html','w').write(html)
print('ok',len(P))
