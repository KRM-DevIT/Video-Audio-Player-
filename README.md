# 🎬 YOUR CIMA — Custom Video & Audio Player

A lightweight, fully custom browser-based **video and audio player** built with vanilla HTML, CSS, and JavaScript. No frameworks, no dependencies — just clean front-end code.

---

## 📸 Preview

> A dark-themed media player with a dynamic playlist selector, full playback controls, and support for both video and audio files.

---

## ✨ Features

- ▶️ **Play / Pause** toggle
- 🔇 **Mute / Unmute** with volume slider
- ⏩ **Skip forward / backward** 5 seconds
- 🎚️ **Playback speed** selector (0.5×, 1×, 1.5×, 2×)
- 📊 **Progress bar** — click to seek anywhere in the track
- 🕐 **Live timestamp** — current time and total duration
- 🎵 **Audio support** — shows a cover image when playing `.mp3` files
- 📂 **Dynamic playlist** — auto-generates buttons for all media sources on page load
- 🎨 **Custom dark UI** with gradient buttons, smooth hover animations, and a styled scrollbar

---

## 🗂️ Project Structure

```
├── Video.html       # Main HTML file — layout and player structure
├── video.css        # All styles — dark theme, controls, selector panel
├── script.js        # All logic — playback, events, playlist rendering
└── cover.jpg        # Fallback cover image shown during audio playback
```

---

## 🚀 Getting Started

1. **Clone the repo**
   ```bash
   git clone https://github.com/your-username/your-cima.git
   cd your-cima
   ```

2. **Add your media files** to the project folder (`.mp4` or `.mp3`)

3. **Update `videoSources`** in `script.js` with your file names.
   Open `script.js` and find the `videoSources` array near the **top of the file** (around line 14). Replace or add entries with your own files:
   ```js
   // 📍 script.js — update this array with your own media files
   const videoSources = [
     { src: "my-movie.mp4", type: "video/mp4" },
     { src: "my-song.mp3", type: "audio/mp3" },
   ];
   ```
   > ⚠️ Make sure the file names match **exactly** (including capitalization) and that the files are in the **same folder** as `Video.html`.

4. **Open `Video.html`** in your browser — no server required for local files.

> ⚠️ **Note:** Browsers block local file autoplay for security reasons. For the best experience, serve the project with a local server:
> ```bash
> # Using Python
> python -m http.server 8000
> ```
> Then visit `http://localhost:8000/Video.html`

---

## 🧠 How It Works

| Feature | Implementation |
|---|---|
| Playlist buttons | Generated dynamically via `window.addEventListener("load", ...)` |
| Video/audio switching | `PlayVideo()` swaps the `<source>` tag's `src` and calls `video.load()` |
| Audio cover image | Shown/hidden based on MIME type (`audio/mp3` → show `#audioImage`) |
| Progress bar | Two-way sync: updates on `timeupdate`, seeks on `input` event |
| Time formatting | Custom `formatTime(seconds)` → `M:SS` format |

---

## 🎨 Theming

CSS custom properties (variables) make it easy to restyle the player:

```css
:root {
  --bg-page:      #243c61;   /* page background */
  --bg-card:      #ffffff;   /* video card background */
  --bg-controls:  #1a1a2e;   /* controls bar */
  --bg-btn:       hwb(273 6% 53%);  /* button background */
  --color-accent: #63595b;   /* highlights and sliders */
  --color-text:   #ffffff;   /* text inside controls */
  --color-label:  #e5e7ec;   /* small labels */
  --radius:       10px;      /* border radius */
}
```

---

## 🛠️ Built With

- **HTML5** — `<video>` element with `<source>` for dynamic loading
- **CSS3** — Custom properties, CSS Grid, Flexbox, gradients, transitions
- **Vanilla JavaScript** — DOM events, `HTMLMediaElement` API

---

## 📄 License

This project is open source and free to use for personal or educational purposes.

---

> Made with 🎬 and a love for clean, dependency-free web dev.