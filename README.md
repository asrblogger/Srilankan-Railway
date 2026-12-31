# Srilankan Railway

This copy has no folders, so every file can be uploaded to GitHub at once. The voice-making tools are only in the full package.


A free 3D train driving game set on real Sri Lankan lines. Plays in any modern browser, on phone or computer.

![Srilankan Railway](screenshot.jpg)

## Put it online with GitHub Pages

1. Sign in to GitHub and create a new **public** repository, for example `srilankan-railway`.
2. Choose **Add file → Upload files**, then drag in every file from this folder. `index.html` must sit at the top level, not inside another folder.
3. Press **Commit changes**.
4. Open **Settings → Pages**. Under *Build and deployment*, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
5. Wait a minute or two. The game is then at `https://YOUR-USERNAME.github.io/srilankan-railway/`.

To update the game later, upload the new files over the old ones.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole game |
| `voice.mp3` | Computer-made announcements and voices |
| `people.mp3` | Lines recorded by real people |
| `voice-human.mp3` | Human voices, added by the developer (see below) |
| `tex/` | Pictures and 3D models made in Blender. Upload the whole folder |
| `voices/` | Tool that makes natural voices with Gemini |
| `.github/workflows/voices.yml` | Runs that tool on GitHub, so no computer is needed |
| `icon.png`, `manifest.json` | App icon and home screen details |
| `sw.js` | Lets the game open without internet after the first visit |
| `screenshot.jpg` | Picture for this page |

Players need internet the first time. After one full visit on GitHub Pages, the game also opens offline (`sw.js` keeps a copy).
To test on your own computer, run `python3 -m http.server` in this folder and open `http://localhost:8000`. Opening `index.html` by double-clicking will play without voices.

## Human voices

Players cannot record or change voices. Only someone who can upload to this repository can.

Put `voice-human.mp3`, saved from the developer's version of the game, next to `index.html`. Every player then hears it. Upload a new file with the same name to change the voices. Lines without a recording keep the older voice or show as text.

## Controls

| Action | Touch | Keyboard |
|---|---|---|
| Power / brake | Right lever | W / S |
| Horn | Red button | H or Space |
| Camera | **View**, then choose | C |
| Lights | **More** → Lights | L |
| Sand | **More** → Sand | X |
| Auto driver | **More** → Auto driver | A |
| Collect tablet | Hoop button | T |
| Pause | Pause button | P |

## Routes

13 lines, each in both directions: Colombo – Gampaha, Rambukkana – Kandy, Nawalapitiya – Nanu Oya, Nanu Oya – Badulla, Colombo – Panadura, Panadura – Hikkaduwa, Hikkaduwa – Galle, Galle – Beliatta, Anuradhapura – Jaffna, Maradana – Avissawella, Habarana – Batticaloa, Gal Oya – Trincomalee, Jaffna – Kankesanthurai. Players can also build their own.

The bends of every line follow OpenStreetMap. On the three hill lines, the mountains on each side follow real satellite height data. Distances and heights are scaled down, and buildings, roads and plants are an artist's version, not a survey. No street photos are copied into the game. The map page links to Google Street View, Mapillary, KartaView and Panoramax for the place you are passing.

## Sights from the window

As a passenger, a card shows the next place, which side it is on and how far. Tap **Look** and your head turns to it. Every place seen goes into the book under **Explore → Seen from the window**. Which side a place stands on, and its size and shape, are an artist's version and can differ from the real line.

## Observation saloon

Up-country trains pulled by an engine (M2, M5, M6 or M9) carry an observation saloon as the last coach. Its seats face a big rear window. In the passenger view tap **More**, then **Go to the observation saloon**, or start there from **Trips → Observation saloon**. Power sets (S8, S12, S14) do not carry one.

## New challenges

Open **Trips** or **Challenges** at the bottom of the menu.

- **A full working day**: four sections from Colombo to Badulla, starting at 05:50. Lateness follows you to the next section.
- **Saloon tour guide**: answer the tourists and earn tips.
- **Shunting yard**: six puzzles. Choose a road, then take or leave coaches.
- **Banking engine**: push a heavy train to Kadugannawa, in step with the engine in front.
- **Goods trains**: oil, flour and containers. They are heavy and slow to stop.
- **The Night Mail**: sleeping berths, fog, and sunrise at Haputale.
- **Festival trains**: Vesak, Kandy Perahera, Sri Pada season and Avurudu.
- **Driver tests**: five tests, from trainee to special grade. The auto driver is not allowed.
- **Weekly league**: the same trip for everyone each week. The names marked "computer" are not real players. Friends can swap score codes; a code only checks for typing mistakes, so it can be faked.
- **Tea glass**: hard braking and fast curves spill it. Tea left at the end earns coins.
- **Regular passengers**: Nimali, Granny Siri and Ruwan talk to you at stations, and their stories go on.
- **Replay**: pause, then choose **Replay** to watch the last 45 seconds from outside.

## Online league (optional)

The weekly league can have a real shared table. It uses Firebase Realtime Database, which has a free plan. You create the account; no code is needed.

1. Open https://console.firebase.google.com and add a project. You can turn Google Analytics off.
2. Choose **Build → Realtime Database → Create database**, then **locked mode**.
3. Open the **Rules** tab, paste this and press **Publish**:

