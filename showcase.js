// Experience showcase: a live system sketch per role, an auto tour, and contact topic shortcuts.
(function () {
  const section = document.getElementById("kariyer");
  if (!section) return;

  // Each sketch only draws what the role description says. [tr, en] where the label differs.
  const roles = {
    basari: ["#ff4d6d", [[["Arayüz", "UI"]], [["REST API"]], [["Servis", "Service"], ["Servis", "Service"], ["Veritabanı", "Database"]]], ["HTTP", "JWT", ["Veri", "Data"]]],
    fdn: ["#2fd4cf", [[["İstek", "Request"]], [["Yetkilendirme", "Authorization"]], [["Spring Boot"]], [["Servis", "Service"]]], [["Güvenli iletişim", "Secure calls"], ["Temiz kod", "Clean code"]]],
    ziraat1: ["#ff5a52", [[["Angular"], ["Flutter"]], [["Spring Boot REST"], ["Firebase"]], [["JWT"], ["Stripe"], ["PDF fatura", "PDF invoice"]]], [["30 seviye", "30 levels"], ["10 test kullanıcısı", "10 test users"]]],
    ziraat2: ["#ff5a52", [[["Angular"]], [["Express.js"]], [["PostgreSQL"]]], [["Rol bazlı yetki", "Role based access"], ["Veri tutarlılığı", "Data consistency"]]],
    stm: ["#8ea2ff", [[["Sensör", "Sensor"]], [["TM4C1294XL"]], [["GPIO"], ["Zamanlayıcı", "Timer"], ["Kesme", "Interrupt"]]], ["C / C++", ["Gerçek zamanlı", "Real time"]]],
    mobiliz: ["#4fd16a", [[["iOS · Swift"]], [["Authentication"], ["Firestore"], ["Google Maps"]]], [["3 dahili uygulama", "3 internal apps"], ["Konum bazlı", "Location based"]]],
    crypttech: ["#5aa8f0", [[["Veri", "Data"]], [["İşleme", "Pipeline"]], [["Scikit-learn"]], [["Tahmin", "Prediction"], ["Karşılaştırma", "Comparison"]]], ["Python", ["Makine öğrenmesi", "Machine learning"]]],
    karel: ["#35b4ff", [[["Sensör 1", "Sensor 1"], ["Sensör 2", "Sensor 2"]], [["STM32"]], [["Seri haberleşme", "Serial link"]]], [["Veri toplama", "Data capture"], "C"]]
  };
  const english = () => document.documentElement.lang.startsWith("en");
  const say = label => Array.isArray(label) ? label[english() && label[1] ? 1 : 0] : label;

  // Flows run top to bottom so labels stay large in a narrow column.
  function sketch(layers) {
    const W = 520, H = 400, boxH = 54;
    const stepY = (H - boxH) / (layers.length - 1);
    const placed = layers.map((layer, row) => layer.map((label, i) => {
      const w = Math.min(230, (W - (layer.length - 1) * 14) / layer.length);
      const x = (W - (w * layer.length + 14 * (layer.length - 1))) / 2 + i * (w + 14);
      return { x, y: row * stepY, w, text: say(label), main: layer.length === 1 };
    }));
    let wires = "", nodes = "", n = 0;
    placed.forEach((layer, row) => {
      layer.forEach(box => {
        nodes += `<g class="node${box.main ? " is-main" : ""}" style="--i:${n++}"><rect x="${box.x + 1}" y="${box.y + 1}" width="${box.w - 2}" height="${boxH - 2}" rx="14"/><text x="${box.x + box.w / 2}" y="${box.y + boxH / 2 + 6}">${box.text}</text></g>`;
        (placed[row + 1] || []).forEach(next => {
          const x1 = box.x + box.w / 2, y1 = box.y + boxH, x2 = next.x + next.w / 2, y2 = next.y, mid = (y1 + y2) / 2;
          const d = `M${x1} ${y1}C${x1} ${mid} ${x2} ${mid} ${x2} ${y2}`;
          wires += `<path class="wire" d="${d}"/><path class="pulse" d="${d}" pathLength="100" style="--i:${row}"/>`;
        });
      });
    });
    return `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${wires}${nodes}</svg>`;
  }

  function draw() {
    Object.entries(roles).forEach(([id, [color, layers, tags]]) => {
      const chapter = document.getElementById("experience-" + id);
      const tab = document.getElementById("career-tab-" + id);
      if (!chapter || !tab) return;
      chapter.style.setProperty("--brand", color);
      tab.style.setProperty("--brand", color);
      let visual = chapter.querySelector(".career-visual");
      if (!visual) {
        visual = document.createElement("figure");
        visual.className = "career-visual";
        chapter.append(visual);
      }
      visual.innerHTML = sketch(layers) + `<figcaption>${tags.map(tag => `<span>${say(tag)}</span>`).join("")}</figcaption>`;
    });
  }
  draw();
  new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  // Auto tour: walks through the companies until the visitor takes over.
  const tabs = [...section.querySelectorAll(".career-role")];
  const explorer = section.querySelector(".career-explorer");
  let visible = false, held = false, done = false, elapsed = 0, last = 0;
  new IntersectionObserver(([entry]) => { visible = entry.intersectionRatio > .6; }, { threshold: [0, .6, 1] }).observe(section);
  explorer.addEventListener("pointerenter", () => { held = true; });
  explorer.addEventListener("pointerleave", () => { held = false; });
  const stop = () => { done = true; tabs.forEach(tab => tab.style.removeProperty("--tour")); };
  explorer.addEventListener("pointerdown", stop);
  explorer.addEventListener("keydown", stop);
  setInterval(() => {
    const now = performance.now(), delta = Math.min(now - last, 200);
    last = now;
    if (done || held || !visible || document.hidden || reducedMotion.matches) return;
    const current = tabs.findIndex(tab => tab.getAttribute("aria-selected") === "true");
    elapsed += delta;
    tabs[current].style.setProperty("--tour", Math.min(1, elapsed / 6000).toFixed(3));
    if (elapsed < 6000) return;
    elapsed = 0;
    tabs[current].style.removeProperty("--tour");
    tabs[(current + 1) % tabs.length].click();
  }, 100);
})();

(function () {
  const subject = document.getElementById("subject");
  const message = document.getElementById("message");
  const cvTopic = document.querySelector('[data-topic="cv"]');
  const isTemplate = () => Object.values(languages).some(language => language.contact.cvMessage === message.value);
  document.querySelectorAll(".topic-chips button").forEach(button => button.addEventListener("click", () => {
    subject.value = button.textContent.trim();
    subject.dispatchEvent(new Event("input", { bubbles: true }));
    button.parentElement.querySelectorAll("button").forEach(other => other.setAttribute("aria-pressed", String(other === button)));
    // Offer a ready CV request, but never overwrite what the visitor typed.
    if (button === cvTopic && (!message.value.trim() || isTemplate())) message.value = translate("contact.cvMessage");
    else if (button !== cvTopic && isTemplate()) message.value = "";
  }));
  document.querySelector("[data-request-cv]").addEventListener("click", () => cvTopic.click());
})();
