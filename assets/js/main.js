// Portfolio de Víctor Salmerón Gavilán — comportamiento de la página.
// Librerías (alojadas en la propia web): GSAP + ScrollTrigger para animaciones, Lenis para el scroll suave.
// Todo el texto se cambia con textContent (nunca innerHTML).
(function () {
  "use strict";

  var html = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasGsap = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  var motion = hasGsap && !reduceMotion;

  // ---------- Traducciones (el castellano está en el HTML) ----------
  var EN = {
    "job.t1": "Help Desk",
    "job.t2": "Backups",
    "job.t3": "Servers",
    "job.t4": "Building & repair",
    "job.t5": "Cybersecurity",
    "job.t6": "Customer service",
    "hl.s1": "security score in Lynis",
    "hl.s2": "ad and tracking domains blocked",
    "hl.s3": "ports open on the router",
    "hl.desc": "Pi-hole as DNS, a Samba NAS, UFW firewall, key-only SSH, a Tailscale VPN with no open ports, CrowdSec against attacks, an Nmap network scan every 15 minutes and encrypted restic backups, with tested restores.",
    "hl.shot1": "Lynis · from 59 to 72",
    "hl.shot2": "UFW · home network only",
    "hl.shot3": "CrowdSec · IP banned",
    "hl.shot4": "Telegram · new device on the network",
    "hl.shot1alt": "Lynis output: hardening index 72 across 250 tests",
    "hl.shot2alt": "Output of sudo ufw status verbose: five ports allowed only from the local network",
    "hl.shot3alt": "CrowdSec banning a test IP for 10 minutes",
    "hl.shot4alt": "Telegram alert on the phone: new device on the network",
    "sk.hardening": "Hardening · UFW · Lynis",
    "tico.s1": "released versions",
    "tico.s2": "AI providers",
    "tico.s3": "systems: Windows, macOS and Linux",
    "df.s1": "bosses in 5 sagas",
    "df.s2": "HTML file, no images",
    "df.s3": "drawn in code",
    "sk.repair": "Repair",
    "skip": "Skip to content",
    "menu": "Menu",
    "nav.projects": "Work",
    "nav.experience": "Experience",
    "nav.education": "Education",
    "nav.contact": "Contact",
    "nav.cv": "CV ↓",
    "hero.l1": "IT technician who",
    "hero.l2": "learns by doing",
    "hero.l3": ". IT support, systems and, a little more every day, development.",
    "mark.ring": "IT SUPPORT · SYSTEMS · NETWORKS · CYBERSECURITY · BARCELONA · ",
    "photo.caption": "Fig. 01 — Barcelona, 2026",
    "fact1.k": "(01) Now",
    "fact1.v": "Studying DAM and ASIR at the same time, Colegio Vedruna Vall",
    "fact2.k": "(02) Before",
    "fact2.v": "IT technician, 911 hours of dual training",
    "fact3.k": "(03) Base",
    "fact3.v": "SMR at Salesians, average grade 8/10",
    "hero.scroll": "↓ Scroll",
    "mq.servers": "servers",
    "mq.networks": "networking",
    "mq.security": "Cybersecurity",
    "mq.backups": "backups",
    "about.kicker": "About",
    "st.a": "I'm a systems and networks technician studying",
    "st.b": "two higher degrees at once",
    "st.c": "and I've spent 9 months solving real problems for real clients. I learn from every mistake until I understand its cause.",
    "value1.title": "Active learning",
    "value1.text": "I learn by building real projects.",
    "value2.title": "I learn from my mistakes",
    "value2.text": "I find the root cause and document it.",
    "value3.title": "Perseverance",
    "value3.text": "Two higher degrees at the same time.",
    "exp.kicker": "Experience",
    "job.months": "hours of real IT support · 9 months",
    "job.dates": "10.2025 — 06.2026 · Barcelona · On-site",
    "job.role": "IT Technician",
    "job.type": "in dual training",
    "proj.kicker": "Work",
    "proj.t1": "Things",
    "proj.t2": "I've built",
    "proj.sub": "Personal projects developed with AI assistance (Claude Code): I come up with the idea, define what they do, review the changes, test them and release them.",
    "tico.alt": "TICO splash screen: a small white robot with turquoise eyes",
    "tico.cat": "Desktop app · Windows / macOS / Linux",
    "tico.tagline": "A small robot that lives at the top of your screen, chats with you and, only when you ask, looks at your screen to help.",
    "link.web": "Visit website",
    "link.code": "Code",
    "hl.alt": "Raspberry Pi 5 with active cooler and its official case, next to the output of the pihole status command",
    "hl.cat": "Cybersecurity homelab · Raspberry Pi 5",
    "hl.tagline": "My own home server, built and secured by me: a Raspberry Pi 5 that blocks ads across the whole network, stores files, stops attacks and alerts my phone when an unknown device connects.",
    "df.alt": "Dragon Fall title screen: pixel-art logo over a sunset, Goku on the Flying Nimbus, and Super Saiyan Goku and Vegeta beside the menu",
    "df.cat": "Web game · browser and mobile",
    "df.tagline": "A pixel-art survivor game set in the Dragon Ball universe: pick a fighter, survive the waves, gain skills as you level up and open capsules to get new characters.",
    "link.play": "Play",
    "folio.label": "Project index",
    "folio.hint": "Scroll or drag to explore",
    "edu.kicker": "Education",
    "edu.t1": "Study, practice, repeat.",
    "edu.t2": "A little more every day.",
    "edu1.date": "2026 — now",
    "edu1.title": "Higher Vocational Degree in Multiplatform Application Development (DAM)",
    "edu1.text": "C++ · SQL · Git · ends 2028",
    "edu2.date": "2026 — now",
    "edu2.title": "Higher Vocational Degree in Network Systems Administration (ASIR)",
    "edu2.text": "Windows · Linux · networking",
    "edu3.title": "Vocational Degree in Microcomputer Systems and Networks (SMR)",
    "edu3.text": "Dual training · average grade 8",
    "skills.kicker": "Skills",
    "sk1.title": "Support & systems",
    "sk2.title": "Hardware & servers",
    "sk.assembly": "Assembly",
    "sk.maintenance": "Maintenance",
    "sk3.title": "Networking & security",
    "sk.lan": "LAN networks",
    "sk4.title": "Development",
    "sk.ai": "AI · Claude",
    "langs.title": "Languages",
    "lang.es": "Spanish: native",
    "lang.ca": "Catalan: native",
    "lang.en": "English: B2 (no official certificate)",
    "cv.kicker": "CV",
    "cv1.a": "CV",
    "cv1.b": "Help Desk & Systems",
    "cv1.text": "IT support, Help Desk and systems roles",
    "cv.sub": "PDF in English.",
    "contact.kicker": "Contact",
    "contact.t1": "Let's talk.",
    "contact.sub": "I'm open to internships, dual training and junior opportunities in IT support, systems or development in Barcelona and the surrounding area.",
    "contact.email": "Send me an email",
    "contact.copy": "Copy email",
    "contact.copied": "Email copied ✓",
    "logo.home": ", home",
    "footer.privacy": "No cookies · Anonymous visit counts",
    "footer.top": "Back to top ↑"
  };

  var META = {
    es: {
      title: document.title,
      description: (document.querySelector('meta[name="description"]') || {}).content || ""
    },
    en: {
      title: "Víctor Salmerón Gavilán · IT Support, Systems & Development",
      description: "Portfolio of Víctor Salmerón Gavilán: IT technician in Barcelona, DAM & ASIR student, with experience in Help Desk support, servers and cybersecurity. Projects, CV and contact."
    }
  };

  // ---------- Idioma ----------
  var textNodes = Array.prototype.slice.call(document.querySelectorAll("[data-i18n]"));
  var altNodes = Array.prototype.slice.call(document.querySelectorAll("[data-i18n-alt]"));
  var hrefNodes = Array.prototype.slice.call(document.querySelectorAll("[data-href-en]"));
  textNodes.forEach(function (el) { el.dataset.es = el.textContent.trim(); });
  hrefNodes.forEach(function (el) { el.dataset.hrefEs = el.getAttribute("href"); });
  var ariaNodes = Array.prototype.slice.call(document.querySelectorAll("[data-i18n-aria]"));
  ariaNodes.forEach(function (el) { el.dataset.esAria = el.getAttribute("aria-label") || ""; });
  altNodes.forEach(function (el) { el.dataset.esAlt = el.getAttribute("alt") || ""; });

  var langButton = document.querySelector(".lang-toggle");
  var currentLang = "es";
  var onLangChange = [];

  function setLang(lang) {
    currentLang = lang === "en" ? "en" : "es";
    var en = currentLang === "en";
    textNodes.forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      el.textContent = en && EN[key] ? EN[key] : el.dataset.es;
    });
    altNodes.forEach(function (el) {
      var key = el.getAttribute("data-i18n-alt");
      el.setAttribute("alt", en && EN[key] ? EN[key] : el.dataset.esAlt);
    });
    ariaNodes.forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      el.setAttribute("aria-label", en && EN[key] ? EN[key] : el.dataset.esAria);
    });
    hrefNodes.forEach(function (el) {
      el.setAttribute("href", en ? el.getAttribute("data-href-en") : el.dataset.hrefEs);
    });
    html.lang = currentLang;
    document.title = META[currentLang].title;
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", META[currentLang].description);
    if (langButton) {
      langButton.setAttribute("aria-label", en ? "ES / EN: Cambiar a castellano" : "ES / EN: Switch to English");
      langButton.querySelectorAll("[data-lang-opt]").forEach(function (opt) {
        opt.classList.toggle("is-active", opt.getAttribute("data-lang-opt") === currentLang);
      });
    }
    refreshEmailText();
    onLangChange.forEach(function (fn) { fn(); });
    try { localStorage.setItem("lang", currentLang); } catch (e) { /* almacenamiento no disponible */ }
  }

  if (langButton) {
    langButton.addEventListener("click", function () { setLang(currentLang === "es" ? "en" : "es"); });
  }

  // ---------- Reloj (hora de Barcelona) ----------
  var clock = document.querySelector(".clock-time");
  function tick() {
    if (!clock) return;
    try {
      clock.textContent = new Intl.DateTimeFormat("es-ES", { timeZone: "Europe/Madrid", hour: "2-digit", minute: "2-digit" }).format(new Date());
    } catch (e) { clock.textContent = ""; }
  }
  tick();
  window.setInterval(tick, 20000);

  // ---------- Barra superior al hacer scroll ----------
  var topbar = document.querySelector(".topbar");
  function onScrollBar() { if (topbar) topbar.classList.toggle("is-scrolled", window.scrollY > 24); }
  window.addEventListener("scroll", onScrollBar, { passive: true });
  onScrollBar();

  // ---------- Menú móvil ----------
  var menuToggle = document.querySelector(".menu-toggle");
  var navList = document.getElementById("nav-menu");
  function closeMenu() {
    if (!menuToggle || !navList) return;
    menuToggle.setAttribute("aria-expanded", "false");
    navList.classList.remove("is-open");
  }
  if (menuToggle && navList) {
    menuToggle.addEventListener("click", function () {
      var open = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!open));
      navList.classList.toggle("is-open", !open);
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && navList.classList.contains("is-open")) { closeMenu(); menuToggle.focus(); }
    });
  }

  // ---------- Email protegido frente a robots ----------
  // La dirección se guarda al revés en el HTML y solo se monta cuando alguien pulsa.
  var emailLink = document.querySelector(".email-link");
  var emailText = document.querySelector(".email-text");
  var emailShown = false;
  function buildEmail() {
    if (!emailLink) return "";
    var rev = function (s) { return s.split("").reverse().join(""); };
    return rev(emailLink.getAttribute("data-u") || "") + "@" + rev(emailLink.getAttribute("data-d") || "");
  }
  function refreshEmailText() { if (emailShown && emailText) emailText.textContent = buildEmail(); }
  if (emailLink) {
    emailLink.addEventListener("click", function (ev) {
      var address = buildEmail();
      if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(address)) return;
      ev.preventDefault();
      emailShown = true;
      refreshEmailText();
      window.location.href = "mailto:" + address;
    });
  }

  // Botón "Copiar email": copia la dirección y la muestra debajo
  var copyButton = document.querySelector(".copy-email");
  var copyTimer;
  if (copyButton) {
    copyButton.addEventListener("click", function () {
      var address = buildEmail();
      if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(address)) return;
      emailShown = true;
      refreshEmailText();
      function done() {
        copyButton.textContent = currentLang === "en" ? EN["contact.copied"] : "Email copiado ✓";
        window.clearTimeout(copyTimer);
        copyTimer = window.setTimeout(function () {
          copyButton.textContent = currentLang === "en" ? EN["contact.copy"] : copyButton.dataset.es;
        }, 2500);
      }
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(address).then(done, function () { /* se queda visible debajo para copiarla a mano */ });
      } catch (e) { /* se queda visible debajo para copiarla a mano */ }
    });
  }

  // ---------- Frase de "Sobre mí" partida en palabras ----------
  var statement = document.querySelector("[data-split]");
  function splitStatement() {
    if (!statement) return [];
    var words = [];
    statement.querySelectorAll("[data-i18n]").forEach(function (part) {
      var text = part.textContent.trim();
      part.textContent = "";
      text.split(/\s+/).forEach(function (w, i, arr) {
        var span = document.createElement("span");
        span.className = "word";
        span.textContent = w;
        part.appendChild(span);
        words.push(span);
        if (i < arr.length - 1) part.appendChild(document.createTextNode(" "));
      });
    });
    return words;
  }

  // ---------- Texto que se «descifra» (inspirado en «CIPHER — Signal scramble») ----------
  // Las letras aparecen revueltas y se van fijando de izquierda a derecha. Se construye con nodos
  // de texto y <span>, nunca con innerHTML. El texto final se pide al terminar (finalText), así
  // un cambio de idioma a mitad de animación acaba siempre en el idioma correcto.
  var GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=/<>";
  function scramble(el, finalText, duration) {
    var id = (el.__scr || 0) + 1;
    el.__scr = id;
    if (reduceMotion) { el.textContent = finalText(); return; }
    var start = performance.now();
    duration = duration || 900;
    (function frame(now) {
      if (el.__scr !== id) return;
      var target = finalText();
      var k = Math.min(1, (now - start) / duration);
      var fixed = Math.floor(target.length * k);
      el.textContent = target.slice(0, fixed);
      if (k < 1) {
        var noise = document.createElement("span");
        noise.className = "scr";
        noise.textContent = target.slice(fixed).replace(/\S/g, function () { return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]; });
        el.appendChild(noise);
        requestAnimationFrame(frame);
      }
    })(start);
  }
  function i18nText(el) {
    var key = el.getAttribute("data-i18n");
    return function () { return currentLang === "en" && EN[key] ? EN[key] : el.dataset.es; };
  }

  // Los títulos de sección se descifran la primera vez que aparecen en pantalla
  if (!reduceMotion && "IntersectionObserver" in window) {
    var labelObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        labelObserver.unobserve(entry.target);
        window.setTimeout(function () { scramble(entry.target, i18nText(entry.target), 1000); }, 250);
      });
    }, { threshold: 0.6 });
    document.querySelectorAll(".sec-label[data-i18n], .contact-head [data-i18n]").forEach(function (el) { labelObserver.observe(el); });
  }

  // ---------- Idioma inicial ----------
  var saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) { saved = null; }
  setLang(saved || ((navigator.language || "es").toLowerCase().indexOf("en") === 0 ? "en" : "es"));

  // ---------- Barra de lectura: línea azul arriba que marca cuánto llevas de página ----------
  var progressBar = document.querySelector(".read-progress");
  if (progressBar) {
    var progressTick = false;
    var updateProgress = function () {
      progressTick = false;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ")";
    };
    window.addEventListener("scroll", function () { if (!progressTick) { progressTick = true; requestAnimationFrame(updateProgress); } }, { passive: true });
    updateProgress();
  }

  // ---------- Capturas ampliables: al pulsar una captura del Homelab se ve en grande ----------
  var shots = document.querySelectorAll(".work-shots img");
  if (shots.length && typeof HTMLDialogElement === "function") {
    var lb = document.createElement("dialog");
    lb.className = "lightbox";
    lb.innerHTML = '<button class="lightbox-close mono" type="button"></button><div class="lightbox-scroll"><img alt=""></div><p class="lightbox-cap mono"></p>';
    document.body.appendChild(lb);
    var lbImg = lb.querySelector("img"), lbCap = lb.querySelector(".lightbox-cap"), lbClose = lb.querySelector(".lightbox-close");
    lb.addEventListener("click", function (ev) { if (ev.target !== lbImg && !ev.target.closest(".lightbox-scroll")) lb.close(); });
    shots.forEach(function (img) {
      img.setAttribute("tabindex", "0");
      img.setAttribute("role", "button");
      var open = function () {
        lbImg.src = img.currentSrc || img.src;
        lbImg.alt = img.alt;
        var cap = img.closest("figure").querySelector("figcaption");
        lbCap.textContent = cap ? cap.textContent : "";
        lbClose.textContent = currentLang === "en" ? "Close ✕" : "Cerrar ✕";
        lb.showModal();
      };
      img.addEventListener("click", open);
      img.addEventListener("keydown", function (ev) { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); open(); } });
    });
  }

  // ---------- Sin animaciones: mostrarlo todo y salir ----------
  if (!motion) {
    html.classList.add("is-ready");
    initAnchors(null);
    return;
  }

  var gsap = window.gsap;
  var ScrollTrigger = window.ScrollTrigger;
  gsap.registerPlugin(ScrollTrigger);

  // Scroll suave (Lenis) sincronizado con GSAP
  var lenis = null;
  if (typeof window.Lenis !== "undefined") {
    lenis = new window.Lenis({ lerp: 0.1, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
  }
  initAnchors(lenis);

  // ---------- Índice 3D de proyectos (inspirado en «FOLIO — 3D project index») ----------
  // Las capturas flotan en profundidad, inclinadas a un lado y a otro; el scroll (o arrastrar con
  // el ratón) mueve la cámara hacia delante y la tarjeta que queda enfrente muestra su nombre abajo.
  var folio = document.querySelector(".folio");
  if (folio) {
    var folioSticky = folio.querySelector(".folio-sticky");
    var folioCards = Array.prototype.slice.call(folio.querySelectorAll(".folio-card"));
    var folioNum = folio.querySelector(".folio-num");
    var folioName = folio.querySelector(".folio-name");
    var folioCat = folio.querySelector(".folio-cat");
    var folioCurrent = folio.querySelector(".folio-current");
    var narrow = window.matchMedia("(max-width: 760px)");
    var GAP = 1100;
    var folioProgress = 0;
    var folioActive = -1;
    var clamp01 = function (v) { return Math.max(0, Math.min(1, v)); };

    folio.classList.add("is-3d");

    var showFolioInfo = function () {
      var card = folioCards[folioActive];
      if (!card) return;
      folioNum.textContent = card.getAttribute("data-num");
      scramble(folioName, function () { return card.getAttribute("data-name"); }, 600);
      scramble(folioCat, function () { return card.getAttribute(currentLang === "en" ? "data-cat-en" : "data-cat"); }, 600);
      folioCurrent.textContent = String(folioActive + 1).padStart(2, "0");
    };

    var renderFolio = function () {
      var cam = folioProgress * (folioCards.length - 1) * GAP;
      folioCards.forEach(function (card, i) {
        var side = i % 2 ? 1 : -1;
        var d = cam - i * GAP; // 0: justo delante; positivo: ya la hemos pasado; negativo: más al fondo
        var x = (narrow.matches ? 4 : 15) * side * (d > 0 ? 1 + d / 700 : 1);
        var y = 3 * -side;
        var opacity = d > 0 ? clamp01(1 - d / (GAP * 0.55)) : clamp01((d + 2.8 * GAP) / (1.2 * GAP));
        card.style.transform = "translate(-50%, -50%) translate3d(" + x.toFixed(2) + "vw," + y + "vh," + d.toFixed(1) + "px) rotateY(" + (-side * 16) + "deg) rotateX(4deg)";
        card.style.opacity = opacity.toFixed(3);
        card.style.zIndex = String(1000 + Math.round(d));
        card.style.pointerEvents = opacity > 0.4 ? "auto" : "none";
      });
      var active = Math.round(folioProgress * (folioCards.length - 1));
      if (active !== folioActive) { folioActive = active; showFolioInfo(); }
    };

    ScrollTrigger.create({
      trigger: folio, start: "top top", end: "bottom bottom",
      onUpdate: function (self) { folioProgress = self.progress; renderFolio(); }
    });
    renderFolio();
    narrow.addEventListener("change", renderFolio);
    onLangChange.push(showFolioInfo);

    // Arrastrar con el ratón (en móvil ya se desliza con el dedo)
    var dragging = false, dragMoved = 0, lastX = 0, lastY = 0;
    folioSticky.addEventListener("pointerdown", function (ev) {
      if (ev.pointerType !== "mouse" || ev.button !== 0) return;
      ev.preventDefault();
      dragging = true; dragMoved = 0; lastX = ev.clientX; lastY = ev.clientY;
      folioSticky.classList.add("is-dragging");
    });
    window.addEventListener("pointermove", function (ev) {
      if (!dragging) return;
      var dx = ev.clientX - lastX, dy = ev.clientY - lastY;
      lastX = ev.clientX; lastY = ev.clientY;
      dragMoved += Math.abs(dx) + Math.abs(dy);
      var delta = -(dx + dy) * 2.2;
      if (lenis) lenis.scrollTo(lenis.scroll + delta, { immediate: true });
      else window.scrollBy(0, delta);
    });
    window.addEventListener("pointerup", function () {
      if (!dragging) return;
      dragging = false;
      folioSticky.classList.remove("is-dragging");
    });
    // Si has arrastrado, soltar encima de una tarjeta no la abre
    folioCards.forEach(function (card) {
      card.addEventListener("click", function (ev) {
        if (dragMoved > 8) { ev.preventDefault(); ev.stopImmediatePropagation(); }
      }, true);
    });
  }

  // Entrada del hero
  var heroLines = document.querySelectorAll(".hero .line-inner");
  var heroFades = document.querySelectorAll(".hero-grid, .scroll-cue");
  // y: 0 descarta el desplazamiento en px que GSAP leería del CSS inicial
  gsap.set(heroLines, { y: 0, yPercent: 105 });
  gsap.set(heroFades, { autoAlpha: 0, y: 24 });
  html.classList.add("is-ready");
  gsap.timeline({ defaults: { ease: "expo.out" } })
    .to(heroLines, { yPercent: 0, duration: 1.5, stagger: 0.1 }, 0.15)
    .to(heroFades, { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.1 }, 0.7)
    .from(".hero-mark-letters", { scale: 1.3, duration: 2 }, 0.7)
    .from(".hero-ring", { rotate: -120, scale: 0.85, duration: 2.2 }, 0.7);

  // El título del hero se desplaza un poco más lento que la página
  gsap.to(".hero-title", {
    yPercent: -14, ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
  });

  // Aparición de bloques al entrar en pantalla
  var reveals = gsap.utils.toArray(".reveal");
  gsap.set(reveals, { autoAlpha: 0, y: 36 });
  ScrollTrigger.batch(reveals, {
    start: "top 90%",
    once: true,
    onEnter: function (batch) {
      batch.forEach(function (el) { el.dataset.shown = "1"; });
      gsap.to(batch, { autoAlpha: 1, y: 0, duration: 1.1, ease: "expo.out", stagger: 0.08, overwrite: true });
    }
  });
  // Red de seguridad: lo que ya está en pantalla o por encima nunca se queda oculto
  window.setTimeout(function () {
    reveals.forEach(function (el) {
      if (!el.dataset.shown && el.getBoundingClientRect().top < window.innerHeight) {
        gsap.to(el, { autoAlpha: 1, y: 0, duration: 0.6 });
      }
    });
  }, 2500);

  // Frase que se "enciende" palabra a palabra al hacer scroll
  var statementTween = null;
  function buildStatement() {
    if (statementTween) { statementTween.scrollTrigger && statementTween.scrollTrigger.kill(); statementTween.kill(); }
    var words = splitStatement();
    if (!words.length) return;
    statementTween = gsap.fromTo(words, { opacity: 0.14 }, {
      opacity: 1, ease: "none", stagger: 0.1,
      scrollTrigger: { trigger: statement, start: "top 82%", end: "bottom 45%", scrub: true }
    });
  }
  buildStatement();
  onLangChange.push(function () { buildStatement(); ScrollTrigger.refresh(); });

  // Imágenes de proyectos con parallax dentro de su marco
  gsap.utils.toArray(".parallax").forEach(function (el) {
    gsap.fromTo(el, { yPercent: -6 }, {
      yPercent: 6, ease: "none",
      scrollTrigger: { trigger: el.closest(".work-media") || el, start: "top bottom", end: "bottom top", scrub: true }
    });
  });

  // Contador de meses
  document.querySelectorAll("[data-count]").forEach(function (el) {
    var target = parseInt(el.getAttribute("data-count"), 10) || 0;
    var obj = { v: 0 };
    gsap.to(obj, {
      v: target, duration: 1.6, ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 85%", once: true },
      onUpdate: function () { el.textContent = String(Math.round(obj.v)); }
    });
  });

  // Números de los proyectos: suben al aparecer (59→72 sube de 59 a 72; 80.609 conserva el punto)
  document.querySelectorAll(".work-stats dt").forEach(function (dt) {
    var text = dt.textContent;
    var m = text.match(/^(\d+)→(\d+)$/) || text.match(/^([\d.]+)(.*)$/);
    if (!m) return;
    var arrow = text.indexOf("→") > -1;
    var from = arrow ? parseInt(m[1], 10) : 0;
    var to = parseInt((arrow ? m[2] : m[1]).replace(/\./g, ""), 10);
    var suffix = arrow ? "" : m[2];
    var fmt = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "."); };
    var obj = { v: from };
    dt.textContent = (arrow ? m[1] + "→" + fmt(from) : fmt(from) + suffix);
    gsap.to(obj, {
      v: to, duration: 1.6, ease: "power3.out",
      scrollTrigger: { trigger: dt, start: "top 88%", once: true },
      onUpdate: function () { var n = fmt(Math.round(obj.v)); dt.textContent = arrow ? m[1] + "→" + n : n + suffix; }
    });
  });

  // Habilidades (efecto Chapter): las tarjetas entran desde la derecha, una detrás de otra
  var chapter = document.querySelector(".chapter");
  if (chapter) {
    var cards = chapter.querySelectorAll(".skill-col");
    if (window.matchMedia("(min-width: 1081px)").matches) {
      gsap.from(cards, {
        x: function (i) { return 160 + i * 90; }, rotate: 2, autoAlpha: 0,
        ease: "power3.out", stagger: 0.12,
        scrollTrigger: { trigger: chapter, start: "top 92%", end: "top 40%", scrub: 0.8 }
      });
    } else {
      gsap.from(cards, {
        x: 80, autoAlpha: 0, duration: 0.9, ease: "power3.out", stagger: 0.12,
        scrollTrigger: { trigger: chapter, start: "top 85%", once: true }
      });
    }
  }

  // Títulos grandes (efecto Verso): cada frase sube desde detrás de una máscara, con una ligera inclinación
  gsap.utils.toArray(".verso").forEach(function (title) {
    gsap.from(title.querySelectorAll(".vs > *"), {
      yPercent: 115, rotate: 5, duration: 1.3, ease: "expo.out", stagger: 0.14,
      scrollTrigger: { trigger: title, start: "top 85%", once: true }
    });
  });

  // Enlaces que ruedan (efecto Weekender): al pasar el ratón, el texto sube y lo sustituye una copia
  document.querySelectorAll(".roll").forEach(function (link) {
    var clip = document.createElement("span"), inner = document.createElement("span");
    clip.className = "roll-clip";
    inner.className = "roll-in";
    while (link.firstChild) inner.appendChild(link.firstChild);
    clip.appendChild(inner);
    link.appendChild(clip);
  });

  // «¿Hablamos?» (efecto Echo): cada letra rueda empezando por el centro
  var echo = document.querySelector(".contact-title .line-inner");
  if (echo && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    var splitEcho = function () {
      if (echo.querySelector(".ch")) return;
      var chars = Array.from(echo.textContent);
      var mid = (chars.length - 1) / 2;
      echo.textContent = "";
      chars.forEach(function (c, i) {
        var s = document.createElement("span");
        s.className = "ch";
        s.textContent = c;
        s.style.transitionDelay = (Math.abs(i - mid) * 0.035).toFixed(3) + "s";
        echo.appendChild(s);
      });
    };
    var title = echo.closest(".contact-title");
    title.addEventListener("mouseenter", function () { splitEcho(); requestAnimationFrame(function () { title.classList.add("is-echo"); }); });
    title.addEventListener("mouseleave", function () { title.classList.remove("is-echo"); });
  }

  // Título grande del contacto
  gsap.from(".contact-title .line-inner", {
    yPercent: 105, duration: 1.4, ease: "expo.out",
    scrollTrigger: { trigger: ".contact", start: "top 75%", once: true }
  });

  // Botones "magnéticos"
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (finePointer) {
    document.querySelectorAll(".magnetic").forEach(function (btn) {
      btn.addEventListener("mousemove", function (ev) {
        var r = btn.getBoundingClientRect();
        gsap.to(btn, { x: (ev.clientX - r.left - r.width / 2) * 0.25, y: (ev.clientY - r.top - r.height / 2) * 0.35, duration: 0.5, ease: "power3.out" });
      });
      btn.addEventListener("mouseleave", function () { gsap.to(btn, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.4)" }); });
    });
  }

  // Recalcular posiciones cuando cargan las fuentes
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ScrollTrigger.refresh(); });

  // ---------- Enlaces internos (con scroll suave si hay Lenis) ----------
  function initAnchors(smooth) {
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener("click", function (ev) {
        var id = a.getAttribute("href");
        if (id === "#" || a.classList.contains("email-link")) return;
        var target = id === "#top" ? document.body : document.querySelector(id);
        if (!target) return;
        closeMenu();
        if (smooth) {
          ev.preventDefault();
          smooth.scrollTo(id === "#top" ? 0 : target, { offset: -64, duration: 1.4 });
        }
      });
    });
  }
})();