```json
{
  "rules": {
    "league": {
      "$week": {
        ".read": true,
        ".indexOn": "p",
        "$player": {
          ".write": "newData.exists()",
          ".validate": "newData.hasChildren(['n','p'])",
          "n": { ".validate": "newData.isString() && newData.val().length > 0 && newData.val().length < 15" },
          "p": { ".validate": "newData.isNumber() && newData.val() >= 0 && newData.val() < 5000" },
          "$other": { ".validate": false }
        }
      }
    }
  }
}
```

4. Copy the database address from the **Data** tab. It looks like `https://your-project-default-rtdb.firebaseio.com`.
5. Put it in `online.json`: `{ "url": "https://your-project-default-rtdb.firebaseio.com" }`

Players choose to send their name and score. Anybody can read the table, and there is no login, so a determined person could send a false score. Ask players not to use their full names. Leave `online.json` empty to keep the league offline.

## Stations and engines

Opening years, platform numbers and engine data come from Wikipedia and Railpage Sri Lanka, read on 31 December 2026. Sources do not always agree, and stations without a source say "Not confirmed". Very large stations are drawn with fewer platforms than they have: Colombo Fort and Maradana show up to 9.

## Credits

- People: made from free CC0 models from Mint (mint.gg, AI-generated), changed for this game.

- Real-object models (rocks, ferns, shrubs, crates, luggage, bicycle, dog, vehicles): free CC0 models from Poly Haven and from Mint (mint.gg, AI-generated), reduced for this game.

- 3D engine: [three.js](https://threejs.org) (MIT licence)
- Track shapes: © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), available under the Open Database License
- Mountain heights: SRTM (NASA/USGS), read through [Open Topo Data](https://www.opentopodata.org)
- Roadside reference looked at while drawing: public photos on [Panoramax](https://panoramax.fr) (CC BY-SA 4.0), not included in the game
- Fonts: Gemunu Libre, Noto Sans Sinhala and Noto Sans Tamil (SIL Open Font License), from Google Fonts
- Other Sinhala voices generated with eSpeak NG
- 3D models and surface pictures made in Blender

This is a fan-made game. It is not connected with, or endorsed by, the Sri Lanka Railway Department.

## What is new in this version

- Real recorded voices for Uncle Dharmasiri, the guard, the vadai seller, the child and the station announcer
- Track stones, plants, tea, roofs, walls, wheels, bogies and people made in Blender
- Soft corner shading and better clouds, rain on the cab glass, puddles, and lit shops and trains at night
- Short trips of about 6 minutes, and a Continue button that picks up where you stopped
- Guard mode: doors, whistle, flags, late passengers and lost children
- Your own railway: buy lines, add trains, improve stations
- Five relief duties for floods, landslides and a cyclone, plus weekly and special-day events
- Real departures from Colombo Fort, and an option to follow Sri Lankan time
- Exact map shapes for all 12 lines, and new station fronts for Anuradhapura, Matara, Badulla, Nanu Oya, Hatton and Trincomalee
- Umbrellas in the rain, passengers who find their seats, and fireworks
- Vibration, bigger buttons, left-handed layout, battery saver and an expert driving level
- Share picture after a trip, and recording of your own horn, announcement, coach and station sounds

The Badulla, Nanu Oya, Hatton and Trincomalee fronts are designed in the usual style, not copied from photographs. Train times come from a published timetable checked on 28 December 2026 and can change.

Recording needs a browser with a microphone. Vibration does not work on iPhone.

Two-player mode, online saving and the Online score tab work only when the game is opened in Claude. On GitHub Pages, players can still race each other with codes.

## Make the voices with Gemini

`voices/cast.json` gives each of the 23 characters a male or female voice and sets the feeling for each line. Lines already recorded by real people are kept. The announcer is remade in full so that every station name is in one voice.

### From a phone or computer, using GitHub

1. Make a key at [Google AI Studio](https://aistudio.google.com/apikey). Never put it in a file or a chat.
2. In your repository open **Settings → Secrets and variables → Actions → New repository secret**. Name it `GEMINI_API_KEY` and paste the key there.
3. Check that `.github/workflows/voices.yml` is in the repository. If the upload skipped it, choose **Add file → Create new file**, type `.github/workflows/voices.yml` as the name, and paste the text of that file.
4. Open **Actions → Make voices → Run workflow**, and choose **sample**.
5. When it finishes, wait a minute, then listen at `https://YOUR-USERNAME.github.io/srilankan-railway/voices/samples/`.
6. If you like them, run it again with **all**. If it stops at the daily limit, run it again the next day. Finished lines are kept.

If the last step cannot save, open **Settings → Actions → General → Workflow permissions** and choose **Read and write permissions**.

### Use a person's own voice (adults only)

1. In [Google AI Studio](https://aistudio.google.com) create a replicated voice from two recordings: 10 to 30 seconds of that person speaking Sinhala, and the same person reading Google's permission sentence. Use the same project as your key.
2. Copy the voice ID (it starts with `voice_`) into `voices/cast.json` beside that character, in place of the ready-made name.

On a computer you can do both steps with `node make-voices.mjs clone vadai reference.wav consent.wav`.

Get each person's clear permission, do not put their sample recordings on GitHub, and tell players which voices are made by AI.

### On a computer

Install Node.js 18 or later and ffmpeg, set `GEMINI_API_KEY`, then in the `voices` folder run `node make-voices.mjs sample`, and `node make-voices.mjs` for everything. `node make-voices.mjs only vadai` makes one character. Add `azure` or `elevenlabs` to use those services instead.

To change a feeling, edit `feelings` in `cast.json` and run it again. Only changed lines are remade.

Scores and settings are saved in each player's own browser.
