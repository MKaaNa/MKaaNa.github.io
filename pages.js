// Page-by-page scrolling on desktop: one wheel gesture or arrow key moves exactly one screen.
(function () {
  const root = document.documentElement;
  const desktop = matchMedia("(min-width: 1024px) and (min-height: 560px) and (pointer: fine)");
  const header = document.querySelector(".site-header");
  const sections = [...document.querySelectorAll("main > section")];
  const fitted = sections.map(section => ({ section, box: section.querySelector(":scope > .container:not(.hero-grid)") }));
  const pick = {
    giris: ".hero-copy > *",
    hakkimda: ".section-heading, .about-lead, .about-copy > p, .stats > div, .about-notes > div",
    kariyer: ".section-heading, .career-index > *, .career-stage",
    projeler: ".section-heading, .section-intro, .project-carousel",
    yetenekler: ".section-heading, .section-intro, .architecture",
    yazilar: ".section-heading, .section-intro, .writing-summary, .article-card",
    iletisim: ".contact-heading, .contact-details, .form-card"
  };
  let current = 0;
  let moving = false;
  let lastWheel = 0;
  let used = false;

  const on = () => root.classList.contains("paged");
  const topOf = i => Math.min(sections[i].offsetTop, root.scrollHeight - innerHeight);
  const nearest = () => sections.reduce((best, s, i) => Math.abs(topOf(i) - scrollY) < Math.abs(topOf(best) - scrollY) ? i : best, 0);

  // Shrink a page's content when the screen is too short to hold it.
  function fit() {
    if (!on()) return;
    const room = innerHeight - header.offsetHeight - 32;
    fitted.forEach(({ section, box }) => {
      if (!box) return;
      box.style.zoom = "";
      const space = section.id === "iletisim" ? room - (document.querySelector(".footer")?.offsetHeight || 0) : room;
      const ratio = space / box.offsetHeight;
      if (ratio < 1) box.style.zoom = Math.max(.55, ratio).toFixed(3);
    });
  }

  function enter(i) {
    if (!window.gsap || !on()) return;
    const items = sections[i].querySelectorAll(pick[sections[i].id] || ":scope > *");
    if (!items.length) return;
    gsap.fromTo(items, { y: 60, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: .9, ease: "power3.out", stagger: .06, delay: .3, overwrite: true, clearProps: "transform,opacity,visibility" });
  }

  function go(i) {
    i = Math.max(0, Math.min(sections.length - 1, i));
    const to = topOf(i);
    if (Math.abs(to - scrollY) < 2) { current = i; return; }
    const changed = i !== current;
    current = i;
    if (!window.gsap) { scrollTo(0, to); return; }
    moving = true;
    const state = { y: scrollY };
    gsap.to(state, {
      y: to, duration: .95, ease: "power4.inOut", overwrite: true,
      onUpdate: () => scrollTo(0, state.y),
      onComplete: () => { moving = false; }
    });
    if (changed) enter(i);
  }

  addEventListener("wheel", event => {
    if (!on() || event.ctrlKey || document.querySelector(".site-header.is-menu-open")) return;
    if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
    // A long message in the form can still be scrolled.
    const box = event.target instanceof Element && event.target.closest("textarea");
    if (box && box.scrollHeight > box.clientHeight + 1) return;
    event.preventDefault();
    const now = performance.now();
    if (now - lastWheel > 180) used = false;
    lastWheel = now;
    if (moving || used || Math.abs(event.deltaY) < 3) return;
    used = true;
    go(nearest() + (event.deltaY > 0 ? 1 : -1));
  }, { passive: false });

  addEventListener("keydown", event => {
    if (!on() || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.target.closest?.("input, textarea, select, button, [role='tablist'], .project-carousel")) return;
    const step = { ArrowDown: 1, PageDown: 1, " ": event.shiftKey ? -1 : 1, ArrowUp: -1, PageUp: -1 }[event.key];
    if (step) { event.preventDefault(); if (!moving) go(nearest() + step); }
    else if (event.key === "Home" || event.key === "End") { event.preventDefault(); go(event.key === "Home" ? 0 : sections.length - 1); }
  });

  document.addEventListener("click", event => {
    if (!on()) return;
    const link = event.target.closest('a[href^="#"]');
    const i = link ? sections.findIndex(s => "#" + s.id === link.getAttribute("href")) : -1;
    if (i < 0) return;
    event.preventDefault();
    history.replaceState(null, "", link.getAttribute("href"));
    go(i);
  });

  function setup() {
    root.classList.toggle("paged", desktop.matches);
    if (!desktop.matches) { fitted.forEach(({ box }) => { if (box) box.style.zoom = ""; }); return; }
    fit();
    current = nearest();
    scrollTo(0, topOf(current));
  }

  let timer;
  addEventListener("resize", () => { clearTimeout(timer); timer = setTimeout(setup, 150); });
  addEventListener("load", setup);
  document.fonts?.ready.then(setup);
  new MutationObserver(() => setTimeout(setup, 100)).observe(root, { attributes: true, attributeFilter: ["lang"] });
  setup();
})();
