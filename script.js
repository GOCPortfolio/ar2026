/* =====================================================================
   ASHEZI & REUBEN: WEDDING INVITATION
   ---------------------------------------------------------------------
   EVERYTHING you may want to change lives in the CONFIG object below.
   The app code underneath it should never need editing.
   Lines marked  TO CONFIRM  are placeholders waiting for real details.
   ===================================================================== */
const CONFIG = {
  site: {
    // The live address of the site (GitHub Pages: https://USERNAME.github.io/REPO/). TO CONFIRM
    url: "https://gocportfolio.github.io/ar2026/",
    shareMessage: "You are invited to celebrate the wedding of Ashezi & Reuben on Saturday, 19th December 2026. Open your invitation here:"
  },

  couple: {
    hashtag: "#A&R2026",
    tagline: "Two Hearts, One Lifetime",
    tagline2: "Today, Tomorrow, Always.",
    seal: "A&R",
    bride: {
      title: "Miss", given: "ASHEZI MARY", surname: "Andrew", known: "Ashezi",
      parents: "Daughter of Mr & Mrs Andrew Aluku Auta"
    },
    groom: {
      title: "Mr", given: "REUBEN SUNDAY", surname: "Kigbu", known: "Reuben", nick: "Azaman",
      parents: "Son of Sunday Kigbu Otso"
    }
  },

  event: {
    dateISO: "2026-12-19T10:00:00+01:00",        // exact start, Africa/Lagos (WAT, UTC+1)
    durationHours: 3,
    dateLong: "Saturday, 19th December 2026",
    dateShort: "19 · 12 · 2026",
    timeText: "10:00 AM",
    tzLabel: "WAT",
    city: "Akwanga",
    calendarTitle: "Ashezi & Reuben's Wedding",
    calendarDetails: "Join us as Ashezi & Reuben say 'I do'. Two Hearts, One Lifetime: Today, Tomorrow, Always."
  },

  venues: [
    {
      label: "Ceremony",
      name: "Mbakoh Garden Hall",
      sub: "Keffi/Abuja Bypass, Akwanga, Nasarawa State",
      address: "Mbakoh, Keffi/Abuja Bypass, Akwanga, Nasarawa State",
      mapQuery: "Mbakoh Garden Hall, Keffi/Abuja Bypass, Akwanga, Nasarawa State, Nigeria", // tip: if the pin is off, paste the address exactly as Google Maps shows it, or a Maps link in mapsUrl
      mapsUrl: ""                                                       // optional: paste a Google Maps link here to override
    },
    {
      label: "Reception",
      name: "Mbakoh Garden Hall",
      sub: "Same venue",
      address: "Mbakoh, Keffi/Abuja Bypass, Akwanga, Nasarawa State",
      mapQuery: "Mbakoh Garden Hall, Keffi/Abuja Bypass, Akwanga, Nasarawa State, Nigeria",
      mapsUrl: ""
    }
  ],

  colours: [
    { name: "Maroon",         hex: "#6B1D2A" },
    { name: "Champagne Gold", hex: "#D9BF8F", metallic: true },
    { name: "Coffee Brown",   hex: "#4A2E22" },
    { name: "White",          hex: "#FFFFFF" }
  ],

  contact: {
    callNumber: "08134081299",            // used for "Call to RSVP"
    whatsapp: "2348134081299",            // international format, no +. Same as the call number
    otherLines: ["08118147035", "08084881405"],  // extra lines shown in the FAQ  (TO CONFIRM which are RSVP lines)
    personName: "Our wedding coordinator"        // TO CONFIRM
  },

  father: {
    enabled: true,
    label: "Guests of Honour",
    people: [
      { title: "Father of the Day",      name: "Pst. Godwin John" },
      { title: "Chairman of the Day",    name: "Dr. Pro S.Y. Umar" },        // TO CONFIRM: "Pro" = Prof.?
      { title: "Chair Lady of the Day",  name: "Hon. Mbekyu Maidoki" }
    ]
  },

  story: {
    intro: "It all began with “partial support to the older staff to win an argument.”",
    moments: [
      { label: "Where it began", title: "A familiar face",
        text: "A familiar face from the neighbourhood began working at my business partner's shop. Business kept taking me to her workplace, and boom, I kick-started.",
        photo: "assets/story-1.webp", alt: "Reuben and Ashezi smiling together outdoors" },
      { label: "Across the miles", title: "Long distance, loud laughter",
        text: "Imagine getting into a long-distance relationship, omo! Breakfast was served, with dramatic and funny quarrels and all.",
        photo: "assets/story-2.webp", alt: "Reuben and Ashezi walking together" },
      { label: "The right time", title: "God made it so",
        text: "I said it would happen at the right time, and God made it so. I had to run it underground, and it was a yes. Forever is the deal.",
        photo: "assets/story-3.webp", alt: "Ashezi and Reuben holding hands, her ring on show" }
    ],
    closing: "REUBEN SUNDAY KIGBU"
  },

  gallery: [
    { src: "assets/g01.webp", thumb: "assets/g01-sm.webp", w: 1100, h: 1375, tw: 520, th: 650, alt: "Ashezi in a blue lace and Ankara outfit against a deep green backdrop" },
    { src: "assets/g02.webp", thumb: "assets/g02-sm.webp", w: 1400, h: 910,  tw: 640, th: 416, alt: "Ashezi and Reuben in matching traditional attire" },
    { src: "assets/g03.webp", thumb: "assets/g03-sm.webp", w: 864,  h: 1080, tw: 520, th: 650, alt: "Reuben and Ashezi sharing a warm hug in champagne outfits" },
    { src: "assets/g04.webp", thumb: "assets/g04-sm.webp", w: 1400, h: 875,  tw: 640, th: 400, alt: "Reuben kissing Ashezi's forehead as they hold hands" },
    { src: "assets/g05.webp", thumb: "assets/g05-sm.webp", w: 1100, h: 1375, tw: 520, th: 650, alt: "Ashezi in a white lace blouse with coral beads and a gele" },
    { src: "assets/g06.webp", thumb: "assets/g06-sm.webp", w: 1400, h: 910,  tw: 640, th: 416, alt: "Ashezi and Reuben smiling together against a green backdrop" },
    { src: "assets/g07.webp", thumb: "assets/g07-sm.webp", w: 864,  h: 1080, tw: 520, th: 650, alt: "Reuben and Ashezi seated together in champagne outfits" },
    { src: "assets/g08.webp", thumb: "assets/g08-sm.webp", w: 1400, h: 840,  tw: 640, th: 384, alt: "Ashezi and Reuben standing hand in hand in coffee-brown outfits" },
    { src: "assets/g09.webp", thumb: "assets/g09-sm.webp", w: 720,  h: 823,  tw: 520, th: 594, alt: "Ashezi and Reuben standing back to back, smiling" },
    { src: "assets/g10.webp", thumb: "assets/g10-sm.webp", w: 864,  h: 1080, tw: 520, th: 650, alt: "Ashezi and Reuben in white shirts and brown trousers in a playful pose" },
    { src: "assets/g11.webp", thumb: "assets/g11-sm.webp", w: 720,  h: 894,  tw: 520, th: 646, alt: "Reuben smiling in a white embroidered shirt" },
    { src: "assets/g12.webp", thumb: "assets/g12-sm.webp", w: 960,  h: 1280, tw: 520, th: 693, alt: "Reuben and Ashezi sharing a quiet moment outdoors" },
    { src: "assets/g13.webp", thumb: "assets/g13-sm.webp", w: 1100, h: 1375, tw: 520, th: 650, alt: "A black and white portrait of an embrace, her ringed hand on his shoulder" }
  ],

  // The hero photos that fade into each other (first one shows first)
  hero: {
    intervalMs: 6000,
    slides: [
      { src: "assets/hero-0.webp", alt: "A black and white portrait of Reuben and Ashezi embracing, her ring catching the light", pos: "50% 30%" },
      { src: "assets/hero-1.webp", alt: "Ashezi and Reuben smiling together against a deep green backdrop", pos: "50% 22%" },
      { src: "assets/hero-2.webp", alt: "Ashezi and Reuben in traditional attire", pos: "50% 30%" },
      { src: "assets/hero-3.webp", alt: "Ashezi and Reuben standing together in coffee-brown outfits", pos: "50% 28%" },
      { src: "assets/hero-4.webp", alt: "A black and white portrait of an embrace", pos: "50% 40%" }
    ]
  },

  toast: [
    "Lord, we thank You for the love that brought Ashezi and Reuben together.",
    "May Your hand rest upon their home, and Your peace fill every room.",
    "Where there is tension, let there be understanding; where there is silence, let there be prayer.",
    "May they grow together in faith, laughter and grace through every season.",
    "Let their love be a light to everyone who knows them.",
    "So we raise our glasses: to Ashezi and Reuben. Two hearts, one lifetime. Today, tomorrow, always."
  ],

  rsvp: {
    // Paste your Google Apps Script Web App URL here (see README). Leave "" until it is set up.
    endpoint: "https://script.google.com/macros/s/AKfycby2x3e1EAI2VmRWfzmL4gNPCHIco_Qx1qNzF9bG4NYHzGLuNQkBLSQVPy2ii0XYJ9ipnA/exec",
    maxGuests: 6,
    ticketPrefix: "AR26",
    checkinPage: "checkin.html"
  },

  gifts: {
    message: "Your presence at our wedding is the greatest gift. If you would like to bless us further, you may send a gift to either account below. Thank you for your love and generosity.", // TO CONFIRM wording
    accounts: [
      { bank: "ACCESS BANK", accountName: "REUBEN SUNDAY KIGBU",  accountNumber: "0082825040" },
      { bank: "UBA",         accountName: "ASHEZI MARY ANDREW",   accountNumber: "2143965237" }
    ]
  },

  faq: {
    dressCode: "We would love to see you dressed in our colours of the day: Maroon, Champagne Gold, Coffee Brown and White.",
    parking: "Parking space is limited. Please arrive on time.",
    accommodation: "Just ask and we will do the needful.",
    qr: "After you RSVP and accept, you receive a personal QR entry pass on your screen. Save it, then show it at the entrance on the day so we can quickly confirm you on the guest list."
  },

  vendors: [
    { role: "Event Planner",           name: "Asa Best & Pat Best Event, Inc" },
    { role: "Decorator",               name: "Dr Timothy Isuwa" },
    { role: "Cake & Dessert",          name: "MJ & Ella's Cakes" },
    { role: "Make-up Artist",          name: "Tina Makeover Hub" },
    { role: "Photography & Video",     name: "Joe's Photography" },
    { role: "Bride's Outfit",          name: "Damaris Bridal's" },
    { role: "Groom's Outfit",          name: "Blessed Chuks Boutique" },
    { role: "Website Design",          name: "G.O.C | Brand Strategist × AI" }  // developer credit: keep last
  ],

  developer: {
    name: "G.O.C | Brand Strategist × AI",
    whatsapp: "2348027134537",   // developer WhatsApp (international format, no +)
    waMessage: "Hello! I saw the wedding website you designed for Ashezi & Reuben and I would love one for my own wedding."
  },

  footer: {
    thanks: "Thank you for celebrating with us. We cannot wait to share this day with you.",
    photoCredit: "Photography credit: Perfect Job Delivery"
  },

  music: { src: "assets/music.mp3", volume: 0.5 }
};

