"use strict";

// Language, résumé links and theme preferences
const themeToggle = document.getElementById("theme-toggle");
const contactForm = document.getElementById("contact-form");
const submitButton = document.getElementById("submit-btn");
const submitLabel = submitButton.querySelector(".btn-text");
const formStatus = document.getElementById("form-status");
const languageButtons = document.querySelectorAll("[data-lang-switch]");
let currentLanguage = "tr";

function readPreference(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}

function savePreference(key, value) {
  try { localStorage.setItem(key, value); } catch {}
}

function translate(key) {
  return key.split(".").reduce((value, part) => value[part], languages[currentLanguage]);
}

function setTranslatedText(element, key) {
  element.dataset.lang = key;
  element.textContent = translate(key);
}

function updateThemeControl() {
  const light = document.body.dataset.theme === "light";
  const label = translate(light ? "header.darkTheme" : "header.lightTheme");
  themeToggle.setAttribute("aria-label", label);
  themeToggle.title = label;
}

function updateLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.title = translate("seoTitle");

  document.querySelectorAll("[data-lang]").forEach(element => {
    element.textContent = translate(element.dataset.lang);
  });
  document.querySelectorAll("[data-lang-rich]").forEach(element => {
    // About paragraphs support strong emphasis while everything else stays plain text.
    const parts = translate(element.dataset.langRich).split(/<\/?strong>/);
    element.replaceChildren(...parts.map((part, index) => {
      if (index % 2 === 0) return part;
      const strong = document.createElement("strong");
      strong.textContent = part;
      return strong;
    }));
  });
  document.querySelectorAll("[data-lang-label]").forEach(element => {
    element.setAttribute("aria-label", translate(element.dataset.langLabel));
  });
  document.querySelectorAll("[data-lang-placeholder]").forEach(element => {
    element.placeholder = translate(element.dataset.langPlaceholder);
  });

  const { href, download } = languages[language].cv;
  document.querySelectorAll("[data-cv]").forEach(link => {
    link.href = href;
    if (link.hasAttribute("download")) link.download = download;
  });
  languageButtons.forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.langSwitch === language));
  });
  if (submitButton.disabled) submitLabel.textContent = translate("contact.form.sending");
  updateThemeControl();
}

themeToggle.addEventListener("click", () => {
  const theme = document.body.dataset.theme === "light" ? "dark" : "light";
  document.body.dataset.theme = theme;
  savePreference("theme", theme);
  updateThemeControl();
});
languageButtons.forEach(button => {
  button.addEventListener("click", () => {
    updateLanguage(button.dataset.langSwitch);
    savePreference("language", currentLanguage);
  });
});
if (readPreference("theme") === "light") document.body.dataset.theme = "light";
updateLanguage(readPreference("language") === "en" ? "en" : "tr");

// Fixed header, mobile sheet and section scroll-spy
const header = document.querySelector(".site-header");
const menu = document.getElementById("mobile-menu");
const menuToggle = header.querySelector(".menu-toggle");
const desktop = matchMedia("(min-width: 1024px)");
const reducedMotion = matchMedia("not all") // animations run regardless of the OS reduced-motion setting (owner decision);
const hero = document.getElementById("giris");
const portrait = hero.querySelector(".hero-portrait");
const pageContent = document.querySelectorAll("main, .footer, .skip-link");

function setMenu(open) {
  menu.hidden = !open;
  header.classList.toggle("is-menu-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  pageContent.forEach(element => { element.inert = open; });
}

menuToggle.addEventListener("click", () => setMenu(menu.hidden));
header.addEventListener("click", event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link) return;
  setMenu(false);
  document.getElementById(link.hash.slice(1))?.focus({ preventScroll: true });
});
document.addEventListener("keydown", event => {
  if (event.key !== "Escape" || menu.hidden) return;
  setMenu(false);
  menuToggle.focus();
});
desktop.addEventListener("change", () => {
  if (menu.contains(document.activeElement) || document.activeElement === menuToggle) {
    header.querySelector(".brand").focus({ preventScroll: true });
  }
  setMenu(false);
});

const sections = [...document.querySelectorAll("main > .section")];
const sectionLinks = document.querySelectorAll(".section-nav a");
let scrollFrame = null;

