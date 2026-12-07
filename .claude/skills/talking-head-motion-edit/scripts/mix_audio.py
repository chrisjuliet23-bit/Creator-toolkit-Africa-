"""Mix the voice track with every beat's sound effects at their exact times.
Usage: python3 mix_audio.py beats.json voice.wav sfx_dir out.wav [glide_sound] [total_seconds]
beats.json is the locked beat list the preview page was built from (one option per beat):
each beat has 'o' (start, seconds in the source) and opts[0]['sfx'] = [[t_in_beat, sound_id], ...].
'GLIDE' resolves to the chosen glide sound. Effects are mixed at full level because the kit is
already softened (peaks -20 to -13 dB); the result is limited, then loudness-normalised at encode."""
import json,subprocess,sys
beats,voice,sfx,out=sys.argv[1:5]
glide=sys.argv[5] if len(sys.argv)>5 else 'swoosh-07'
total=float(sys.argv[6]) if len(sys.argv)>6 else 9999
B=json.load(open(beats));ends=[b['o'] for b in B[1:]]+[total]
ev=[]
for b,end in zip(B,ends):
  for t,s in b['opts'][0].get('sfx',[]):
    if s=='GLIDE': s=glide
    if s and b['o']+t<=end+0.05: ev.append((round(b['o']+t,3),s))
ev.sort()
cmd=['ffmpeg','-v','error','-y','-i',voice];fl=[]
for k,(t,s) in enumerate(ev):
  cmd+=['-i',f'{sfx}/{s}.mp3'];ms=int(t*1000)
  fl.append(f'[{k+1}:a]aresample=48000,aformat=channel_layouts=stereo,adelay={ms}|{ms}[s{k}]')
fl.append('[0:a]'+''.join(f'[s{k}]' for k in range(len(ev)))+f'amix=inputs={len(ev)+1}:normalize=0:duration=first,alimiter=limit=0.95[a]')
subprocess.run(cmd+['-filter_complex',';'.join(fl),'-map','[a]','-ar','48000',out],check=True)
for e in ev: print(*e)
