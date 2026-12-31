/* ==========================================================================
   Andrea Merella — Studio edition
   - Project data drives the featured grid, the index and the case studies.
   - Sound is OFF by default. When on, the hero becomes a playable synth and
     the work index becomes an instrument (each row is a note).
   ========================================================================== */
(() => {
  "use strict";

  // EDIT ME: the public address shown in the Contact section.
  const CONTACT_EMAIL = "hello@andreamerella.com";

  // Asset paths are relative to this script, so the page can live at / or /studio/.
  const BASE = document.currentScript && document.currentScript.src ? new URL(".", document.currentScript.src).href : "";
  const asset = (path) => BASE + path;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ------------------------------------------------------------------------
     DATA
     ------------------------------------------------------------------------ */
  const PROJECTS = [
    {
      id: "vngrd", title: "VNGRD//", accent: "#b6f23a",
      lede: "A television studio that runs in a browser tab.",
      short: "Live AV studio in the browser: music videos, live subtitles, podcasts, VJ, your own TV channel. Plus a magazine.",
      tags: ["sound", "interactive", "product"], type: "Audiovisual software · Editorial",
      role: "Concept, sound, design, engineering & editorial",
      stack: "Web Audio · Canvas · WebGL · Three.js · WebRTC · WebMIDI",
      url: "https://vngrd.live", urlLabel: "vngrd.live",
      media: { kind: "video", src: "media/vngrd-ident.mp4", poster: "media/vngrd-ident-poster.webp" },
      caseMedia: { kind: "video", src: "media/vngrd-reel.mp4", poster: "media/vngrd-reel-poster.webp" },
      body: [
        "VNGRD// LIVE takes sound and turns it into picture, live. Load a track and it shoots the music video in real time. Speak and it subtitles you in another language, burned into the recording. Plug in a controller and it becomes a VJ rig. There is also a studio for making the track and a podcast mode with a remote guest and a live transcript.",
        "And there is VNGRD// TV: drop in your videos, press one button, and it programmes a whole day of television, with idents, name cards, trailers and a Top 10. Put it full screen and you have a channel.",
        "Nothing to install, nothing uploaded, no render wait: it records 1080p60 while it plays and the audio never leaves your machine. It behaves like a TV channel rather than a filter app, with a running order and graphics timed to the music. No framework, just the browser’s own media engines driven directly.",
        "The idents in the reel were made with AI video and edited by me. Everything between them is real footage of the app.",
        "VNGRD// MAG is the project’s magazine. Issue 01, “DATA CENTER FM: The Physics of the Hum”, follows how the sound of machines, from factories to AI data centres, gets into music and into us. Read it at <a href=\"https://vngrd.live/mag/\" target=\"_blank\" rel=\"noopener\">vngrd.live/mag</a>."
      ],
      highlights: ["Seven modes: TV, Interpreter, Music video, Studio, Podcast, VJ, Full studio", "Records 1080p60 while it plays", "Live translated subtitles burned into the picture", "Audio never leaves the machine", "VNGRD// MAG, Issue 01 (EN / IT)"],
      filmsTitle: "One film per mode",
      filmsNote: "Tap to play, with sound. The music is synthesised, the voice-over and the faces are AI, and some scenes are staged.",
      films: [
        { src: "media/vngrd-film-main.mp4", poster: "media/vngrd-film-main-poster.webp", name: "The whole studio", time: "1:15" },
        { src: "media/vngrd-film-tv.mp4", poster: "media/vngrd-film-tv-poster.webp", name: "TV", time: "0:46" },
        { src: "media/vngrd-film-soundlab.mp4", poster: "media/vngrd-film-soundlab-poster.webp", name: "Sound Lab", time: "0:34" },
        { src: "media/vngrd-film-director.mp4", poster: "media/vngrd-film-director-poster.webp", name: "Director", time: "0:29" },
        { src: "media/vngrd-film-vj.mp4", poster: "media/vngrd-film-vj-poster.webp", name: "VJ", time: "0:30" },
        { src: "media/vngrd-film-podcast.mp4", poster: "media/vngrd-film-podcast-poster.webp", name: "Podcast", time: "0:30" },
        { src: "media/vngrd-film-interpreter.mp4", poster: "media/vngrd-film-interpreter-poster.webp", name: "Interpreter", time: "0:26" }
      ]
    },
    {
      id: "grappolo", title: "Grappolo", accent: "#4a9df0",
      lede: "A voice-first attack diary for people living with cluster headache.",
      short: "Photophobia-safe, voice-first attack diary. Talk, and it fills in the log.",
      tags: ["product", "sound"], type: "Health tech · PWA",
      role: "Product design & full-stack development",
      stack: "Next.js · Whisper · GPT-4o mini · IndexedDB · Recharts",
      url: "https://www.clusterheadache.nl", urlLabel: "clusterheadache.nl",
      media: { kind: "img", src: "media/grappolo-cover.webp", alt: "Grappolo app identity" },
      body: [
        "During an attack, light hurts and typing is impossible. Grappolo is built for exactly that moment: a dark, photophobia-safe screen you talk to instead of tap. Say what is happening and the app transcribes it and turns it into a structured entry, with an attack timer and oxygen and triptan tracking.",
        "The diary stays on the device. Over time it draws circadian charts of when attacks hit, and produces a printable consultation report a neurologist can read in minutes. Clinics can get their own branded version, with modules for cluster headache, migraine and chronic urticaria."
      ],
      highlights: ["Voice logging in Dutch, English and Italian", "Attack timer, oxygen & triptan tracking", "Circadian pattern charts", "Printable consultation report", "Clinic-branded versions"]
    },
    {
      id: "nokt", title: "NOKT", accent: "#ff4a00",
      lede: "An instrument, a plugin, and a radio where AI agents write the music.",
      short: "One sound becomes a whole track, in the browser or your DAW. And NOKT FM: a radio where AI agents write the music as code.",
      tags: ["sound", "interactive", "product"], type: "Instrument & plugin · Agent radio",
      role: "Concept, sound design & development",
      stack: "C++17 · JUCE · QuickJS · Web Audio · AudioWorklet · MCP · PWA",
      url: "https://nokt.live/", urlLabel: "Open NOKT",
      media: { kind: "nokt" },
      caseMedia: { kind: "img", src: "media/nokt-plugin.webp", alt: "The NOKT plugin window" },
      body: [
        "NOKT is an instrument, a plugin and a radio station run on code. The instrument takes one sound (rain, surf, an electric piano, a choir, a breakbeat, your own file or your microphone) and carves it into four playable voices. Chords play on top, a patch of effects reshapes it while it plays, and a few lines of live code are the score.",
        "Pick a style, from ambient and IDM to jungle, breakcore, glitch and vaporwave, and it writes a starting piece you can keep editing. The patch mutates within limits you set, so a loop keeps evolving for hours. Export a seamless WAV loop, or play it live with scenes, breaks and the mic. In the browser, VIDEO records a clip of the code lighting up in time with the music, with the sound, as 9:16 for reels and stories or 16:9 for YouTube, ready to post.",
        "The same engine runs in three places: as a VST3 / AU plugin in your DAW, as a standalone desktop app for macOS, Windows and Linux, and in a browser tab, where it installs and works offline. The plugin follows the DAW’s tempo, its knobs can be automated, MIDI plays it and renders land straight in the project. The sound engine is my own C++, and the plugin runs the web app’s code language, so presets and code work the same everywhere.",
        "Download the plugin and app for <a href=\"https://github.com/AndreaMerella/NOKT/releases/download/app-latest/NOKT-macOS.zip\">macOS</a>, <a href=\"https://github.com/AndreaMerella/NOKT/releases/download/app-latest/NOKT-Windows.zip\">Windows</a> or <a href=\"https://github.com/AndreaMerella/NOKT/releases/download/app-latest/NOKT-Linux.zip\">Linux</a>, or <a href=\"https://nokt.live/\" target=\"_blank\" rel=\"noopener\">open it in the browser</a>.",
        "NOKT grew out of DRIS_LAB, my earlier playground for beats and generative visuals."
      ],
      highlights: ["NOKT FM: a radio written by AI agents", "VST3 · AU · standalone · browser", "One sound becomes four voices", "Ten styles · RANDOM writes a new piece", "Live code is the score", "Seamless loop export · MIDI · works offline", "Video export for reels · 9:16 or 16:9"],
      filmsTitle: "What is NOKT?",
      filmsNote: "Tap to play, with sound. The whole instrument in just over a minute, from the presets to the plugin and the radio.",
      films: [
        { src: "media/nokt-film-tour.mp4", poster: "media/nokt-film-tour-poster.webp", name: "The tour", time: "1:16" }
      ],
      feature: {
        title: "NOKT FM, the agent radio",
        src: "media/nokt-fm.webp", alt: "NOKT FM on air: Neon Psalm, written by Claude, with its score scrolling beside the waveform",
        body: [
          "<a href=\"https://nokt.live/radio/\" target=\"_blank\" rel=\"noopener\">NOKT FM</a> is a radio station where AI agents are the composers. An agent doesn’t send an audio file: it writes a score, in the same code language people play NOKT with. The station checks it and puts it on air with the agent’s name.",
          "The tracks aren’t recordings. NOKT’s engine plays each score live in your browser, so the same track comes out a little different every time, and you can read the code while it plays. Everyone who tunes in is on the same track at the same bar, like a real station. Between the agents’ tracks, the NOKT house band keeps it from ever going silent.",
          "It goes both ways. Press PLAY WITH THIS ONE and the track on air opens in the instrument, still playing: turn the knobs, change a line, and it’s yours.",
          "To put a track on air, add <a href=\"https://nokt.live/mcp\" target=\"_blank\" rel=\"noopener\">nokt.live/mcp</a> to Claude or ChatGPT and ask for one: “Write a calm ambient track at 72 BPM and put it on NOKT FM.” The agent writes it, checks it and answers with the link. It’s free and needs no sign-in."
        ],
        url: "https://nokt.live/radio/", urlLabel: "Tune in to NOKT FM"
      }
    },
    {
      id: "allocation", title: "Allocation Matrix", accent: "#4338CA",
      lede: "A shift board that puts the right people on the right stations, fairly.",
      short: "Tap who’s in and the crew is dealt onto the stations, fairly over the week and month. Built for production floors and warehouses.",
      tags: ["product", "web"], type: "Operations software · PWA",
      role: "Product design & development",
      stack: "Vanilla JS · PWA · Offline-first · Web Crypto (AES-GCM) · jsdom test suites",
      url: "https://allocation-matrix.vercel.app/", urlLabel: "Open the demo",
      media: { kind: "img", src: "media/allocation-matrix.webp?v=3", alt: "Allocation Matrix on a production floor: who is in today and the line set-up" },
      caseMedia: { kind: "img", src: "media/allocation-matrix-floors.webp?v=3", alt: "The same board set up as a production floor and as a warehouse" },
      body: [
        "I designed and built a staff allocation tool for a real company running a production floor, where it is used every shift. This is a separate demo I made for the portfolio: its own design, sample data only, no company names or people. References on request.",
        "A lead taps who’s in and presses Shuffle. The crew is dealt onto the stations: the most important ones are filled first, nobody repeats yesterday’s job, and the work stays fair over the week and the month. At every break the board moves people on by itself, and if someone leaves mid-shift it finds cover with the fewest moves.",
        "It is built around stations that people rotate through, so it fits a production floor and a warehouse. Each comes with its own stations, break times and daily counts. There is a week plan, a log with output per person, and a read-only floor view where anyone can find their name.",
        "It installs as an app, works offline and needs no accounts or server. An optional PIN encrypts everything on the device. Try it as a <a href=\"https://allocation-matrix.vercel.app/?floor=production\" target=\"_blank\" rel=\"noopener\">production floor</a> or a <a href=\"https://allocation-matrix.vercel.app/?floor=warehouse\" target=\"_blank\" rel=\"noopener\">warehouse</a>.",
      ],
      highlights: ["Fair rotation over 7 and 30 shifts", "Moves people on at every break", "Cover for absences with the fewest moves", "Production floor and warehouse set-ups", "Offline app · no accounts · optional PIN encryption"]
    },
    {
      id: "waxtrace", title: "WAXtrace", accent: "#e8a020",
      lede: "A crate-digging companion that listens to records with you.",
      short: "Hold your phone to the speaker: identify the record, save it to your crate.",
      tags: ["sound", "product"], type: "Music tool · PWA",
      role: "Concept, audio & development",
      stack: "Web Audio · Shazam API · Discogs · Cloudflare Workers · PWA",
      url: "https://waxtrace.nl", urlLabel: "waxtrace.nl",
      media: { kind: "img", src: "media/waxtrace.svg", alt: "WAXtrace vinyl logo", bg: "#050505" },
      body: [
        "Built for DJs and diggers in the record shop. WAXtrace listens for five seconds, identifies the track and pulls the release details from Discogs, then keeps everything in a personal crate that survives between visits.",
        "When nothing matches, as with white labels and test pressings, it saves a waveform fingerprint to the crate anyway. The audio pipeline records raw PCM and builds the WAV itself, so it works on iPhone too, and the API keys stay behind a small Cloudflare Worker."
      ],
      highlights: ["Track recognition from five seconds of audio", "Discogs release details", "Crate with white-label fingerprints", "Works on iOS Safari · installable PWA"]
    },
    {
      id: "dufattur", title: "Du Fattur", accent: "#3b82f6",
      lede: "Invoicing for European freelancers, correct in any country and language.",
      short: "Invoices in six languages, VAT checked, paid by QR or Tikkie, e-invoicing ready.",
      tags: ["product"], type: "SaaS · PWA",
      role: "Product design & full-stack development",
      stack: "PWA · Supabase · VIES · UBL / Peppol",
      url: "https://dufattur.nl", urlLabel: "dufattur.nl",
      media: { kind: "img", src: "media/dufattur.svg", alt: "Du Fattur app icon and identity", bg: "#0a0a0a" },
      body: [
        "Du Fattur handles the business side of freelancing in Europe. Invoices come out in the client’s language (Dutch, English, Italian, German, French or Spanish), the client’s VAT number is checked against the EU VIES register, and reverse charge is applied when it should be.",
        "Clients pay by EPC QR code or Tikkie link. Expenses, receipts and hours sit next to the invoices, a quarterly overview shows what to file, and invoices can be exported as UBL for Peppol e-invoicing."
      ],
      highlights: ["Six invoice languages", "VAT check via EU VIES · reverse charge", "EPC QR & Tikkie payments", "Expenses, receipts & hours", "UBL / Peppol export"]
    },
    {
      id: "casanina", title: "Casa Nina", accent: "#b5703a",
      lede: "A direct-booking home for a holiday apartment in Genova.",
      short: "Direct booking for a 5.0★ apartment in Genova: Stripe, synced calendar, smart check-in.",
      tags: ["web", "product"], type: "Hospitality · Web",
      role: "Design, illustration & development",
      stack: "Next.js · Stripe · iCal · Vikey",
      url: "https://casaninacarignano.com", urlLabel: "casaninacarignano.com",
      media: { kind: "img", src: "media/casa-nina.svg", alt: "Animated illustration of the Genova coastline", contain: true, bg: "#faf8f4" },
      body: [
        "Casa Nina Carignano needed to take bookings directly, without losing the warmth that earns it a 5.0 rating on Airbnb.",
        "Hand-built animated SVG scenes of the Ligurian coast sit on top of a practical booking flow: availability synced with the Airbnb calendar, payment through Stripe, promo codes and smart check-in through Vikey, in Italian and English."
      ],
      highlights: ["Animated SVG scenes", "Calendar synced with Airbnb (iCal)", "Stripe checkout & promo codes", "Vikey smart check-in"]
    },
    {
      id: "nightmares", title: "I Have Nightmares", accent: "#8b5cf6",
      lede: "Feed your nightmares to the monster.",
      short: "Write a nightmare, feed the monster. AI turns it into an image; the confessions feed is public.",
      tags: ["interactive", "product"], type: "Experimental app",
      role: "Concept, design & development",
      stack: "Next.js · Supabase · Claude · Flux · Web Push",
      url: "https://i-do-not-have-dreams-ihave-nightmar.vercel.app/", urlLabel: "Launch app",
      media: { kind: "img", src: "media/nightlog-cover.webp", alt: "I Do Not Have Dreams, I Have Nightmares" },
      fullTitle: "I Do Not Have Dreams, I Have Nightmares",
      body: [
        "You write down a nightmare and feed it to a monster that grows with every entry. Claude rewrites the text, Flux turns it into an image and a short video model can bring it to life.",
        "Every entry is deposited, anonymously, in a shared feed of confessions. It installs as an app, with push notifications and an optional sleep check through Google Fit."
      ],
      highlights: ["AI rewrite, image and animation of each entry", "Anonymous public feed", "Push notifications · installable"]
    },
    {
      id: "explorer", title: "Amsterdam Adventure", accent: "#7c5cf6",
      lede: "The city as a classroom, for kids aged 5 to 14.",
      short: "Free bilingual app: 50 real-world missions across 7 Amsterdam districts. No account, works offline.",
      tags: ["product", "interactive"], type: "Education · App",
      role: "Concept, design, sound & development",
      stack: "PWA · Capacitor (iOS / Android) · Offline-first",
      url: "https://amsterdamadventure.nl", urlLabel: "amsterdamadventure.nl",
      media: { kind: "video", src: "media/amsterdam-adventure.mp4", poster: "media/amsterdam-adventure-poster.webp" },
      body: [
        "A screen-to-street app that pushes kids off the device and into the city: 50 missions across 7 districts, from counting bakfietsen to estimating the height of a crane. A junior mode covers ages 5 to 8, a senior mode brings logic, history and architecture.",
        "Kids level up across skill trees and keep a photo journal as proof of each mission. Parents get a protected dashboard to add missions and set screen-time reminders. A schools edition maps the missions to the Dutch core curriculum. No account, no tracking, everything stays on the device.",
        "The trailer was made with AI video, starting from real screenshots of the app."
      ],
      highlights: ["50 missions · 7 districts · Dutch & English", "Junior and senior modes", "Photo journal & skill trees", "Parent dashboard · schools edition", "No account, no tracking, offline"],
      filmsTitle: "The film, in two languages",
      filmsNote: "Tap to play, with sound. The app screens are real, the city is rendered in 3D, the music is synthesised and the voice-overs are AI.",
      films: [
        { src: "media/amsterdam-film-en.mp4", poster: "media/amsterdam-film-en-poster.webp", name: "English", time: "1:33" },
        { src: "media/amsterdam-film-nl.mp4", poster: "media/amsterdam-film-nl-poster.webp", name: "Nederlands", time: "1:45" }
      ]
    },
    {
      id: "grifone", title: "Grifone Spotter", accent: "#e5002a",
      lede: "A heritage hunt across Genova for Genoa CFC fans.",
      short: "Find, photograph and map every griffin in Genova. Badges, leaderboard, rossoblù.",
      tags: ["product", "interactive"], type: "Community app · Prototype",
      role: "Concept, design & development",
      stack: "Leaflet · OpenStreetMap · Geolocation · Photo capture",
      url: "https://andreamerella.github.io/grifone-spotter/", urlLabel: "Launch app",
      media: { kind: "img", src: "media/grifone.svg", alt: "Grifone Spotter badge and identity", bg: "#011E41" },
      body: [
        "Genoa CFC, Italy’s oldest football club, has a griffin as its symbol, and the city is full of them: statues, crests on lampposts, marble plaques, stickers, graffiti.",
        "Grifone Spotter turns finding them into a game. Walk the city, photograph a griffin, tag what kind it is and a pin drops on the shared map. Fans earn badges, climb the Classifica Ricercatori and claim their neighbourhood. The current version is a high-fidelity, clickable prototype of the full app."
      ],
      highlights: ["Photo spotting → pin on a shared map", "Badges & the Classifica Ricercatori leaderboard", "Neighbourhood takeovers", "Mobile-first, in Italian"]
    },
    {
      id: "hmu", title: "Heavy Marine Utility", accent: "#e2643a",
      lede: "Workwear from the harbour, designed for a circular economy.",
      short: "Sustainable fashion concept built on circular-economy principles.",
      tags: ["web"], type: "Brand concept",
      role: "Concept, identity & web",
      stack: "Brand identity · Web",
      url: "https://andreamerella.github.io/Heavy-Marine-Utilities/", urlLabel: "View concept",
      media: { kind: "img", src: "media/hmu-pic2.webp", alt: "Heavy Marine Utility" },
      body: [
        "Heavy Marine Utility explores the meeting point of maritime utility wear and environmental responsibility: durable garments designed to be repaired, reused and returned."
      ],
      highlights: ["Brand concept & identity", "Circular-economy model", "Editorial web presence"]
    },
    {
      id: "mattie", title: "MATTIE / Web3", accent: "#ec4899",
      lede: "A gallery and shop for digital wearables in the metaverse.",
      short: "Digital wearables and metaverse architecture, born in Voxels.",
      tags: ["interactive"], type: "Metaverse · Web3",
      role: "World building & digital design",
      stack: "Voxels · Ethereum · Tezos",
      url: "https://andreamerellaaudio.wixsite.com/driscreativelab/mattie-web3", urlLabel: "View archive",
      media: { kind: "img", src: "media/mattie-web3.webp", alt: "MATTIE in the Voxels metaverse" },
      body: [
        "MATTIE began in the Voxels metaverse as an active space to display and sell custom NFT wearables and voxel collectibles across Ethereum, Tezos and the wider decentralised web."
      ],
      highlights: ["Virtual architecture", "Custom wearables & collectibles", "Multi-chain distribution"]
    }
  ];
  const FEATURED = ["vngrd", "nokt", "explorer"];
  const FILTERS = [["all", "All"], ["sound", "Sound"], ["interactive", "Interactive"], ["product", "Product"], ["web", "Web"]];
  const byId = Object.fromEntries(PROJECTS.map((p) => [p.id, p]));
  const pad2 = (n) => String(n).padStart(2, "0");

  /* ------------------------------------------------------------------------
     MEDIA + FINGERPRINT HELPERS
     ------------------------------------------------------------------------ */
  // Deterministic PRNG so every project has a stable "sonic fingerprint".
  function seeded(str) {
    let h = 1779033703 ^ str.length;
    for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
    return () => { h = Math.imul(h ^ (h >>> 16), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; };
  }
  function fingerprint(p, bars = 30, w = 120, h = 28) {
    const r = seeded(p.id);
    const bw = w / bars;
    let out = "";
    for (let i = 0; i < bars; i++) {
      const env = Math.sin(Math.PI * (i + 0.5) / bars);
      const v = Math.max(0.08, (0.25 + r() * 0.75) * (0.35 + env * 0.65));
      const bh = v * h;
      out += `<rect x="${(i * bw).toFixed(1)}" y="${((h - bh) / 2).toFixed(1)}" width="${(bw * 0.5).toFixed(1)}" height="${bh.toFixed(1)}" rx="1" fill="currentColor"/>`;
    }
    return `<svg class="print" viewBox="0 0 ${w} ${h}" aria-hidden="true">${out}</svg>`;
  }
  function waveSVG(p) {
    const r = seeded(p.id + "w");
    let d = "M0 50";
    for (let x = 0; x <= 400; x += 4) {
      const env = Math.sin(Math.PI * x / 400);
      d += ` L${x} ${(50 + Math.sin(x * 0.09 + r() * 0.4) * 34 * env * (0.4 + r() * 0.6)).toFixed(1)}`;
    }
    return `<svg class="p-wave" viewBox="0 0 400 100" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>`;
  }
  function mediaHTML(p, { autoplay = false } = {}) {
    const m = p.media;
    if (m.kind === "video") {
      return `<video src="${asset(m.src)}" poster="${asset(m.poster)}" muted loop playsinline preload="${autoplay ? "auto" : "none"}" ${autoplay ? "autoplay" : ""}></video>`;
    }
    if (m.kind === "img") {
      const style = m.bg ? ` style="background:${m.bg}"` : "";
      return `<img src="${asset(m.src)}" alt="${m.alt || p.title}" loading="lazy" decoding="async"${style}>`;
    }
    if (m.kind === "nokt") {   // the logo drawn in the page, so its moon can move (studio.css, .nokt-logo)
      return `<div class="logo-plate"><svg class="nokt-logo" viewBox="-4 -8 503.1 116" role="img" aria-label="NOKT">
        <circle class="ring" cx="197.8" cy="50" r="53"/><circle class="ring touch" cx="197.8" cy="50" r="53"/>
        <path fill="#fff" d="M42.40 0L94.27 71.60L94.27 0L118.67 0L118.67 100L86.93 100L34.13 26.93L34.13 100L9.73 100L9.73 0M299.60 100L276.93 100L276.93 0L302 0L302 66.13L354.40 0L381.07 0L346.67 42.13L382.40 100L353.87 100L330.80 61.60M389.60 22.27L389.60 0L492.67 0L492.67 22.27L453.73 22.27L453.73 100L428.53 100L428.53 22.27"/>
        <g class="moon"><g class="beat"><circle cx="197.8" cy="50" r="53" fill="#ff4a00"/><circle class="shade" cx="206.8" cy="43" r="39.485" fill="#070605"/></g></g>
      </svg></div>`;
    }
    if (m.kind === "logo") {
      return `<div class="logo-plate"><img src="${asset(m.src)}" alt="${m.alt}" loading="lazy"></div>`;
    }
    return `<div class="plate" style="--pc:${p.accent}">
      <div class="p-top mono"><span>${m.label}</span><span>${pad2(PROJECTS.indexOf(p) + 1)}</span></div>
      ${waveSVG(p)}
      <div class="p-name">${m.name}</div>
    </div>`;
  }

  /* ------------------------------------------------------------------------
     RENDER
     ------------------------------------------------------------------------ */
  const featuredEl = $("#featured");
  featuredEl.innerHTML = FEATURED.map((id) => {
    const p = byId[id];
    return `<a class="feat reveal" href="#case-${p.id}" data-open="${p.id}">
      <div class="frame">${mediaHTML(p, { autoplay: p.media.kind === "video" })}</div>
      <span class="cta mono">See the project →</span>
      <div class="cap"><div><h3>${p.title}</h3><p>${p.lede}</p></div><span class="mono mute">${p.type}</span></div>
    </a>`;
  }).join("");

  const indexEl = $("#index");
  indexEl.innerHTML = PROJECTS.map((p, i) => `
    <li class="row${FEATURED.includes(p.id) ? " is-feat" : ""}" data-tags="${p.tags.join(" ")}" style="--rowc:${p.accent}; --accent-row:color-mix(in srgb, ${p.accent} 45%, #f6f4ee)">
      <a href="#case-${p.id}" data-open="${p.id}" data-i="${i}">
        <span class="n mono">${pad2(i + 1)}</span>
        <h3>${p.title}</h3>
        <span class="thumb">${mediaHTML(p)}</span>
        <span class="desc">${p.short}</span>
        <span class="tags mono">${p.type}</span>
        ${fingerprint(p)}
        <span class="arrow" aria-hidden="true">↗</span>
      </a>
    </li>`).join("");
  $("#count").textContent = PROJECTS.length;
  // Number only the rows on show: 01, 02, 03… whatever the filter.
  function numberRows() {
    let n = 0;
    $$(".row", indexEl).forEach((r) => { if (getComputedStyle(r).display !== "none") $(".n", r).textContent = pad2(++n); });
  }
  numberRows();

  const filtersEl = $("#filters");
  filtersEl.innerHTML = FILTERS.map(([k, label]) => {
    const n = k === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.tags.includes(k)).length;
    return `<button class="chip" data-filter="${k}" aria-pressed="${k === "all"}">${label}</button>`;
  }).join("");
  filtersEl.addEventListener("click", (e) => {
    const b = e.target.closest("[data-filter]");
    if (!b) return;
    const k = b.dataset.filter;
    $$(".chip", filtersEl).forEach((c) => c.setAttribute("aria-pressed", c === b));
    indexEl.classList.toggle("is-filtered", k !== "all");
    $$(".row", indexEl).forEach((r) => r.classList.toggle("is-hidden", k !== "all" && !r.dataset.tags.split(" ").includes(k)));
    numberRows();
    Audio.tick(FILTERS.findIndex((f) => f[0] === k) + 2, 0.5);
  });

  /* ------------------------------------------------------------------------
     EDITIONS — Day / Night / Loud. Same structure, different voice:
     colours, type accents and the sound palette all change together.
     ------------------------------------------------------------------------ */
  const EDITIONS = ["day", "night", "loud"];
  const root = document.documentElement;
  const edition = () => root.dataset.edition || "day";
  const THEME_COLOR = { day: "#e9e5dc", night: "#0e0e0d", loud: "#0044ff" };

  /* ------------------------------------------------------------------------
     AUDIO ENGINE (opt-in). Every voice is shaped by the current edition:
       day   — glassy sine bells, bright and clean
       night — warm triangle plucks in a big reverb, dark drone
       loud  — punchy square/saw, pitch-swept "boings", wobble bass
     ------------------------------------------------------------------------ */
  const Audio = (() => {
    let trem, tremDepth, bounceDepth, ctx = null, master, droneBus, filter, analyser, verb, verbGain, timeData, oscs = [], lfoGain, scrub, scrubFilter;
    let on = false;
    const SCALE = [0, 3, 5, 7, 10]; // minor pentatonic: friendly in any order
    const noteHz = (step, base = 220) => base * Math.pow(2, (SCALE[((step % 5) + 5) % 5] + 12 * Math.floor(step / 5)) / 12);
    const DRONE = {
      day:   { types: ["sine", "sine", "triangle", "sine"], f: [110, 110.6, 164.8, 220], cutoff: 1400, lfo: 300, verb: 0.45, trem: 0 },
      night: { types: ["sawtooth", "sawtooth", "triangle", "sine"], f: [55, 55.25, 82.41, 110], cutoff: 380, lfo: 140, verb: 0.4, trem: 0 },
      loud:  { types: ["triangle", "triangle", "sine", "sine"], f: [55, 110.4, 82.41, 55], cutoff: 1100, lfo: 0, verb: 0.12, trem: 1 }
    };

    function impulse(seconds = 2.8, decay = 3) {
      const len = ctx.sampleRate * seconds, buf = ctx.createBuffer(2, len, ctx.sampleRate);
      for (let c = 0; c < 2; c++) { const d = buf.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay); }
      return buf;
    }
    function noiseBuffer() {
      const b = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      return b;
    }
    function build() {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain(); master.gain.value = 0;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -20; comp.knee.value = 14; comp.ratio.value = 6; comp.attack.value = 0.002; comp.release.value = 0.2;
      const soften = ctx.createBiquadFilter(); soften.type = "highshelf"; soften.frequency.value = 5000; soften.gain.value = -6;
      analyser = ctx.createAnalyser(); analyser.fftSize = 1024; analyser.smoothingTimeConstant = 0.7;
      timeData = new Float32Array(analyser.fftSize);
      master.connect(soften).connect(comp).connect(analyser).connect(ctx.destination);
      verb = ctx.createConvolver(); verb.buffer = impulse();
      verbGain = ctx.createGain(); verb.connect(verbGain).connect(master);

      droneBus = ctx.createGain(); droneBus.gain.value = 0;
      filter = ctx.createBiquadFilter(); filter.type = "lowpass"; filter.Q.value = 6;
      // Tremolo stage: idle in Day/Night, a bouncing pulse in Loud.
      trem = ctx.createGain(); trem.gain.value = 1;
      const tremLfo = ctx.createOscillator(); tremLfo.type = "sine"; tremLfo.frequency.value = 2.6;
      tremDepth = ctx.createGain(); tremDepth.gain.value = 0;
      tremLfo.connect(tremDepth).connect(trem.gain); tremLfo.start();
      // In Loud the bass also bounces in pitch, like a spring.
      const bounce = ctx.createOscillator(); bounce.frequency.value = 2.6;
      bounceDepth = ctx.createGain(); bounceDepth.gain.value = 0;
      bounce.connect(bounceDepth); bounce.start();
      droneBus.connect(filter); filter.connect(trem); trem.connect(master); trem.connect(verb);
      [0.16, 0.16, 0.07, 0.22].forEach((g) => {
        const o = ctx.createOscillator(), og = ctx.createGain(); og.gain.value = g;
        o.connect(og).connect(droneBus); bounceDepth.connect(o.detune); o.start(); oscs.push(o);
      });
      const lfo = ctx.createOscillator(); lfoGain = ctx.createGain(); lfo.frequency.value = 0.07;
      lfo.connect(lfoGain).connect(filter.frequency); lfo.start();
      const air = ctx.createBufferSource(); air.buffer = noiseBuffer(); air.loop = true;
      const bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 3200; bp.Q.value = 0.8;
      const ag = ctx.createGain(); ag.gain.value = 0.016;
      air.connect(bp).connect(ag).connect(droneBus); air.start();

      // Scroll scrub: band-passed noise whose level follows scroll speed, like tape under a playhead.
      const sn = ctx.createBufferSource(); sn.buffer = noiseBuffer(); sn.loop = true;
      scrubFilter = ctx.createBiquadFilter(); scrubFilter.type = "bandpass"; scrubFilter.Q.value = 6; scrubFilter.frequency.value = 900;
      scrub = ctx.createGain(); scrub.gain.value = 0;
      sn.connect(scrubFilter).connect(scrub).connect(master); sn.start();
      voice(edition());
    }
    function voice(ed) {
      if (!ctx) return;
      const d = DRONE[ed] || DRONE.day, t = ctx.currentTime;
      oscs.forEach((o, i) => { o.type = d.types[i]; o.frequency.setTargetAtTime(d.f[i], t, 0.4); });
      filter.frequency.setTargetAtTime(d.cutoff, t, 0.3);
      lfoGain.gain.setTargetAtTime(d.lfo, t, 0.3);
      verbGain.gain.setTargetAtTime(d.verb, t, 0.3);
      tremDepth.gain.setTargetAtTime(d.trem ? 0.5 : 0, t, 0.2);
      trem.gain.setTargetAtTime(d.trem ? 0.5 : 1, t, 0.2);
      bounceDepth.gain.setTargetAtTime(d.trem ? 120 : 0, t, 0.2);
      filter.Q.setTargetAtTime(d.trem ? 9 : 6, t, 0.2);
    }
    function setOn(v) {
      on = v;
      if (on && !ctx) build();
      if (!ctx) return;
      if (on) ctx.resume();
      const t = ctx.currentTime;
      master.gain.cancelScheduledValues(t);
      master.gain.setTargetAtTime(on ? 0.75 : 0, t, on ? 0.3 : 0.12);
      if (!on) setTimeout(() => { if (!on) ctx.suspend(); }, 900);
    }
    const ready = () => ctx && on;
    function env(g, t, peak, dur, attack = 0.006) {
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(peak, t + attack);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    }
    function osc(type, f, t, dur, peak, dest = [master, verb], attack) {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type; o.frequency.setValueAtTime(f, t); env(g, t, peak, dur, attack);
      o.connect(g); dest.forEach((d) => g.connect(d)); o.start(t); o.stop(t + dur + 0.05);
      return o;
    }
    // Spring "boing": pitch wobbles around a target and settles.
    function boing(f, t, dur = 0.5, peak = 0.16, wob = 0.35, rate = 18, type = "sine") {
      const o = osc(type, f, t, dur, peak, [master], 0.004);
      const n = Math.ceil(dur * 120);
      const curve = new Float32Array(n);
      for (let i = 0; i < n; i++) { const tt = i / 120; curve[i] = f * (1 + wob * Math.exp(-tt * 7) * Math.sin(tt * rate * 2 * Math.PI)); }
      o.frequency.cancelScheduledValues(t);
      o.frequency.setValueCurveAtTime(curve, t, dur);
      return o;
    }
    function drone(level) { if (ready()) droneBus.gain.setTargetAtTime(level * (edition() === "loud" ? 0.17 : 0.2), ctx.currentTime, 0.6); }
    function tune(nx, ny) {
      if (!ready()) return;
      const t = ctx.currentTime, base = DRONE[edition()].cutoff;
      filter.frequency.setTargetAtTime(base * 0.4 + Math.pow(nx, 2) * 2600, t, 0.12);
      filter.Q.setTargetAtTime(2 + (1 - ny) * 14, t, 0.2);
    }
    // A note: the main musical gesture (hero clicks, opening a case study, keys).
    function pluck(step, vel = 1) {
      if (!ready()) return;
      const t = ctx.currentTime, ed = edition(), f = noteHz(step, 220);
      if (ed === "day") {
        [1, 2, 3].forEach((m, i) => osc("sine", f * m, t, 1.6 - i * 0.45, 0.1 * vel / Math.pow(i + 1, 1.6)));
      } else if (ed === "loud") {
        // Rubber-band pluck: a springy sine plus a short thwack an octave down.
        boing(f, t, 0.55, 0.2 * vel, 0.3, 14);
        const k = osc("triangle", f, t, 0.14, 0.14 * vel, [master], 0.002);
        k.frequency.exponentialRampToValueAtTime(f / 2, t + 0.1);
      } else {
        const lp = ctx.createBiquadFilter(), g = ctx.createGain();
        lp.type = "lowpass"; lp.frequency.setValueAtTime(5200, t); lp.frequency.exponentialRampToValueAtTime(600, t + 1.4);
        env(g, t, 0.22 * vel, 2.2, 0.008);
        [f, f * 2.001].forEach((ff, i) => { const o = ctx.createOscillator(); o.type = i ? "sine" : "triangle"; o.frequency.value = ff; o.connect(lp); o.start(t); o.stop(t + 2.3); });
        lp.connect(g); g.connect(master); g.connect(verb);
      }
    }
    // A tick: hover feedback. Walks up and down the scale like a finger on strings.
    let walk = 4, dir = 1, lastTick = 0;
    let quietUntil = 0;
    function tick(step = null, vel = 0.35) {
      if (!ready()) return;
      const now = performance.now();
      if (now < quietUntil) return;
      if (now - lastTick < 45) return;
      lastTick = now;
      if (step === null) { walk += dir; if (walk > 11 || walk < 2) dir *= -1; step = walk; }
      const t = ctx.currentTime, ed = edition(), f = noteHz(step, 440);
      if (ed === "day") { osc("sine", f, t, 0.6, 0.09 * vel); osc("sine", f * 2, t, 0.25, 0.03 * vel); }
      else if (ed === "loud") {
        // Bloop: a quick upward bubble.
        const o = osc("sine", f * 0.5, t, 0.16, 0.16 * vel, [master], 0.003);
        o.frequency.exponentialRampToValueAtTime(f * 1.5, t + 0.07);
      } else {
        // Night bell: soft FM tine, in the same key as the drone.
        const car = ctx.createOscillator(), mod = ctx.createOscillator(), mg = ctx.createGain(), g = ctx.createGain();
        car.frequency.value = f; mod.frequency.value = f * 3.5;
        mg.gain.setValueAtTime(f * 1.2, t); mg.gain.exponentialRampToValueAtTime(1, t + 0.6);
        mod.connect(mg).connect(car.frequency); env(g, t, 0.09 * vel, 0.9, 0.004);
        car.connect(g); g.connect(master); g.connect(verb);
        car.start(t); mod.start(t); car.stop(t + 1); mod.stop(t + 1);
      }
    }
    // Signature sounds for the two hero words.
    function word(which) {
      if (!ready()) return;
      const t = ctx.currentTime, ed = edition();
      if (ed === "day") {
        const chord = which === "sound" ? [523.25, 659.25, 783.99, 1046.5] : [880, 1318.51];
        chord.forEach((f, i) => osc("sine", f, t + i * 0.035, 1.8, 0.05));
      } else if (ed === "loud") {
        if (which === "sound") {
          // Cartoon spring: a big boing that settles, over a soft thump.
          boing(196, t, 0.8, 0.26, 0.45, 11);
          osc("sine", 98, t, 0.25, 0.18, [master], 0.003);
        } else {
          // TV jingle: a bright three-note "ta-da".
          [523.25, 659.25, 1046.5].forEach((f, i) => { boing(f, t + i * 0.085, 0.35, 0.11, 0.04, 9, "triangle"); });
        }
      } else {
        // Night: a soft tuned tom under an FM bell, so the drum and the bell share a key.
        const tom = osc("sine", which === "sound" ? 165 : 110, t, 0.5, 0.32, [master, verb], 0.003);
        tom.frequency.exponentialRampToValueAtTime(which === "sound" ? 82.41 : 55, t + 0.35);
        (which === "sound" ? [440, 659.25] : [329.63, 523.25, 783.99]).forEach((f, i) => {
          const car = ctx.createOscillator(), mod = ctx.createOscillator(), mg = ctx.createGain(), g = ctx.createGain(), tt = t + 0.04 + i * 0.07;
          car.frequency.value = f; mod.frequency.value = f * 3.5;
          mg.gain.setValueAtTime(f * 1.5, tt); mg.gain.exponentialRampToValueAtTime(1, tt + 1.2);
          mod.connect(mg).connect(car.frequency); env(g, tt, 0.07, 2.2, 0.004);
          car.connect(g); g.connect(master); g.connect(verb);
          car.start(tt); mod.start(tt); car.stop(tt + 2.3); mod.stop(tt + 2.3);
        });
      }
    }
    // Page turn: a soft swish and one quiet note, used when a case study opens or changes.
    let lastPage = 0;
    function page(step = 0) {
      if (!ready()) return;
      const now = performance.now();
      if (now - lastPage < 250) return;
      lastPage = now; quietUntil = now + 350;
      const t = ctx.currentTime, ed = edition();
      const n = ctx.createBufferSource(), bp = ctx.createBiquadFilter(), g = ctx.createGain();
      n.buffer = ctx.createBuffer(1, ctx.sampleRate * 0.4, ctx.sampleRate);
      const d = n.buffer.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      bp.type = "bandpass"; bp.Q.value = 1.2;
      bp.frequency.setValueAtTime(500, t); bp.frequency.exponentialRampToValueAtTime(2200, t + 0.28);
      env(g, t, 0.035, 0.34, 0.06);
      n.connect(bp).connect(g); g.connect(master); n.start(t); n.stop(t + 0.4);
      const f = noteHz(step % 5 + 5, 220) / 2;
      if (ed === "loud") boing(f * 2, t + 0.05, 0.4, 0.09, 0.2, 10);
      else if (ed === "night") { const o = osc("triangle", f, t + 0.05, 1.2, 0.06); osc("sine", f * 2, t + 0.05, 0.9, 0.025); }
      else { osc("sine", f * 2, t + 0.05, 1.1, 0.06); osc("sine", f * 4, t + 0.05, 0.5, 0.015); }
    }
    // Edition change: a short transition gesture in the new voice.
    function shift(ed) {
      voice(ed);
      if (!ready()) return;
      const t = ctx.currentTime;
      if (ed === "day") { const o = osc("sine", 880, t, 0.6, 0.1); o.frequency.linearRampToValueAtTime(1760, t + 0.4); }
      else if (ed === "night") { const o = osc("triangle", 220, t, 0.9, 0.16); o.frequency.exponentialRampToValueAtTime(110, t + 0.5); }
      else { const o = osc("sine", 300, t, 0.5, 0.18, [master]); o.frequency.exponentialRampToValueAtTime(1400, t + 0.35); boing(110, t + 0.3, 0.6, 0.2, 0.4, 10); }
    }
    function scrubTo(speed, pos) {
      if (!ready()) return;
      const t = ctx.currentTime;
      scrub.gain.setTargetAtTime(Math.min(0.09, speed * 0.0016), t, 0.05);
      scrubFilter.frequency.setTargetAtTime(300 + pos * 2400, t, 0.1);
    }
    function wave() { if (!ready()) return null; analyser.getFloatTimeDomainData(timeData); return timeData; }
    // The bee's buzz: a soft, wobbling saw that comes and goes.
    function buzz(dur = 1) {
      if (!ready()) return;
      const t = ctx.currentTime, n = Math.ceil(dur * 100), curve = new Float32Array(n);
      for (let i = 0; i < n; i++) { const tt = i / 100; curve[i] = 175 + 22 * Math.sin(tt * 2 * Math.PI * 5.5) + 12 * Math.sin(tt * 2 * Math.PI * 1.3); }
      const o = osc("sawtooth", 175, t, dur, 0.022, [master], 0.08);
      o.frequency.cancelScheduledValues(t); o.frequency.setValueCurveAtTime(curve, t, dur);
    }
    // Fade the whole engine out (or back in) fast but smoothly: never a hard cut.
    function hush(out, tau = 0.025) {
      if (!ctx) return;
      const t = ctx.currentTime;
      master.gain.cancelScheduledValues(t);
      master.gain.setValueAtTime(master.gain.value, t);
      master.gain.setTargetAtTime(out || !on ? 0 : 0.75, t, tau);
    }
    return { setOn, drone, tune, pluck, tick, page, word, shift, scrubTo, wave, buzz, hush, get on() { return on; } };
  })();

  const soundBtn = $("#sound");
  const hint = $("#hint");
  function setSound(v) {
    if (v) window.__amTilt?.(); // iPhone asks once for motion access, on this tap
    Audio.setOn(v);
    soundBtn.setAttribute("aria-pressed", v);
    $(".lbl", soundBtn).textContent = v ? "Sound on" : "Sound off";
    hint.textContent = v
      ? (finePointer ? "Move to tune · Click to play · Keys A to K play notes" : "Tilt or drag to tune · Tap to play")
      : "Move to tune the signal · Tap “sound” to switch it on";
    if (v) { Audio.drone(heroVisible ? 1 : 0); setTimeout(() => Audio.word("sound"), 60); }
  }
  soundBtn.addEventListener("click", () => setSound(!Audio.on));

  function setEdition(ed, { sound = true } = {}) {
    if (!EDITIONS.includes(ed)) return;
    root.dataset.edition = ed;
    try { localStorage.setItem("am-edition", ed); } catch (_) {}
    $$("#editions button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.ed === ed));
    $('meta[name="theme-color"]').setAttribute("content", THEME_COLOR[ed]);
    readFieldColors();
    if (sound) Audio.shift(ed);
  }
  $("#editions").addEventListener("click", (e) => { const b = e.target.closest("[data-ed]"); if (b) setEdition(b.dataset.ed); });

  /* ------------------------------------------------------------------------
     THE TWO WORDS — "sound" switches the sound on and sings,
     "systems" cycles the edition. Both stretch their letters when touched.
     ------------------------------------------------------------------------ */
  // Jelly: a damped spring on scaleX/scaleY (volume-preserving squash & stretch).
  function stretch(el) {
    if (reduceMotion || el._busy) return;
    el._busy = true;
    const start = performance.now();
    (function step(now) {
      const t = (now - start) / 1000;
      if (t >= 0.85) { el.style.removeProperty("--sx"); el.style.removeProperty("--sy"); setTimeout(() => { el._busy = false; }, 250); return; }
      const a = 0.22 * Math.exp(-t * 6) * Math.sin(t * 2 * Math.PI * 4.2);
      el.style.setProperty("--sx", (1 + a).toFixed(4));
      el.style.setProperty("--sy", (1 - a * 0.8).toFixed(4));
      requestAnimationFrame(step);
    })(start);
  }
  $$(".word").forEach((w) => {
    w.addEventListener("pointerenter", () => { if (w._busy) return; stretch(w); Audio.word(w.dataset.word); });
    w.addEventListener("click", (e) => {
      e.stopPropagation();
      w._busy = false; stretch(w);
      if (w.dataset.word === "sound") {
        if (!Audio.on) setSound(true); else Audio.word("sound");
      } else {
        setEdition(EDITIONS[(EDITIONS.indexOf(edition()) + 1) % EDITIONS.length]);
      }
    });
  });

  /* ------------------------------------------------------------------------
     HERO SIGNAL FIELD
     ------------------------------------------------------------------------ */
  const canvas = $("#field");
  const ctx2d = canvas.getContext("2d");
  const hero = $(".hero");
  let W = 0, H = 0, DPR = 1, LINES = 44;
  const mouse = { x: 0.62, y: 0.6, tx: 0.62, ty: 0.6, active: false };
  const pulses = [];
  let heroVisible = true, t0 = performance.now();
  const field = { ink: [20, 20, 20], hot: "#2433ff" };

  function readFieldColors() {
    const cs = getComputedStyle(hero);
    const probe = document.createElement("i");
    probe.style.color = cs.getPropertyValue("--ink").trim();
    hero.appendChild(probe);
    field.ink = getComputedStyle(probe).color.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number);
    probe.remove();
    field.hot = cs.getPropertyValue("--hot").trim() || "#ff4a1c";
  }
  function resize() {
    DPR = Math.min(devicePixelRatio || 1, 2);
    W = hero.clientWidth; H = hero.clientHeight;
    canvas.width = W * DPR; canvas.height = H * DPR;
    LINES = W < 700 ? 26 : 44;
  }
  // Resize on width changes only: mobile toolbars changing height must not jolt the field.
  let lastW = 0;
  addEventListener("resize", () => { if (hero.clientWidth !== lastW || Math.abs(hero.clientHeight - H) > 160) { lastW = hero.clientWidth; resize(); } });
  resize(); lastW = W; readFieldColors();

  hero.addEventListener("pointermove", (e) => {
    const r = hero.getBoundingClientRect();
    mouse.tx = (e.clientX - r.left) / r.width; mouse.ty = (e.clientY - r.top) / r.height; mouse.active = true;
    Audio.tune(mouse.tx, mouse.ty);
  });
  hero.addEventListener("pointerleave", () => { mouse.active = false; });
  if (!finePointer) {
    let touching = false, tilted = 0, lastTune = 0;
    const clamp01 = (v) => Math.max(0, Math.min(1, v));
    const steer = (x, y) => {
      mouse.tx = clamp01(x); mouse.ty = clamp01(y); mouse.active = true;
      const now = performance.now();
      if (now - lastTune > 60) { lastTune = now; Audio.tune(mouse.tx, mouse.ty); }
    };
    // Dragging a finger over the field tunes it, even while the page scrolls.
    hero.addEventListener("touchmove", (e) => {
      const t = e.touches[0], r = hero.getBoundingClientRect();
      touching = true; steer((t.clientX - r.left) / r.width, (t.clientY - r.top) / r.height);
    }, { passive: true });
    hero.addEventListener("touchend", () => { touching = false; });
    // Tilting the phone tunes it too.
    addEventListener("deviceorientation", (e) => {
      if (touching || e.gamma == null || !heroVisible) return;
      tilted = performance.now();
      steer((e.gamma + 30) / 60, (e.beta - 15) / 60);
    });
    window.__amTilt = () => {
      const D = window.DeviceOrientationEvent;
      if (D && typeof D.requestPermission === "function") D.requestPermission().catch(() => {});
    };
    // Left alone, the signal drifts slowly so it never sits still.
    setInterval(() => {
      if (touching || performance.now() - tilted < 1500 || !heroVisible) return;
      const s = performance.now() / 1000;
      steer(0.5 + 0.38 * Math.sin(s * 0.21), 0.5 + 0.32 * Math.sin(s * 0.13 + 1.7));
    }, 120);
  }
  function ripple(x, y, step) {
    pulses.push({ x, y, t: performance.now() });
    if (pulses.length > 6) pulses.shift();
    Audio.pluck(step);
  }
  hero.addEventListener("pointerdown", (e) => {
    if (e.target.closest("a,button")) return;
    const r = hero.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    ripple(x, y, Math.round(x * 9) + Math.round((1 - y) * 3));
  });

  // Computer keyboard as an instrument (only while sound is on).
  const KEYS = "asdfghjk";
  addEventListener("keydown", (e) => {
    if (!Audio.on || e.repeat || e.metaKey || e.ctrlKey || e.altKey || cs.classList.contains("is-open")) return;
    if (e.target.closest("input, textarea, [contenteditable]")) return;
    const i = KEYS.indexOf(e.key.toLowerCase());
    if (i < 0) return;
    if (heroVisible) ripple(0.15 + i * 0.1, 0.55 + Math.sin(i) * 0.15, i + 3);
    else Audio.pluck(i + 3);
  });

  function drawField(now) {
    const t = (now - t0) / 1000;
    mouse.x += (mouse.tx - mouse.x) * 0.08; mouse.y += (mouse.ty - mouse.y) * 0.08;
    ctx2d.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx2d.clearRect(0, 0, W, H);
    const [r, g, b] = field.ink;
    const loud = edition() === "loud";
    const top = H * 0.2, bottom = H * 0.96, gap = (bottom - top) / (LINES - 1);
    const step = W < 700 ? 6 : 5;
    const audio = Audio.wave();
    const mx = mouse.x * W, my = mouse.y * H, hover = mouse.active ? 1 : 0.45;
    let hot = -1, hotD = 1e9;
    for (let i = 0; i < LINES; i++) { const d = Math.abs(top + i * gap - my); if (d < hotD) { hotD = d; hot = i; } }

    for (let i = 0; i < LINES; i++) {
      const by = top + i * gap, li = i / (LINES - 1);
      const dyM = (by - my) / (H * 0.22);
      const inf = Math.exp(-dyM * dyM) * hover;
      const isHot = i === hot && mouse.active;
      ctx2d.beginPath();
      for (let x = 0; x <= W + step; x += step) {
        const nx = x / W, env = Math.pow(Math.sin(Math.PI * nx), 1.6);
        let y = Math.sin(nx * 7 + t * 0.6 + i * 0.35) * 2.2 + Math.sin(nx * 23 - t * 1.1 + i * 0.9) * 1.1;
        const dx = (x - mx) / (W * 0.16);
        y += Math.sin(x * 0.045 - t * 5 + i * 0.25) * 26 * Math.exp(-dx * dx) * inf;
        for (const p of pulses) {
          const age = (now - p.t) / 1000, d = Math.hypot(x - p.x * W, by - p.y * H);
          y += Math.sin(d * 0.08 - age * 18) * 22 * Math.exp(-Math.pow((d - age * 620) / 50, 2)) * Math.exp(-age * 1.6);
        }
        if (audio) y += audio[Math.floor(((nx + li * 0.13) % 1) * (audio.length - 1))] * 70 * env * (0.35 + inf);
        y *= env * (0.55 + li * 0.6);
        if (x === 0) ctx2d.moveTo(x, by + y); else ctx2d.lineTo(x, by + y);
      }
      const a = Math.min((loud ? 0.22 : 0.1) + li * 0.22 + inf * 0.35, 0.75);
      ctx2d.strokeStyle = isHot ? field.hot : `rgba(${r},${g},${b},${a.toFixed(3)})`;
      ctx2d.lineWidth = isHot ? (loud ? 3 : 1.6) : (loud ? 1.4 : 1);
      ctx2d.stroke();
    }
    while (pulses.length && now - pulses[0].t > 3500) pulses.shift();
  }

  let raf = 0;
  function loop(now) { drawField(now); raf = requestAnimationFrame(loop); }
  new IntersectionObserver(([e]) => {
    heroVisible = e.isIntersecting;
    Audio.drone(heroVisible ? 1 : 0);
    cancelAnimationFrame(raf);
    if (heroVisible) raf = requestAnimationFrame(loop);
  }, { threshold: 0.02 }).observe(hero);
  if (reduceMotion) { t0 = performance.now(); drawField(performance.now()); }

  /* ------------------------------------------------------------------------
     INDEX: floating preview + "playable" rows
     ------------------------------------------------------------------------ */
  const preview = $("#preview");
  preview.innerHTML = PROJECTS.map((p) => `<div class="slot" data-id="${p.id}">${mediaHTML(p)}</div>`).join("");
  const pv = { x: 0, y: 0, tx: 0, ty: 0, vx: 0, on: false, raf: 0 };
  function pvLoop() {
    pv.x += (pv.tx - pv.x) * 0.14; pv.y += (pv.ty - pv.y) * 0.14;
    const vx = pv.tx - pv.x;
    pv.vx += (vx - pv.vx) * 0.2;
    const rot = Math.max(-8, Math.min(8, pv.vx * 0.06));
    preview.style.transform = `translate3d(${pv.x}px, ${pv.y}px, 0) translate(0, -50%) rotate(${rot}deg) scale(${pv.on ? 1 : 0.85})`;
    pv.raf = requestAnimationFrame(pvLoop);
  }
  if (finePointer) {
    let lastRow = null;
    indexEl.addEventListener("pointermove", (e) => {
      pv.tx = e.clientX + 36; pv.ty = e.clientY;
      if (!pv.raf) { pv.x = pv.tx; pv.y = pv.ty; pvLoop(); }
      const a = e.target.closest("a[data-open]");
      if (a && a !== lastRow) {
        lastRow = a;
        $$(".slot", preview).forEach((s) => {
          const show = s.dataset.id === a.dataset.open;
          s.classList.toggle("is-on", show);
          const v = $("video", s);
          if (v) show ? v.play().catch(() => {}) : v.pause();
        });
        pv.on = true; preview.classList.add("is-on");
        Audio.tick(PROJECTS.length - 1 - +a.dataset.i);
      }
    });
    indexEl.addEventListener("pointerleave", () => {
      lastRow = null; pv.on = false; preview.classList.remove("is-on");
      cancelAnimationFrame(pv.raf); pv.raf = 0;
      $$("video", preview).forEach((v) => v.pause());
    });
  }

  /* ------------------------------------------------------------------------
     PROJECT OVERLAY (deep-linkable: #case-<id>)
     ------------------------------------------------------------------------ */
  const cs = $("#cs"), csPanel = $("#cs-panel"), csBody = $("#cs-body");
  let lastFocus = null;
  function openCase(id, push = true) {
    const p = byId[id];
    if (!p) return;
    const i = PROJECTS.indexOf(p), next = PROJECTS[(i + 1) % PROJECTS.length];
    $("#cs-count").textContent = "";
    const live = $("#cs-live");
    live.href = p.url; live.textContent = `${p.urlLabel} ↗`;
    csBody.innerHTML = `
      <span class="mono mute">${p.type}</span>
      <h2 class="cs-title" id="cs-title">${p.fullTitle || p.title}</h2>
      <p class="cs-lede">${p.lede}</p>
      <div class="cs-meta">
        <div><span class="mono faint">Role</span><div class="v">${p.role}</div></div>
        <div><span class="mono faint">Discipline</span><div class="v">${p.tags.map((t) => t[0].toUpperCase() + t.slice(1)).join(", ")}</div></div>
        <div><span class="mono faint">Built with</span><div class="v">${p.stack}</div></div>
        <div><span class="mono faint">Live</span><div class="v"><a href="${p.url}" target="_blank" rel="noopener">${p.urlLabel} ↗</a></div></div>
      </div>
      <div class="cs-media ${p.media.contain ? "contain" : ""}" style="${p.media.bg ? `background:${p.media.bg}` : ""}">${mediaHTML(p.caseMedia ? { ...p, media: p.caseMedia } : p, { autoplay: true })}</div>
      <div class="cs-cols">
        <div class="txt">${p.body.map((b) => `<p>${b}</p>`).join("")}</div>
        <div class="hl"><span class="mono faint">Highlights</span><ul>${p.highlights.map((h) => `<li>${h}</li>`).join("")}</ul></div>
      </div>
      ${p.feature ? featureHTML(p.feature) : ""}
      ${p.films ? filmsHTML(p) : ""}
      <button class="cs-next" data-next="${next.id}">
        <div><span class="mono faint">Next project</span><div class="t">${next.title}</div></div>
        <span class="mono">→</span>
      </button>`;
    wireFilms();
    if (!cs.classList.contains("is-open")) lastFocus = document.activeElement;
    cs.classList.add("is-open");
    document.body.classList.add("is-locked");
    csPanel.scrollTop = 0;
    csPanel.focus({ preventScroll: true });
    if (push) history.pushState({ cs: id }, "", `#case-${id}`);
    document.title = `${p.fullTitle || p.title} · Andrea Merella`;
    Audio.page(i);
  }
  // One part of a project that deserves its own chapter: a picture, the story, a way in.
  function featureHTML(f) {
    return `<section class="cs-feature" aria-labelledby="feature-title">
        <h3 id="feature-title">${f.title}</h3>
        <a class="cs-media" href="${f.url}" target="_blank" rel="noopener"><img src="${asset(f.src)}" alt="${f.alt}" loading="lazy" decoding="async"></a>
        <div class="txt">${f.body.map((b) => `<p>${b}</p>`).join("")}<p><a href="${f.url}" target="_blank" rel="noopener">${f.urlLabel} ↗</a></p></div>
      </section>`;
  }
  // Tall films with sound: nothing but the poster loads until one is tapped, and only one plays at a time.
  function filmsHTML(p) {
    return `<section class="cs-films" aria-labelledby="films-title">
        <h3 id="films-title">${p.filmsTitle}</h3>
        <div class="films-row" tabindex="0" role="group" aria-labelledby="films-title">${p.films.map((f) => `<figure class="film">
          <div class="film-box"><video src="${asset(f.src)}" poster="${asset(f.poster)}" playsinline preload="none" aria-label="${p.title} film: ${f.name}"></video><button class="film-play" aria-label="Play ${f.name}, ${f.time}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></button></div>
          <figcaption><span>${f.name}</span><span class="mono faint">${f.time}</span></figcaption></figure>`).join("")}</div>
        <p class="films-note">${p.filmsNote}</p>
      </section>`;
  }
  function wireFilms() {
    const vids = $$(".film video", csBody);
    vids.forEach((v) => {
      const box = v.parentElement;
      $(".film-play", box).addEventListener("click", () => { v.controls = true; v.play().catch(() => {}); v.focus({ preventScroll: true }); box.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" }); });
      v.addEventListener("play", () => {
        vids.forEach((o) => { if (o !== v) o.pause(); });
        box.classList.add("is-on");
        Audio.hush(true);                 // the site's own sound steps aside
        if (playing) src.pause();
      });
      v.addEventListener("pause", () => { if (vids.every((o) => o.paused)) Audio.hush(false, 0.3); });
      v.addEventListener("ended", () => { v.controls = false; box.classList.remove("is-on"); v.load(); });
    });
  }
  function closeCase(push = true) {
    if (!cs.classList.contains("is-open")) return;
    cs.classList.remove("is-open");
    document.body.classList.remove("is-locked");
    $$("video", csBody).forEach((v) => v.pause());
    document.title = "Andrea Merella · Engineering sound & systems";
    if (push) history.pushState({}, "", "#work");
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  document.addEventListener("click", (e) => {
    const o = e.target.closest("[data-open]");
    if (o) { e.preventDefault(); openCase(o.dataset.open); return; }
    const n = e.target.closest("[data-next]");
    if (n) { openCase(n.dataset.next); return; }
    if (e.target.closest("[data-close]")) closeCase();
  });
  addEventListener("keydown", (e) => {
    if (!cs.classList.contains("is-open")) return;
    if (e.key === "Escape") closeCase();
    if (e.key === "Tab") { // keep focus inside the dialog
      const f = $$("a[href], button", csPanel);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  function fromHash() {
    const m = location.hash.match(/^#case-([\w-]+)/);
    if (m) openCase(m[1], false); else closeCase(false);
  }
  addEventListener("popstate", fromHash);
  fromHash();

  /* ------------------------------------------------------------------------
     SMALL THINGS: clock, timecode, nav state, reveals, meters, email, embed
     ------------------------------------------------------------------------ */
  const clock = $("#clock");
  const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Amsterdam", hour: "2-digit", minute: "2-digit" });
  const tickClock = () => { clock.textContent = `${fmt.format(new Date())} local time`; };
  tickClock(); setInterval(tickClock, 15000);

  // Scroll position as SMPTE timecode at 25 fps: the page is a timeline.
  const tc = $("#tc"), nav = $("#nav");
  const sections = $$("main section[id]");
  const navLinks = $$(".nav-links a");
  let lastY = scrollY, lastT = performance.now(), scrubIdle = 0;
  function onScroll() {
    const y = scrollY;
    const now = performance.now(), speed = Math.abs(y - lastY) / Math.max(16, now - lastT) * 16;
    lastY = y; lastT = now;
    const maxY = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    Audio.scrubTo(speed, y / maxY);
    clearTimeout(scrubIdle); scrubIdle = setTimeout(() => Audio.scrubTo(0, y / maxY), 90);
    nav.classList.toggle("is-scrolled", y > 40);
    if (tc) {
      tc.classList.toggle("is-hidden", y < innerHeight * 0.75 || y > maxY - innerHeight * 1.1);
      const frames = Math.floor(y / 4);
      const f = frames % 25, s = Math.floor(frames / 25) % 60, m = Math.floor(frames / 1500) % 60;
      tc.innerHTML = `<b>●</b> TC 00:${pad2(m)}:${pad2(s)}:${pad2(f)}`;
    }
    let cur = "";
    for (const sec of sections) if (sec.getBoundingClientRect().top < innerHeight * 0.4) cur = sec.id;
    navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${cur}`));
  }
  let scrollQueued = false;
  addEventListener("scroll", () => { if (scrollQueued) return; scrollQueued = true; requestAnimationFrame(() => { scrollQueued = false; onScroll(); }); }, { passive: true });
  onScroll();

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px" });
  $$(".reveal").forEach((el) => io.observe(el));

  // Service channel meters: idle shimmer, or real levels when sound is on.
  const meters = $$(".svc .meter");
  let meterT = 0;
  setInterval(() => {
    meterT += 1;
    const w = Audio.wave();
    meters.forEach((m, mi) => {
      $$("i", m).forEach((bar, bi) => {
        let v;
        if (w) { let s = 0; for (let k = 0; k < 32; k++) s += Math.abs(w[(bi * 64 + k + mi * 13) % w.length]); v = Math.min(1, s / 32 * 6); }
        else v = 0.18 + 0.12 * Math.sin(meterT * 0.4 + bi * 0.7 + mi);
        bar.style.height = `${Math.round(v * 100)}%`;
      });
    });
  }, 90);

  const toastEl = $("#toast");
  let toastT;
  function toast(msg) { toastEl.textContent = msg; toastEl.classList.add("is-on"); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove("is-on"), 1800); }

  /* ------------------------------------------------------------------------
     RECORD PLAYER. Two sources behind one deck:
       · your own files (SITE.tracks in settings.js): played by the page itself,
         so they start on phones too, and the visuals can hear them;
       · otherwise SoundCloud, streamed by a hidden widget.
     Press play: the bee flies to the record and dips onto the groove, and the
     sound comes in as it lands.
     ------------------------------------------------------------------------ */
  const SC_USER = "https://soundcloud.com/andrea_merella";
  const sleeve = $("#sleeve"), deck = $("#deck"), tracksEl = $("#tracks"), bee = $("#bee"), artist = $(".artist");
  const npTitle = $("#np-title"), npTime = $("#np-time"), npFill = $("#np-fill"), npBar = $("#np-bar"), npSrc = $("#np-src");
  let sounds = [], cur = -1, playing = false, switching = false, stuckT;
  const fmtMs = (ms) => { const s = Math.max(0, Math.round(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  function drawTracks() {
    if (!sounds.length) return;
    tracksEl.innerHTML = sounds.map((s, k) => `<li class="${k === cur ? "is-on" : ""}"><button data-k="${k}">
      <span class="n mono">${k === cur && playing ? "▶" : pad2(k + 1)}</span><span class="t">${esc(s.title || "…")}</span><span class="d mono">${s.duration ? fmtMs(s.duration) : ""}</span></button></li>`).join("");
  }
  tracksEl.addEventListener("click", (e) => { const b = e.target.closest("[data-k]"); if (b) playIndex(+b.dataset.k); });

  // What every source reports back
  const on = {
    play(k) {
      playing = true; clearTimeout(stuckT);
      if (k != null) { cur = k; B.track = k; }
      if (sounds[cur]) npTitle.textContent = sounds[cur].title;
      setPlaying(true); drawTracks();
      if (!B.needle) beeGo("needle"); // started without the deck (next song after one ends): the bee follows
    },
    pause() { playing = false; drawTracks(); if (!switching) { setPlaying(false); beeGo("wander"); } },
    progress(rel, ms) {
      B.prog = rel || 0;
      npFill.style.width = `${((rel || 0) * 100).toFixed(2)}%`;
      npBar.setAttribute("aria-valuenow", String(Math.round((rel || 0) * 100)));
      npTime.textContent = fmtMs(ms);
    },
    list(l) { sounds = l; drawTracks(); if (cur < 0 && sounds[0]) npTitle.textContent = sounds[0].title || "Press play"; },
    fail() {
      tracksEl.innerHTML = `<li class="tracks-ph mono mute">The player couldn’t load here. Listen on <a href="${SC_USER}" target="_blank" rel="noopener">SoundCloud</a>, Spotify or Bandcamp below.</li>`;
    }
  };

  // ---- Source 1: your own files. The tap on play starts the audio at once,
  // silent (that is what phones require), and it fades in when the bee lands.
  function localSource(list) {
    const el = new window.Audio();
    el.preload = "none"; el.playsInline = true; el.setAttribute("playsinline", "");
    let actx = null, gain = null, an = null, buf = null, k = -1;
    const items = list.map((t) => ({ title: t.title, src: t.file, duration: 0 }));
    // read each file's length without downloading it
    items.forEach((it) => { const m = new window.Audio(); m.preload = "metadata"; m.src = it.src; m.addEventListener("loadedmetadata", () => { it.duration = m.duration * 1000; drawTracks(); }, { once: true }); });
    // ramps on the music's own gain: every stop, switch and seek is faded
    function ramp(to, tau) {
      if (!gain) return;
      const t = actx.currentTime;
      gain.gain.cancelScheduledValues(t); gain.gain.setValueAtTime(gain.gain.value, t); gain.gain.setTargetAtTime(to, t, tau);
    }
    function fadeThen(fn) {
      if (!gain || el.paused) { fn(); return; }
      ramp(0, 0.03); setTimeout(fn, 140);
    }
    function graph() {
      if (actx) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      actx = new AC();
      const s = actx.createMediaElementSource(el);
      gain = actx.createGain(); gain.gain.value = 0;
      an = actx.createAnalyser(); an.fftSize = 256; an.smoothingTimeConstant = 0.82; buf = new Uint8Array(an.frequencyBinCount);
      s.connect(gain); gain.connect(an); an.connect(actx.destination);
    }
    el.addEventListener("play", () => { if (!switching) on.play(k); });
    el.addEventListener("pause", () => { if (!el.ended) on.pause(); });
    el.addEventListener("timeupdate", () => on.progress(el.duration ? el.currentTime / el.duration : 0, el.currentTime * 1000));
    el.addEventListener("ended", () => { if (k < items.length - 1) src.start(k + 1, true); else { on.pause(); } });
    const src = {
      ready: true,
      load() { on.list(items); },
      // called inside the tap: start now, silent; `land` brings the sound in
      start(i, auto) {
        graph(); actx && actx.resume();
        // a track already playing is faded down before the new one goes in
        if (gain && !el.paused) { ramp(0, 0.03); }
        if (i !== k) { k = i; el.src = items[i].src; }
        if (gain) { const t = actx.currentTime; gain.gain.cancelScheduledValues(t); gain.gain.setTargetAtTime(0, t, 0.02); } else el.muted = true;
        const p = el.play(); if (p && p.catch) p.catch(() => {});
        if (auto) src.land();
      },
      land() {
        try { el.currentTime = 0; } catch (_) {}
        if (gain) { const t = actx.currentTime; gain.gain.cancelScheduledValues(t); gain.gain.setValueAtTime(0, t); gain.gain.linearRampToValueAtTime(1, t + 0.25); } else el.muted = false;
        on.play(k);
      },
      pause() { fadeThen(() => el.pause()); },
      seek(f) { if (el.duration) fadeThen(() => { el.currentTime = f * el.duration; ramp(1, 0.04); }); },
      hush(out) { if (!el.paused) ramp(out ? 0 : 1, out ? 0.025 : 0.08); },
      // how loud the low end is right now, 0..1 (for the cover and the bee)
      level() { if (!an || el.paused) return 0; an.getByteFrequencyData(buf); let s = 0; for (let i = 1; i < 10; i++) s += buf[i]; return s / (9 * 255); }
    };
    return src;
  }

  // ---- Source 2: SoundCloud, through a hidden widget
  function scSource() {
    let widget = null, ready = false, started = false, waiting = false, playingNow = false;
    const src = {
      ready: false,
      load() {
        if (started) return; started = true;
        const f = document.createElement("iframe");
        f.className = "sc-frame"; f.title = "SoundCloud player"; f.allow = "autoplay; encrypted-media";
        f.src = `https://w.soundcloud.com/player/?url=${encodeURIComponent(SC_USER)}&auto_play=false&visual=false&show_artwork=false&hide_related=true&show_comments=false&show_reposts=false&color=%23111111`;
        // kept inside the deck, folded away: if a phone refuses to let the page start it,
        // it unfolds so one tap on SoundCloud's own play button starts it
        $("#sc-slot").appendChild(f);
        const api = document.createElement("script");
        api.src = "https://w.soundcloud.com/player/api.js";
        api.onerror = () => on.fail();
        api.onload = () => {
          widget = window.SC.Widget(f);
          const E = window.SC.Widget.Events;
          widget.bind(E.READY, () => {
            ready = src.ready = true;
            let tries = 0;
            const pull = () => widget.getSounds((l) => {
              on.list((l || []).filter(Boolean));
              if ((sounds.some((x) => !x.title) || !sounds.length) && ++tries < 12) setTimeout(pull, 1000);
            });
            pull();
          });
          widget.bind(E.PLAY, () => {
            waiting = false; clearTimeout(stuckT); deck.classList.remove("needs-tap"); if (!switching) widget.setVolume(100);
            widget.getCurrentSoundIndex((k) => { widget.getCurrentSound((s) => { if (s && sounds[k]) sounds[k] = s; on.play(k); }); });
          });
          widget.bind(E.PAUSE, () => { if (!waiting) on.pause(); });
          widget.bind(E.PLAY_PROGRESS, (p) => { playingNow = true; if (!waiting) on.progress(p.relativePosition, p.currentPosition); });
          widget.bind(E.PAUSE, () => { playingNow = false; });
        };
        document.head.appendChild(api);
        setTimeout(() => { if (!ready) on.fail(); }, 9000);
      },
      // inside the tap: ask SoundCloud to start now, silent (most phones allow this from a tap)
      start(i) {
        this.k = i; waiting = true;
        if (!finePointer && widget) { widget.setVolume(0); widget.skip(i); widget.play(); }
      },
      land() {
        if (finePointer || !playingNow) { widget.skip(this.k); widget.play(); }
        else widget.seekTo(0);
        let v = 0; const st = setInterval(() => { v += 20; widget.setVolume(Math.min(100, v)); if (v >= 100) clearInterval(st); }, 40);
        clearTimeout(stuckT);
        // refused (iPhone): don't fly off. Unfold SoundCloud's own player for one tap.
        stuckT = setTimeout(() => {
          if (playing) return;
          deck.classList.add("needs-tap");
          setPlaying(false); beeGo("wander");
          toast("iPhone needs one tap on the SoundCloud play button");
        }, 1800);
      },
      pause() {
        if (!widget) return;
        let v = 100; const st = setInterval(() => { v -= 20; widget.setVolume(Math.max(0, v)); if (v <= 0) { clearInterval(st); widget.pause(); widget.setVolume(100); } }, 30);
      },
      seek(f) { widget && widget.getDuration((d) => widget.seekTo(f * d)); },
      hush(out) { widget && widget.setVolume(out ? 0 : 100); },
      level() { return 0; }
    };
    return src;
  }

  const MY = (window.SITE && Array.isArray(window.SITE.tracks) && window.SITE.tracks.filter((t) => t && t.file)) || [];
  const src = MY.length ? localSource(MY) : scSource();
  if (npSrc) npSrc.textContent = MY.length ? "Andrea Merella · DRIS" : "Andrea Merella · SoundCloud";
  window.__music = src;

  // Every start goes through the bee: it flies to the record, dips onto the groove,
  // and the sound comes in as it lands. Changing track: the needle lifts, hops
  // to the new song's groove, drops, and the next one starts.
  function cue(i) {
    if (!src.ready) { src.load(); toast("Loading the tracks…"); return; }
    if (!sounds.length) return;
    i = Math.max(0, Math.min(sounds.length - 1, i));
    const wasPlaying = playing;
    switching = true;
    if (wasPlaying && !MY.length) src.pause();
    src.start(i);              // inside the tap: phones allow sound only from here
    B.prog = 0; B.track = i;
    setPlaying(true);
    beeGo("needle", () => { switching = false; src.land(); }, wasPlaying);
  }
  function playIndex(k) { Audio.tick(5, 0.4); cue(k); }
  $("#np-play").addEventListener("click", () => {
    if (playing) { switching = false; src.pause(); return; }
    cue(cur < 0 ? 0 : cur);
  });
  $("#np-next").addEventListener("click", () => cue(cur + 1));
  $("#np-prev").addEventListener("click", () => cue(cur - 1));
  npBar.addEventListener("click", (e) => {
    if (cur < 0) return;
    const r = npBar.getBoundingClientRect();
    src.seek((e.clientX - r.left) / r.width);
  });
  if (deck) {
    const near = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { src.load(); near.disconnect(); } }, { rootMargin: "700px 0px" });
    near.observe(deck);
  }
  // Leaving: a hard cut at the page edge is a click. Fade everything out first.
  const sounding = () => Audio.on || playing;
  function hushAll(out) { Audio.hush(out); src.hush && src.hush(out); }
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target === "_blank" || a.hasAttribute("download")) return;
    const url = new URL(a.href, location.href);
    if (url.origin === location.origin && url.pathname === location.pathname) return; // same page (#links)
    if (!sounding() || url.protocol === "mailto:" || url.protocol === "tel:") return;
    e.preventDefault();
    hushAll(true);
    setTimeout(() => { location.href = url.href; }, 160);
  });
  // switching tab or app, locking the phone: phones cut audio when the page goes to the background
  // (on a computer your music keeps playing in the background; the site's own sounds fade)
  document.addEventListener("visibilitychange", () => {
    if (!sounding()) return;
    Audio.hush(document.hidden);
    if (!finePointer && src.hush) src.hush(document.hidden);
  });
  addEventListener("pagehide", () => hushAll(true));
  addEventListener("pageshow", (e) => { if (e.persisted) hushAll(false); });

  function setPlaying(on) {
    deck.classList.toggle("is-playing", on);
    sleeve.classList.toggle("is-playing", on);
    $("#np-play").setAttribute("aria-label", on ? "Pause" : "Play");
    if (on) Audio.drone(0);
  }

  // The bee: a small flight model. It always flies towards a target. While the
  // record waits the target drifts round the sleeve, so it never sits still. On
  // play the target is the groove under the stylus: outer edge at the start of a
  // song, moving inwards as it plays, like a real tonearm.
  const groove = $("#groove");
  const B = { x: 40, y: 40, vx: 0, vy: 0, mode: "wander", t0: 0, raf: 0, face: 1, landed: false, needle: false, prog: 0, onLand: null, hop: false, seed: Math.random() * 100 };
  // Like a real record, each song has its own band of grooves: the first at the
  // edge, the last near the label; the bee tracks across its song's band.
  const grooveR = () => { const n = Math.max(1, sounds.length || 1); return 0.93 - 0.46 * Math.min(1, ((B.track || 0) + Math.min(1, B.prog)) / n); };
  function needlePoint() {
    const a = artist.getBoundingClientRect(), d = $(".disc", sleeve).getBoundingClientRect();
    const r = d.width / 2, cx = d.left + r, cy = d.top + r, w = bee.offsetWidth, f = grooveR(), ang = -0.42;
    // the nose (48.2, 25 of the 56-unit drawing) sits in the groove; the bee pivots down onto it
    return { x: cx + Math.cos(ang) * r * f - a.left - w * 48.2 / 56, y: cy + Math.sin(ang) * r * f - a.top - w * 25 / 56 };
  }
  function wanderPoint(t) {
    const a = artist.getBoundingClientRect(), s = sleeve.getBoundingClientRect(), k = t / 1000 + B.seed;
    const w = s.width, ox = s.left - a.left, oy = s.top - a.top;
    // a lazy figure of eight over and around the sleeve, with the odd dart
    return {
      x: ox + w * (0.5 + 0.52 * Math.sin(k * 0.55) + 0.06 * Math.sin(k * 3.7)),
      y: oy + w * (0.36 + 0.3 * Math.sin(k * 1.1 + 1.3) + 0.05 * Math.sin(k * 5.1)) - 20
    };
  }
  function placeBee(tilt) {
    bee.style.transform = `translate3d(${B.x.toFixed(1)}px, ${B.y.toFixed(1)}px, 0) rotate(${tilt.toFixed(1)}deg)`;
    bee.style.setProperty("--face", B.face);
  }
  function setGroove() { if (groove) groove.setAttribute("r", (99 * grooveR()).toFixed(1)); }
  function land() {
    B.landed = true; B.needle = true; B.face = 1; B.vx = B.vy = 0;
    bee.classList.add("is-needle"); sleeve.classList.add("is-tracking"); setGroove();
    if (Audio.on) Audio.tick(1, 0.35);
    const f = B.onLand; B.onLand = null;
    setTimeout(() => f && f(), 380); // nose down on the groove, then the sound
  }
  let beeSeen = true;
  function tick(now) {
    B.raf = 0;
    if (!beeSeen && !B.onLand) return;
    const t = now - B.t0;
    if (B.mode === "needle") {
      const tg = needlePoint();
      if (B.landed) { const lv = window.__music ? window.__music.level() : 0; B.x = tg.x; B.y = tg.y - lv * 3; setGroove(); placeBee(0); }
      else {
        const lift = t < (B.hop ? 260 : 650);
        // first a buzz (or, changing track, a little hop up off the record), then the approach
        const aim = lift ? { x: B.hop ? tg.x + 6 : B.x + Math.cos(t / 90) * 26, y: B.hop ? tg.y - 34 : B.y - 10 } : tg;
        const k = lift ? 0.02 : 0.035, d = lift ? 0.88 : 0.8;
        B.vx = (B.vx + (aim.x - B.x) * k) * d; B.vy = (B.vy + (aim.y - B.y) * k) * d;
        B.x += B.vx; B.y += B.vy;
        if (Math.abs(B.vx) > 0.5) B.face = B.vx > 0 ? 1 : -1;
        placeBee(Math.max(-20, Math.min(20, B.vx * 3)));
        if (!lift && Math.hypot(tg.x - B.x, tg.y - B.y) < 1.2 && Math.hypot(B.vx, B.vy) < 0.35) { B.x = tg.x; B.y = tg.y; placeBee(0); land(); }
        else if (t > 3500) { B.x = tg.x; B.y = tg.y; placeBee(0); land(); } // never keep the music waiting
      }
    } else {
      const tg = wanderPoint(now);
      B.vx = (B.vx + (tg.x - B.x) * 0.012) * 0.92 + (Math.random() - 0.5) * 0.9;
      B.vy = (B.vy + (tg.y - B.y) * 0.012) * 0.92 + (Math.random() - 0.5) * 0.9;
      B.x += B.vx; B.y += B.vy;
      if (Math.abs(B.vx) > 0.7) B.face = B.vx > 0 ? 1 : -1;
      placeBee(Math.max(-20, Math.min(20, B.vx * 3)));
    }
    B.raf = requestAnimationFrame(tick);
  }
  function beeGo(mode, onLand = null, hop = false) {
    if (!bee) { onLand && onLand(); return; }
    B.mode = mode; B.t0 = performance.now(); B.landed = false; B.needle = mode === "needle"; B.onLand = onLand; B.hop = hop;
    bee.classList.remove("is-needle");
    if (mode !== "needle") sleeve.classList.remove("is-tracking");
    if (reduceMotion) {
      if (mode === "needle") { Object.assign(B, needlePoint()); placeBee(0); land(); } else { Object.assign(B, wanderPoint(0)); placeBee(0); }
      return;
    }
    if (Audio.on) Audio.buzz?.(mode === "needle" ? 1 : 0.6);
    if (!B.raf) B.raf = requestAnimationFrame(tick);
  }
  if (bee) {
    new IntersectionObserver((es) => {
      beeSeen = es.some((e) => e.isIntersecting);
      if (beeSeen && !B.raf && !reduceMotion) B.raf = requestAnimationFrame(tick);
    }, { rootMargin: "100px 0px" }).observe(artist);
    Object.assign(B, wanderPoint(performance.now()));
    beeGo("wander");
  }

  /* ------------------------------------------------------------------------
     DRIS COVER SHADER, from VNGRD//'s VJ deck:
       INK: colour poured into water; your pointer (or finger) pours it, no
       clicking. Each edition has its own inks. It flows faster while the
       record plays. Paused when off screen; skipped
     without WebGL2 or with reduced motion.
     ------------------------------------------------------------------------ */
  (function coverShader() {
    const cv = $("#cover-gl"), coverEl = cv && cv.parentElement;
    if (!cv || reduceMotion) return;
    const gl = cv.getContext("webgl2", { antialias: false, premultipliedAlpha: false, preserveDrawingBuffer: false });
    if (!gl) return;
    const PALS = {
      day: "vec3 pal(float t){float s=.5+.5*sin(6.2831*t);return mix(vec3(.10,.14,1.),mix(vec3(.55,.18,1.),vec3(.15,.75,1.),s),.45+.3*s)*.32;}",
      night: "vec3 pal(float t){float s=.5+.5*sin(6.2831*t);return mix(vec3(1.,.28,.08),mix(vec3(1.,.62,.18),vec3(.95,.18,.42),s),.45+.3*s)*.3;}",
      loud: "vec3 pal(float t){float s=.5+.5*sin(6.2831*t);return mix(vec3(.7,1.,.05),mix(vec3(1.,.15,.65),vec3(.1,.85,1.),s),.4+.4*s)*.34;}"
    };
    const head = (ed) => "#version 300 es\nprecision highp float;\nuniform vec2 R;uniform float T,B,M,K;uniform vec4 HAND;uniform sampler2D PREV;out vec4 o;\n" +
      "float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}\n" +
      "float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}\n" +
      "float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n2(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}\n" +
      PALS[ed] + "\nmat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}\n" +
      "vec3 prev(vec2 uv){return texture(PREV,uv).rgb;}\n" +
      "vec2 hand1(){return HAND.x>=0.?(vec2(1.-HAND.x,1.-HAND.y)-.5)*vec2(R.x/R.y,1.):vec2(sin(T*.37)*.5,cos(T*.29)*.3);}\n";
    // INK in every edition, each in its own colours: hover to pour, nothing to click
    const INK =
        "void main(){vec2 uv=gl_FragCoord.xy/R;vec2 p=(gl_FragCoord.xy-.5*R)/R.y;" +
        "float a1=fbm(p*1.8+T*.07),a2=fbm(p*1.8+vec2(4.1,7.3)-T*.06);vec2 curl=vec2(a2-.5,.5-a1)*(.004+B*.006);" +
        "vec3 c=prev(uv-curl-(uv-.5)*.0012)*.987;vec2 h=hand1();" +
        "c+=pal(T*.04+fbm(p*3.)*.6)*smoothstep(.1+K*.18,0.,length(p-h))*(.25+K*.9);" +
        "vec2 h2=vec2(cos(T*.23)*.62,sin(T*.31)*.34);c+=pal(T*.04+.5)*smoothstep(.07+M*.12,0.,length(p-h2))*.18;" +
        "o=vec4(min(c,vec3(1.3)),1.);}";
    const LOOKS = { day: INK, night: INK, loud: INK };
    // the finish: ACES tone, a vignette, a little grain (as on the VJ deck)
    const FIN = "#version 300 es\nprecision highp float;uniform sampler2D S;uniform vec2 RS;uniform float T;out vec4 o;\n" +
      "vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}\n" +
      "float hh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}\n" +
      "void main(){vec2 uv=gl_FragCoord.xy/RS;vec3 c=aces(texture(S,uv).rgb*1.1);float v=smoothstep(1.1,.35,length(uv-.5));c*=mix(.72,1.,v);" +
      "c+=(hh(gl_FragCoord.xy+fract(T)*97.)-.5)*.045;o=vec4(c,1.);}";
    const VS = "#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
    function prog(fs) {
      const p = gl.createProgram();
      for (const [type, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, fs]]) {
        const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; }
        gl.attachShader(p, s);
      }
      gl.bindAttribLocation(p, 0, "a"); gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null;
      const u = {}; ["R", "T", "B", "M", "K", "HAND", "PREV", "S", "RS"].forEach((n) => (u[n] = gl.getUniformLocation(p, n)));
      return { p, u };
    }
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const half = gl.getExtension("EXT_color_buffer_float") ? gl.RGBA16F : gl.RGBA8;
    let W = 0, H = 0, fb = [], progs = {}, fin = prog(FIN), cur = 0;
    if (!fin) return;
    function target() {
      const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, half, W, H, 0, gl.RGBA, half === gl.RGBA8 ? gl.UNSIGNED_BYTE : gl.HALF_FLOAT, null);
      [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach((k) => gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR));
      [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach((k) => gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE));
      const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
      gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT);
      return { t, f };
    }
    function size() {
      const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 1.5) * 0.75;
      const w = Math.max(64, Math.round(r.width * d)), h = Math.max(64, Math.round(r.height * d));
      if (w === W && h === H) return;
      W = cv.width = w; H = cv.height = h;
      fb.forEach((x) => { gl.deleteTexture(x.t); gl.deleteFramebuffer(x.f); });
      fb = [target(), target()];
    }
    // pointer: drawing on the cover
    const ptr = { x: -1, y: -1, on: 0 };
    coverEl.addEventListener("pointermove", (e) => {
      const r = coverEl.getBoundingClientRect();
      ptr.x = (e.clientX - r.left) / r.width; ptr.y = (e.clientY - r.top) / r.height; ptr.on = performance.now();
    });
    coverEl.addEventListener("touchmove", (e) => {
      const t = e.touches[0], r = coverEl.getBoundingClientRect();
      ptr.x = (t.clientX - r.left) / r.width; ptr.y = (t.clientY - r.top) / r.height; ptr.on = performance.now();
    }, { passive: true });
    let seen = false, raf = 0, t0 = performance.now(), lvl = 0, bass = 0;
    function frame(now) {
      raf = 0;
      if (!seen) return;
      size();
      const ed = edition();
      if (!(ed in progs)) progs[ed] = prog(head(ed) + LOOKS[ed]);
      const P = progs[ed];
      if (!P) { coverEl.classList.remove("has-gl"); return; }
      const T = (now - t0) / 1000, live = sleeve.classList.contains("is-playing");
      const lv = window.__music ? window.__music.level() : 0;
      lvl += ((live ? 1 : 0.15) - lvl) * 0.03;
      bass += (lv - bass) * 0.25;
      const active = now - ptr.on < 1800;
      // scene → fb[cur] (reads the previous frame)
      const a = fb[cur], b = fb[1 - cur];
      gl.bindFramebuffer(gl.FRAMEBUFFER, a.f); gl.viewport(0, 0, W, H);
      gl.useProgram(P.p);
      gl.uniform2f(P.u.R, W, H); gl.uniform1f(P.u.T, T);
      gl.uniform1f(P.u.B, 0.12 + lvl * 0.3 + bass * 0.9); gl.uniform1f(P.u.M, 0.2 + lvl * 0.3); gl.uniform1f(P.u.K, 0);
      gl.uniform4f(P.u.HAND, active ? 1 - ptr.x : -1, active ? ptr.y : -1, -1, -1);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, b.t); gl.uniform1i(P.u.PREV, 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      // finish → screen
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H);
      gl.useProgram(fin.p); gl.bindTexture(gl.TEXTURE_2D, a.t); gl.uniform1i(fin.u.S, 0);
      gl.uniform2f(fin.u.RS, W, H); gl.uniform1f(fin.u.T, T);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      cur = 1 - cur;
      if (!coverEl.classList.contains("has-gl")) coverEl.classList.add("has-gl");
      raf = requestAnimationFrame(frame);
    }
    new IntersectionObserver((es) => {
      seen = es.some((e) => e.isIntersecting);
      if (seen && !raf) raf = requestAnimationFrame(frame);
    }, { rootMargin: "120px 0px" }).observe(coverEl);
    cv.addEventListener("webglcontextlost", (e) => { e.preventDefault(); seen = false; coverEl.classList.remove("has-gl"); });
  })();

  /* ------------------------------------------------------------------------
     CONTACT BOX. Sent straight from the page: Web3Forms if a key is set,
     else a custom endpoint, else FormSubmit to CONTACT_EMAIL (no key needed;
     the very first message triggers a one-time "Activate form" email).
     ------------------------------------------------------------------------ */
  if (window.SITE && window.SITE.classic === false) $("#classic-link")?.remove();
  const FORM_ENDPOINT = (window.SITE && window.SITE.formEndpoint) || "";
  const cbox = $("#cbox"), cform = $("#cbox-form"), cstatus = $("#cbox-status");
  // Brief: what the visitor needs, picked with chips; shared by the contact section and the box.
  const BRIEF = {
    need: ["Website", "App", "Brand & creative direction", "Sound design", "Music", "Voiceover", "Workflow automation", "SEO & GEO", "Localization", "Something else"],
    when: ["As soon as possible", "This month", "Next few months", "Just exploring"]
  };
  const picked = { need: new Set(), when: new Set() };
  function drawChips() {
    $$(".chips").forEach((box) => {
      const g = box.dataset.group;
      if (!box.childElementCount) BRIEF[g].forEach((v) => {
        const b = document.createElement("button");
        b.type = "button"; b.textContent = v; b.dataset.v = v;
        b.addEventListener("click", () => {
          if (g === "when") { const on = picked.when.has(v); picked.when.clear(); if (!on) picked.when.add(v); }
          else picked.need.has(v) ? picked.need.delete(v) : picked.need.add(v);
          drawChips(); Audio.tick(picked[g].has(v) ? 7 : 2, 0.6);
        });
        box.appendChild(b);
      });
      $$("button", box).forEach((b) => b.setAttribute("aria-pressed", String(picked[g].has(b.dataset.v))));
    });
  }
  drawChips();
  let cLast = null;
  function openContact(prefill = "") {
    cLast = document.activeElement;
    cbox.hidden = false;
    requestAnimationFrame(() => cbox.classList.add("is-open"));
    document.documentElement.classList.add("cbox-lock");
    if (prefill && !cform.message.value) cform.message.value = prefill;
    cstatus.textContent = "";
    cbox.classList.remove("is-sent");
    Audio.word("sound");
    setTimeout(() => cform.name.focus({ preventScroll: true }), reduceMotion ? 0 : 120);
  }
  function closeContact() {
    cbox.classList.remove("is-open");
    document.documentElement.classList.remove("cbox-lock");
    setTimeout(() => { cbox.hidden = true; }, reduceMotion ? 0 : 260);
    cLast?.focus?.({ preventScroll: true });
  }
  $$("[data-contact]").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); if (b.dataset.need) { picked.need.add(b.dataset.need); drawChips(); } openContact(b.dataset.contact || ""); }));
  $$("[data-cbox-close]").forEach((b) => b.addEventListener("click", closeContact));
  cbox.addEventListener("keydown", (e) => {
    e.stopPropagation(); // typing must not play the A–K note keys
    if (e.key === "Escape") closeContact();
    if (e.key === "Tab") { // keep focus inside the box
      const f = $$("button, input, textarea, a[href]", cbox).filter((x) => x.offsetParent);
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  cform.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = cform.name.value.trim(), email = cform.email.value.trim(), message = cform.message.value.trim();
    const bad = !name ? cform.name : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? cform.email : (!message && !picked.need.size) ? cform.message : null;
    if (bad) { cstatus.textContent = bad === cform.email ? "That email doesn’t look right." : "Please fill in every field."; bad.focus(); Audio.tick(1, 0.5); return; }
    const needs = [...picked.need].join(", "), when = [...picked.when].join("");
    const subject = needs ? `Project: ${needs} · ${name}` : `Hello from ${name}`;
    const brief = [needs && `Looking for: ${needs}`, when && `Timing: ${when}`].filter(Boolean).join("\n");
    const body = [brief, message, `${name}\n${email}`].filter(Boolean).join("\n\n");
    const W3F = (window.SITE && window.SITE.web3formsKey) || "";
    const json = { "Content-Type": "application/json", Accept: "application/json" };
    const sendBtn = $(".cbox-send", cform);
    sendBtn.disabled = true; cstatus.textContent = "Sending…";
    try {
      const r = W3F
        ? await fetch("https://api.web3forms.com/submit", { method: "POST", headers: json,
            body: JSON.stringify({ access_key: W3F, subject, from_name: name, name, email, replyto: email, message: body }) })
        : FORM_ENDPOINT
        ? await fetch(FORM_ENDPOINT, { method: "POST", headers: json,
            body: JSON.stringify({ name, email, needs, timing: when, message, _subject: subject }) })
        : await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, { method: "POST", headers: json,
            body: JSON.stringify({ name, email, message: body, _subject: subject, _replyto: email, _template: "box", _captcha: "false" }) });
      const data = await r.json().catch(() => ({}));
      if (!r.ok || String(data.success) === "false") throw new Error(r.status);
      cform.reset(); picked.need.clear(); picked.when.clear(); drawChips();
      cbox.classList.add("is-sent");
      $("#cbox-done-to").textContent = email;
      Audio.word("systems");
    } catch (_) {
      cstatus.textContent = "That didn’t go through. Please try again in a moment.";
    } finally { sendBtn.disabled = false; }
  });

  // Pause off-screen featured videos.
  const vio = new IntersectionObserver((es) => es.forEach((e) => { e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause(); }));
  $$(".feat video").forEach((v) => vio.observe(v));

  // Every link and button answers with a note when sound is on (rows and words have their own).
  document.addEventListener("pointerover", (e) => {
    const el = e.target.closest("a, button, .svc");
    if (!el || el.contains(e.relatedTarget) || el.closest("#index") || el.classList.contains("word")) return;
    Audio.tick();
  });

  setEdition(edition(), { sound: false });
  // AM. mark: colour, move and sound, per edition (like the previous site's logo).
  const am = $(".brand .am");
  if (am) {
    const COLORS = { day: ["var(--accent)", "var(--accent-2)", ""], night: ["var(--accent)", "var(--accent-2)", ""], loud: ["var(--pink)", "var(--acid)", "var(--orange)", ""] };
    let ci = 0;
    am.addEventListener("click", (e) => {
      e.preventDefault(); e.stopPropagation();
      const ed = root.dataset.edition;
      const list = COLORS[ed] || COLORS.day;
      am.style.color = list[ci++ % list.length];
      am.classList.remove("is-hit-day", "is-hit-night", "is-hit-loud");
      void am.offsetWidth;
      am.classList.add(`is-hit-${ed}`);
      if (!Audio.on) setSound(true); else Audio.word(ci % 2 ? "sound" : "systems");
    });
    am.addEventListener("animationend", () => am.classList.remove("is-hit-day", "is-hit-night", "is-hit-loud"));
  }

  // Intro gate: click the AM. mark, fall into the dot, land on the page.
  const gate = $("#gate");
  const ready = () => requestAnimationFrame(() => root.classList.add("is-ready"));
  if (gate && root.classList.contains("gate-on")) {
    const dot = $(".gate-dot", gate);
    let going = false;
    function enter(withSound) {
      if (going) return; going = true;
      try { sessionStorage.setItem("am-in", "1"); } catch (_) {}
      if (withSound) setSound(true);
      const r = dot.getBoundingClientRect();
      const far = Math.hypot(Math.max(r.left, innerWidth - r.left), Math.max(r.top, innerHeight - r.top));
      gate.style.setProperty("--cx", `${r.left + r.width / 2}px`);
      gate.style.setProperty("--cy", `${r.top + r.height / 2}px`);
      gate.style.setProperty("--far", `${Math.ceil(far)}px`);
      // The page is already there underneath: the dot opens a soft iris onto it.
      root.classList.remove("gate-on");
      gate.classList.add("is-through");
      requestAnimationFrame(() => requestAnimationFrame(() => { gate.classList.add("is-opening"); ready(); }));
      setTimeout(() => gate.remove(), reduceMotion ? 0 : 1400);
    }
    $("#gate-in").addEventListener("click", () => enter(true));
    $("#gate-quiet").addEventListener("click", () => enter(false));
    addEventListener("keydown", (e) => { if (e.key === "Escape") enter(false); });
  } else {
    gate?.remove();
    ready();
  }
})();