/* =====================================================================
   APP CODE: no need to edit below this line
   ===================================================================== */
(function () {
  'use strict';
  if (document.body && document.body.dataset.page === 'checkin') return;   // checkin.html reuses CONFIG only

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var params = new URLSearchParams(location.search);
  var C = CONFIG;
  var bride = C.couple.bride.known, groom = C.couple.groom.known;
  var coupleShort = bride + ' & ' + groom;

  function get(path) { return path.split('.').reduce(function (o, k) { return o == null ? o : o[k]; }, C); }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function safeStore(op, k, v) { try { return op === 'get' ? localStorage.getItem(k) : op === 'set' ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch (e) { return null; } }
  function intlPhone(n) { n = String(n).replace(/\D/g, ''); return n; }

  /* ---------- fill data-cfg text ---------- */
  $$('[data-cfg]').forEach(function (n) { var v = get(n.getAttribute('data-cfg')); if (v != null) n.textContent = v; });
  document.title = coupleShort + ' | ' + C.couple.hashtag;

  /* ---------- toast ---------- */
  var toastEl = $('#toast'), toastT;
  function toast(msg) {
    toastEl.textContent = msg; toastEl.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove('show'); }, 2400);
  }

  /* ---------- guest name (?guest=Name) ---------- */
  var guest = (params.get('guest') || '').replace(/[<>]/g, '').trim().slice(0, 60);
  if (guest) {
    var g1 = $('#guestGreet'); g1.textContent = 'Dear ' + guest; g1.hidden = false;
    var g2 = $('#cardGuest'); g2.textContent = 'Dear ' + guest; g2.hidden = false;
  }

  /* ---------- music ---------- */
  var bgm = $('#bgm'), soundBtn = $('#soundBtn');
  bgm.src = C.music.src;
  var muted = safeStore('get', 'ar_muted') === '1';
  var fadeT;
  function paintSound() {
    soundBtn.classList.toggle('is-muted', muted);
    soundBtn.setAttribute('aria-pressed', muted ? 'true' : 'false');
    soundBtn.setAttribute('aria-label', muted ? 'Unmute music' : 'Mute music');
  }
  function fadeTo(target, ms) {
    clearInterval(fadeT);
    var start = bgm.volume, t0 = performance.now();
    fadeT = setInterval(function () {
      var p = Math.min(1, (performance.now() - t0) / ms);
      bgm.volume = Math.max(0, Math.min(1, start + (target - start) * p));
      if (p >= 1) { clearInterval(fadeT); if (target === 0) bgm.pause(); }
    }, 40);
  }
  var musicStarted = false;
  function startMusic() {
    if (musicStarted) return; musicStarted = true;
    if (muted) return;
    bgm.volume = 0;
    var p = bgm.play(); if (p && p.catch) p.catch(function () { musicStarted = false; });
    fadeTo(C.music.volume, 1800);
  }
  soundBtn.hidden = false; paintSound();
  soundBtn.addEventListener('click', function () {
    muted = !muted; safeStore('set', 'ar_muted', muted ? '1' : '0'); paintSound();
    if (muted) fadeTo(0, 350);
    else { musicStarted = true; bgm.volume = 0; var p = bgm.play(); if (p && p.catch) p.catch(function () {}); fadeTo(C.music.volume, 800); }
  });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { if (!bgm.paused) bgm.pause(); }
    else if (musicStarted && !muted) { var p = bgm.play(); if (p && p.catch) p.catch(function () {}); }
  });

  /* ---------- hero slider (smooth crossfade) ---------- */
  var slidesEl = $('#heroSlides'), dotsEl = $('#heroDots'), slides = [], dots = [], cur = 0, autoT = null, autoOn = false;
  C.hero.slides.forEach(function (s, i) {
    var d = el('div', 'slide' + (i === 0 ? ' is-active' : ''));
    var im = new Image(); im.src = s.src; im.alt = s.alt; im.width = 1100; im.height = 1375;
    im.decoding = 'async'; if (i > 0) im.loading = 'lazy'; im.style.objectPosition = s.pos || '50% 30%';
    if (i > 0) d.setAttribute('aria-hidden', 'true');
    d.appendChild(im); slidesEl.appendChild(d); slides.push(d);
    var b = el('button', 'dot' + (i === 0 ? ' on' : ''), '<span></span>'); b.type = 'button';
    b.setAttribute('aria-label', 'Show photo ' + (i + 1)); if (i === 0) b.setAttribute('aria-current', 'true');
    b.addEventListener('click', function () { go(i); restartAuto(); });
    dotsEl.appendChild(b); dots.push(b);
  });
  function go(n) {
    n = (n + slides.length) % slides.length; if (n === cur) return;
    var old = slides[cur], nw = slides[n];
    old.classList.add('prev'); old.classList.remove('is-active'); old.setAttribute('aria-hidden', 'true');
    nw.classList.add('is-active'); nw.removeAttribute('aria-hidden');
    dots[cur].classList.remove('on'); dots[cur].removeAttribute('aria-current');
    dots[n].classList.add('on'); dots[n].setAttribute('aria-current', 'true');
    setTimeout(function () { old.classList.remove('prev'); }, 1700);
    cur = n;
  }
  function restartAuto() { stopAuto(); startAuto(); }
  function startAuto() { if (reduce || autoOn) return; autoOn = true; autoT = setInterval(function () { if (!document.hidden) go(cur + 1); }, C.hero.intervalMs); }
  function stopAuto() { autoOn = false; clearInterval(autoT); }
  (function swipe() {
    var sx = null, sl = $('#heroSlider');
    sl.addEventListener('pointerdown', function (e) { sx = e.clientX; });
    sl.addEventListener('pointerup', function (e) {
      if (sx == null) return; var dx = e.clientX - sx; sx = null;
      if (Math.abs(dx) > 45) { go(cur + (dx < 0 ? 1 : -1)); restartAuto(); }
    });
    sl.addEventListener('pointercancel', function () { sx = null; });
  })();

  /* ---------- envelope intro ---------- */
  var intro = $('#intro'), seal = $('#seal'), skipBtn = $('#skipBtn'), envelope = $('#envelope'), stage = $('#envStage');
  var flap = $('#flap'), cardClip = $('#cardClip'), photoCard = $('#photoCard'), hint = $('#hint'), sprig = $('.sprig');
  var inertEls = [$('#main'), $('.footer'), $('.skip-link')];
  var introState = 'idle', timers = [], anims = [];
  function T(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function setInert(on) { inertEls.forEach(function (n) { if (!n) return; if (on) n.setAttribute('inert', ''); else n.removeAttribute('inert'); }); }
  function lockScroll(on) { document.documentElement.classList.toggle('lock', on); document.body.classList.toggle('lock', on); }
  function A(elm, kf, opt) { var a = elm.animate(kf, opt); anims.push(a); return a; }

  function endIntro() {
    if (introState === 'done') return; introState = 'done';
    timers.forEach(clearTimeout); anims.forEach(function (a) { try { a.cancel(); } catch (e) {} });
    intro.classList.add('gone'); intro.setAttribute('aria-hidden', 'true');
    setInert(false); lockScroll(false);
    window.scrollTo(0, 0);
    try { $('#main').focus({ preventScroll: true }); } catch (e) {}
    startAuto();
  }
  function sparkBurst() {
    var box = $('#sparkles'); box.innerHTML = '';
    for (var i = 0; i < 14; i++) {
      var s = el('i'); var ang = (Math.PI * 2 * i) / 14 + Math.random() * 0.4, dist = 50 + Math.random() * 60;
      box.appendChild(s);
      A(s, [{ transform: 'translate(-50%,-50%) scale(.2)', opacity: 1 },
            { transform: 'translate(calc(-50% + ' + Math.cos(ang) * dist + 'px), calc(-50% + ' + Math.sin(ang) * dist + 'px)) scale(1)', opacity: 0 }],
        { duration: 700 + Math.random() * 300, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'forwards' });
    }
  }
  function openEnvelope() {
    if (introState !== 'idle') return; introState = 'running';
    startMusic();
    hint.classList.add('off'); seal.disabled = true;
    if (reduce) {
      A(intro, [{ opacity: 1 }, { opacity: 0 }], { duration: 450, fill: 'forwards' }); T(endIntro, 460); return;
    }
    var g = $('#guestGreet');
    // 1. seal presses in, cracks, sparkles
    var tr = 'translate(-50%,-50%)';
    A(seal, [{ transform: tr + ' scale(1)' }, { transform: tr + ' scale(.86)' }, { transform: tr + ' scale(.9)' }], { duration: 280, fill: 'forwards' });
    T(function () {
      seal.classList.add('cracked'); sparkBurst();
      A($('.seal-l'), [{ transform: 'none', opacity: 1 }, { transform: 'translate(-26px,10px) rotate(-16deg)', opacity: 0 }], { duration: 650, easing: 'ease-out', fill: 'forwards' });
      A($('.seal-r'), [{ transform: 'none', opacity: 1 }, { transform: 'translate(26px,14px) rotate(18deg)', opacity: 0 }], { duration: 650, easing: 'ease-out', fill: 'forwards' });
      A(sprig, [{ opacity: 1 }, { opacity: 0 }], { duration: 450, fill: 'forwards' });
      if (!g.hidden) A(g, [{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: 'forwards' });
    }, 280);
    // 2. flap opens in 3D
    T(function () {
      A(flap, [{ transform: 'rotateX(0deg)' }, { transform: 'rotateX(-180deg)' }], { duration: 850, easing: 'cubic-bezier(.45,0,.25,1)', fill: 'forwards' });
      T(function () { flap.style.zIndex = '1'; }, 400);
    }, 640);
    // 3. photo card slides up out of the envelope
    var slideDelta = 0, shift = 0;
    T(function () {
      var er = envelope.getBoundingClientRect(), eh = er.height, ch = photoCard.getBoundingClientRect().height;
      slideDelta = -(0.26 * eh + ch);
      var finalTop = er.top + 0.34 * eh - ch;
      shift = Math.max(0, 20 - finalTop);
      shift = Math.min(shift, Math.max(0, innerHeight - 12 - er.bottom));
      A(photoCard, [{ transform: 'translateY(0)' }, { transform: 'translateY(' + slideDelta + 'px)' }], { duration: 900, easing: 'cubic-bezier(.3,.7,.2,1)', fill: 'forwards' });
      if (shift) A(stage, [{ transform: 'translateY(0)' }, { transform: 'translateY(' + shift + 'px)' }], { duration: 900, easing: 'ease-in-out', fill: 'forwards' });
    }, 1350);
    // 4. photo scales up to fill the screen; envelope drops away
    T(function () {
      var r = photoCard.getBoundingClientRect();
      anims.forEach(function (a) { try { if (a.effect && a.effect.target === photoCard) a.cancel(); } catch (e) {} });
      cardClip.style.clipPath = 'none';
      intro.appendChild(photoCard);
      photoCard.classList.add('flying');
      photoCard.style.cssText += ';left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;height:' + r.height + 'px;';
      var w = r.width, h = r.height;
      var s = Math.min(innerWidth * 0.94 / w, innerHeight * 0.8 / h);
      var dx = innerWidth / 2 - (r.left + w / 2), dy = innerHeight / 2 - (r.top + h / 2);
      A(photoCard, [{ transform: 'translate(0,0) scale(1)' }, { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + s + ')' }], { duration: 950, easing: 'cubic-bezier(.55,0,.2,1)', fill: 'forwards' });
      A(stage, [{ transform: 'translateY(' + shift + 'px)', opacity: 1 }, { transform: 'translateY(' + (shift + innerHeight * 0.7) + 'px) rotate(3deg)', opacity: 0 }], { duration: 800, delay: 120, easing: 'cubic-bezier(.5,0,.8,.4)', fill: 'forwards' });
    }, 2250);
    // 5. cross-fade into the page
    T(function () { A(intro, [{ opacity: 1 }, { opacity: 0 }], { duration: 650, easing: 'ease-in-out', fill: 'forwards' }); }, 3250);
    T(endIntro, 3950);
  }
  seal.addEventListener('click', openEnvelope);
  skipBtn.addEventListener('click', function () { startMusic(); endIntro(); });
  intro.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { startMusic(); endIntro(); return; }
    if (e.key !== 'Tab') return;
    var f = [skipBtn, seal, soundBtn].filter(function (b) { return !b.disabled; });
    var i = f.indexOf(document.activeElement);
    if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
  });
  if (params.has('nointro')) {
    introState = 'done'; intro.classList.add('gone'); intro.setAttribute('aria-hidden', 'true'); startAuto();
  } else {
    setInert(true); lockScroll(true);
    setTimeout(function () { try { seal.focus({ preventScroll: true }); } catch (e) {} }, 60);
  }

  /* ---------- swatches ---------- */
  function swatchList(ul, small) {
    C.colours.forEach(function (c) {
      var li = el('li', 'sw' + (c.metallic ? ' metallic' : '') + (small ? ' sm' : ''));
      var dot = el('span', 'sw-dot'); dot.style.background = c.metallic ? '' : c.hex; if (c.metallic) dot.style.setProperty('--hex', c.hex);
      li.appendChild(dot); li.appendChild(el('span', 'sw-name', esc(c.name))); ul.appendChild(li);
    });
  }
  swatchList($('#cardSwatches'));

  /* ---------- countdown ---------- */
  var startMs = Date.parse(C.event.dateISO), endMs = startMs + C.event.durationHours * 3600000;
  var cdEls = { d: $('#cd-d'), h: $('#cd-h'), m: $('#cd-m'), s: $('#cd-s') }, lastVals = {};
  function pad(n) { return n < 10 ? '0' + n : String(n); }
  function setCd(k, v) {
    var t = k === 'd' ? String(v).padStart(2, '0') : pad(v);
    if (lastVals[k] === t) return; lastVals[k] = t;
    cdEls[k].textContent = t;
    if (!reduce && cdEls[k].animate) cdEls[k].animate([{ transform: 'rotateX(-85deg)', opacity: .25 }, { transform: 'rotateX(0)', opacity: 1 }], { duration: 380, easing: 'ease-out' });
  }
  function tick() {
    var now = Date.now(), diff = startMs - now;
    if (diff > 0) {
      var s = Math.floor(diff / 1000);
      setCd('d', Math.floor(s / 86400)); setCd('h', Math.floor(s % 86400 / 3600)); setCd('m', Math.floor(s % 3600 / 60)); setCd('s', s % 60);
      $('#count').hidden = false; $('#married').hidden = true;
    } else {
      $('#count').hidden = true; var m = $('#married'); m.hidden = false;
      m.textContent = now >= endMs ? 'We are married!' : 'Today is the day! Join us now.';
    }
  }
  tick(); setInterval(tick, 1000);

  /* ---------- calendar ---------- */
  function utc(ms) { return new Date(ms).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''); }
  var v0 = C.venues[0];
  $('#calGoogle').href = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(C.event.calendarTitle) +
    '&dates=' + utc(startMs) + '/' + utc(endMs) + '&details=' + encodeURIComponent(C.event.calendarDetails) + '&location=' + encodeURIComponent(v0.address);
  function icsEsc(s) { return String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n'); }
  $('#calIcs').addEventListener('click', function () {
    var lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Wedding Invitation//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'BEGIN:VEVENT',
      'UID:' + utc(startMs) + '-wedding@' + (location.hostname || 'invitation'), 'DTSTAMP:' + utc(Date.now()),
      'DTSTART:' + utc(startMs), 'DTEND:' + utc(endMs), 'SUMMARY:' + icsEsc(C.event.calendarTitle),
      'LOCATION:' + icsEsc(v0.address), 'DESCRIPTION:' + icsEsc(C.event.calendarDetails), 'END:VEVENT', 'END:VCALENDAR'];
    var blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob);
    a.download = (bride + '-and-' + groom + '-Wedding').replace(/\s+/g, '-') + '.ics';
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 800);
  });

  /* ---------- venues ---------- */
  var vg = $('#venueGrid');
  C.venues.forEach(function (v) {
    var open = v.mapsUrl || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(v.mapQuery);
    var dir = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(v.mapQuery);
    var card = el('article', 'venue reveal');
    card.innerHTML = '<p class="v-label gold-text-dk">' + esc(v.label) + '</p><h3 class="v-name">' + esc(v.name) + '</h3>' +
      '<p class="v-sub">' + esc(v.sub) + '</p><p class="v-when">' + esc(C.event.dateLong) + ' · ' + esc(C.event.timeText) + '</p>' +
      '<div class="v-btns"><a class="btn btn-maroon" target="_blank" rel="noopener" href="' + esc(open) + '">Open in Google Maps</a>' +
      '<a class="btn btn-ghost-dk" target="_blank" rel="noopener" href="' + esc(dir) + '">Get directions</a></div>';
    vg.appendChild(card);
  });

  /* ---------- father of the day ---------- */
  if (C.father.enabled && C.father.people.length) {
    $('#father').hidden = false;
    var fn = $('#fatherNames');
    C.father.people.forEach(function (p) {
      var g = el('div', 'father-item');
      g.appendChild(el('p', 'father-role', esc(p.title)));
      g.appendChild(el('p', 'father-name', esc(p.name)));
      fn.appendChild(g);
    });
  }

  /* ---------- story ---------- */
  var tl = $('#timeline');
  C.story.moments.forEach(function (m, i) {
    var li = el('li', 'moment reveal');
    li.innerHTML = '<figure class="m-photo"><img src="' + esc(m.photo) + '" alt="' + esc(m.alt) + '" width="800" height="1000" loading="lazy" decoding="async"></figure>' +
      '<div class="m-body"><p class="m-label gold-text-dk">' + esc(m.label) + '</p><h3 class="m-title">' + esc(m.title) + '</h3><p class="m-text">' + esc(m.text) + '</p></div>';
    tl.appendChild(li);
  });

  /* ---------- gallery + lightbox ---------- */
  var ms = $('#masonry');
  C.gallery.forEach(function (g, i) {
    var b = el('button', 'tile reveal'); b.type = 'button'; b.setAttribute('aria-label', 'Open photo ' + (i + 1) + ': ' + g.alt);
    var im = new Image(); im.src = g.thumb; im.alt = g.alt; im.width = g.tw; im.height = g.th; im.loading = 'lazy'; im.decoding = 'async';
    b.appendChild(im); b.addEventListener('click', function () { openLb(i, b); }); ms.appendChild(b);
  });
  var lb = $('#lightbox'), lbImg = $('#lbImg'), lbCap = $('#lbCap'), lbCount = $('#lbCount'), lbIdx = 0, lbFrom = null;
  function showLb(i) {
    var n = C.gallery.length; lbIdx = (i + n) % n; var g = C.gallery[lbIdx];
    lbImg.src = g.src; lbImg.alt = g.alt; lbCap.textContent = g.alt; lbCount.textContent = (lbIdx + 1) + ' / ' + n;
    var pre = new Image(); pre.src = C.gallery[(lbIdx + 1) % n].src;
  }
  function openLb(i, from) { lbFrom = from; lb.hidden = false; document.documentElement.classList.add('lock'); showLb(i); $('#lbClose').focus(); }
  function closeLb() { lb.hidden = true; document.documentElement.classList.remove('lock'); if (lbFrom) lbFrom.focus(); }
  $('#lbClose').addEventListener('click', closeLb);
  $('#lbPrev').addEventListener('click', function () { showLb(lbIdx - 1); });
  $('#lbNext').addEventListener('click', function () { showLb(lbIdx + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLb();
    else if (e.key === 'ArrowLeft') showLb(lbIdx - 1);
    else if (e.key === 'ArrowRight') showLb(lbIdx + 1);
    else if (e.key === 'Tab') {
      var f = $$('button', lb), i = f.indexOf(document.activeElement);
      if (i < 0) { e.preventDefault(); f[0].focus(); }
      else if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
  });
  (function () {
    var sx = null, sy = null;
    lb.addEventListener('pointerdown', function (e) { if (e.target.closest('.lb-btn')) return; sx = e.clientX; sy = e.clientY; });
    lb.addEventListener('pointerup', function (e) {
      if (sx == null) return; var dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) showLb(lbIdx + (dx < 0 ? 1 : -1));
    });
  })();

  /* ---------- toast lines ---------- */
  var tlines = $('#toastLines');
  C.toast.forEach(function (t, i) { tlines.appendChild(el('p', 'tline' + (i === C.toast.length - 1 ? ' last' : ''), esc(t))); });

  /* ---------- gifts: bank cards + copy account ---------- */
  function copyText(num) {
    function ok() { toast('Account number copied'); }
    function fallback() {
      var t = document.createElement('textarea'); t.value = num; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;opacity:0;top:0';
      document.body.appendChild(t); t.select(); try { document.execCommand('copy'); ok(); } catch (e) { toast('Press and hold the number to copy'); } t.remove();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(num).then(ok, fallback); else fallback();
  }
  var bankList = $('#bankList');
  C.gifts.accounts.forEach(function (a) {
    var card = el('div', 'bank');
    card.innerHTML = '<p class="bank-name">' + esc(a.bank) + '</p><p class="bank-num">' + esc(a.accountNumber) + '</p><p class="bank-acct">' + esc(a.accountName) + '</p>';
    var btn = el('button', 'btn btn-gold copy-acct', 'Copy account number'); btn.type = 'button';
    btn.setAttribute('aria-label', 'Copy ' + a.bank + ' account number');
    btn.addEventListener('click', function () { copyText(a.accountNumber); });
    card.appendChild(btn); bankList.appendChild(card);
  });

  /* ---------- FAQ ---------- */
  var faqItems = [];
  (function buildFaq() {
    var tel = function (n) { return '<a href="tel:' + esc(n) + '">' + esc(n) + '</a>'; };
    var dressUl = el('ul', 'swatches sm'); swatchList(dressUl, true);
    faqItems.push({ q: 'Dress code', a: '<p>' + esc(C.faq.dressCode) + '</p>', after: dressUl });
    faqItems.push({ q: 'Parking', a: '<p>' + esc(C.faq.parking) + '</p>' });
    faqItems.push({ q: 'Accommodation', a: '<p>' + esc(C.faq.accommodation) + '</p>' });
    var more = C.contact.otherLines.length ? '<p>More RSVP lines: ' + C.contact.otherLines.map(tel).join(' · ') + '</p>' : '';
    faqItems.push({ q: 'Who do I contact?', a: '<p>' + esc(C.contact.personName) + ': ' + tel(C.contact.callNumber) + ' (also on WhatsApp).</p>' + more });
    faqItems.push({ q: 'How does the QR entry pass work?', a: '<p>' + esc(C.faq.qr) + '</p>' });
    var dev = C.developer;
    var devHtml = '<p>This website was proudly designed by <strong>' + esc(dev.name) + '</strong>, where we create beautiful, personalized digital wedding experiences.</p><p>Planning your wedding? Let\'s create yours too!</p>';
    var devBtn = null;
    if (dev.whatsapp) {
      devBtn = el('a', 'btn btn-wa', 'Chat with us on WhatsApp'); devBtn.target = '_blank'; devBtn.rel = 'noopener';
      devBtn.href = 'https://wa.me/' + intlPhone(dev.whatsapp) + '?text=' + encodeURIComponent(dev.waMessage);
    }
    faqItems.push({ q: 'Who created this beautiful wedding website?', a: devHtml, after: devBtn });

    var list = $('#faqList');
    faqItems.forEach(function (it, i) {
      var item = el('div', 'faq-item');
      var btn = el('button', 'faq-q', '<span>' + esc(it.q) + '</span><i aria-hidden="true"></i>'); btn.type = 'button';
      btn.id = 'faq-q' + i; btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'faq-a' + i);
      var panel = el('div', 'faq-a'); panel.id = 'faq-a' + i; panel.setAttribute('role', 'region'); panel.setAttribute('aria-labelledby', btn.id);
      var inner = el('div', 'faq-a-in', it.a); if (it.after) inner.appendChild(it.after);
      panel.appendChild(inner); panel.style.height = '0px';
      btn.addEventListener('click', function () { toggleFaq(i); });
      item.appendChild(btn); item.appendChild(panel); list.appendChild(item); it.btn = btn; it.panel = panel;
    });
  })();
  function toggleFaq(i) {
    faqItems.forEach(function (it, j) {
      var open = j === i && it.btn.getAttribute('aria-expanded') !== 'true';
      it.btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      it.panel.style.height = open ? it.panel.firstElementChild.offsetHeight + 'px' : '0px';
      it.panel.parentNode.classList.toggle('open', open);
    });
  }
  window.addEventListener('resize', function () {
    faqItems.forEach(function (it) { if (it.btn.getAttribute('aria-expanded') === 'true') it.panel.style.height = it.panel.firstElementChild.offsetHeight + 'px'; });
  });

  /* ---------- vendors ---------- */
  var vl = $('#vendorList');
  C.vendors.forEach(function (v) { vl.appendChild(el('li', 'vendor', '<span class="vr">' + esc(v.role) + '</span><span class="vn">' + esc(v.name) + '</span>')); });

  /* ---------- footer ---------- */
  function shareText() { return C.site.shareMessage + ' ' + C.site.url; }
  $('#shareWa').addEventListener('click', function () { window.open('https://wa.me/?text=' + encodeURIComponent(shareText()), '_blank', 'noopener'); });

  /* ---------- RSVP ---------- */
  var form = $('#rsvpForm'), gSel = $('#f-guests'), gField = $('#guestsField'), statusEl = $('#rsvpStatus'), ticketWrap = $('#ticketWrap');
  for (var gi = 1; gi <= C.rsvp.maxGuests; gi++) gSel.appendChild(new Option(gi + (gi === 1 ? ' guest (just me)' : ' guests'), gi));
  if (guest) $('#f-name').value = guest;
  $('#rsvpCall').href = 'tel:' + C.contact.callNumber;
  function attendingVal() { var r = form.querySelector('input[name=attending]:checked'); return r ? r.value : ''; }
  function isAccept(v) { return v === 'Joyfully accept'; }
  function waLink() {
    var n = $('#f-name').value.trim() || '[my name]', a = attendingVal(), gs = gSel.value;
    var msg = 'Hello! This is ' + n + '. ' + (a ? (isAccept(a) ? 'I joyfully accept' : 'I regretfully decline') : 'I would like to RSVP for') +
      ' the wedding of ' + coupleShort + ' on ' + C.event.dateLong + '.' + (isAccept(a) ? ' Number of guests: ' + gs + '.' : '');
    return 'https://wa.me/' + intlPhone(C.contact.whatsapp) + '?text=' + encodeURIComponent(msg);
  }
  $('#rsvpWa').addEventListener('click', function (e) { this.href = waLink(); });
  $('#rsvpWa').href = waLink();
  $$('input[name=attending]', form).forEach(function (r) { r.addEventListener('change', function () { gField.hidden = !isAccept(attendingVal()); $('#e-att').textContent = ''; }); });

  function setErr(id, msg, input) { var e = $('#' + id); e.textContent = msg || ''; if (input) { if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid'); } return !msg; }
  function validate() {
    var ok = true, first = null;
    var name = $('#f-name'), phone = $('#f-phone');
    if (name.value.trim().length < 2) { setErr('e-name', 'Please enter your full name.', name); ok = false; first = first || name; } else setErr('e-name', '', name);
    var digits = phone.value.replace(/[\s\-().+]/g, '');
    if (!/^\d{7,15}$/.test(digits)) { setErr('e-phone', 'Please enter a valid phone number (digits only).', phone); ok = false; first = first || phone; } else setErr('e-phone', '', phone);
    if (!attendingVal()) { setErr('e-att', 'Please choose one option.'); ok = false; first = first || form.querySelector('input[name=attending]'); } else setErr('e-att', '');
    if (first) first.focus();
    return ok;
  }
  ['f-name', 'f-phone'].forEach(function (id) { $('#' + id).addEventListener('input', function () { setErr('e-' + id.slice(2), '', this); }); });

  function makeCode() {
    var alpha = '23456789ABCDEFGHJKMNPQRSTUVWXYZ', out = '', b = new Uint8Array(8);
    (window.crypto || window.msCrypto).getRandomValues(b);
    for (var i = 0; i < 8; i++) out += alpha[b[i] % alpha.length];
    return C.rsvp.ticketPrefix + '-' + out.slice(0, 4) + '-' + out.slice(4);
  }
  function loadScript(src) {
    return new Promise(function (res, rej) {
      if (window.QRLib) return res();
      var s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s);
    });
  }
  function checkinUrl(code) { return new URL(C.rsvp.checkinPage + '?code=' + encodeURIComponent(code), location.href.split('?')[0].split('#')[0]).href; }
  function drawQr(canvas, text, px) {
    var q = QRLib.make(text, 'M'), quiet = 2, mods = q.size + quiet * 2, dpr = Math.min(3, window.devicePixelRatio || 1);
    var cell = Math.max(2, Math.floor(px * dpr / mods)), full = cell * mods;
    canvas.width = full; canvas.height = full; canvas.style.width = px + 'px'; canvas.style.height = px + 'px';
    var ctx = canvas.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, full, full); ctx.fillStyle = '#2B1810';
    for (var r = 0; r < q.size; r++) for (var c = 0; c < q.size; c++) if (q.get(r, c)) ctx.fillRect((c + quiet) * cell, (r + quiet) * cell, cell, cell);
  }
  function passPng(t, cb) {
    var W = 1000, H = 1400, cv = document.createElement('canvas'); cv.width = W; cv.height = H; var x = cv.getContext('2d');
    x.fillStyle = '#FBF6EC'; x.fillRect(0, 0, W, H);
    x.strokeStyle = '#B8935A'; x.lineWidth = 4; x.strokeRect(30, 30, W - 60, H - 60); x.lineWidth = 1.5; x.strokeRect(46, 46, W - 92, H - 92);
    x.textAlign = 'center'; x.fillStyle = '#8A6A2F'; x.font = '600 30px Cinzel, Cardo, Georgia, serif';
    x.fillText('WEDDING ENTRY PASS', W / 2, 130);
    x.fillStyle = '#6B1D2A'; x.font = '88px "Great Vibes", "Snell Roundhand", "Apple Chancery", cursive'; x.fillText(coupleShort, W / 2, 250);
    x.fillStyle = '#4A2E22'; x.font = '500 30px "Cormorant Garamond", Cardo, Georgia, serif';
    x.fillText(C.event.dateLong + ' · ' + C.event.timeText, W / 2, 310); x.fillText(C.venues[0].name + ', ' + C.event.city, W / 2, 352);
    var qc = document.createElement('canvas'); drawQr(qc, checkinUrl(t.code), 560);
    x.fillStyle = '#fff'; x.fillRect(190, 400, 620, 620); x.drawImage(qc, 220, 430, 560, 560);
    x.fillStyle = '#2B1810'; x.font = '700 54px "Montserrat", Arial, sans-serif'; x.fillText(t.code, W / 2, 1100);
    x.fillStyle = '#6B1D2A'; x.font = '600 42px "Cinzel", Cardo, Georgia, serif'; x.fillText(t.name.toUpperCase().slice(0, 28), W / 2, 1180);
    x.fillStyle = '#4A2E22'; x.font = '500 34px "Cormorant Garamond", Cardo, Georgia, serif';
    x.fillText('Admits ' + t.guests + (t.guests === 1 ? ' guest' : ' guests'), W / 2, 1235);
    x.font = 'italic 28px "Cormorant Garamond", Cardo, Georgia, serif'; x.fillText('Please show this QR code at the entrance', W / 2, 1305);
    cv.toBlob(cb, 'image/png');
  }
  function confirmSaved(code, node) {
    if (!C.rsvp.endpoint) return;
    var tries = 0;
    function once() {
      tries++;
      fetch(C.rsvp.endpoint + (C.rsvp.endpoint.indexOf('?') > -1 ? '&' : '?') + 'action=lookup&code=' + encodeURIComponent(code))
        .then(function (r) { return r.json(); })
        .then(function (j) {
          if (j && j.found) { node.textContent = '✓ Confirmed on the guest list'; node.className = 'tk-confirm ok'; }
          else if (tries < 4) setTimeout(once, 2500);
          else giveUp();
        }).catch(function () { if (tries < 4) setTimeout(once, 2500); else giveUp(); });
    }
    function giveUp() { node.textContent = 'Saved on your phone. We could not confirm it automatically, so please also tap "RSVP on WhatsApp" below.'; node.className = 'tk-confirm warn'; }
    setTimeout(once, 1500);
  }
  var CHECK = '<svg class="check" viewBox="0 0 52 52" width="64" height="64" aria-hidden="true"><circle cx="26" cy="26" r="24" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M14 27l8 8 16-17" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function showTicket(t, fresh) {
    form.hidden = true; ticketWrap.hidden = false;
    var first = t.name.split(/\s+/)[0];
    if (!isAccept(t.attending)) {
      ticketWrap.innerHTML = '<div class="ticket">' + CHECK + '<h3>Thank you, ' + esc(first) + '</h3><p>We are sorry you cannot make it, but we are grateful for your love and prayers. You will be missed.</p><button type="button" class="btn btn-ghost-dk" id="tkAgain">Change my reply</button></div>';
      $('#tkAgain').addEventListener('click', resetForm); return;
    }
    ticketWrap.innerHTML = '<div class="ticket">' + CHECK + '<h3>Thank you, ' + esc(first) + '!</h3>' +
      '<p>Your RSVP is received. <strong>Save this QR code</strong> and show it at the entrance on the day.</p>' +
      '<div class="qr-box"><canvas id="qrCanvas" aria-label="Your personal entry QR code" role="img"></canvas></div>' +
      '<p class="tk-code">' + esc(t.code) + '</p><p class="tk-guests">Admits ' + esc(t.guests) + (t.guests === 1 ? ' guest' : ' guests') + '</p>' +
      '<p class="tk-confirm" id="tkConfirm" role="status">' + (C.rsvp.endpoint ? (fresh ? 'Confirming with the guest list…' : '') : '') + '</p>' +
      '<div class="tk-actions"><button type="button" class="btn btn-maroon" id="tkSave">Save QR pass</button><button type="button" class="btn btn-wa" id="tkShare">Share my pass</button></div>' +
      '<button type="button" class="linkish" id="tkAgain">Not you, or need to change your reply?</button></div>';
    loadScript('assets/qr.js').then(function () { drawQr($('#qrCanvas'), checkinUrl(t.code), 264); }).catch(function () {
      $('#qrCanvas').replaceWith(el('p', 'tk-confirm warn', 'Could not draw the QR code. Your code is ' + esc(t.code) + '. Please show this code at the door.'));
    });
    $('#tkSave').addEventListener('click', function () {
      loadScript('assets/qr.js').then(function () {
        passPng(t, function (blob) {
          var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'Wedding-Pass-' + t.code + '.png';
          document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 800); toast('QR pass saved');
        });
      });
    });
    $('#tkShare').addEventListener('click', function () {
      var text = 'My entry pass for ' + coupleShort + "'s wedding: " + t.code;
      loadScript('assets/qr.js').then(function () {
        passPng(t, function (blob) {
          var file = new File([blob], 'Wedding-Pass-' + t.code + '.png', { type: 'image/png' });
          if (navigator.canShare && navigator.canShare({ files: [file] })) navigator.share({ files: [file], text: text }).catch(function () {});
          else window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank', 'noopener');
        });
      });
    });
    $('#tkAgain').addEventListener('click', resetForm);
    if (fresh) confirmSaved(t.code, $('#tkConfirm'));
    ticketWrap.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
  }
  function resetForm() {
    safeStore('del', 'ar_ticket'); ticketWrap.hidden = true; ticketWrap.innerHTML = ''; form.hidden = false; form.reset();
    if (guest) $('#f-name').value = guest; gField.hidden = false; statusEl.textContent = ''; $('#f-name').focus();
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault(); statusEl.textContent = '';
    if (!validate()) return;
    var hp = form.querySelector('input[name=website]').value;
    var att = attendingVal(), accept = isAccept(att);
    var t = { name: $('#f-name').value.trim(), phone: $('#f-phone').value.trim(), attending: att,
              guests: accept ? parseInt(gSel.value, 10) : 0, message: $('#f-msg').value.trim(), code: accept ? makeCode() : '' };
    if (hp) { showTicket(t, false); return; }   // bots: pretend success, send nothing
    if (!C.rsvp.endpoint) {
      statusEl.textContent = 'Our online RSVP is not switched on yet. Please tap “RSVP on WhatsApp” or “Call to RSVP” below. Thank you!';
      $('#rsvpWa').href = waLink(); return;
    }
    var btn = $('#rsvpSubmit'); btn.disabled = true; btn.textContent = 'Sending…';
    var payload = { name: t.name, phone: t.phone, attending: t.attending, guests: t.guests, message: t.message, code: t.code,
                    checkinUrl: accept ? checkinUrl(t.code) : '', submittedAt: new Date().toISOString(), website: '' };
    fetch(C.rsvp.endpoint, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) })
      .then(function () {
        safeStore('set', 'ar_ticket', JSON.stringify(t)); btn.disabled = false; btn.textContent = 'Send RSVP'; showTicket(t, true);
      }).catch(function () {
        btn.disabled = false; btn.textContent = 'Send RSVP';
        statusEl.textContent = 'Sorry, that did not go through. Please check your connection and try again, or use WhatsApp below.';
      });
  });
  (function restore() {
    var raw = safeStore('get', 'ar_ticket'); if (!raw) return;
    try { var t = JSON.parse(raw); if (t && t.name && t.attending) showTicket(t, false); } catch (e) {}
  })();

  /* ---------- scroll reveal ---------- */
  var revs = $$('.reveal');
  if (reduce || !('IntersectionObserver' in window)) revs.forEach(function (n) { n.classList.add('in'); });
  else {
    var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }); }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revs.forEach(function (n) { io.observe(n); });
  }
  // keep the hero slider light until the intro finishes
  window.addEventListener('load', function () { setTimeout(function () { C.hero.slides.slice(1).forEach(function (s) { var i = new Image(); i.src = s.src; }); }, 800); });
})();
