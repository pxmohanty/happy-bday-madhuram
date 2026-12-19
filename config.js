/**
 * ✨ EDIT THIS FILE to customize the birthday greeting! ✨
 *
 * This is the ONLY file you need to modify.
 * No need to touch HTML, CSS, or any other JavaScript files.
 *
 * AVAILABLE SECTION TYPES:
 *   "greeting"      → Opening greeting with recipient's name
 *   "announcement"  → Birthday announcement text
 *   "chatbox"       → Chat message with typing animation
 *   "ideas"         → Sequential text reveals, one by one
 *   "quote"         → Styled quote card with optional author
 *   "countdown"     → Animated 3-2-1 countdown
 *   "stars"         → Twinkling stars background
 *   "fireworks"     → Colorful firework sparks burst
 *   "balloons"      → Floating balloon animation
 *   "profile"       → Profile photo with birthday wish
 *   "confetti"      → Confetti burst animation
 *   "closing"       → Closing message with replay button
 *
 * HOW TO USE:
 *   REMOVE a section  → Delete its object from the sections array
 *   DUPLICATE          → Copy-paste any section object
 *   REORDER            → Move the section object up/down in the array
 *   EDIT TEXT          → Change the string values
 */

const CONFIG = {
  // ── Recipient Info ────────────────────────────────────────────
  name: "Madhuram",
  photo: "./img/madhuram.png",      // Her photo is already in place
  music: "./music/hbd.mpeg",        // Your song is already in place
  credit: "Made with love by Pratyush", // Small note shown in the corner of the wish section

  // ── Theme Colors ──────────────────────────────────────────────
  // "Gold & Rose" — dusty rose + antique gold, warm and elegant.
  // A toggle button lets the viewer switch between dark & light mode.
  colors: {
    primary: "#b76e79",           // Dusty rose — main accent color
    accent: "#d4af37",            // Antique gold — secondary accent color
    dark: {
      background: "#1c1410",      // Warm espresso black
      text: "#f5ece3",            // Warm ivory
    },
    light: {
      background: "#fbf6ef",      // Soft ivory
      text: "#2e2118",            // Deep coffee brown
    },
  },

  // ── Default Color Mode ────────────────────────────────────────
  // Options: "dark" or "light"
  defaultMode: "dark",

  // ── Countdown Lock ────────────────────────────────────────────
  // Gates the whole site behind a live countdown until targetDate.
  // Set enabled: false to turn this off and show the site right away.
  countdownLock: {
    enabled: true,
    targetDate: "2026-09-27T00:00:00",
    subtitle: "A present from Pratyush for the most ravishing person",
    title: "Counting down to the most<br>magical day of the year…",
  },

  // ── Sections ──────────────────────────────────────────────────
  // Add, remove, duplicate, or reorder as you wish!
  sections: [
    {
      type: "greeting",
      title: "Hey",
      subtitle: "There's something I've been wanting to tell you all day.",
    },
    {
      type: "countdown",
      from: 3,
      goText: "🎉",
    },
    {
      type: "announcement",
      text: "It's officially your birthday, Madhuram!",
    },
    {
      type: "chatbox",
      message:
        "Happy birthday! I hope today feels exactly as special as you make everyone around you feel. Here's to another year of your laugh, your randomness, and every little thing that makes you, you.",
      buttonText: "Send",
    },
    {
      type: "ideas",
      lines: [
        "I sat down to write you something clever.",
        "Then I deleted it.",
        "Because with you, I don't need to be clever,",
        "I just need to be honest.",
        "You make ordinary days feel <strong>special</strong> <span>:)</span>",
      ],
      bigLetters: "YOU",
    },
    {
      type: "note",
      text: "Here's what I've written for you.",
    },
    {
      type: "quote",
      variant: "poem",
      holdSeconds: 20,
      text: "In all the world, I've come to find,<br>A beauty rare, one of a kind.<br>Her eyes like stars on a moonlit night,<br>That pull me in with gentle light.<br><br>Her silken hair, so soft, so free,<br>Like whispers of a summer breeze.<br>It falls like silk, like rivers flow,<br>With every strand a gentle glow.<br><br>Her lips, like petals, soft and sweet,<br>The kind that make my heart skip a beat.<br>A smile that blooms like morning rose,<br>And chases every worry that grows.<br><br>Her laugh, a melody I hold dear,<br>The sweetest sound I'll ever hear.<br>Her grace, the way she walks and speaks,<br>Paints colour on my dullest weeks.<br><br>From head to heart, she is divine,<br>I thank the stars she's wholly mine.<br><br>in your love I've found,<br>My favourite place, my sacred ground.",
    },
    {
      type: "quote",
      text: "Some people count their birthdays. I count the ways someone like you made an ordinary year feel golden.",
    },
    {
      type: "stars",
      count: 40,
    },
    {
      type: "balloons",
      count: 25,
    },
    {
      type: "profile",
      wishTitle: "Happy Birthday, Madhuram!",
      wishText: "May this year bring you everything you deserve, and a little more.",
    },
    {
      type: "fireworks",
      count: 24,
    },
    {
      type: "confetti",
      count: 9,
    },
    {
      type: "closing",
      text: "That's all from me. Come tell me if you liked it.",
      replayText: "Or click here, if you want to watch it again.",
    },
  ],
};
