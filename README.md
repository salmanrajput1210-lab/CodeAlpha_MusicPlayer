# Superstar — Music Player

**CodeAlpha Frontend Development Internship — Task 4**

An interactive music player with a spinning vinyl-record visualizer, a page-wide color theme that shifts to match whichever track is playing, and a full playlist experience — built entirely with vanilla HTML, CSS, and JavaScript (no frameworks).

🔗 **Live Demo:** https://salmanrajput1210-lab.github.io/CodeAlpha_MusicPlayer/
💻 **Repo:** https://github.com/salmanrajput1210-lab/CodeAlpha_MusicPlayer

---

## Features

**Core**
- Full playback controls: play/pause, next/previous, seekable progress bar, volume control
- Song title, artist, and duration displayed live
- A 6-track playlist, click any track to play it immediately

**Bonus**
- 🔀 **Shuffle** and 🔁 **repeat** (off / repeat-all / repeat-one)
- ▶️ **Autoplay** toggle — automatically advances to the next track when one ends
- 🎨 **Dynamic theming** — the entire page's color scheme (glow, buttons, progress bar, equalizer) shifts to match each track's own accent color the instant you switch songs
- 🎧 **Live animated equalizer**, synced to play/pause state
- 💿 **Spinning vinyl-record art** with a glowing spotlight halo, generated entirely in CSS (no images)
- 🖼️ **Artist avatars** — since every artist in the playlist is fictional (deliberately, to avoid using real musicians' likenesses), each one gets an abstract silhouette avatar in their own gradient colors instead, shown both on the album art and in the playlist rows
- 🤍 **Like/favorite** toggle per track
- ⌨️ **Keyboard shortcuts** — `Space` to play/pause, `←`/`→` to skip tracks
- ☀️/🌙 **Light & dark theme toggle**
- Fully glassmorphic UI (frosted blur cards) with a floating music-symbol background (♪ ♫ ♬ ✦) for concert-style ambiance

## A note on the music and artists

The track audio comes from [SoundHelix](https://www.soundhelix.com)'s freely-licensed instrumental demo tracks (streamed directly from your browser, nothing bundled or downloaded). The artists and song titles (Lucia Vale, The Faders, Nova Ray...) are entirely fictional — created specifically so the project could have a vibrant "superstar" visual identity without using any real musician's name, photo, or audio.

## Tech Stack

- HTML5
- CSS3 (custom properties, `backdrop-filter`, keyframe animations — no frameworks)
- Vanilla JavaScript (ES6+)
- HTML5 `<audio>` API

## Project Structure

```
CodeAlpha_MusicPlayer/
├── index.html
├── style.css
└── script.js
```

## Run It Locally

No build step required — just open `index.html` in a browser (an internet connection is needed for audio playback, since tracks stream from SoundHelix), or serve the folder with any static server for the smoothest experience.

---

**Author:** Salman Rana — [LinkedIn](https://www.linkedin.com/in/muhammad-salman-rana-b01563285) · Part of the CodeAlpha Frontend Development Internship (4/4 tasks completed)
