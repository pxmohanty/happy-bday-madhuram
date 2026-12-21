<div align="center">

# 🎂 Happy Birthday, Madhuram

**An animated birthday greeting website crafted with vanilla JavaScript and GSAP — featuring a Gold & Rose theme, live countdown lock, modular animations, a custom poem card, dark/light mode, and background music.**

<br />

[Live Demo](https://happy-bday-madhuram.netlify.app) · [Features](#features) · [Customization](#how-to-customize) · [Project Structure](#project-structure) · [Credits](#credits) · [License](#license)

</div>

---

## Preview

**View it live:** [happy-bday-madhuram.netlify.app](https://happy-bday-madhuram.netlify.app)

> GitHub READMEs don't support embedded interactive iframes, so add a screenshot or short GIF at `img/preview.png` (or `assets/preview.gif`) to display a clickable preview that opens the live site.

---

## Features

* **Gold & Rose Theme** — Custom warm espresso (`#1c1410`), ivory (`#f5ece3`), dusty rose (`#b76e79`), and antique gold (`#d4af37`) palette with a dark/light mode toggle.
* **Countdown Lock** — Gates the greeting behind a live countdown until the target date (`countdownLock` in `config.js`) before revealing the experience.
* **13 Modular Animation Components** — Greeting, 3-2-1 countdown, announcement, typing chatbox, sequential ideas reveal, note card, styled quote/poem card, twinkling stars, floating balloons, profile photo wish, fireworks, confetti burst, and closing replay screen.
* **Single-File Configuration** — Personalize the recipient, theme, countdown, poem, messages, and section order exclusively inside `config.js`.
* **Background Audio** — Plays `music/hbd.mpeg` alongside the GSAP animation timeline.
* **Zero Build Step** — Pure HTML, CSS, and vanilla JavaScript deployed directly as a static site on Netlify.

---

## Quick Start

1. **Clone the repository**

   ```bash
   git clone https://github.com/pxmohanty/happy-bday-madhuram.git
   cd happy-bday-madhuram
   ```

2. **Customize `config.js`** to change the recipient's name, photo, music, theme, countdown date, or message sections.

3. **Run locally** Open `index.html` with VS Code's Live Server extension, or serve it with Python:

   ```bash
   python3 -m http.server 8000
   ```

   Then visit `http://localhost:8000`.

---

## How to Customize

Everything is controlled from **`config.js`**.

### Recipient & Media

```javascript
name: "Madhuram",
photo: "./img/madhuram.png",
music: "./music/hbd.mpeg",
credit: "Made with love by Pratyush",
```

### Theme (`Gold & Rose`)

```javascript
defaultMode: "dark",
colors: {
  primary: "#b76e79",                  // Dusty rose
  accent: "#d4af37",                   // Antique gold
  dark:  { background: "#1c1410", text: "#f5ece3" },
  light: { background: "#fbf6ef", text: "#2e2118" },
},
```

### Countdown Lock

```javascript
countdownLock: {
  enabled: true,                       // Set false to show the site immediately
  targetDate: "2026-09-27T00:00:00",
  subtitle: "A present from Pratyush for the most ravishing person",
  title: "Counting down to the most<br>magical day of the year…",
},
```

### Available Section Types

Sections render in the exact order listed in `CONFIG.sections` — remove, duplicate, or reorder any entry.

| Type | Description | Key Properties |
| :--- | :--- | :--- |
| `greeting` | Opening greeting with recipient name | `title`, `subtitle` |
| `countdown` | Animated countdown burst | `from`, `goText` |
| `announcement` | Birthday announcement line | `text` |
| `chatbox` | Chat bubble with typing animation | `message`, `buttonText` |
| `ideas` | Lines revealed sequentially + finale | `lines[]`, `bigLetters` |
| `note` | Short transition note card | `text` |
| `quote` | Styled quote or poem card | `text`, `author`, `variant`, `holdSeconds` |
| `stars` | Twinkling stars backdrop | `count` |
| `balloons` | Floating balloon SVGs | `count` |
| `profile` | Photo + birthday wish section | `wishTitle`, `wishText` |
| `fireworks` | Colorful spark burst overlay | `count` |
| `confetti` | Confetti circle burst | `count` |
| `closing` | Closing message + replay button | `text`, `replayText` |

---

## Project Structure

```text
happy-bday-madhuram/
├── img/
│   ├── ballon1.svg, ballon2.svg, ballon3.svg
│   ├── favicon.png
│   ├── hat.svg
│   └── madhuram.png            # Recipient portrait
├── music/
│   └── hbd.mpeg                # Background audio track
├── script/
│   ├── components/             # 13 modular section components
│   │   ├── announcement.js
│   │   ├── balloons.js
│   │   ├── chatbox.js
│   │   ├── closing.js
│   │   ├── confetti.js
│   │   ├── countdown.js
│   │   ├── fireworks.js
│   │   ├── greeting.js
│   │   ├── ideas.js
│   │   ├── note.js
│   │   ├── profile.js
│   │   ├── quote.js
│   │   └── stars.js
│   └── main.js                 # Animation engine
├── style/
│   └── main.css                # Styles & theme variables
├── config.js                   # ✨ All customization lives here
├── index.html                  # Main page template
├── license                     # MIT License (original template)
└── readme.md                   # Project documentation
```

---

## Deployment

Hosted as a static site on **[Netlify](https://happy-bday-madhuram.netlify.app)** — no build command needed; set the publish directory to `.` (repository root).

---

## Credits

* **Customized by:** [Pratyush](https://www.google.com/search?q=https%3A%2F%2Fgithub.com%2Fpxmohanty) · [Instagram](https://www.google.com/search?q=https%3A%2F%2Fwww.instagram.com%2Fcdt.patriot)
* **Base Template:** Adapted from the MIT-licensed `happybirthday` template by [Fajar Ghifari Nugroho](https://github.com/fajarghifar)
* **Built With:** [GSAP 3](https://greensock.com/gsap/), [SweetAlert2](https://sweetalert2.github.io/), and [Poppins](https://fonts.google.com/specimen/Poppins)

---

## License

The source code is licensed under the **[MIT License](https://www.google.com/search?q=license)** (original copyright © 2022 Fajar Ghifari Nugroho).

> **Note:** Personal media assets (`img/madhuram.png` and `music/hbd.mpeg`) and custom written poems/messages are **not** licensed for reuse or redistribution.