---
name: hook-first-2d-short
description: Make a faceless 2D YouTube Short (9:16) with the exciting part in the first 3 seconds. Use for "make a short", "2D short", "faceless video" or "another video like the pan fire one".
---

# Hook-first 2D Short

Makes a finished vertical video: flat 2D cartoon, voice, word-by-word captions, sound effects and music. The person doesn't need to repeat any of the rules below. If they give a topic, use it. If they give none, pick one yourself and start; don't stop to ask.

This is for 2D only. Blocky 3D story videos are a different job.

## The rules every video follows

1. **The exciting part comes first.** The first frame is already mid-action, and the biggest moment lands before 3 seconds (aim for 1 to 1.5). No intro, title card or greeting. Viewers decide to swipe in that time.
2. **The first line puts the viewer inside the scene.** It says what is happening right now, in the place where they are: "You just threw water on a burning pan."
3. **The first line is about "you".** Start it with "You" or "Your". Not "Did you know", not "Imagine", not "People".
4. **Nothing on screen sits still.** In every frame the camera, the subject and the background all move, even slightly. Captions bounce too.
5. **Every scene has a planned camera move**, chosen before drawing it, with a reason that fits the action. Neighbouring scenes use different moves.
6. **The topic comes from one of these three:**
   - **Your house**: a hidden danger or surprise at home
   - **Your body**: something your body does, or what happens to it
   - **A mistake everybody makes**: the wrong thing people do without thinking
   The strongest ideas mix two or three.
7. **Faceless.** Show hands, arms, objects and cutaways. Any person has no facial features.

## Steps

### 1. Topic and facts
Avoid topics already done (the pan fire is the first; look at past chats if you can). Ideas: your phone falls in water and you reach for rice; you wake up and can't move; you mix two cleaning products; you hold in a sneeze; you look at the sun for one second; you stand up too fast; lightning hits while you're in the shower.

Search the web to check every fact and number before writing. For anything about safety or health, check the advice against an official source, show the right thing to do, and don't give steps that would help someone get hurt. Keep injuries non-graphic. If the video shows a danger, the fix is part of the story.

### 2. Script
80 to 120 words, 30 to 40 seconds, short spoken sentences. This order works:

hook → it gets worse → rewind or "here's why" → the reason in 2 to 4 visual steps → "do this instead" → a last line that runs back into the first line, so the video loops.

Example loop: last line "Because one second of panic, and..." → first line "You just threw water on a burning pan."

### 3. Camera plan
Write a table before any code: time, line, what we see, camera move, what else is moving. Moves to choose from: push in, crash zoom, pull back, blast backwards, tilt up or down, whip pan, track sideways with an object, follow a falling thing, ride up a scale, roll with a turning thing, dive through a window, shake on a hit.

Say the topic and the plan in a short message, then keep going without waiting.

### 4. Build
Let S be this skill's `scripts` folder and P a new project folder, one per video.

```bash
bash $S/setup.sh P            # installs everything; prints "ready"
cd P
# write script.json, then:
python3 $S/voice.py           # computer voice + the time of every word
#   or: python3 $S/voice.py --audio their_recording.mp3
# write scenes.js and sfx.py, then:
node $S/stills.js look.jpg 0,1.2,3,5 6 .3    # draw test frames and look at them
bash $S/make.sh "Video name"  # sound, render, checks; about a minute
```

`example/` is the complete pan-fire project. Read `example/script.json`, `example/scenes.js` and `example/sfx.py` first, for the file formats and the level of finish to match. Write new scenes for each new topic; don't re-skin the old video.

In `script.json`, write numbers as words and use a short id for each line. Give one-word beats their own line when they need their own scene.

**Drawing (`scripts/kit.js`)**: canvas code, with (0,0) at the centre after `cam`.
- `cam(x,y,zoom,roll,t,shake)` sets the camera, with hand-held drift built in. Call `scr()` to go back to screen coordinates.
- Shapes: `E` ellipse, `RR` rounded box, `P` filled path, `L` thick line, `lin` gradient, `glow` light, `blobs` merged circles.
- Moving effects: `fire`, `smoke`, `burst` (explosion), `meteor`, `drop`.
- Ready-made props: `kitchen`, `pan`, `lid`, `handGlass`, `windowR`, `curtain`, `house`, `sky`, `truck`, `runner`, `label`.
- Timing: `seg(t,a,b)` gives 0 to 1; `io`, `out`, `inn`, `back` ease it; `word(/^lid$/)` is when a word is spoken; `st('id')` is when a line starts.
- Draw everything as a function of time only (use `R(i)` for fixed randomness, never `Math.random`), because the video is rendered in two halves at once.

Smallest working `scenes.js` (it only shows the format; its plain backgrounds fail the still check, so real scenes need moving, detailed backgrounds):

```js
const K=require(process.env.KIT);
const {cam,E,RR,L,lin,c,io,seg,lerp,st,sin}=K;
function hook(t,a,b){cam(0,0,lerp(1,1.4,io(seg(t,a,b))),0,t,6);
  c.fillStyle=lin(0,-900,0,900,'#1b1740','#5a3478');c.fillRect(-2000,-2000,4000,4000);
  E(sin(t*5)*80,0,220,220,'#ffc02e');}
function next(t,a,b){cam(lerp(-600,0,io(seg(t,a,b))),0,1,.1,t);
  c.fillStyle='#123a5c';c.fillRect(-3000,-2000,6000,4000);RR(-200,-200+sin(t*4)*40,400,400,60,'#ef6a86');}
module.exports=K.make([[0,hook],[st('second')-.1,next]]);
```

Look: bold flat shapes, 2 or 3 tones per object, dark rich backgrounds against one bright colour for the danger. Original designs only: no known characters or logos. Captions are drawn for you at about y = 1440. Keep important things between y = 250 and y = 1300, clear of the captions and YouTube's buttons.

**Sound (`sfx.py`)**: `put(sound, time, loudness, pan)` with `whoosh`, `boom`, `clunk`, `click`, `bub`, `sizz`, and `fire_bed` for flames. Give every cut and every hit a sound. Set `music_stop` for a rewind or shock, and `music_calm` for the "do this instead" part.

### 5. Check before sending
- `make.sh` should report 0 still moments (if not, add background motion or more camera drift), 1080x1920, and loudness near -14.
- Look at `sheet.jpg`: is the biggest moment before 3 seconds? Is anything cut off, hidden by captions or hard to recognise? Does the last frame lead into the first?
- Fix problems, then render again.

### 6. Deliver
Send the MP4, then give in the reply, without being asked:
- the camera plan as a small table
- a title, 2 other title options, a description, tags and a pinned comment, ready to paste
- the sources for the facts

Say that the voice is a computer voice unless they gave a recording, and that you can't listen to the audio, so they should play it once before posting. Offer to use their own recording: `voice.py --audio` re-times every scene that uses `st()` and `word()`.
