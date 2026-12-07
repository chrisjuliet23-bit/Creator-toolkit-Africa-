import subprocess,numpy as np,os
SR=44100;IN='snd_in/Sounds/';OUT='tt/out/sfx/'
def load(f):
  raw=subprocess.run(['ffmpeg','-v','error','-i',IN+f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
  return np.frombuffer(raw,np.float32).copy()
def save(x,name,peak):
  x=x/(np.abs(x).max()+1e-9)*10**(peak/20)
  p=subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af','highshelf=f=7000:g=-4','-b:a','128k',OUT+name+'.mp3'],input=x.astype(np.float32).tobytes())
def trim(x,a,b,fade=.03):
  y=x[int(a*SR):int(b*SR)].copy();n=int(fade*SR);y[-n:]*=np.linspace(1,0,n)**2;m=int(.004*SR);y[:m]*=np.linspace(0,1,m);return y
# id, file, start, end, peak dBFS
M=[('light-click','turning_pages-soft-ui-hover-tick-608625.mp3',0.0,0.12,-16),
('ui-tap','soundshelfstudio-ui-tap-soft-short-514599.mp3',0.02,0.25,-15),
('confirm-tap','existentialtaco-confirm-tap-394001.mp3',0.04,0.3,-16),
('sci-click','soundshelfstudio-sci-fi-ui-click-sound-596258.mp3',0.02,0.32,-20),
('pop-clean','dragon-studio-clean-minimal-pop-467466.mp3',0.14,0.4,-15),
('pop-soft','humordome-soft-ui-pop-light-minimal-click-451232.mp3',0.03,0.6,-14),
('notif','universfield-new-notification-018-363746.mp3',0.06,0.6,-17),
('alert-soft','freesound_community-soft-alert-81627.mp3',0.02,0.68,-19),
('air-whoosh','scratchonix-air-whoosh-380651.mp3',0.08,0.45,-15),
('swoosh-07','universfield-swoosh-07-351043.mp3',0.2,0.8,-15),
('swipe','floraphonic-transitional-swipe-211688.mp3',0.2,1.0,-16),
('swoosh-low','dragon-studio-copyright-free-swoosh-487669.mp3',0.13,0.9,-15),
('whisper-glide','virtual_vibes-whoosh-whisper-2-404221.mp3',0.5,2.6,-18),
('thud','soundreality-hit-windy-thud-399086.mp3',0.0,0.7,-13),
('low-alert','yodguard-warning_low-2-540185.mp3',0.0,0.85,-17),
('clock-ticks','dragon-studio-clock-ticking-down-376897.mp3',0.05,1.6,-20)]
for i,f,a,b,pk in M: save(trim(load(f),a,b),i,pk)
# --- made by me (synthesised, no licence issues) ---
t=lambda d:np.arange(int(d*SR))/SR
def env(n,a,r):
  e=np.ones(n);ai=int(a*SR);ri=int(r*SR);e[:ai]=np.linspace(0,1,ai);e[-ri:]*=np.linspace(1,0,ri)**2;return e
# rising tone: 2s soft swell, sine+fifth, pitch 220->440, lowpassed noise air
T=t(2.0);f=220*2**(T/2.0);ph=2*np.pi*np.cumsum(f)/SR
x=(np.sin(ph)+.35*np.sin(1.5*ph)+.15*np.sin(2*ph))*(T/2.0)**2*env(len(T),.05,.12)
rng=np.random.default_rng(1);nz=np.convolve(rng.standard_normal(len(T)),np.ones(40)/40,'same')*(T/2.0)**3*.6
save(x+nz,'rise-tone',-20)
# zip/strike: 0.22s band noise with downward sweep
T=t(.22);nz=rng.standard_normal(len(T));
k=np.convolve(nz,np.ones(6)/6,'same')*np.sin(2*np.pi*np.cumsum(3000-9000*T)/SR*0+0)  # keep simple
x=np.convolve(nz,np.ones(4)/4,'same')*(1+.6*np.sin(2*np.pi*(90-200*T)*T))*env(len(T),.01,.12)
save(x,'zip-strike',-18)
# digital counter: 1.0s of soft ticks speeding up, 2.4kHz blips
T=t(1.0);x=np.zeros(len(T));ts=np.cumsum(np.linspace(.075,.035,22));ts=ts[ts<.95]
for s in ts:
  i=int(s*SR);n=int(.012*SR);b=np.sin(2*np.pi*2400*np.arange(n)/SR)*np.exp(-np.arange(n)/(.003*SR));x[i:i+n]+=b[:len(x[i:i+n])]
save(x,'digital-ticks',-20)
print(sorted(os.listdir(OUT)))
