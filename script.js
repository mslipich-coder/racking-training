(() => {
  "use strict";

  const SOURCE = "slides/deck.md";
  const ASSET_VERSION = "v02";
  const slideElement = document.querySelector("#slide");
  const numberElement = document.querySelector("#slide-number");
  const notesElement = document.querySelector("#notes");
  const notesContent = document.querySelector("#notes-content");
  const viewer = document.querySelector(".viewer");
  const query = new URLSearchParams(window.location.search);
  const printMode = query.get("print") === "1";
  const presenterMode = !printMode && query.get("presenter") === "1";
  const presenterElement = document.querySelector("#presenter");
  const presenterNumber = document.querySelector("#presenter-number");
  const presenterTitle = document.querySelector("#presenter-title");
  const presenterNotes = document.querySelector("#presenter-notes-content");
  const presenterPreview = document.querySelector("#presenter-preview");
  const presenterNextTitle = document.querySelector("#presenter-next-title");
  const previousButton = document.querySelector("#presenter-previous");
  const nextButton = document.querySelector("#presenter-next");
  const preloadedImages = new Map();
  const SYNC_CHANNEL = "racking-training-slides";
  const SYNC_KEY = "racking-training-current-slide";
  const clientId = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  let slides = [];
  let current = 0;
  let channel = null;

  const escapeHtml = value => value.replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);

  function cleanMarkdown(value) {
    return value.replace(/\\([#*_\[\]()>|&-])/g, "$1").trim();
  }

  function resolveAsset(path) {
    const clean = cleanMarkdown(path).replace(/\s+$/, "");
    const url = new URL(clean, new URL(SOURCE, window.location.href));
    url.searchParams.set("v", ASSET_VERSION);
    return url.href;
  }

  function preloadSlideImages(position) {
    const slide = slides[position];
    if (!slide) return;
    slide.visuals.forEach(path => {
      const url = resolveAsset(path);
      if (preloadedImages.has(url)) return;
      const image = new Image();
      image.decoding = "async";
      image.src = url;
      preloadedImages.set(url, image);
    });
  }

  function preloadAdjacentImages() {
    preloadSlideImages(current - 1);
    preloadSlideImages(current + 1);
  }

  function parseDeck(markdown) {
    const normalized = markdown.replace(/^\\---\s*$/gm, "---");
    return normalized.split(/^---\s*$/m).map((section, index) => parseSlide(section, index)).filter(Boolean);
  }

  function parseSlide(section, index) {
    const lines = section.replace(/\r/g, "").split("\n");
    const titleIndex = lines.findIndex(line => /^\\?#\s+/.test(line.trim()));
    if (titleIndex < 0) return null;

    const title = cleanMarkdown(lines[titleIndex].trim().replace(/^\\?#\s+/, ""));
    const content = [];
    const visuals = [];
    const videos = [];
    const notes = [];
    let mode = "content";

    for (let i = titleIndex + 1; i < lines.length; i += 1) {
      const raw = lines[i].trim();
      const label = cleanMarkdown(raw).toLowerCase();
      if (label === "visual:") { mode = "visual"; continue; }
      if (label === "video:") { mode = "video"; continue; }
      if (["alternative visual:", "fallback:"].includes(label)) { mode = "ignored"; continue; }
      if (label === "speaker notes:") { mode = "notes"; continue; }

      if (mode === "visual" && raw) visuals.push(raw);
      else if (mode === "video" && raw) videos.push(raw);
      else if (mode === "notes") notes.push(raw);
      else if (mode === "content") content.push(lines[i]);
    }

    return { title, content: cleanMarkdown(content.join("\n")), visuals, videos, notes: cleanMarkdown(notes.join("\n")), index };
  }

  function inlineMarkdown(text) {
    return escapeHtml(text)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.+?)\*/g, "<em>$1</em>");
  }

  function renderMarkdown(markdown) {
    const lines = markdown.split("\n");
    let html = "";
    for (let i = 0; i < lines.length;) {
      const line = lines[i].trim();
      if (!line) { i += 1; continue; }
      if (/^-\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^\s*-\s+/.test(lines[i])) items.push(lines[i++].replace(/^\s*-\s+/, ""));
        html += `<ul>${items.map(item => `<li>${inlineMarkdown(item)}</li>`).join("")}</ul>`;
      } else if (line.startsWith("|")) {
        const rows = [];
        while (i < lines.length && lines[i].trim().startsWith("|")) rows.push(lines[i++].trim().slice(1, -1).split("|").map(cell => cell.trim()));
        const divider = rows.findIndex(row => row.every(cell => /^:?-{3,}:?$/.test(cell)));
        const headers = divider >= 0 ? rows.slice(0, divider) : [];
        const body = divider >= 0 ? rows.slice(divider + 1) : rows;
        html += "<table>" + (headers.length ? `<thead>${headers.map(row => `<tr>${row.map(cell => `<th>${inlineMarkdown(cell)}</th>`).join("")}</tr>`).join("")}</thead>` : "") + `<tbody>${body.map(row => `<tr>${row.map(cell => `<td>${inlineMarkdown(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
      } else {
        const paragraph = [];
        while (i < lines.length && lines[i].trim() && !/^\s*-\s+/.test(lines[i]) && !lines[i].trim().startsWith("|")) paragraph.push(lines[i++].trim());
        html += `<p>${paragraph.map(inlineMarkdown).join("<br>")}</p>`;
      }
    }
    return html;
  }

  function renderSystemCards(markdown) {
    const sections = markdown.split(/^##\s+/m).filter(Boolean);
    return `<div class="system-grid">${sections.map(section => {
      const [name, ...lines] = section.trim().split("\n");
      const facts = lines.filter(line => /^-\s+/.test(line.trim())).map(line => {
        const fact = line.trim().replace(/^-\s+/, "");
        const separator = fact.indexOf(":");
        const label = separator >= 0 ? fact.slice(0, separator) : "";
        const value = separator >= 0 ? fact.slice(separator + 1).trim() : fact;
        return `<div class="system-fact"><span>${inlineMarkdown(label)}</span><strong>${inlineMarkdown(value)}</strong></div>`;
      }).join("");
      return `<article class="system-card"><h2>${inlineMarkdown(name)}</h2>${facts}</article>`;
    }).join("")}</div>`;
  }

  function renderDecisionCards(markdown) {
    const items = markdown.split("\n").map(line => line.trim()).filter(line => /^-\s+/.test(line));
    return `<div class="decision-grid">${items.map(line => {
      const [need, ...system] = line.replace(/^-\s+/, "").split("→");
      return `<article class="decision-card"><span>${inlineMarkdown(need.trim())}</span><b aria-hidden="true">→</b><strong>${inlineMarkdown(system.join("→").trim())}</strong></article>`;
    }).join("")}</div>`;
  }

  function renderMarketingCards(markdown) {
    const sections = markdown.split(/^##\s+/m).filter(Boolean);
    return `<div class="correction-grid">${sections.map(section => {
      const [topic, ...lines] = section.trim().split("\n");
      const statements = lines.filter(line => /^-\s+/.test(line.trim())).map(line => line.trim().replace(/^-\s+/, ""));
      return `<article class="correction-card"><h2>${inlineMarkdown(topic)}</h2><p class="dont">${inlineMarkdown(statements[0] || "")}</p><p class="say">${inlineMarkdown(statements[1] || "")}</p></article>`;
    }).join("")}</div>`;
  }

  function renderFramework(markdown) {
    const items = markdown.split("\n").map(line => line.trim()).filter(line => /^-\s+/.test(line)).map(line => line.replace(/^-\s+/, ""));
    return `<div class="framework-grid">${items.map((item, index) => `<div class="framework-item"><span>${index + 1}</span><strong>${inlineMarkdown(item)}</strong></div>`).join("")}</div>`;
  }

  function renderTakeaway(markdown) {
    const lines = markdown.split("\n").map(line => line.trim()).filter(Boolean);
    const statements = lines.filter(line => !/^-\s+/.test(line));
    const points = lines.filter(line => /^-\s+/.test(line)).map(line => line.replace(/^-\s+/, ""));
    const labels = ["Product mix", "Operation", "Intentional trade-off"];
    return `<div class="takeaway"><p>${inlineMarkdown(statements[0] || "")}</p><p>${inlineMarkdown(statements[1] || "")}</p><div>${points.map((point, index) => `<span><strong>${labels[index] || inlineMarkdown(point)}</strong><small>${inlineMarkdown(point)}</small></span>`).join("")}</div></div>`;
  }

  function assetError(event, originalPath) {
    const wrapper = event.currentTarget.closest(".asset");
    wrapper.innerHTML = `<div class="missing-asset" role="alert"><strong>Missing asset</strong>${escapeHtml(cleanMarkdown(originalPath))}</div>`;
  }

  function makeAsset(path, type, forExport = false) {
    const wrapper = document.createElement("div");
    wrapper.className = "asset";
    if (type === "video" && forExport) {
      wrapper.classList.add("video-poster-asset");
      const poster = document.createElement("div");
      poster.className = "video-placeholder";
      const image = document.createElement("img");
      image.src = resolveAsset("../assets/05-push-back/02-push-back-carts-detail.png");
      image.alt = "Push-back cart system detail";
      image.loading = "eager";
      image.decoding = "async";
      poster.append(image);
      poster.insertAdjacentHTML("beforeend", `<div><strong>Push-back cart animation</strong><small>Playable in browser presentation mode</small></div>`);
      wrapper.append(poster);
      return wrapper;
    }
    const media = document.createElement(type);
    media.src = resolveAsset(path);
    if (type === "img") {
      media.alt = "";
      media.loading = forExport ? "eager" : "lazy";
      media.decoding = "async";
    } else {
      media.controls = true;
      media.muted = true;
      media.loop = true;
      media.preload = "metadata";
    }
    media.addEventListener("error", event => assetError(event, path));
    wrapper.append(media);
    return wrapper;
  }

  function buildSlide(slide, position, forExport = false) {
    const element = document.createElement("section");
    element.className = `slide${position === 0 ? " title-slide" : ""}`;
    element.setAttribute("aria-label", `Slide ${position + 1}: ${slide.title}`);

    const title = document.createElement("h1");
    title.textContent = slide.title;
    const body = document.createElement("div");
    const hasMedia = slide.visuals.length || slide.videos.length;
    const isTradeoff = slide.title === "The Main Trade-Off";
    const isRotation = slide.title === "FIFO vs LIFO";
    body.className = `slide-body${hasMedia ? "" : " no-media"}${slide.content ? "" : " no-text"}${isTradeoff ? " tradeoff-layout" : ""}${isRotation ? " rotation-layout" : ""}`;

    if (isTradeoff) {
      const labels = [
        ["Selective Pallet Racks", "More aisles / higher selectivity"],
        ["Dense Storage Racks", "Fewer aisles / higher storage density"]
      ];
      const comparison = document.createElement("div");
      comparison.className = "tradeoff-grid";
      slide.visuals.forEach((path, index) => {
        const card = document.createElement("article");
        card.className = "tradeoff-card";
        card.innerHTML = `<h2>${labels[index][0]}</h2>`;
        card.append(makeAsset(path, "img", forExport));
        card.insertAdjacentHTML("beforeend", `<p>${labels[index][1]}</p>`);
        comparison.append(card);
      });
      body.append(comparison);
    } else if (isRotation) {
      body.innerHTML = `<div class="rotation-diagram"><article class="fifo-card"><h2>FIFO <small>First In, First Out</small></h2><div class="flow-line"><span>Load side</span><b>→</b><span>Lane</span><b>→</b><span>Pick side</span></div></article><article class="lifo-card"><h2>LIFO <small>Last In, First Out</small></h2><div class="flow-line"><span>Load / Pick side</span><b>↔</b><span>Lane</span></div></article><p>Product rotation often decides the correct system. Expiration dates usually favor FIFO.</p></div>`;
    } else if (slide.content) {
      const content = document.createElement("div");
      const isCommonSystemComparison = slide.title.startsWith("Common Systems at a Glance —") || slide.title === "Dynamic Dense Systems";
      const isSystemComparison = isCommonSystemComparison || slide.title === "Special and Advanced Systems";
      const isDecisionSlide = slide.title.includes("Likely System");
      const isMarketingSlide = slide.title === "Common Marketing Mistakes";
      const isFrameworkSlide = slide.title === "Final Framework";
      const isTakeawaySlide = slide.title === "Key Takeaway";
      content.className = `content${isSystemComparison ? " card-content" : ""}${isCommonSystemComparison ? " common-system-content" : ""}${slide.title.endsWith("Pallet Storage") ? " pallet-system-content" : ""}${slide.title.endsWith("Dynamic Dense Systems") ? " dynamic-system-content" : ""}${slide.title === "Special and Advanced Systems" ? " special-system-content" : ""}${isDecisionSlide ? " decision-content" : ""}${isMarketingSlide ? " correction-content" : ""}${isFrameworkSlide ? " framework-content" : ""}${isTakeawaySlide ? " takeaway-content" : ""}`;
      content.innerHTML = isSystemComparison ? renderSystemCards(slide.content) : isDecisionSlide ? renderDecisionCards(slide.content) : isMarketingSlide ? renderMarketingCards(slide.content) : isFrameworkSlide ? renderFramework(slide.content) : isTakeawaySlide ? renderTakeaway(slide.content) : renderMarkdown(slide.content);
      body.append(content);
    }
    if (hasMedia && !isTradeoff) {
      const media = document.createElement("div");
      media.className = `media${slide.title === "Pallet Flow Trade-Offs" ? " slope-media" : ""}`;
      slide.visuals.forEach(path => media.append(makeAsset(path, "img", forExport)));
      slide.videos.forEach(path => media.append(makeAsset(path, "video", forExport)));
      if (slide.title === "Drive-In Trade-Off") {
        const asset = media.querySelector(".asset");
        asset.classList.add("lifo-sequence-asset");
        asset.insertAdjacentHTML("beforeend", `<div class="lifo-sequence" aria-label="Example LIFO loading and unloading sequence"><div class="sequence-markers"><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span></div><p>Example LIFO loading / unloading sequence</p></div>`);
      }
      if (slide.title === "Pallet Flow Trade-Offs") media.insertAdjacentHTML("beforeend", `<div class="slope-note"><span>↗</span><strong>Longer flow lanes need more vertical height.</strong></div>`);
      body.append(media);
    }
    if (position === 0) {
      const logo = document.createElement("img");
      logo.className = "title-logo";
      logo.src = "brand/logo-main.svg";
      logo.alt = "Speedrack West";
      body.append(logo);
    }

    element.append(title, body);
    if (forExport) {
      const slideNumber = document.createElement("span");
      slideNumber.className = "export-slide-number";
      slideNumber.textContent = `${position + 1} / ${slides.length}`;
      element.append(slideNumber);
    }
    return element;
  }

  function render() {
    const slide = slides[current];
    const renderedSlide = buildSlide(slide, current);
    slideElement.className = renderedSlide.className;
    slideElement.setAttribute("aria-label", renderedSlide.getAttribute("aria-label"));
    slideElement.replaceChildren(...renderedSlide.childNodes);
    notesContent.innerHTML = renderMarkdown(slide.notes || "No speaker notes for this slide.");
    numberElement.textContent = `${current + 1} / ${slides.length}`;
    document.title = `${slide.title} — Navigating Racking Equipment`;
    preloadAdjacentImages();
  }

  function renderPresenter() {
    const slide = slides[current];
    document.body.classList.add("presenter-mode");
    viewer.hidden = true;
    notesElement.hidden = true;
    presenterElement.hidden = false;
    presenterNumber.textContent = `Slide ${current + 1} of ${slides.length}`;
    presenterTitle.textContent = slide.title;
    presenterNotes.innerHTML = renderMarkdown(slide.notes || "No speaker notes for this slide.");
    presenterNextTitle.textContent = slides[current + 1]?.title || "End of presentation";
    presenterPreview.replaceChildren(buildSlide(slide, current));
    previousButton.disabled = current === 0;
    nextButton.disabled = current === slides.length - 1;
    document.title = `Presenter — ${slide.title}`;
    preloadAdjacentImages();
  }

  function renderCurrent() {
    if (presenterMode) renderPresenter();
    else render();
  }

  function renderPrintDeck() {
    document.body.classList.add("print-mode");
    notesElement.hidden = true;
    viewer.classList.remove("notes-open");
    viewer.replaceChildren(...slides.map((slide, index) => buildSlide(slide, index, true)));
    numberElement.textContent = "";
    document.title = "Navigating Racking Equipment — Export";
  }

  function navigate(amount) {
    const next = Math.max(0, Math.min(slides.length - 1, current + amount));
    if (next !== current) {
      current = next;
      renderCurrent();
      publishSlide();
    }
  }

  function readSavedSlide() {
    try {
      const saved = JSON.parse(localStorage.getItem(SYNC_KEY));
      return Number.isInteger(saved?.index) ? saved.index : 0;
    } catch {
      return 0;
    }
  }

  function publishSlide() {
    if (printMode) return;
    const message = { type: "slide", index: current, source: clientId, time: Date.now() };
    try { localStorage.setItem(SYNC_KEY, JSON.stringify(message)); } catch { /* Storage may be unavailable. */ }
    channel?.postMessage(message);
  }

  function applyRemoteSlide(index) {
    if (!Number.isInteger(index) || !slides.length) return;
    const next = Math.max(0, Math.min(slides.length - 1, index));
    if (next === current) return;
    current = next;
    renderCurrent();
  }

  function setupSynchronization() {
    if (printMode) return;
    if ("BroadcastChannel" in window) {
      channel = new BroadcastChannel(SYNC_CHANNEL);
      channel.addEventListener("message", event => {
        const message = event.data;
        if (message?.source === clientId) return;
        if (message?.type === "slide") applyRemoteSlide(message.index);
        else if (message?.type === "request") publishSlide();
      });
    } else {
      window.addEventListener("storage", event => {
        if (event.key !== SYNC_KEY || !event.newValue) return;
        try {
          const message = JSON.parse(event.newValue);
          if (message?.source !== clientId) applyRemoteSlide(message.index);
        } catch { /* Ignore malformed storage messages. */ }
      });
    }

    if (presenterMode) channel?.postMessage({ type: "request", source: clientId });
    else publishSlide();
  }

  previousButton.addEventListener("click", () => navigate(-1));
  nextButton.addEventListener("click", () => navigate(1));

  document.addEventListener("keydown", event => {
    if (printMode) return;
    const handledKeys = ["ArrowRight", "ArrowLeft", " ", "Spacebar"];
    if (!presenterMode) handledKeys.push("n", "N");
    if (handledKeys.includes(event.key)) event.preventDefault();
    if (event.key === "ArrowRight" || event.key === " " || event.key === "Spacebar") navigate(1);
    else if (event.key === "ArrowLeft") navigate(-1);
    else if (!presenterMode && event.key.toLowerCase() === "n") {
      notesElement.hidden = !notesElement.hidden;
      viewer.classList.toggle("notes-open", !notesElement.hidden);
    }
  });

  fetch(SOURCE)
    .then(response => {
      if (!response.ok) throw new Error(`Could not load ${SOURCE} (${response.status})`);
      return response.text();
    })
    .then(markdown => {
      slides = parseDeck(markdown);
      if (!slides.length) throw new Error("No slides were found in the deck.");
      if (printMode) renderPrintDeck();
      else {
        current = presenterMode ? Math.max(0, Math.min(slides.length - 1, readSavedSlide())) : 0;
        renderCurrent();
        setupSynchronization();
      }
    })
    .catch(error => {
      const message = `<p class="error"><strong>Presentation could not load.</strong><br>${escapeHtml(error.message)}<br><br>Run this folder through a local web server instead of opening index.html directly.</p>`;
      if (printMode) viewer.innerHTML = message;
      else if (presenterMode) presenterElement.innerHTML = message;
      else slideElement.innerHTML = message;
    });
})();
