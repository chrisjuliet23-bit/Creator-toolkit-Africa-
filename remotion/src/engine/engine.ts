// @ts-nocheck
// Time-driven animation engine (ported from the preview pages). Pure functions of time t (seconds in the beat),
// so Remotion can render any frame in any order and get the same picture.
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const eo=p=>1-Math.pow(1-p,3),eio=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2,bo=p=>{const c=1.7;return 1+(c+1)*Math.pow(p-1,3)+c*Math.pow(p-1,2)};
const pk=s=>s.split(';').map(x=>x.split(':').map(Number));
const val=(k,t)=>{if(t<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++){if(t<=k[i][0]){const [t0,v0]=k[i-1],[t1,v1]=k[i];return v0+(v1-v0)*eio(clamp((t-t0)/((t1-t0)||1e-6)))}}return k[k.length-1][1]};
const DUR={blur:.45,pop:.3,up:.4,down:.42,left:.4,right:.4,fade:.3,stamp:.22,wipe:.55,zoom:.55,drop:.45};
function prep(root){const L=[];
 root.querySelectorAll('[data-v],[data-glow],[data-in],[data-out],[data-count],[data-w],[data-h],[data-rot],[data-arc],[data-dash],[data-type],[data-cls],[data-shake]').forEach(el=>{
  const d=el.dataset,o={el};if(d.in){const [t,ty]=d.in.split(',');o.in=[+t,ty]}if(d.out)o.out=+d.out;
  for(const k of ['count','w','h','rot','arc','dash'])if(d[k])o[k]=pk(d[k]);
  if(d.type){o.type=d.type.split(',').map(Number);o.text=d.text||''}if(d.cls){const [t,c]=d.cls.split(',');o.cls=[+t,c]}if(d.shake)o.shake=+d.shake;if(d.glow)o.glow=d.glow.split(',').map(Number);if(d.v){const [n,k]=d.v.split('|');o.v=[n,pk(k)]}L.push(o)});return L}
function draw(L,t){for(const o of L){const s=o.el.style;let tr='',op=1;
 if(o.in){const [t0,ty]=o.in,p=clamp((t-t0)/DUR[ty]),e=eo(p);
  if(t<t0)op=0;else{if(ty==='pop'){tr=`scale(${.6+.4*bo(p)})`;op=clamp(p*2.5)}else if(ty==='up'){tr=`translateY(${(1-e)*30}px)`;op=e}else if(ty==='down'){tr=`translateY(${-(1-e)*40}px)`;op=e}
   else if(ty==='left'){tr=`translateX(${-(1-e)*44}px)`;op=e}else if(ty==='right'){tr=`translateX(${(1-e)*44}px)`;op=e}else if(ty==='fade'){op=e}else if(ty==='blur'){op=e;s.filter=`blur(${(1-e)*10}px)`;tr=`translateY(${(1-e)*6}px)`}
   else if(ty==='stamp'){tr=`scale(${2.2-1.2*e})`;op=clamp(p*3)}else if(ty==='wipe'){s.clipPath=`inset(0 ${(1-e)*100}% 0 0)`}else if(ty==='zoom'){tr=`scale(${1.25-.25*e})`;op=e;s.filter=`blur(${(1-e)*8}px)`}else if(ty==='drop'){tr=`translateY(${-(1-bo(p))*70}px)`;op=clamp(p*3)}}}
 if(o.out!=null&&t>o.out)op*=1-clamp((t-o.out)/.2);
 if(o.shake!=null&&t>o.shake&&t<o.shake+.45){const k=(t-o.shake)/.45;tr+=` translateX(${Math.sin(k*40)*10*(1-k)}px)`}
 if(o.in||o.out!=null){s.opacity=op;s.transform=tr}
 if(o.count){let cv=val(o.count,t);if(o.el.dataset.step){cv=o.count[0][1];for(const [kt,kv] of o.count)if(t>=kt)cv=kv}o.el.textContent=(o.el.dataset.pre||'')+Math.round(cv).toLocaleString('en-US')+(o.el.dataset.suf||'')}
 if(o.w)s.width=val(o.w,t)+'%';if(o.h)s.height=val(o.h,t)+'%';if(o.rot)s.transform=`rotate(${val(o.rot,t)}deg)`;
 if(o.arc)s.strokeDasharray=val(o.arc,t)+' 100';if(o.dash)s.strokeDashoffset=1-val(o.dash,t);
 if(o.type){const [a,b]=o.type,n=Math.round(o.text.length*clamp((t-a)/(b-a)));o.el.textContent=o.text.slice(0,n)+(t>a&&t<b+.6?'|':'')}
 if(o.cls)o.el.classList.toggle(o.cls[1],t>=o.cls[0]);
 if(o.v)s.setProperty('--'+o.v[0],val(o.v[1],t));
 if(o.glow){const [g0,g1]=o.glow,go=t<g0||t>g1+.35?0:Math.min(clamp((t-g0)/.3),1-clamp((t-g1)/.35));s.setProperty('--go',go);s.setProperty('--a',((t-g0)*(o.glow[2]||300)%360)+'deg')}}}
const bz=(a,b,c,d,p)=>{const q=1-p;return q*q*q*a+3*q*q*p*b+3*q*p*p*c+p*p*p*d};
function mode(o,t){let m='F';for(const [mm,a,b2] of o.lay)if(t>=a&&t<b2)m=mm;return m}
export {clamp, eo, eio, bo, pk, val, prep, draw, bz, mode};
