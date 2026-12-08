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
      lede: "A browser-native workstation for real-time audiovisual performance.",
      short: "Browser-native media system for real-time audiovisual production.",
      tags: ["sound", "interactive", "product"], type: "Audiovisual software",
      role: "Concept, sound, design & engineering",
      stack: "Web Audio API · WebGL · WebGPU",
      url: "https://vngrd.live", urlLabel: "vngrd.live",
      media: { kind: "video", src: "media/vngrd.mp4", poster: "media/vngrd-poster.webp" },
      body: [
        "VNGRD (pronounced “vanguard”) is a hybrid workstation that runs entirely in the browser. It lets you compose and perform sound and visuals together in real time, with no native software to install.",
        "The goal was a tool that feels like an instrument: immediate, tactile and dependable on stage, built only on open Web APIs."
      ],
      highlights: ["Real-time audio & visual composition", "Zero-install, runs in any modern browser", "Built on Web Audio and GPU rendering"]
    },
    {
      id: "grappolo", title: "Grappolo", accent: "#4a9df0",
      lede: "A voice-first attack diary for people living with cluster headache.",
      short: "Photophobia-safe, voice-first attack diary for cluster headache & migraine.",
      tags: ["product", "sound"], type: "Health tech · PWA",
      role: "Product design & full-stack development",
      stack: "PWA · Speech recognition · Offline-first",
      url: "https://www.clusterheadache.nl", urlLabel: "clusterheadache.nl",
      media: { kind: "img", src: "media/grappolo-cover.webp", alt: "Grappolo app identity" },
      body: [
        "During an attack, light hurts and typing is impossible. Grappolo is designed for exactly that moment: a dark, photophobia-safe interface that you talk to instead of tap.",
        "Entries become circadian pattern charts and a one-page PDF a neurologist can read in a 15-minute consultation."
      ],
      highlights: ["Speech recognition in three languages (NL / EN / IT)", "Circadian pattern charts", "One-page neurology PDF export", "Offline-first PWA"]
    },
    {
      id: "waxtrace", title: "WAXtrace", accent: "#e8a020",
      lede: "A crate-digging companion that listens to records with you.",
      short: "PWA vinyl digger — identify records, detect BPM & key, save white labels.",
      tags: ["sound", "product"], type: "Music tool · PWA",
      role: "Concept, audio & development",
      stack: "PWA · Audio analysis · Recognition API",
      url: "https://waxtrace.nl", urlLabel: "waxtrace.nl",
      media: { kind: "logo", src: "media/waxtrace-logo.svg", alt: "WAXtrace logo" },
      body: [
        "Built for DJs and diggers in the record shop: identify any record by listening to it, detect its BPM and musical key on the Camelot wheel, and keep everything in a personal crate.",
        "When nothing matches — white labels, test pressings, unreleased tracks — WAXtrace saves the fingerprint to your crate anyway."
      ],
      highlights: ["Track recognition from a live recording", "BPM + key detection (Camelot wheel)", "Crate for white labels & unreleased music"]
    },
    {
      id: "dufattur", title: "Du Fattur", accent: "#3b82f6",
      lede: "An operating system for freelancers who would rather not do admin.",
      short: "Full-stack freelance OS — proforma invoicing, analytics, PDF export.",
      tags: ["product"], type: "SaaS · Full-stack",
      role: "Product design & full-stack development",
      stack: "Next.js · Supabase · PDF generation",
      url: "https://dufattur.nl", urlLabel: "dufattur.nl",
      media: { kind: "plate", label: "The Freelance OS", name: "Du<i>Fattur</i>" },
      body: [
        "Du Fattur handles the business side of freelancing in the Netherlands: proforma invoices, revenue analytics and clean PDF exports from one dashboard.",
        "It runs on a Supabase backend with a bilingual Italian / English interface."
      ],
      highlights: ["Proforma invoicing & PDF export", "Revenue analytics dashboard", "Bilingual IT / EN interface", "Supabase backend"]
    },
    {
      id: "casanina", title: "Casa Nina", accent: "#b5703a",
      lede: "A direct-booking home for a holiday apartment in Genova.",
      short: "Direct-booking site for a vacation apartment in Genova. 5.0★ on Airbnb.",
      tags: ["web", "product"], type: "Hospitality · Web",
      role: "Design, illustration & development",
      stack: "Next.js 15 · Animated SVG · i18n",
      url: "https://casaninacarignano.com", urlLabel: "casaninacarignano.com",
      media: { kind: "img", src: "media/casa-nina.svg", alt: "Animated illustration of the Genova coastline", contain: true, bg: "#faf8f4" },
      body: [
        "Casa Nina Carignano needed to take bookings directly, without losing the warmth that earns it a 5.0 rating on Airbnb.",
        "The site pairs hand-built animated SVG scenes of the Ligurian coast with a practical booking flow: multilingual content, promo codes and smart check-in through Vikey."
      ],
      highlights: ["Animated SVG scenes", "Italian / English", "Vikey smart check-in integration", "Promo code system"]
    },
    {
      id: "nightmares", title: "I Have Nightmares", accent: "#8b5cf6",
      lede: "A journal for the dreams you would rather not have.",
      short: "AI-visualised nightmare journal. Patterns emerge whether you want them to or not.",
      tags: ["interactive", "product"], type: "Experimental PWA",
      role: "Concept, design & development",
      stack: "PWA · AI image generation · Google Sheets",
      url: "https://i-do-not-have-dreams-ihave-nightmar.vercel.app/", urlLabel: "Launch app",
      media: { kind: "img", src: "media/nightlog-cover.webp", alt: "I Do Not Have Dreams, I Have Nightmares" },
      fullTitle: "I Do Not Have Dreams, I Have Nightmares",
      body: [
        "Log a nightmare and it is turned into an image with AI. Every entry is stored, so over time the journal shows you patterns you might not want to see.",
        "It works offline as a PWA on any device, with Google Sheets as a deliberately simple, transparent backend."
      ],
      highlights: ["AI visualisation of each entry", "Google Sheets backend", "Installable, works offline"]
    },
    {
      id: "explorer", title: "Amsterdam Adventure", accent: "#7c5cf6",
      lede: "Teaching kids to listen to their city.",
      short: "Educational PWA helping kids explore and map Amsterdam’s urban soundscape.",
      tags: ["sound", "interactive"], type: "Education · PWA",
      role: "Concept, sound & development",
      stack: "PWA · Geolocation · Audio recording",
      url: "https://andreamerella.github.io/AmsterdamExplorer/index.html", urlLabel: "Launch app",
      media: { kind: "img", src: "media/amsterdam-explorer-cover.webp", alt: "Amsterdam Adventure app screens" },
      body: [
        "An interactive, educational app that turns Amsterdam into a field-recording expedition. Children navigate the city, record what they hear and build a map of its soundscape.",
        "Geolocation, audio capture and light game mechanics keep it playful while teaching attentive listening."
      ],
      highlights: ["Geolocated sound recording", "Gamified exploration", "Installable PWA"]
    },
    {
      id: "drislab", title: "DRIS_LAB", accent: "#e6e3dc",
      lede: "A laboratory for synthesis and reactive visuals.",
      short: "Interactive audio-visual platform for sound synthesis and real-time rendering.",
      tags: ["sound", "interactive"], type: "Audio-visual R&D",
      role: "Sound & creative development",
      stack: "Web Audio API · Canvas · Generative graphics",
      url: "https://andreamerella.github.io/DrisLab/", urlLabel: "Launch lab",
      media: { kind: "img", src: "media/drislab.webp", alt: "DRIS_LAB" },
      body: [
        "DRIS_LAB is an open-ended playground for advanced sound synthesis paired with graphics that react to it in real time.",
        "It is where many ideas used in other projects were first prototyped."
      ],
      highlights: ["Generative audio engines", "Audio-reactive rendering", "Runs in the browser"]
    },
    {
      id: "grifone", title: "Grifone Spotter", accent: "#e5002a",
      lede: "A live map of Genoa CFC supporters, wherever they are.",
      short: "Real-time geolocated fan tracker for Genoa CFC supporters.",
      tags: ["product", "web"], type: "Sports · Geolocation",
      role: "Design & development",
      stack: "Geolocation · Real-time map",
      url: "https://andreamerella.github.io/grifone-spotter/", urlLabel: "Launch app",
      media: { kind: "plate", label: "Rossoblù network", name: "Grifone<br><i>Spotter</i>" },
      body: [
        "A real-time, geolocated tracker that lets Genoa CFC fans spot, map and connect with fellow supporters across Liguria and beyond."
      ],
      highlights: ["Live geolocated map", "Community-driven", "Mobile-first"]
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
  const FEATURED = ["vngrd", "grappolo", "waxtrace"];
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
      return `<video src="${m.src}" poster="${m.poster}" muted loop playsinline preload="${autoplay ? "auto" : "none"}" ${autoplay ? "autoplay" : ""}></video>`;
    }
    if (m.kind === "img") {
      const style = m.bg ? ` style="background:${m.bg}"` : "";
      return `<img src="${m.src}" alt="${m.alt || p.title}" loading="lazy" decoding="async"${style}>`;
    }
    if (m.kind === "logo") {
      return `<div class="logo-plate"><img src="${m.src}" alt="${m.alt}" loading="lazy"></div>`;
    }
    return `<div class="plate" style="--accent:${p.accent}">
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
    return `<a class="feat reveal" href="#work/${p.id}" data-open="${p.id}">
      <div class="frame">${mediaHTML(p, { autoplay: p.media.kind === "video" })}</div>
      <span class="cta mono">Case study →</span>
      <div class="cap"><div><h3>${p.title}</h3><p>${p.lede}</p></div><span class="mono mute">${p.type}</span></div>
    </a>`;
  }).join("");

  const indexEl = $("#index");
  indexEl.innerHTML = PROJECTS.map((p, i) => `
    <li class="row${FEATURED.includes(p.id) ? " is-feat" : ""}" data-tags="${p.tags.join(" ")}" style="--accent:${p.accent}">
      <a href="#work/${p.id}" data-open="${p.id}" data-i="${i}">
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

  const filtersEl = $("#filters");
  filtersEl.innerHTML = FILTERS.map(([k, label]) => {
    const n = k === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.tags.includes(k)).length;
    return `<button class="chip" data-filter="${k}" aria-pressed="${k === "all"}">${label}<sup>${n}</sup></button>`;
  }).join("");
  filtersEl.addEventListener("click", (e) => {
    const b = e.target.closest("[data-filter]");
    if (!b) return;
    const k = b.dataset.filter;
    $$(".chip", filtersEl).forEach((c) => c.setAttribute("aria-pressed", c === b));
    $$(".row", indexEl).forEach((r) => r.classList.toggle("is-hidden", k !== "all" && !r.dataset.tags.split(" ").includes(k)));
    Audio.tick(FILTERS.findIndex((f) => f[0] === k) + 2, 0.5);
  });

  /* ------------------------------------------------------------------------
     AUDIO ENGINE (opt-in)
     ------------------------------------------------------------------------ */
  const Audio = (() => {
    let ctx = null, master, droneBus, filter, analyser, verb, timeData, oscs = [];
    let on = false;
    // A minor pentatonic across a few octaves: friendly in any order.
    const SCALE = [0, 3, 5, 7, 10];
    const noteHz = (step, base = 220) => base * Math.pow(2, (SCALE[((step % 5) + 5) % 5] + 12 * Math.floor(step / 5)) / 12);

    function impulse(seconds = 2.8, decay = 3) {
      const len = ctx.sampleRate * seconds, buf = ctx.createBuffer(2, len, ctx.sampleRate);
      for (let c = 0; c < 2; c++) {
        const d = buf.getChannelData(c);
        for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
      }
      return buf;
    }
    function build() {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain(); master.gain.value = 0;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -18; comp.ratio.value = 4;
      analyser = ctx.createAnalyser(); analyser.fftSize = 1024; analyser.smoothingTimeConstant = 0.7;
      timeData = new Float32Array(analyser.fftSize);
      master.connect(comp).connect(analyser).connect(ctx.destination);

      verb = ctx.createConvolver(); verb.buffer = impulse();
      const verbGain = ctx.createGain(); verbGain.gain.value = 0.35;
      verb.connect(verbGain).connect(master);

      // Drone: detuned saws + sub sine through a resonant low-pass.
      droneBus = ctx.createGain(); droneBus.gain.value = 0;
      filter = ctx.createBiquadFilter(); filter.type = "lowpass"; filter.frequency.value = 420; filter.Q.value = 6;
      droneBus.connect(filter); filter.connect(master); filter.connect(verb);
      [[55, "sawtooth", 0.16], [55 * 1.006, "sawtooth", 0.16], [82.41, "sawtooth", 0.07], [110, "sine", 0.22]].forEach(([f, type, g]) => {
        const o = ctx.createOscillator(), og = ctx.createGain();
        o.type = type; o.frequency.value = f; og.gain.value = g;
        o.connect(og).connect(droneBus); o.start(); oscs.push(o);
      });
      // Slow LFO on the filter keeps the drone alive.
      const lfo = ctx.createOscillator(), lfoGain = ctx.createGain();
      lfo.frequency.value = 0.07; lfoGain.gain.value = 180;
      lfo.connect(lfoGain).connect(filter.frequency); lfo.start();
      // Air: band-passed noise.
      const nb = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate), nd = nb.getChannelData(0);
      for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
      const noise = ctx.createBufferSource(); noise.buffer = nb; noise.loop = true;
      const bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 3200; bp.Q.value = 0.8;
      const ng = ctx.createGain(); ng.gain.value = 0.018;
      noise.connect(bp).connect(ng).connect(droneBus); noise.start();
    }
    function setOn(v) {
      on = v;
      if (on && !ctx) build();
      if (!ctx) return;
      if (on) ctx.resume();
      const t = ctx.currentTime;
      master.gain.cancelScheduledValues(t);
      master.gain.setTargetAtTime(on ? 0.9 : 0, t, on ? 0.4 : 0.15);
      if (!on) setTimeout(() => { if (!on) ctx.suspend(); }, 900);
    }
    function drone(level) {
      if (!ctx || !on) return;
      droneBus.gain.setTargetAtTime(level * 0.22, ctx.currentTime, 0.6);
    }
    function tune(nx, ny) {
      if (!ctx || !on) return;
      const t = ctx.currentTime;
      filter.frequency.setTargetAtTime(160 + Math.pow(nx, 2) * 2600, t, 0.12);
      filter.Q.setTargetAtTime(2 + (1 - ny) * 14, t, 0.2);
    }
    function pluck(step, vel = 1) {
      if (!ctx || !on) return;
      const t = ctx.currentTime, f = noteHz(step, 220);
      const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), lp = ctx.createBiquadFilter();
      o.type = "triangle"; o2.type = "sine"; o.frequency.value = f; o2.frequency.value = f * 2.001;
      lp.type = "lowpass"; lp.frequency.setValueAtTime(5200, t); lp.frequency.exponentialRampToValueAtTime(600, t + 1.4);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.22 * vel, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + 2.2);
      o.connect(lp); o2.connect(lp); lp.connect(g); g.connect(master); g.connect(verb);
      o.start(t); o2.start(t); o.stop(t + 2.3); o2.stop(t + 2.3);
    }
    function tick(step, vel = 0.35) {
      if (!ctx || !on) return;
      const t = ctx.currentTime, f = noteHz(step, 440);
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "sine"; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.12 * vel, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
      o.connect(g); g.connect(master); g.connect(verb);
      o.start(t); o.stop(t + 0.55);
    }
    function wave() {
      if (!ctx || !on) return null;
      analyser.getFloatTimeDomainData(timeData);
      return timeData;
    }
    return { setOn, drone, tune, pluck, tick, wave, get on() { return on; } };
  })();

  const soundBtn = $("#sound");
  function setSound(v) {
    Audio.setOn(v);
    soundBtn.setAttribute("aria-pressed", v);
    $(".lbl", soundBtn).textContent = v ? "Sound on" : "Sound off";
    $("#hint").textContent = v ? "Move to tune the filter · Click to play" : "Move to tune the signal · Turn sound on to play it";
    if (v) { Audio.drone(heroVisible ? 1 : 0); Audio.pluck(5, 0.7); }
  }
  soundBtn.addEventListener("click", () => setSound(!Audio.on));

  /* ------------------------------------------------------------------------
     HERO SIGNAL FIELD
     Horizontal signal lines, bent by the cursor, a travelling ripple on click,
     and — when sound is on — the actual output waveform.
     ------------------------------------------------------------------------ */
  const canvas = $("#field");
  const ctx2d = canvas.getContext("2d");
  const hero = $(".hero");
  let W = 0, H = 0, DPR = 1, LINES = 44;
  const mouse = { x: 0.62, y: 0.6, tx: 0.62, ty: 0.6, active: false };
  const pulses = [];
  let heroVisible = true, t0 = performance.now();

  function resize() {
    DPR = Math.min(devicePixelRatio || 1, 2);
    W = hero.clientWidth; H = hero.clientHeight;
    canvas.width = W * DPR; canvas.height = H * DPR;
    LINES = W < 700 ? 26 : 44;
  }
  addEventListener("resize", resize);
  resize();

  hero.addEventListener("pointermove", (e) => {
    const r = hero.getBoundingClientRect();
    mouse.tx = (e.clientX - r.left) / r.width; mouse.ty = (e.clientY - r.top) / r.height; mouse.active = true;
    Audio.tune(mouse.tx, mouse.ty);
  });
  hero.addEventListener("pointerleave", () => { mouse.active = false; });
  hero.addEventListener("pointerdown", (e) => {
    if (e.target.closest("a,button")) return;
    const r = hero.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    pulses.push({ x, y, t: performance.now() });
    if (pulses.length > 6) pulses.shift();
    Audio.pluck(Math.round(x * 9) + Math.round((1 - y) * 3));
  });

  function drawField(now) {
    const t = (now - t0) / 1000;
    mouse.x += (mouse.tx - mouse.x) * 0.08; mouse.y += (mouse.ty - mouse.y) * 0.08;
    ctx2d.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx2d.clearRect(0, 0, W, H);

    const top = H * 0.2, bottom = H * 0.96, span = bottom - top;
    const gap = span / (LINES - 1);
    const step = W < 700 ? 6 : 5;
    const audio = Audio.wave();
    const mx = mouse.x * W, my = mouse.y * H;
    const hover = mouse.active ? 1 : 0.45;
    let hot = -1, hotD = 1e9;
    for (let i = 0; i < LINES; i++) { const d = Math.abs(top + i * gap - my); if (d < hotD) { hotD = d; hot = i; } }

    for (let i = 0; i < LINES; i++) {
      const by = top + i * gap;
      const li = i / (LINES - 1);
      const dyM = (by - my) / (H * 0.22);
      const lineInfluence = Math.exp(-dyM * dyM) * hover;
      const isHot = i === hot && mouse.active;
      ctx2d.beginPath();
      for (let x = 0; x <= W + step; x += step) {
        const nx = x / W;
        const env = Math.pow(Math.sin(Math.PI * nx), 1.6);
        let y = Math.sin(nx * 7 + t * 0.6 + i * 0.35) * 2.2 + Math.sin(nx * 23 - t * 1.1 + i * 0.9) * 1.1;
        // Cursor: a gaussian lens that pulls a travelling wave out of the lines.
        const dx = (x - mx) / (W * 0.16);
        const lens = Math.exp(-dx * dx) * lineInfluence;
        y += Math.sin(x * 0.045 - t * 5 + i * 0.25) * 26 * lens;
        // Click ripples.
        for (const p of pulses) {
          const age = (now - p.t) / 1000;
          const d = Math.hypot(x - p.x * W, by - p.y * H);
          const front = age * 620;
          const k = Math.exp(-Math.pow((d - front) / 50, 2)) * Math.exp(-age * 1.6);
          y += Math.sin(d * 0.08 - age * 18) * 22 * k;
        }
        if (audio) {
          const ai = Math.floor(((nx + li * 0.13) % 1) * (audio.length - 1));
          y += audio[ai] * 70 * env * (0.35 + lineInfluence);
        }
        y *= env * (0.55 + li * 0.6);
        if (x === 0) ctx2d.moveTo(x, by + y); else ctx2d.lineTo(x, by + y);
      }
      const a = 0.08 + li * 0.2 + lineInfluence * 0.35;
      ctx2d.strokeStyle = isHot ? "rgba(255,74,28,0.95)" : `rgba(236,233,226,${Math.min(a, 0.7).toFixed(3)})`;
      ctx2d.lineWidth = isHot ? 1.4 : 1;
      ctx2d.stroke();
    }
    // Drop old pulses.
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
     CASE STUDY OVERLAY (deep-linkable: #work/<id>)
     ------------------------------------------------------------------------ */
  const cs = $("#cs"), csPanel = $("#cs-panel"), csBody = $("#cs-body");
  let lastFocus = null;
  function openCase(id, push = true) {
    const p = byId[id];
    if (!p) return;
    const i = PROJECTS.indexOf(p), next = PROJECTS[(i + 1) % PROJECTS.length];
    $("#cs-count").textContent = `${pad2(i + 1)} / ${pad2(PROJECTS.length)}`;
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
      <div class="cs-media ${p.media.contain ? "contain" : ""}" style="${p.media.bg ? `background:${p.media.bg}` : ""}">${mediaHTML(p, { autoplay: true })}</div>
      <div class="cs-cols">
        <div class="txt">${p.body.map((b) => `<p>${b}</p>`).join("")}</div>
        <div class="hl"><span class="mono faint">Highlights</span><ul>${p.highlights.map((h) => `<li>${h}</li>`).join("")}</ul></div>
      </div>
      <button class="cs-next" data-next="${next.id}">
        <div><span class="mono faint">Next project</span><div class="t">${next.title}</div></div>
        <span class="mono">${pad2(PROJECTS.indexOf(next) + 1)} →</span>
      </button>`;
    if (!cs.classList.contains("is-open")) lastFocus = document.activeElement;
    cs.classList.add("is-open");
    document.body.classList.add("is-locked");
    csPanel.scrollTop = 0;
    csPanel.focus({ preventScroll: true });
    if (push) history.pushState({ cs: id }, "", `#work/${id}`);
    document.title = `${p.fullTitle || p.title} — Andrea Merella`;
    Audio.pluck(i % 10, 0.6);
  }
  function closeCase(push = true) {
    if (!cs.classList.contains("is-open")) return;
    cs.classList.remove("is-open");
    document.body.classList.remove("is-locked");
    $$("video", csBody).forEach((v) => v.pause());
    document.title = "Andrea Merella — Sound & Systems Studio, Amsterdam";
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
    const m = location.hash.match(/^#work\/([\w-]+)/);
    if (m) openCase(m[1], false); else closeCase(false);
  }
  addEventListener("popstate", fromHash);
  fromHash();

  /* ------------------------------------------------------------------------
     SMALL THINGS: clock, timecode, nav state, reveals, meters, email, embed
     ------------------------------------------------------------------------ */
  const clock = $("#clock");
  const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Amsterdam", hour: "2-digit", minute: "2-digit" });
  const tickClock = () => { clock.textContent = `AMS ${fmt.format(new Date())}`; };
  tickClock(); setInterval(tickClock, 15000);

  // Scroll position as SMPTE timecode at 25 fps: the page is a timeline.
  const tc = $("#tc"), nav = $("#nav");
  const sections = $$("main section[id]");
  const navLinks = $$(".nav-links a");
  function onScroll() {
    const y = scrollY;
    nav.classList.toggle("is-scrolled", y > 40);
    tc.classList.toggle("is-hidden", y < innerHeight * 0.75);
    const frames = Math.floor(y / 4);
    const f = frames % 25, s = Math.floor(frames / 25) % 60, m = Math.floor(frames / 1500) % 60;
    tc.innerHTML = `<b>●</b> TC 00:${pad2(m)}:${pad2(s)}:${pad2(f)}`;
    let cur = "";
    for (const sec of sections) if (sec.getBoundingClientRect().top < innerHeight * 0.4) cur = sec.id;
    navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${cur}`));
  }
  addEventListener("scroll", onScroll, { passive: true });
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

  // Email: mailto on click, plus copy to clipboard.
  const mail = $("#mail");
  $("#mail-addr").textContent = CONTACT_EMAIL;
  mail.href = `mailto:${CONTACT_EMAIL}`;
  $(".copy", mail).addEventListener("click", (e) => {
    e.preventDefault(); e.stopPropagation();
    navigator.clipboard?.writeText(CONTACT_EMAIL).then(() => toast("Email copied"));
    Audio.tick(7, 0.6);
  });
  const toastEl = $("#toast");
  let toastT;
  function toast(msg) { toastEl.textContent = msg; toastEl.classList.add("is-on"); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove("is-on"), 1800); }

  // Load the Spotify player only when the section is near.
  const embed = $("#embed");
  new IntersectionObserver(([e], obs) => {
    if (!e.isIntersecting) return;
    obs.disconnect();
    const f = document.createElement("iframe");
    f.src = embed.dataset.src; f.loading = "lazy"; f.title = "Andrea Merella on Spotify";
    f.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
    f.addEventListener("load", () => $(".ph", embed)?.remove());
    embed.appendChild(f);
  }, { rootMargin: "400px" }).observe(embed);

  // Pause off-screen featured videos.
  const vio = new IntersectionObserver((es) => es.forEach((e) => { e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause(); }));
  $$(".feat video").forEach((v) => vio.observe(v));

  requestAnimationFrame(() => document.documentElement.classList.add("is-ready"));
})();
