// Frame-accurate renderer: drives the preview engine at time t and screenshots the stage at 3x (1080x1920).
const {chromium}=require('playwright');
// Usage: PAGE=/abs/preview/index.html SRC=/abs/src_frames OUT=/abs/out_frames node render_frames.js <firstFrame> <endFrame>
// SRC holds the source video as 00001.jpg... at 30 fps (ffmpeg -i in.mp4 -vsync 0 -q:v 1 SRC/%05d.jpg).
const PAGE=process.env.PAGE,SRC=process.env.SRC,OUT=process.env.OUT;
const [n0,n1]=[+process.argv[2],+process.argv[3]];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:420,height:700},deviceScaleFactor:3});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+PAGE);await p.waitForTimeout(2500);
await p.evaluate(()=>document.fonts.ready);
await p.addStyleTag({content:`
.in img.vf{position:absolute;left:0;top:0;width:360px;height:640px;object-fit:cover;transform-origin:50% 34%;z-index:1;transition:left .4s cubic-bezier(.2,.8,.2,1),top .4s cubic-bezier(.2,.8,.2,1),width .4s cubic-bezier(.2,.8,.2,1),height .4s cubic-bezier(.2,.8,.2,1),border-radius .4s}
.m-P img.vf{left:20px;top:452px;width:118px;height:118px;border-radius:50%;object-position:50% 16%;z-index:4;box-shadow:0 0 0 4px rgba(255,255,255,.9),0 14px 30px rgba(0,0,0,.4)}
.in.gl img.vf{filter:hue-rotate(80deg) saturate(2.5) contrast(1.4)}
.in video{visibility:hidden}
.stg.cur{position:fixed!important;left:0!important;top:0!important;width:360px!important;height:640px!important;margin:0!important;z-index:99999!important;border-radius:0!important;box-shadow:none!important}
.stg .pl,.stg .safe,.stg .msg{display:none!important}`});
await p.evaluate(()=>{window.__R={birth:new WeakMap(),cur:-1};window.__B=JSON.parse(document.getElementById("d").textContent);
 document.querySelectorAll('.stg').forEach(s=>{const i=document.createElement('img');i.className='vf';s.querySelector('video').after(i)})});
for(let n=n0;n<n1;n++){
 const T=n/30;
 const ok=await p.evaluate(async ([n,T,src])=>{
  const R=window.__R;const stgs=[...document.querySelectorAll('.stg')];
  // beat = last beat whose offset <= T (one option per beat now)
  let bi=0;stgs.forEach(s=>{const k=+s.dataset.b;if(window.__B[k].o<=T+1e-6)bi=Math.max(bi,k)});
  const s=stgs.find(x=>+x.dataset.b===bi);
  if(R.cur!==bi){stgs.forEach(x=>x.classList.remove('cur'));s.classList.add('cur');R.cur=bi;R.t0=T;s.querySelector('.sc').style.transform='scale(1)'}
  const t=T-window.__B[bi].o;
  const img=s.querySelector('img.vf');img.src=src;await img.decode();
  window.preview(bi,0,t);
  img.style.cssText=s.querySelector('video').style.cssText;
  for(const a of document.getAnimations()){const tg=a.effect&&a.effect.target;if(!tg||!s.contains(tg))continue;
   if(!R.birth.has(a))R.birth.set(a,a.effect.getComputedTiming().iterations===Infinity?R.t0:T);
   a.pause();a.currentTime=Math.max(0,(T-R.birth.get(a))*1000)}
  return bi},[n,T,'file://'+SRC+'/'+String(n+1).padStart(5,'0')+'.jpg']);
 await p.screenshot({path:`${OUT}/${String(n+1).padStart(5,'0')}.png`,clip:{x:0,y:0,width:360,height:640}});
}
console.log('done',n0,n1,errs.slice(0,3).join(' | '));await b.close()})();
