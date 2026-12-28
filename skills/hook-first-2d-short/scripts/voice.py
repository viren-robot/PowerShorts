"""python3 voice.py [--audio my_voice.mp3] [--voice am_michael] [--speed 1.17]   (run in the project folder)
Reads script.json [{"id","text","gap"}], writes voice.wav and timing.json (every word with start and end).
--audio uses the person's own recording of the same script instead of the computer voice."""
import argparse,json,os,re,subprocess,sys,numpy as np,soundfile as sf
from scipy.signal import resample_poly
from pocketsphinx import Decoder
A=argparse.ArgumentParser();A.add_argument('--audio');A.add_argument('--voice',default='am_michael');A.add_argument('--speed',type=float,default=1.17);A=A.parse_args()
S=json.load(open('script.json'));sr=24000
D=Decoder(samprate=16000,lm=None,loglevel='FATAL')
def align(x,ws):
    cl=[re.sub(r"[^a-z']",'',w.lower().replace('’',"'")) for w in ws];bad=[w for w,c in zip(ws,cl) if not c or D.lookup_word(c) is None]
    if bad: sys.exit(f'The aligner does not know {bad}. Spell numbers and symbols as words, split compounds, or pick another word.')
    p=(np.clip(resample_poly(x,2,3),-1,1)*32000).astype(np.int16).tobytes()
    D.set_align_text(' '.join(cl));D.start_utt();D.process_raw(p,full_utt=True);D.end_utt()
    g=[s for s in D.seg() if not re.match(r'[<\[]',s.word)] if D.hyp() else []
    if len(g)!=len(ws): sys.exit('Could not match these words to the audio: '+' '.join(ws))
    return [(s.start_frame/100,(s.end_frame+1)/100) for s in g]
words=[];lines=[]
if A.audio:
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',A.audio,'-ac','1','-ar',str(sr),'voice.wav'],check=True)
    x,_=sf.read('voice.wav',dtype='float32');i=np.where(np.convolve(abs(x),np.ones(480)/480,'same')>.008)[0]
    x=x[max(0,i[0]-int(.12*sr)):i[-1]+1500];x=x*(.9/abs(x).max());sf.write('voice.wav',x,sr)
    al=align(x,[w for s in S for w in s['text'].split()]);n=0
    for l,s in enumerate(S):
        ws=s['text'].split();q=al[n:n+len(ws)];n+=len(ws);lines.append(dict(id=s['id'],t0=q[0][0],t1=q[-1][1]))
        words+=[dict(w=w,a=round(a,3),b=round(b,3),l=l) for w,(a,b) in zip(ws,q)]
    dur=len(x)/sr+.05
else:
    from kokoro_onnx import Kokoro
    M=os.path.expanduser('~/.cache/hook-short/');k=Kokoro(M+'kokoro-v1.0.onnx',M+'voices-v1.0.bin')
    t=.12;o=[np.zeros(int(sr*t),np.float32)]
    for l,s in enumerate(S):
        a,_=k.create(s['text'],voice=A.voice,speed=A.speed,lang='en-us');i=np.where(np.convolve(abs(a),np.ones(480)/480,'same')>.008)[0]
        a=a[max(0,i[0]-240):i[-1]+700].astype(np.float32);a[-240:]*=np.linspace(1,0,240);pad=np.zeros(sr//10,np.float32);ws=s['text'].split()
        for w,(p,q) in zip(ws,align(np.concatenate([pad,a,pad]),ws)): words.append(dict(w=w,a=round(max(t,t+p-.1),3),b=round(t+q-.1,3),l=l))
        lines.append(dict(id=s['id'],t0=round(t,3),t1=round(t+len(a)/sr,3)));g=np.zeros(int(sr*s.get('gap',.2)),np.float32);o+=[a,g];t+=(len(a)+len(g))/sr
    sf.write('voice.wav',np.concatenate(o),sr);dur=t
json.dump(dict(dur=dur,lines=lines,words=words),open('timing.json','w'))
print(f'{dur:.2f}s');[print(l['id'],l['t0'],l['t1'],' '.join(f"{w['w']}@{w['a']}" for w in words if w['l']==i)) for i,l in enumerate(lines)]
