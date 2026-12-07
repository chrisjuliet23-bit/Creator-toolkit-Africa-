import json,html as H
e=H.escape
P=[('F1','Figtree','Playfair Display','italic',700,'Figtree',900,'Clean editorial','Your current favourites. Calm, premium, easy to read. Talking-head explainers, finance, coaching.'),
('F2','Figtree','Anton','normal',400,'Anton',400,'Bold creator','Loud and punchy. Hooks, results, big numbers, fast edits.'),
('F3','Inter Tight','Instrument Serif','italic',400,'Inter Tight',800,'Modern premium','Very current, minimal and expensive-looking. Tech, SaaS, brand stories.'),
('F4','Montserrat','Bodoni Moda','italic',600,'Montserrat',800,'Luxury finance','High-fashion contrast. Real estate, wealth, luxury products.'),
('F5','Poppins','DM Serif Display','normal',400,'DM Serif Display',400,'Friendly authority','Warm and trustworthy. Education, health, local business.'),
('F6','Space Grotesk','Bebas Neue','normal',400,'Bebas Neue',400,'Tech explainer','Sharp and data-driven. AI, tools, numbers-heavy explainers.'),
('F7','Manrope','Fraunces','italic',600,'Manrope',800,'Warm storyteller','Soft and human. Personal stories, lifestyle, food.'),
('F8','Archivo','Archivo Black','normal',400,'Archivo Black',400,'One family, two weights','The safest pairing: everything matches. Brands that want one consistent look.')]
cards=''
for c,m,a,st,aw,n,nw,mood,use in P:
  cards+=f'''<article class="card"><div class="stg"><img src="img/still.jpg" alt=""><div class="shade"></div>
<div class="cap"><div class="l1" style="font-family:'{m}'">LET'S BREAK</div><div class="l2" style="font-family:'{a}';font-style:{st};font-weight:{aw}">it down.</div></div>
<div class="gfx"><div class="crd" style="font-family:'{m}'"><small>UTILIZATION</small><b style="font-family:'{n}';font-weight:{nw}">20%</b><span>$1,000 of $5,000 used</span></div></div></div>
<div class="meta"><div class="nm"><span>{c}</span>{e(mood)}</div><div class="pair"><b style="font-family:'{m}'">{e(m)}</b> <i>main</i> + <b style="font-family:'{a}';font-style:{st};font-weight:{aw}">{e(a)}{' Italic' if st=='italic' else ''}</b> <i>complementary</i></div><p>{e(use)}</p><p class="nn">Numbers: {e(n)}</p></div></article>'''
F=[('Figtree','Main','Clean geometric sans, very readable on phones'),('Inter Tight','Main','Tight modern sans, great for UI cards'),('Montserrat','Main','Wide, confident sans'),('Poppins','Main','Round and friendly sans'),('Space Grotesk','Main','Techy sans with character'),('Manrope','Main','Soft modern sans'),('Archivo','Main','Sturdy grotesk with many weights'),
('Playfair Display','Complementary','High-contrast serif; use the italic'),('Instrument Serif','Complementary','Thin elegant serif; use the italic'),('Bodoni Moda','Complementary','Fashion serif; use the italic'),('DM Serif Display','Complementary','Chunky friendly serif'),('Fraunces','Complementary','Warm, soft serif; use the italic'),('Anton','Complementary / numbers','Tall condensed caps for big words and numbers'),('Bebas Neue','Complementary / numbers','Clean condensed caps'),('Archivo Black','Complementary / numbers','Heavy wide sans for titles')]
rows=''.join(f'<div class="fr"><div class="fs" style="font-family:\'{f}\'">Credit limit 20%</div><div><b>{e(f)}</b> · {e(r)}<br><small>{e(d)}</small></div></div>' for f,r,d in F)
open('index.html','w').write(open('tpl.html').read().replace('%%CARDS%%',cards).replace('%%ROWS%%',rows))
