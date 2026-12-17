(() => {
  if (window.__pageLensLoaded) return;
  window.__pageLensLoaded = true;

  const state = { widgetVisible: true, headings: false, images: false, collapsed: false };
  const hostId = "page-lens-host";
  const originalOutlines = new WeakMap();

  function collectPageStats() {
    const body = document.body;
    const text = body ? body.innerText.replace(/\\s+/g, " ").trim() : "";
    const wordCount = text ? text.split(" ").filter(Boolean).length : 0;
    const links = [...document.querySelectorAll("a[href]")];
    return {
      title: document.title,
      hostname: location.hostname,
      wordCount,
      readingTimeMin: Math.max(1, Math.ceil(wordCount / 200)),
      headingsCount: document.querySelectorAll("h1,h2,h3").length,
      linksCount: links.length,
      externalLinksCount: links.filter(a => {
        try { return new URL(a.href, location.href).hostname !== location.hostname; }
        catch { return false; }
      }).length,
      imagesWithoutAlt: [...document.images].filter(img => !img.hasAttribute("alt") || !img.getAttribute("alt").trim()).length
    };
  }

  function applyHighlight(selector, enabled, color, width) {
    document.querySelectorAll(selector).forEach(el => {
      if (enabled) {
        if (!originalOutlines.has(el)) originalOutlines.set(el, {
          value: el.style.getPropertyValue("outline"),
          priority: el.style.getPropertyPriority("outline")
        });
        el.style.setProperty("outline", width + " solid " + color, "important");
      } else if (originalOutlines.has(el)) {
        const old = originalOutlines.get(el);
        if (old.value) el.style.setProperty("outline", old.value, old.priority);
        else el.style.removeProperty("outline");
        originalOutlines.delete(el);
      }
    });
  }
  const setHeadings = value => { state.headings = !!value; applyHighlight("h1,h2,h3", state.headings, "#2563eb", "2px"); syncControls(); };
  const setImages = value => { state.images = !!value; applyHighlight('img:not([alt]),img[alt=""]', state.images, "#dc2626", "3px"); syncControls(); };

  const host = document.createElement("div");
  host.id = hostId;
  document.documentElement.appendChild(host);
  const shadow = host.attachShadow({ mode: "open" });
  const style = document.createElement("style");
  style.textContent = `
    :host { all: initial; position: fixed; right: 16px; bottom: 16px; z-index: 2147483647;
      color: #172033; font: 13px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif; }
    * { box-sizing: border-box; }
    .panel { width: 310px; max-height: min(80vh,620px); overflow:auto; background:#fff; color:#172033;
      border:1px solid #d8deea; border-radius:14px; box-shadow:0 12px 40px #0003; padding:14px; }
    .head { display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:10px; }
    .brand { font-weight:750; font-size:16px; } button { cursor:pointer; border:0; border-radius:8px;
      padding:7px 10px; background:#eef2ff; color:#26365f; font:inherit; }
    button.primary { background:#2563eb; color:#fff; } .stats { display:grid; grid-template-columns:1fr 1fr;
      gap:7px; margin:10px 0; } .metric { background:#f4f6fb; border-radius:8px; padding:8px; }
    .metric b { display:block; font-size:17px; } .metric span { color:#64708a; font-size:11px; }
    label { display:flex; align-items:center; gap:7px; margin:9px 0; }
    input { accent-color:#2563eb; } textarea { width:100%; min-height:72px; resize:vertical; border:1px solid #cbd3e1;
      border-radius:8px; padding:8px; font:inherit; color:#172033; background:#fff; }
    .muted { color:#64708a; font-size:11px; } .status { min-height:16px; margin-top:5px; color:#15803d; }
    .collapsed { width:auto; padding:0; overflow:visible; background:transparent; border:0; box-shadow:none; }
    .collapsed button { border-radius:999px; box-shadow:0 4px 18px #0003; background:#1d4ed8; color:white; padding:10px 14px; }
  `;
  shadow.append(style);
  const panel = document.createElement("section"); panel.className = "panel";
  const header = document.createElement("div"); header.className = "head";
  const brand = document.createElement("span"); brand.className = "brand"; brand.textContent = "🔎 Page Lens";
  const collapse = document.createElement("button"); collapse.textContent = "Свернуть";
  header.append(brand, collapse);
  const statsBox = document.createElement("div"); statsBox.className = "stats";
  const refresh = document.createElement("button"); refresh.className = "primary"; refresh.textContent = "Обновить";
  const headingLabel = document.createElement("label");
  const headingCheck = document.createElement("input"); headingCheck.type = "checkbox";
  headingLabel.append(headingCheck, document.createTextNode("Подсветить заголовки (H1-H3)"));
  const imageLabel = document.createElement("label");
  const imageCheck = document.createElement("input"); imageCheck.type = "checkbox";
  imageLabel.append(imageCheck, document.createTextNode("Показать img без alt"));
  const noteTitle = document.createElement("div"); noteTitle.className = "muted";
  noteTitle.textContent = "Заметка для " + location.hostname;
  const note = document.createElement("textarea"); note.placeholder = "Ваша заметка для этого домена…";
  const save = document.createElement("button"); save.className = "primary"; save.textContent = "Сохранить";
  const status = document.createElement("div"); status.className = "status";
  panel.append(header, statsBox, refresh, headingLabel, imageLabel, noteTitle, note, save, status);
  shadow.append(panel);

  function renderStats() {
    const s = collectPageStats();
    statsBox.replaceChildren();
    const rows = [["Слова",s.wordCount],["Чтение",s.readingTimeMin+" мин"],["Заголовки",s.headingsCount],
      ["Ссылки",s.linksCount],["Внешние ссылки",s.externalLinksCount],["Img без alt",s.imagesWithoutAlt]];
    rows.forEach(([label,value]) => {
      const item = document.createElement("div"); item.className = "metric";
      const b = document.createElement("b"); b.textContent = value;
      const span = document.createElement("span"); span.textContent = label;
      item.append(b,span); statsBox.append(item);
    });
  }
  function syncControls() { headingCheck.checked = state.headings; imageCheck.checked = state.images; }
  function setCollapsed(value) {
    state.collapsed = value;
    if (value) {
      panel.className = "collapsed";
      panel.replaceChildren();
      const expand = document.createElement("button"); expand.textContent = "🔎 Page Lens · Развернуть";
      expand.addEventListener("click", () => { panel.className = "panel"; panel.replaceChildren(header,statsBox,refresh,headingLabel,imageLabel,noteTitle,note,save,status); setCollapsed(false); });
      panel.append(expand);
    } else {
      panel.className = "panel";
      panel.replaceChildren(header,statsBox,refresh,headingLabel,imageLabel,noteTitle,note,save,status);
      collapse.textContent = "Свернуть";
    }
  }
  collapse.addEventListener("click", () => setCollapsed(true));
  refresh.addEventListener("click", renderStats);
  headingCheck.addEventListener("change", () => setHeadings(headingCheck.checked));
  imageCheck.addEventListener("change", () => setImages(imageCheck.checked));
  save.addEventListener("click", async () => {
    status.textContent = "Сохранение…";
    try {
      const result = await chrome.runtime.sendMessage({type:"SAVE_DOMAIN_NOTE",payload:{hostname:location.hostname,note:note.value}});
      status.textContent = result?.ok ? "Сохранено" : "Не удалось сохранить";
    } catch { status.textContent = "Ошибка связи с расширением"; }
  });
  renderStats(); syncControls();

  chrome.runtime.sendMessage({type:"GET_DOMAIN_NOTE",payload:{hostname:location.hostname}})
    .then(result => { if (result?.ok) note.value = result.note || ""; }).catch(() => {});

  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (!message?.type) return false;
    if (message.type === "GET_STATS") {
      sendResponse({ok:true,stats:collectPageStats(),state:{widgetVisible:state.widgetVisible,headings:state.headings,images:state.images}});
      return false;
    }
    if (message.type === "TOGGLE_WIDGET") {
      state.widgetVisible = message.payload?.visible ?? !state.widgetVisible;
      host.style.display = state.widgetVisible ? "" : "none";
      sendResponse({ok:true,state:{...state}}); return false;
    }
    if (message.type === "SET_HIGHLIGHT") {
      if (message.payload?.kind === "headings") setHeadings(message.payload.enabled);
      if (message.payload?.kind === "images") setImages(message.payload.enabled);
      sendResponse({ok:true,state:{...state}}); return false;
    }
    if (message.type === "SYNC_NOTE") { note.value = ""; status.textContent = "Заметка удалена"; return false; }
    return false;
  });
})();