import {
  getClips, addClip, removeClip, toggleClipRead, clearReadClips,
  getSettings, markClipRead
} from "../utils/storage.js";

const $ = selector => document.querySelector(selector);
const list = $("#clips");
let clips = [];
let settings = {};

function showMessage(message, error = false) {
  const node = $("#message");
  node.textContent = message;
  node.style.color = error ? "#b91c1c" : "#15803d";
}

function render() {
  const query = $("#search").value.trim().toLocaleLowerCase();
  const filter = $("#filter").value;
  const visible = clips.filter(clip => {
    const matchesText = [clip.text, clip.title, clip.url].join(" ").toLocaleLowerCase().includes(query);
    const matchesFilter = filter === "all" ||
      (filter === "unread" && !clip.read) ||
      (filter === "quotes" && clip.type === "quote");
    return matchesText && matchesFilter;
  });
  $("#counter").textContent = String(clips.filter(clip => !clip.read).length);
  list.replaceChildren();
  if (!visible.length) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "Записей не найдено";
    list.append(empty);
    return;
  }
  for (const clip of visible) {
    const card = document.createElement("article");
    card.className = `clip${clip.read ? " read" : ""}`;
    const top = document.createElement("div");
    top.className = "clip-top";
    const kind = document.createElement("span");
    kind.className = "kind";
    kind.textContent = clip.type === "quote" ? "ЦИТАТА" : "СТРАНИЦА";
    const status = document.createElement("span");
    status.textContent = clip.read ? "Прочитано" : "Не прочитано";
    top.append(kind, status);
    const link = document.createElement("a");
    link.href = clip.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = clip.title || clip.text.slice(0, 100) || clip.url;
    const excerpt = document.createElement("p");
    excerpt.className = "excerpt";
    excerpt.textContent = clip.type === "quote" ? clip.text : "";
    const domain = document.createElement("div");
    domain.className = "domain";
    try { domain.textContent = new URL(clip.url).hostname; } catch { domain.textContent = clip.url; }
    const date = document.createElement("div");
    date.className = "date";
    date.textContent = new Date(clip.createdAt).toLocaleString("ru-RU");
    const actions = document.createElement("div");
    actions.className = "actions";
    for (const [action, label] of [
      ["toggle", clip.read ? "Не прочитано" : "Прочитано"],
      ["copy", "Копировать"],
      ["delete", "Удалить"]
    ]) {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.action = action;
      button.dataset.id = clip.id;
      button.textContent = label;
      actions.append(button);
    }
    card.append(top, link, excerpt, domain, date, actions);
    list.append(card);
  }
}

async function refresh() {
  [clips, settings] = await Promise.all([getClips(), getSettings()]);
  render();
}

$("#save-current").addEventListener("click", async () => {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab?.url || /^(chrome|edge|about):\/\//i.test(tab.url)) {
      showMessage("Эту системную страницу браузера сохранить нельзя.", true);
      return;
    }
    const result = await addClip({ type: "page", text: "", title: tab.title || "", url: tab.url });
    showMessage(result.added ? "Страница сохранена." : "Такая страница уже есть.", !result.added);
    await refresh();
  } catch (error) { showMessage(error.message, true); }
});

$("#search").addEventListener("input", render);
$("#filter").addEventListener("change", render);

list.addEventListener("click", async event => {
  const button = event.target.closest("button[data-action]");
  const link = event.target.closest("a");
  if (link) {
    const clip = clips.find(item => item.url === link.href);
    if (clip && settings.autoMarkRead && !clip.read) {
      await markClipRead(clip.id);
      await refresh();
    }
    return;
  }
  if (!button) return;
  const { action, id } = button.dataset;
  const clip = clips.find(item => item.id === id);
  if (!clip) return;
  if (action === "toggle") await toggleClipRead(id);
  if (action === "delete") await removeClip(id);
  if (action === "copy") {
    await navigator.clipboard.writeText(clip.type === "quote" ? clip.text : clip.url);
    showMessage("Скопировано в буфер обмена.");
  }
  await refresh();
});

$("#clear-read").addEventListener("click", async () => {
  await clearReadClips();
  await refresh();
  showMessage("Прочитанные записи очищены.");
});

$("#export").addEventListener("click", async () => {
  const data = JSON.stringify(await getClips(), null, 2);
  const url = URL.createObjectURL(new Blob([data], { type: "application/json" }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "web-clipper-export.json";
  anchor.click();
  URL.revokeObjectURL(url);
});

$("#settings").addEventListener("click", () => chrome.runtime.openOptionsPage());

chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "local" && changes.clips) refresh();
  if (area === "sync" && changes.settings) refresh();
});

refresh().catch(error => showMessage(error.message, true));