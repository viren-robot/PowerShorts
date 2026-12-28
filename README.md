# Hook-First 2D Short

A Claude skill that makes finished, faceless 2D YouTube Shorts. The exciting part always comes in the first 3 seconds.

You give it a topic, or no topic at all. It gives you an MP4 that is ready to upload.

## What you get

- A full-screen vertical video (1080 x 1920, 30 fps), usually 30 to 40 seconds long
- Voice, word-by-word captions, sound effects and music
- A camera plan for every scene
- A title, description, tags and pinned comment to paste into YouTube
- Links to the sources for the facts

## Install

### In the Claude app

1. Download [`hook-first-2d-short.skill`](hook-first-2d-short.skill).
2. In Claude, upload it where you manage your skills. Some accounts don't allow this.
3. Start a new chat and ask for a Short.

### In Claude Code

```
/plugin marketplace add viren-robot/PowerShorts
/plugin install hook-first-2d-short@powershorts
```

Use one way or the other, not both, or the skill may show up twice.

## How to use it

Say any of these:

- `make a short`
- `make a 2D short about waking up and not being able to move`
- `make another video like the pan fire one`

If you don't give a topic, it picks one.

### Use your own voice

The normal voice is a computer voice. To use your own, or one from ElevenLabs:

1. Ask Claude for the script.
2. Record exactly those words and save them as an MP3.
3. Attach the MP3 and say `use this voice`.

The captions are timed to your recording, and so are scenes that are linked to spoken words.

## The rules it follows

1. The exciting part lands before 3 seconds, with no intro.
2. The first line puts the viewer inside the scene.
3. The first line is about "you".
4. Nothing on screen sits still.
5. Every scene has its own planned camera move.
6. The topic is one of three: your house, your body, or a mistake everybody makes.
7. No faces are shown.

It also checks facts online, and makes the last line lead back into the first so the video loops.

## What's inside

These are in `skills/hook-first-2d-short/`:

| File or folder | What it does |
|---|---|
| `SKILL.md` | The instructions Claude follows |
| `scripts/setup.sh` | Installs the drawing library and the voice |
| `scripts/voice.py` | Makes the voice and finds the time of every word |
| `scripts/kit.js` | Draws the camera moves, fire, smoke, props and captions |
| `scripts/stills.js` | Draws test pictures before the full render |
| `scripts/sound.py` | Mixes the voice, sound effects and music |
| `scripts/render.js` | Draws and saves the video frames |
| `scripts/make.sh` | Runs the sound, the render and the final checks |
| `assets/Lilita.ttf` | The caption font (Lilita One) |
| `example/` | The full pan fire Short, used as a guide |

## Run it yourself (optional)

You don't need this if you use the skill in Claude. It is for running the code on your own Linux computer.

You need Node.js, Python 3, ffmpeg and an internet connection. The first setup downloads about 350 MB for the voice.

Download this repo, open a terminal in `skills/hook-first-2d-short`, and run:

```bash
S="$PWD/scripts"
bash "$S/setup.sh" my-video
cp example/* my-video/
cd my-video
python3 "$S/voice.py"
bash "$S/make.sh" "My video"
```

This makes the pan fire Short again. To make a new video, change these three files in `my-video`:

- `script.json`: the words
- `scenes.js`: the drawings and camera moves
- `sfx.py`: the sounds

To use your own recording, replace the `voice.py` line with:

```bash
python3 "$S/voice.py" --audio my_voice.mp3
```

## Fixing problems

| Problem | Fix |
|---|---|
| "The aligner does not know..." | Write numbers as words, split joined words, or choose a simpler word |
| "Could not match these words to the audio" | Make sure the recording says exactly what is in the script |
| "still moments" is more than 0 | Add background movement or more camera movement |
| A caption covers something important | Move that object higher on the screen |
| It makes a different kind of video | Say "use the hook-first 2D short skill" |

## Good to know

- Play every video once with sound before you post it. Claude can't listen to the audio.
- Every topic gets new drawings, so some videos may look better than others. Ask for changes to any scene.
- It makes 2D videos only, not blocky 3D story videos.

## License

The code is under the [MIT License](LICENSE). The caption font, Lilita One, has its own license: see `skills/hook-first-2d-short/assets/Lilita-LICENSE.txt`.
