# Sounds for this video. st['line id'] = when a line starts, W('word') = when a word is said, put(sound, time, loudness, pan).
lev=[(0,.5),(1.1,.6),(1.2,1.5),(st['rew']-.1,1.3),(st['temp']-.1,.4),(W('three')-.3,.25),(W('three'),.9),(st['sink'],1),(st['sink']+.42,.9),(st['sink']+.5,.14),(W('flashes'),.12),(W('flashes')+.2,1),(st['hurl'],1.2),(st['knob']-.16,1.3),(st['knob']-.1,.14),(st['lid'],.6),(st['air']-.3,.35),(W('fire.'),.05),(W('comes')-.05,.05),(W('comes')+.1,1.4),(W('back.')+.25,1),(st['out']-.12,.1),(st['out'],.35),(st['loop'],.4),(st['loop']+.7,.5),(D,.5)]
fire_bed(lev)
music_stop=(st['rew']-.1,st['temp']);music_calm=(st['knob']-.1,st['loop'])
imp=1.18
put(whoosh(.75,500,6000,.7),.35,.35,.4);put(boom(),imp,.75);put(whoosh(1.4,120,1800,.35),1.6,.8);
rv=np.concatenate([boom(1.1)])[::-1];put(rv,st['rew']-.1,.4);put(whoosh(.9,700,7000,.8)[::-1],st['rew']-.05,.4)
for i in range(9):put(click(),st['rew']+i*.09,.15)
put(whoosh(.5),st['temp']-.3,.5);a=st['temp']
for i in range(26):put(bub(rng.uniform(300,800)),a+.1+i*.075,.10,rng.uniform(-.6,.6))
t=tt(1.0);put(np.sin(2*np.pi*np.cumsum(180+620*(t)**2)/sr)*t*(t<.97),W('three')-.6,.13);put(clunk(90),W('three')-.05,.35)
put(whoosh(.6,400,4000,.8),st['sink']-.08,.4);put(lp(ns(.6),1400)*np.exp(-tt(.6)*7),st['sink']+.42,1.5)
for i in range(34):put(bub(rng.uniform(170,520)),st['sink']+.5+i*.085,.15,rng.uniform(-.7,.7))
f=W('flashes')+.12;put(sizz(f-st['steam']+.1),st['steam'],.2);put(boom(),f,.6);put(sizz(2.6),f,.35);t=tt(2.4);put(np.sin(2*np.pi*np.cumsum(90+260*(t/2.4)**2)/sr)*(t/2.4)*np.tanh((2.4-t)*30),f+.3,.13);put(clunk(140),W('times.'),.3)
h=st['hurl']
for d,p in((0,-.5),(.45,.6),(.9,-.4),(1.35,.4)):put(whoosh(.55,200,2600,.75),h+d,.6,p)
put(boom(.8),st['hurl2']-.1,.4);
for i in range(5):put(sizz(.4),st['hurl2']+.1+i*.12,.16,rng.uniform(-.6,.6))
put(whoosh(.9,150,2200,.5),st['hurl3']-.1,.8)
put(whoosh(.45),st['knob']-.3,.4);k=W('Heat')
for i in range(6):put(click(),k-.02+i*.065,.25)
put(clunk(320),k+.42,.4);put(whoosh(1.4,500,5000,.8),st['lid']-.05,.3,.4);put(clunk(210),st['air']-.36,.75);put(sizz(.8),W('fire.')+.05,.16)
for i in range(6):put(click(),st['back']+i*.19,.16,.3)
put(bp(ns(.7),900,4000)*np.sin(np.pi*tt(.7)/.7)*.4,W('Lift')+.1,.2);put(whoosh(.7,150,3000,.3),W('comes')-.05,.95);put(boom(1.),W('comes'),.4);put(clunk(200),st['out']-.36,.75)
g=W('get')
for i in range(12):put(lp(ns(.07),900)*np.exp(-tt(.07)*60),g-.1+i*.143,.7,-.2-.03*i)
t=tt(2.2);si=np.sin(2*np.pi*np.cumsum(700+260*np.sin(2*np.pi*1.3*t))/sr)*np.minimum(t/1.2,1)*np.minimum(1,(2.2-t)/.5);put(lp(si,2200),W('call')-.2,.09,.5)
put(whoosh(1.0,250,6000,.85),st['loop']-.1,.6)