function updateHeader() {
  scrollFrame = null;
  header.classList.toggle("is-scrolled", window.scrollY > 12);
  const heroBottom = hero.getBoundingClientRect().bottom;
  header.classList.toggle("is-over-hero", heroBottom > header.offsetHeight);
  if (!reducedMotion.matches && heroBottom > 0) {
    portrait.style.setProperty("--portrait-offset", `${Math.min(window.scrollY * .045, 20)}px`);
  }
  const spyLine = Math.max(72, Math.round(window.innerHeight * .24));
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const active = atEnd ? sections.at(-1) : sections.findLast(section => section.getBoundingClientRect().top <= spyLine);
  sectionLinks.forEach(link => {
    if (active && link.hash === "#" + active.id) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

function scheduleHeaderUpdate() {
  if (scrollFrame === null) scrollFrame = requestAnimationFrame(updateHeader);
}

window.addEventListener("scroll", scheduleHeaderUpdate, { passive: true });
window.addEventListener("resize", scheduleHeaderUpdate, { passive: true });
reducedMotion.addEventListener("change", scheduleHeaderUpdate);
if ("ResizeObserver" in window) {
  new ResizeObserver(scheduleHeaderUpdate).observe(document.getElementById("main-content"));
}
updateHeader();

// Fall back to company initials if a logo cannot load
document.querySelectorAll(".company-tile img").forEach(image => {
  const showMonogram = () => {
    const tile = image.closest(".company-tile");
    tile.classList.remove("has-logo");
    tile.querySelector("span").hidden = false;
    image.remove();
  };
  if (image.complete && !image.naturalWidth) showMonogram();
  else image.addEventListener("error", showMonogram, { once: true });
});

// Career roles are tabs at every width, so the whole section fits on one screen.
{
  const desktop = matchMedia("not all");
  const navigation = document.querySelector(".career-navigation");
  const index = navigation.querySelector(".career-index");
  const buttons = [...index.querySelectorAll(".career-role")];
  const chapters = buttons.map(button => document.getElementById(button.getAttribute("aria-controls")));
  const entered = new Set();
  let active = 0;
  let observer;
  let readingLine;

  // Reveal a control inside the index without scrolling the page or moving focus.
  function revealButton(button) {
    const viewport = index.getBoundingClientRect();
    const row = button.getBoundingClientRect();
    if (desktop.matches) {
      if (row.top < viewport.top + 4) index.scrollTop += row.top - viewport.top - 4;
      if (row.bottom > viewport.bottom - 4) index.scrollTop += row.bottom - viewport.bottom + 4;
    } else {
      if (row.left < viewport.left + 4) index.scrollLeft += row.left - viewport.left - 4;
      if (row.right > viewport.right - 4) index.scrollLeft += row.right - viewport.right + 4;
    }
  }

  function selectRole(next) {
    active = next;
    const wide = desktop.matches;
    buttons.forEach((button, position) => {
      const selected = position === active;
      if (wide) {
        if (selected) button.setAttribute("aria-current", "location");
        else button.removeAttribute("aria-current");
      } else {
        button.setAttribute("aria-selected", String(selected));
        button.tabIndex = selected ? 0 : -1;
        chapters[position].hidden = !selected;
      }
    });
    navigation.style.setProperty("--career-progress", `calc(${(active + 1) / buttons.length * 100}% - 8px)`);
    revealButton(buttons[active]);
  }

  function syncChapter() {
    if (!desktop.matches) return;
    const next = Math.max(0, chapters.findLastIndex(chapter => chapter.getBoundingClientRect().top <= readingLine));
    if (next !== active) selectRole(next);

    const chapter = chapters[next];
    const { top, bottom } = chapter.getBoundingClientRect();
    if (top <= readingLine && bottom > readingLine && !entered.has(chapter)) {
      entered.add(chapter);
      if (!reducedMotion.matches) chapter.classList.add("has-entered");
    }
  }

  function observeChapters() {
    observer?.disconnect();
    if (!desktop.matches) return;

    // A narrow observation band follows the reading position below the fixed header.
    readingLine = Math.round(header.offsetHeight + (window.innerHeight - header.offsetHeight) * .28);
    const bottom = Math.max(0, window.innerHeight - readingLine);
    observer = new IntersectionObserver(syncChapter, { rootMargin: `-${readingLine}px 0px -${bottom}px 0px` });
    chapters.forEach(chapter => observer.observe(chapter));
    syncChapter();
  }

  function setMode() {
    const wide = desktop.matches;
    const focusedRole = buttons.indexOf(document.activeElement);
    const focusedChapter = chapters.findIndex(chapter => chapter.contains(document.activeElement));
    index.setAttribute("role", wide ? "group" : "tablist");
    buttons.forEach((button, position) => {
      const chapter = chapters[position];
      if (wide) {
        button.removeAttribute("role");
        button.removeAttribute("aria-selected");
        button.removeAttribute("tabindex");
        chapter.removeAttribute("role");
        chapter.removeAttribute("tabindex");
        chapter.setAttribute("aria-labelledby", chapter.querySelector("h3").id);
        chapter.hidden = false;
      } else {
        button.setAttribute("role", "tab");
        button.removeAttribute("aria-current");
        chapter.setAttribute("role", "tabpanel");
        chapter.setAttribute("aria-labelledby", button.id);
        chapter.tabIndex = 0;
      }
    });
    navigation.hidden = false;
    selectRole(!wide && focusedChapter >= 0 ? focusedChapter : active);
    if (!wide && focusedRole >= 0) buttons[active].focus({ preventScroll: true });
    observeChapters();
  }

  buttons.forEach((button, position) => {
    button.addEventListener("click", () => {
      if (desktop.matches) {
        chapters[position].scrollIntoView({ behavior: reducedMotion.matches ? "instant" : "smooth" });
      } else {
        selectRole(position);
      }
    });
  });

  index.addEventListener("keydown", event => {
    const position = buttons.indexOf(event.target);
    if (position < 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const wide = desktop.matches;
    let next;
    switch (event.key) {
      case "Home": next = 0; break;
      case "End": next = buttons.length - 1; break;
      case wide ? "ArrowDown" : "ArrowRight": next = (position + 1) % buttons.length; break;
      case wide ? "ArrowUp" : "ArrowLeft": next = (position + buttons.length - 1) % buttons.length; break;
      default: return;
    }
    event.preventDefault();
    if (wide) revealButton(buttons[next]);
    else selectRole(next);
    buttons[next].focus({ preventScroll: true });
  });

  desktop.addEventListener("change", setMode);
  window.addEventListener("resize", observeChapters, { passive: true });
  setMode();
}

// Keep the existing fallback visible if its screenshot cannot load
document.querySelectorAll(".project-thumbnail img").forEach(image => {
  const showFallback = () => image.classList.add("is-unavailable");
  if (image.complete && !image.naturalWidth) showFallback();
  else image.addEventListener("error", showFallback, { once: true });
});

// Project cover flow
{
  const carousel = document.querySelector(".project-carousel");
  const track = carousel.querySelector(".project-list");
  const controls = carousel.querySelector(".carousel-controls");
  const numerals = carousel.querySelector(".carousel-numerals");
  const hint = carousel.querySelector(".carousel-hint");
  const status = carousel.querySelector(".carousel-status");
  const narrow = matchMedia("(max-width: 639px)");
  const labels = ["I", "II", "III", "IV", "V", "VI"];
  let active = 0;
  let dragX = 0;
  let gesture = null;
  let swallowClick = false;

  const slides = [...track.children].map((card, index) => {
    const position = `${index + 1} / ${track.children.length}`;
    card.setAttribute("role", "group");
    card.setAttribute("aria-roledescription", "slide");
    card.setAttribute("aria-label", position);

    const numeral = document.createElement("button");
    numeral.className = "carousel-numeral";
    numeral.type = "button";
    numeral.textContent = labels[index] || String(index + 1);
    numeral.addEventListener("click", () => goTo(index));
    numerals.append(numeral);

    card.addEventListener("click", () => {
      if (index !== active) goTo(index);
    });
    return { card, numeral, position, links: card.querySelectorAll("a"), offset: 0 };
  });

  function wrap(index) {
    return ((index % slides.length) + slides.length) % slides.length;
  }

  function slideStep() {
    return narrow.matches ? track.clientWidth * .59 : Math.min(track.clientWidth * .39, 335);
  }

  function positionSlides() {
    const step = slideStep();
    const half = slides.length / 2;
    slides.forEach((slide, index) => {
      const offset = wrap(index - active + dragX / step + half) - half;
      const distance = Math.abs(offset);
      const edge = narrow.matches ? 1.55 : 2.5;
      const opacity = (1 - Math.min(distance, 2.5) * .22) * Math.min(1, Math.max(0, (edge - distance) * 2));
      const { card } = slide;
      // A card passing the back of the loop jumps to the other side while hidden.
      card.classList.toggle("is-wrapping", Math.abs(offset - slide.offset) > half);
      card.classList.toggle("is-distant", distance >= edge);
      card.style.setProperty("--slide-x", `${offset * step}px`);
      card.style.setProperty("--slide-z", `${-distance * 155}px`);
      card.style.setProperty("--slide-angle", `${Math.max(-1, Math.min(1, offset)) * -38}deg`);
      card.style.setProperty("--slide-scale", 1 - Math.min(distance, 2) * .06);
      card.style.setProperty("--slide-blur", `${Math.min(distance, 2.5) * 2.5}px`);
      card.style.setProperty("--slide-brightness", 1 - Math.min(distance, 2.5) * .24);
      card.style.setProperty("--slide-opacity", opacity);
      card.style.zIndex = String(100 - Math.round(distance * 10));
      slide.offset = offset;
    });
  }

  function goTo(index, announce = true) {
    const next = wrap(index);
    const changed = next !== active;
    if (changed && slides[active].card.contains(document.activeElement)) {
      carousel.focus({ preventScroll: true });
    }
    active = next;
    slides.forEach(({ card, numeral, links }, slideIndex) => {
      const current = slideIndex === active;
      card.classList.toggle("is-active", current);
      card.setAttribute("aria-hidden", String(!current));
      numeral.setAttribute("aria-current", String(current));
      links.forEach(link => { link.tabIndex = current ? 0 : -1; });
    });
    positionSlides();
    if (announce && changed) {
      const { card, position } = slides[active];
      status.textContent = `${position} · ${card.querySelector(".row-title").textContent}`;
    }
  }

  carousel.setAttribute("role", "group");
  carousel.setAttribute("aria-roledescription", "carousel");
  carousel.setAttribute("aria-labelledby", "projeler-title");
  carousel.setAttribute("aria-describedby", hint.id);
  carousel.tabIndex = 0;
  track.setAttribute("role", "presentation");
  carousel.classList.add("is-ready");
  controls.hidden = hint.hidden = false;
  goTo(0, false);

  controls.querySelectorAll("[data-carousel-step]").forEach(button => {
    button.addEventListener("click", () => goTo(active + Number(button.dataset.carouselStep)));
  });
  carousel.addEventListener("keydown", event => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    goTo(active + (event.key === "ArrowLeft" ? -1 : 1));
    if (numerals.contains(event.target)) slides[active].numeral.focus();
  });

  track.addEventListener("pointerdown", event => {
    if (gesture || !event.isPrimary || event.button !== 0) return;
    swallowClick = false;
    gesture = { id: event.pointerId, x: event.clientX, y: event.clientY, dragging: false };
  });
  track.addEventListener("dragstart", event => event.preventDefault());
  window.addEventListener("pointermove", event => {
    if (event.pointerId !== gesture?.id) return;
    const dx = event.clientX - gesture.x;
    const dy = event.clientY - gesture.y;
    if (!gesture.dragging) {
      if (Math.abs(dy) > 6 && Math.abs(dy) > Math.abs(dx)) {
        gesture = null;
        return;
      }
      if (Math.abs(dx) <= 6) return;
      gesture.dragging = true;
      carousel.classList.add("is-dragging");
      track.setPointerCapture(event.pointerId);
    }
    dragX = dx;
    positionSlides();
  }, { passive: true });

  function finishGesture(event) {
    if (event.pointerId !== gesture?.id) return;
    const { dragging } = gesture;
    gesture = null;
    if (!dragging) return;
    swallowClick = true;
    const shift = event.type === "pointerup" && Math.abs(dragX) >= 44
      ? Math.round(-dragX / slideStep()) || -Math.sign(dragX)
      : 0;
    dragX = 0;
    carousel.classList.remove("is-dragging");
    goTo(active + shift);
  }
  window.addEventListener("pointerup", finishGesture);
  window.addEventListener("pointercancel", finishGesture);
  track.addEventListener("lostpointercapture", event => {
    if (event.target === track) finishGesture(event);
  });
  track.addEventListener("click", event => {
    if (!swallowClick || event.detail === 0) return;
    swallowClick = false;
    event.preventDefault();
    event.stopPropagation();
  }, true);
  window.addEventListener("resize", positionSlides, { passive: true });
}

// Draw request paths against the rendered nodes so they stay anchored after reflow.
{
  const map = document.querySelector(".architecture-map");
  const svg = map.querySelector(".architecture-wires");
  const nodes = [...map.querySelectorAll("[data-tech]")];
  const ports = new Map(nodes.filter(node => !node.classList.contains("architecture-node--security"))
    .map(node => [node.dataset.tech, node]));
  const lanes = [...map.querySelectorAll("[data-lane]")];
  const mobile = matchMedia("(width < 900px)");
  const reducedMotion = matchMedia("not all") // animations run regardless of the OS reduced-motion setting (owner decision);
  const routes = [
    ["angular", "gateway"], ["react", "gateway"], ["vue", "gateway"], ["flutter", "gateway"],
    ["gateway", "boot"], ["gateway", "microservices"], ["gateway", "rest"], ["gateway", "nodejs"],
    ["boot", "postgres"], ["microservices", "redis"], ["microservices", "rabbit"], ["rest", "postgres"], ["nodejs", "redis"]
  ];
  // Platform tools support the whole system and aren't endpoints for requests.
  const connectedNodes = nodes.filter(node => routes.some(route => route.includes(node.dataset.tech)));
  let hovering;
  let wires = [];

  function svgElement(tag, attributes) {
    const element = document.createElementNS("http://www.w3.org/2000/svg", tag);
    Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, value));
    return element;
  }

  function highlightWires() {
    const focused = connectedNodes.find(node => node === document.activeElement);
    const active = hovering || focused;
    const key = mobile.matches ? active?.closest("[data-lane]").dataset.lane : active?.dataset.tech;
    wires.forEach(({ group, endpoints }) => {
      const connected = endpoints.includes(key);
      group.classList.toggle("is-highlighted", connected);
      group.classList.toggle("is-muted", Boolean(key) && !connected);
    });
  }

  function drawWires() {
    // Rects are in zoomed pixels when the page is scaled to fit; the SVG draws in unzoomed ones.
    const zoom = map.currentCSSZoom || 1;
    const rect = el => { const r = el.getBoundingClientRect(); return { left: r.left / zoom, right: r.right / zoom, top: r.top / zoom, bottom: r.bottom / zoom, width: r.width / zoom, height: r.height / zoom }; };
    const bounds = rect(map);
    const segments = mobile.matches
      ? lanes.slice(1).map((to, index) => [lanes[index], to])
      : routes.map(route => route.map(key => ports.get(key)));

    wires = segments.map(([from, to], index) => {
      const a = rect(from);
      const b = rect(to);
      let d;
      let endpoints;
      if (mobile.matches) {
        const x = bounds.width / 2;
        d = `M ${x} ${a.bottom - bounds.top} V ${b.top - bounds.top}`;
        endpoints = [from.dataset.lane, to.dataset.lane];
      } else {
        const x1 = a.right - bounds.left;
        const x2 = b.left - bounds.left;
        const y1 = a.top - bounds.top + a.height / 2;
        const y2 = b.top - bounds.top + b.height / 2;
        const mid = (x1 + x2) / 2;
        d = `M ${x1} ${y1} C ${mid} ${y1}, ${mid} ${y2}, ${x2} ${y2}`;
        endpoints = [from.dataset.tech, to.dataset.tech];
      }

      const group = svgElement("g", { class: "architecture-wire" });
      group.append(svgElement("path", { d }));
      if (!reducedMotion.matches) {
        const packet = svgElement("circle", { r: 2.2 });
        packet.append(svgElement("animateMotion", {
          path: d,
          dur: mobile.matches ? "4s" : "6s",
          begin: `-${(index * 1.37) % 6}s`,
          repeatCount: "indefinite"
        }));
        packet.append(svgElement("animate", {
          attributeName: "opacity",
          values: "0;1;1;0;0",
          keyTimes: "0;0.07;0.44;0.52;1",
          dur: mobile.matches ? "4s" : "6s",
          begin: `-${(index * 1.37) % 6}s`,
          repeatCount: "indefinite"
        }));
        group.append(packet);
      }
      return { group, endpoints };
    });

    svg.replaceChildren(...wires.map(({ group }) => group));
    highlightWires();
  }

  connectedNodes.forEach(node => {
    node.addEventListener("pointerenter", event => {
      if (event.pointerType === "touch") return;
      hovering = node;
      highlightWires();
    });
    node.addEventListener("pointerleave", event => {
      if (event.pointerType === "touch") return;
      hovering = undefined;
      highlightWires();
    });
  });
  map.addEventListener("focusin", highlightWires);
  map.addEventListener("focusout", () => queueMicrotask(highlightWires));

  const observer = new ResizeObserver(drawWires);
  [map, ...lanes, ...ports.values()].forEach(element => observer.observe(element));
  mobile.addEventListener("change", drawWires);
  reducedMotion.addEventListener("change", drawWires);
  drawWires();
}

// Contact form and clipboard feedback
let formStatusTimer;
contactForm.addEventListener("submit", async event => {
  event.preventDefault();
  clearTimeout(formStatusTimer);
  formStatus.className = "";
  formStatus.removeAttribute("data-lang");
  formStatus.textContent = "";
  submitButton.disabled = true;
  submitLabel.textContent = translate("contact.form.sending");

  try {
    const response = await fetch(contactForm.action, {
      method: "POST",
      body: new FormData(contactForm),
      headers: { Accept: "application/json" }
    });
    if (!response.ok) throw new Error("Form submission failed");
    formStatus.className = "success";
    setTranslatedText(formStatus, "contact.form.success");
    contactForm.reset();
  } catch {
    formStatus.className = "error";
    setTranslatedText(formStatus, "contact.form.error");
  } finally {
    submitButton.disabled = false;
    submitLabel.textContent = translate("contact.form.submit");
    formStatusTimer = setTimeout(() => {
      formStatus.removeAttribute("data-lang");
      formStatus.textContent = "";
    }, 5000);
  }
});

const copyButton = document.getElementById("copy-email");
const copyLabel = copyButton.querySelector("[data-lang]");
const copyStatus = document.getElementById("copy-status");
const emailLink = document.querySelector(".contact-email");
let copyTimer;
copyButton.addEventListener("click", async () => {
  clearTimeout(copyTimer);
  try {
    await navigator.clipboard.writeText(emailLink.textContent.trim());
    setTranslatedText(copyLabel, "contact.copied");
    setTranslatedText(copyStatus, "contact.copied");
  } catch {
    const range = document.createRange();
    range.selectNodeContents(emailLink);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    setTranslatedText(copyStatus, "contact.copyError");
  }
  copyTimer = setTimeout(() => {
    setTranslatedText(copyLabel, "contact.copy");
    copyStatus.removeAttribute("data-lang");
    copyStatus.textContent = "";
  }, 2500);
});

// Availability badge: shown only to visitors arriving from a tracked application link
// (any utm_source, or a LinkedIn job post referrer). Direct, Google and LinkedIn
// profile visitors never see it. Persists for the browser session.
(function () {
  const badge = document.querySelector('.availability');
  if (!badge) return;
  const KEY = 'portfolioApplicant';
  const ctx = window.GA4_TRAFFIC_CONTEXT || {};
  let isApplicant = false;
  try {
    if (ctx.utm_source || ctx.linkedInJobId) sessionStorage.setItem(KEY, '1');
    isApplicant = sessionStorage.getItem(KEY) === '1';
  } catch (e) {
    isApplicant = Boolean(ctx.utm_source || ctx.linkedInJobId);
  }
  badge.hidden = !isApplicant;
})();
