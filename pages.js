// On desktop each section fills one screen; scrolling itself is left to the browser.
(function () {
  const root = document.documentElement;
  const desktop = matchMedia("(min-width: 1024px) and (min-height: 560px) and (pointer: fine)");
  const header = document.querySelector(".site-header");
  const footer = document.querySelector(".footer");
  const fitted = [...document.querySelectorAll("main > section")]
    .map(section => ({ section, box: section.querySelector(":scope > .container:not(.hero-grid)") }))
    .filter(({ box }) => box);

  // Shrink a section's content when the screen is too short to hold it.
  function setup() {
    root.classList.toggle("paged", desktop.matches);
    fitted.forEach(({ box }) => { box.style.zoom = ""; });
    if (!desktop.matches) return;
    const room = innerHeight - header.offsetHeight - 32;
    fitted.forEach(({ section, box }) => {
      const space = section.id === "iletisim" ? room - footer.offsetHeight : room;
      const ratio = space / box.offsetHeight;
      if (ratio < 1) box.style.zoom = Math.max(.55, ratio).toFixed(3);
    });
  }

  let timer;
  addEventListener("resize", () => { clearTimeout(timer); timer = setTimeout(setup, 150); });
  addEventListener("load", setup);
  document.fonts?.ready.then(setup);
  new MutationObserver(() => setTimeout(setup, 100)).observe(root, { attributes: true, attributeFilter: ["lang"] });
  setup();
})();
